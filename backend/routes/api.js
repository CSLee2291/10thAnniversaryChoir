/**
 * Public API Routes
 * No authentication required - accessible to all visitors
 */

const express = require('express');
const router = express.Router();
const { db } = require('../config/database');
const geminiService = require('../services/gemini');

// GET /api/config - Get site configuration
router.get('/config', (req, res) => {
  try {
    const configs = db.prepare('SELECT key, value FROM config').all();
    const configObj = configs.reduce((acc, { key, value }) => {
      acc[key] = value;
      return acc;
    }, {});

    res.json(configObj);
  } catch (error) {
    console.error('Error fetching config:', error);
    res.status(500).json({ error: 'Failed to fetch config' });
  }
});

// GET /api/gallery - Get all gallery images
router.get('/gallery', (req, res) => {
  try {
    const images = db.prepare('SELECT * FROM gallery_images ORDER BY display_order ASC').all();
    res.json({ images });
  } catch (error) {
    console.error('Error fetching gallery:', error);
    res.status(500).json({ error: 'Failed to fetch gallery images' });
  }
});

// GET /api/feedbacks - Get all feedbacks
router.get('/feedbacks', (req, res) => {
  try {
    const limit = req.query.limit ? parseInt(req.query.limit) : null;
    let query = 'SELECT * FROM feedbacks ORDER BY display_order ASC';
    if (limit && limit > 0) {
      query += ` LIMIT ${limit}`;
    }

    const feedbacks = db.prepare(query).all();
    res.json({ feedbacks });
  } catch (error) {
    console.error('Error fetching feedbacks:', error);
    res.status(500).json({ error: 'Failed to fetch feedbacks' });
  }
});

// POST /api/feedbacks/generate - Generate AI feedback and save to database
router.post('/feedbacks/generate', async (req, res) => {
  try {
    const { keywords } = req.body;

    if (!keywords || !keywords.trim()) {
      return res.status(400).json({
        success: false,
        error: '請輸入關鍵字'
      });
    }

    // Generate feedback using Gemini AI
    const generatedContent = await geminiService.generateFeedback(keywords);

    // Get next display order
    const maxOrder = db.prepare('SELECT MAX(display_order) as max FROM feedbacks').get();
    const displayOrder = (maxOrder.max || 0) + 1;

    // Save to database
    const result = db.prepare(`
      INSERT INTO feedbacks (author, content, tag, is_highlight, is_long, is_ai_generated, display_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      'AI 靈感觀眾',
      generatedContent,
      'AI 創作',
      1, // is_highlight
      0, // is_long
      1, // is_ai_generated
      displayOrder
    );

    // Return the complete feedback object with database ID
    res.json({
      success: true,
      feedback: {
        id: result.lastInsertRowid,
        author: 'AI 靈感觀眾',
        content: generatedContent,
        tag: 'AI 創作',
        is_highlight: 1,
        is_long: 0,
        is_ai_generated: 1,
        display_order: displayOrder
      }
    });
  } catch (error) {
    console.error('Error generating feedback:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

module.exports = router;

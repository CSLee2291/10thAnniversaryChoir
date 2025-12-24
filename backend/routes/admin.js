/**
 * Admin Routes
 * Require authentication - for managing site content
 */

const express = require('express');
const router = express.Router();
const { db } = require('../config/database');
const { requireAuth } = require('../middleware/auth');
const geminiService = require('../services/gemini');

// Apply auth middleware to all admin routes
router.use(requireAuth);

// ============================================================================
// Config Management
// ============================================================================

// POST /admin/config - Update site configuration
router.post('/config', (req, res) => {
  try {
    const updates = req.body;
    const updateStmt = db.prepare('INSERT OR REPLACE INTO config (key, value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)');

    const transaction = db.transaction((items) => {
      for (const [key, value] of Object.entries(items)) {
        updateStmt.run(key, value);
      }
    });

    transaction(updates);

    res.json({
      success: true,
      message: '設定已更新'
    });
  } catch (error) {
    console.error('Error updating config:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ============================================================================
// Gallery Management
// ============================================================================

// GET /admin/gallery - Get all gallery images (for admin view)
router.get('/gallery', (req, res) => {
  try {
    const images = db.prepare('SELECT * FROM gallery_images ORDER BY display_order ASC').all();
    res.json({ images });
  } catch (error) {
    console.error('Error fetching gallery:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /admin/gallery - Add new gallery image
router.post('/gallery', (req, res) => {
  try {
    const { url, alt_text, caption, grid_col_span, grid_row_span, gradient_color } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        message: '圖片 URL 不可為空'
      });
    }

    // Get next display order
    const maxOrder = db.prepare('SELECT MAX(display_order) as max FROM gallery_images').get();
    const displayOrder = (maxOrder.max || 0) + 1;

    const result = db.prepare(`
      INSERT INTO gallery_images (url, alt_text, caption, grid_col_span, grid_row_span, gradient_color, display_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      url,
      alt_text || '',
      caption || '',
      grid_col_span || 1,
      grid_row_span || 1,
      gradient_color || 'black',
      displayOrder
    );

    res.json({
      success: true,
      image_id: result.lastInsertRowid,
      message: '圖片已新增'
    });
  } catch (error) {
    console.error('Error adding gallery image:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT /admin/gallery/:id - Update gallery image
router.put('/gallery/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { url, alt_text, caption, grid_col_span, grid_row_span, gradient_color } = req.body;

    if (!url) {
      return res.status(400).json({
        success: false,
        message: '圖片 URL 不可為空'
      });
    }

    db.prepare(`
      UPDATE gallery_images
      SET url = ?, alt_text = ?, caption = ?, grid_col_span = ?, grid_row_span = ?, gradient_color = ?
      WHERE id = ?
    `).run(url, alt_text, caption, grid_col_span, grid_row_span, gradient_color, id);

    res.json({
      success: true,
      message: '圖片已更新'
    });
  } catch (error) {
    console.error('Error updating gallery image:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /admin/gallery/:id - Delete gallery image
router.delete('/gallery/:id', (req, res) => {
  try {
    const { id } = req.params;
    db.prepare('DELETE FROM gallery_images WHERE id = ?').run(id);

    res.json({
      success: true,
      message: '圖片已刪除'
    });
  } catch (error) {
    console.error('Error deleting gallery image:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT /admin/gallery/reorder - Reorder gallery images
router.put('/gallery/reorder', (req, res) => {
  try {
    const { order } = req.body; // Array of image IDs

    if (!Array.isArray(order)) {
      return res.status(400).json({
        success: false,
        message: '順序必須是陣列'
      });
    }

    const updateStmt = db.prepare('UPDATE gallery_images SET display_order = ? WHERE id = ?');
    const transaction = db.transaction((items) => {
      items.forEach((imageId, index) => {
        updateStmt.run(index + 1, imageId);
      });
    });

    transaction(order);

    res.json({
      success: true,
      message: '圖片順序已更新'
    });
  } catch (error) {
    console.error('Error reordering gallery:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ============================================================================
// Feedback Management
// ============================================================================

// GET /admin/feedbacks - Get all feedbacks (for admin view)
router.get('/feedbacks', (req, res) => {
  try {
    const feedbacks = db.prepare('SELECT * FROM feedbacks ORDER BY display_order ASC').all();
    res.json({ feedbacks });
  } catch (error) {
    console.error('Error fetching feedbacks:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// POST /admin/feedbacks - Add new feedback
router.post('/feedbacks', (req, res) => {
  try {
    const { author, content, tag, is_highlight, is_long, is_ai_generated } = req.body;

    if (!author || !content || !tag) {
      return res.status(400).json({
        success: false,
        message: '作者、內容和標籤不可為空'
      });
    }

    const maxOrder = db.prepare('SELECT MAX(display_order) as max FROM feedbacks').get();
    const displayOrder = (maxOrder.max || 0) + 1;

    const result = db.prepare(`
      INSERT INTO feedbacks (author, content, tag, is_highlight, is_long, is_ai_generated, display_order)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(
      author,
      content,
      tag,
      is_highlight || 0,
      is_long || 0,
      is_ai_generated || 0,
      displayOrder
    );

    res.json({
      success: true,
      feedback_id: result.lastInsertRowid,
      message: '回饋已新增'
    });
  } catch (error) {
    console.error('Error adding feedback:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT /admin/feedbacks/:id - Update feedback
router.put('/feedbacks/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { author, content, tag, is_highlight, is_long } = req.body;

    if (!author || !content || !tag) {
      return res.status(400).json({
        success: false,
        message: '作者、內容和標籤不可為空'
      });
    }

    db.prepare(`
      UPDATE feedbacks
      SET author = ?, content = ?, tag = ?, is_highlight = ?, is_long = ?
      WHERE id = ?
    `).run(author, content, tag, is_highlight, is_long, id);

    res.json({
      success: true,
      message: '回饋已更新'
    });
  } catch (error) {
    console.error('Error updating feedback:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// DELETE /admin/feedbacks/:id - Delete feedback
router.delete('/feedbacks/:id', (req, res) => {
  try {
    const { id } = req.params;
    db.prepare('DELETE FROM feedbacks WHERE id = ?').run(id);

    res.json({
      success: true,
      message: '回饋已刪除'
    });
  } catch (error) {
    console.error('Error deleting feedback:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// PUT /admin/feedbacks/reorder - Reorder feedbacks
router.put('/feedbacks/reorder', (req, res) => {
  try {
    const { order } = req.body;

    if (!Array.isArray(order)) {
      return res.status(400).json({
        success: false,
        message: '順序必須是陣列'
      });
    }

    const updateStmt = db.prepare('UPDATE feedbacks SET display_order = ? WHERE id = ?');
    const transaction = db.transaction((items) => {
      items.forEach((feedbackId, index) => {
        updateStmt.run(index + 1, feedbackId);
      });
    });

    transaction(order);

    res.json({
      success: true,
      message: '回饋順序已更新'
    });
  } catch (error) {
    console.error('Error reordering feedbacks:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ============================================================================
// API Key Management
// ============================================================================

// POST /admin/api-key - Update Gemini API key
router.post('/api-key', async (req, res) => {
  try {
    const { api_key } = req.body;

    if (!api_key) {
      return res.status(400).json({
        success: false,
        message: 'API Key 不可為空'
      });
    }

    // Test the API key first
    const testResult = await geminiService.testApiKey(api_key);

    if (!testResult.success) {
      return res.status(400).json({
        success: false,
        message: `API Key 無效: ${testResult.error}`
      });
    }

    // Save to database and update service
    geminiService.updateApiKey(api_key);

    res.json({
      success: true,
      message: 'API Key 已更新並驗證成功'
    });
  } catch (error) {
    console.error('Error updating API key:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// GET /admin/api-key/status - Check API key status
router.get('/api-key/status', (req, res) => {
  try {
    const status = geminiService.getApiKeyStatus();
    res.json(status);
  } catch (error) {
    console.error('Error checking API key status:', error);
    res.status(500).json({ error: error.message });
  }
});

// ============================================================================
// Dashboard Stats
// ============================================================================

// GET /admin/stats - Get dashboard statistics
router.get('/stats', (req, res) => {
  try {
    const imageCount = db.prepare('SELECT COUNT(*) as count FROM gallery_images').get();
    const feedbackCount = db.prepare('SELECT COUNT(*) as count FROM feedbacks').get();
    const aiKeyStatus = geminiService.getApiKeyStatus();

    res.json({
      total_images: imageCount.count,
      total_feedbacks: feedbackCount.count,
      api_key_configured: aiKeyStatus.configured
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

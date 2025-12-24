/**
 * Authentication Routes
 * Handles login, logout, and session checking
 */

const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const { db } = require('../config/database');

// POST /auth/login - Admin login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: '請輸入帳號和密碼'
      });
    }

    const user = db.prepare('SELECT * FROM admin_users WHERE username = ?').get(username);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: '帳號或密碼錯誤'
      });
    }

    const passwordMatch = await bcrypt.compare(password, user.password_hash);

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: '帳號或密碼錯誤'
      });
    }

    // Set session
    req.session.authenticated = true;
    req.session.userId = user.id;
    req.session.username = user.username;

    res.json({
      success: true,
      message: '登入成功',
      username: user.username
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: '伺服器錯誤'
    });
  }
});

// POST /auth/logout - Admin logout
router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      console.error('Logout error:', err);
      return res.status(500).json({
        success: false,
        message: '登出失敗'
      });
    }
    res.json({
      success: true,
      message: '登出成功'
    });
  });
});

// GET /auth/check - Check authentication status
router.get('/check', (req, res) => {
  res.json({
    authenticated: req.session && req.session.authenticated === true,
    username: req.session?.username || null
  });
});

module.exports = router;

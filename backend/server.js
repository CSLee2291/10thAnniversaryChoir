/**
 * Concert Memorial Website - Backend Server
 * 東吳校友弦誦合唱團 10週年音樂會紀念網站
 */

const express = require('express');
const session = require('express-session');
const helmet = require('helmet');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { initDatabase } = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize database on startup
initDatabase();

// ============================================================================
// Middleware Configuration
// ============================================================================

// Security headers
app.use(helmet({
  contentSecurityPolicy: false // Disable CSP to allow CDN resources (Tailwind, Lucide, etc.)
}));

// CORS configuration
app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? process.env.FRONTEND_URL
    : true,
  credentials: true
}));

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session configuration
app.use(session({
  secret: process.env.SESSION_SECRET || 'concert-secret-key-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: process.env.NODE_ENV === 'production', // HTTPS only in production
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
    sameSite: 'lax'
  }
}));

// Request logging (development only)
if (process.env.NODE_ENV !== 'production') {
  app.use((req, res, next) => {
    console.log(`${req.method} ${req.path}`);
    next();
  });
}

// ============================================================================
// Static Files
// ============================================================================

// Serve frontend static files
app.use(express.static(path.join(__dirname, '../frontend/public')));

// ============================================================================
// API Routes
// ============================================================================

app.use('/api', require('./routes/api'));
app.use('/auth', require('./routes/auth'));
app.use('/admin', require('./routes/admin'));

// ============================================================================
// Fallback Routes
// ============================================================================

// SPA fallback - serve index.html for all non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/public/index.html'));
});

// ============================================================================
// Error Handling
// ============================================================================

app.use((err, req, res, next) => {
  console.error('Server error:', err.stack);
  res.status(500).json({
    success: false,
    error: process.env.NODE_ENV === 'production'
      ? 'Internal Server Error'
      : err.message
  });
});

// ============================================================================
// Start Server
// ============================================================================

app.listen(PORT, () => {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║  🎵 東吳校友弦誦合唱團 10週年音樂會紀念網站                ║');
  console.log('║     Concert Memorial Website Server                       ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');
  console.log(`🚀 Server running on: http://localhost:${PORT}`);
  console.log(`📝 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔐 Admin login: http://localhost:${PORT}/login.html`);
  console.log('\n⚠️  Default admin credentials: admin / admin123');
  console.log('⚠️  IMPORTANT: Change the password after first login!\n');
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('\n🛑 SIGTERM signal received: closing HTTP server');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('\n🛑 SIGINT signal received: closing HTTP server');
  process.exit(0);
});

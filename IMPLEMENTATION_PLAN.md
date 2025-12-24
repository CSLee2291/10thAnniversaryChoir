# Implementation Plan: Static HTML to Frontend + Backend Architecture

## Overview
Convert the single-file static HTML concert memorial website into a client-server architecture with:
- **Frontend**: HTML/CSS/JavaScript (keeping existing design intact)
- **Backend**: Node.js + Express with SQLite database
- **Admin Panel**: Password-protected setup page for managing content
- **API Integration**: Server-side Gemini API handling with secure key management

## Technology Stack

### Frontend
- Pure HTML/CSS/JavaScript (no framework needed)
- Tailwind CSS (CDN)
- Lucide Icons (CDN)
- Google Fonts (Noto Serif TC, Noto Sans TC)
- Fetch API for backend communication

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: SQLite3 with `better-sqlite3` driver
- **Authentication**: Simple session-based password authentication using `express-session`
- **Security**:
  - `dotenv` for environment variables (API keys, admin password)
  - `helmet` for HTTP security headers
  - `cors` for cross-origin resource sharing
- **AI Integration**: Google Gemini API (server-side proxy)

### Project Structure
```
project-root/
├── backend/
│   ├── server.js              # Main Express server
│   ├── config/
│   │   └── database.js        # SQLite database initialization
│   ├── routes/
│   │   ├── api.js             # API routes (/api/*)
│   │   ├── admin.js           # Admin routes (/admin/*)
│   │   └── auth.js            # Authentication routes (/auth/*)
│   ├── services/
│   │   └── gemini.js          # Gemini API service wrapper
│   ├── middleware/
│   │   └── auth.js            # Authentication middleware
│   ├── database.sqlite        # SQLite database file
│   ├── package.json
│   └── .env                   # Environment variables (gitignored)
├── frontend/
│   ├── public/
│   │   ├── index.html         # Main concert page (refactored)
│   │   ├── admin.html         # Admin setup page
│   │   ├── login.html         # Admin login page
│   │   ├── css/
│   │   │   └── styles.css     # Extracted custom CSS from HTML
│   │   └── js/
│   │       ├── main.js        # Main page logic (refactored)
│   │       ├── admin.js       # Admin page logic
│   │       └── api-client.js  # API communication helper
└── README.md
```

---

## Database Schema

### Tables

#### 1. `config` table
Stores site-wide configuration.

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER PRIMARY KEY | Auto-increment ID |
| key | TEXT UNIQUE NOT NULL | Config key (e.g., 'site_title', 'concert_date') |
| value | TEXT | Config value |
| updated_at | DATETIME DEFAULT CURRENT_TIMESTAMP | Last update timestamp |

**Initial data**:
- `site_title`: "弦誦拾光 - 10週年音樂會紀念"
- `concert_name`: "東吳校友弦誦合唱團"
- `concert_date`: "2025.12.21"
- `concert_location`: "中山堂"
- `official_site`: "https://sites.google.com/alumni.scu.edu.tw/choir2"
- `hero_image_url`: "https://duk.tw/SGgdG1.jpg"
- `polish_image_url`: "https://duk.tw/SGgdG1.jpg"

#### 2. `gallery_images` table
Stores gallery photo information.

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER PRIMARY KEY | Auto-increment ID |
| url | TEXT NOT NULL | Image URL (external link) |
| alt_text | TEXT | Alt text for accessibility |
| caption | TEXT | Hover caption text |
| grid_col_span | INTEGER DEFAULT 1 | Tailwind col-span value (1-3) |
| grid_row_span | INTEGER DEFAULT 1 | Tailwind row-span value (1-2) |
| display_order | INTEGER DEFAULT 0 | Sort order in gallery |
| gradient_color | TEXT DEFAULT 'black' | Hover gradient color (black/rose/sky) |
| created_at | DATETIME DEFAULT CURRENT_TIMESTAMP | Creation timestamp |

**Initial data**: 7 images from current HTML

#### 3. `feedbacks` table
Stores audience feedback and comments.

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER PRIMARY KEY | Auto-increment ID |
| author | TEXT NOT NULL | Author name and role |
| content | TEXT NOT NULL | Feedback content |
| tag | TEXT NOT NULL | Category tag (e.g., '感動落淚', '專業點評') |
| is_highlight | INTEGER DEFAULT 0 | Boolean: 1 if highlighted, 0 if normal |
| is_long | INTEGER DEFAULT 0 | Boolean: 1 if spans 2 columns |
| is_ai_generated | INTEGER DEFAULT 0 | Boolean: 1 if AI-generated |
| display_order | INTEGER DEFAULT 0 | Sort order |
| created_at | DATETIME DEFAULT CURRENT_TIMESTAMP | Creation timestamp |

**Initial data**: 9 feedback entries from current HTML

#### 4. `admin_users` table
Stores admin credentials (simple password auth).

| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER PRIMARY KEY | Auto-increment ID |
| username | TEXT UNIQUE NOT NULL | Admin username (default: 'admin') |
| password_hash | TEXT NOT NULL | Bcrypt hashed password |
| created_at | DATETIME DEFAULT CURRENT_TIMESTAMP | Creation timestamp |

---

## API Endpoints Specification

### Public API Endpoints (No Auth Required)

#### `GET /api/config`
Get site configuration data.

**Response**:
```json
{
  "site_title": "弦誦拾光 - 10週年音樂會紀念",
  "concert_name": "東吳校友弦誦合唱團",
  "concert_date": "2025.12.21",
  "concert_location": "中山堂",
  "official_site": "https://sites.google.com/alumni.scu.edu.tw/choir2",
  "hero_image_url": "https://duk.tw/SGgdG1.jpg",
  "polish_image_url": "https://duk.tw/SGgdG1.jpg"
}
```

#### `GET /api/gallery`
Get all gallery images sorted by display order.

**Response**:
```json
{
  "images": [
    {
      "id": 1,
      "url": "https://duk.tw/ZMh0Sq.jpg",
      "alt_text": "Concert Highlight 1",
      "caption": "全團合唱的震撼",
      "grid_col_span": 2,
      "grid_row_span": 2,
      "gradient_color": "black"
    },
    // ... more images
  ]
}
```

#### `GET /api/feedbacks`
Get all approved feedbacks sorted by display order.

**Query params**:
- `limit` (optional): Maximum number of feedbacks to return

**Response**:
```json
{
  "feedbacks": [
    {
      "id": 1,
      "author": "黃豐志 (專屬車伕)",
      "content": "多年來身為車伕...",
      "tag": "深刻觀察",
      "is_highlight": 1,
      "is_long": 1,
      "is_ai_generated": 0,
      "created_at": "2025-12-23T10:00:00Z"
    },
    // ... more feedbacks
  ]
}
```

#### `POST /api/feedbacks/generate`
Generate AI feedback using Gemini API (server-side proxy).

**Request body**:
```json
{
  "keywords": "感動、指揮很棒、歌曲動聽"
}
```

**Response** (success):
```json
{
  "success": true,
  "feedback": {
    "author": "AI 靈感觀眾",
    "content": "這場音樂會讓我深深感動...",
    "tag": "AI 創作",
    "is_highlight": true,
    "is_ai_generated": true
  }
}
```

**Response** (error):
```json
{
  "success": false,
  "error": "API 連線錯誤: Invalid API key"
}
```

---

### Admin API Endpoints (Auth Required)

#### `POST /auth/login`
Admin login endpoint.

**Request body**:
```json
{
  "username": "admin",
  "password": "your_password"
}
```

**Response** (success):
```json
{
  "success": true,
  "message": "登入成功"
}
```

**Response** (error):
```json
{
  "success": false,
  "message": "帳號或密碼錯誤"
}
```

#### `POST /auth/logout`
Admin logout endpoint.

**Response**:
```json
{
  "success": true,
  "message": "登出成功"
}
```

#### `GET /auth/check`
Check if user is authenticated.

**Response**:
```json
{
  "authenticated": true
}
```

---

#### `POST /admin/config`
Update site configuration.

**Request body**:
```json
{
  "site_title": "新標題",
  "concert_date": "2025.12.21"
}
```

**Response**:
```json
{
  "success": true,
  "message": "設定已更新"
}
```

#### `POST /admin/gallery`
Add new gallery image.

**Request body**:
```json
{
  "url": "https://example.com/image.jpg",
  "alt_text": "New concert photo",
  "caption": "美好時刻",
  "grid_col_span": 1,
  "grid_row_span": 1,
  "gradient_color": "black"
}
```

**Response**:
```json
{
  "success": true,
  "image_id": 8,
  "message": "圖片已新增"
}
```

#### `PUT /admin/gallery/:id`
Update existing gallery image.

**Request body**: Same as POST

**Response**:
```json
{
  "success": true,
  "message": "圖片已更新"
}
```

#### `DELETE /admin/gallery/:id`
Delete gallery image.

**Response**:
```json
{
  "success": true,
  "message": "圖片已刪除"
}
```

#### `PUT /admin/gallery/reorder`
Reorder gallery images.

**Request body**:
```json
{
  "order": [3, 1, 5, 2, 4, 7, 6]  // Array of image IDs in desired order
}
```

**Response**:
```json
{
  "success": true,
  "message": "圖片順序已更新"
}
```

---

#### `POST /admin/feedbacks`
Add new feedback (manual or AI-generated).

**Request body**:
```json
{
  "author": "新觀眾",
  "content": "非常感動的演出...",
  "tag": "觀眾回饋",
  "is_highlight": 0,
  "is_long": 0,
  "is_ai_generated": 0
}
```

**Response**:
```json
{
  "success": true,
  "feedback_id": 10,
  "message": "回饋已新增"
}
```

#### `PUT /admin/feedbacks/:id`
Update existing feedback.

**Request body**: Same as POST

**Response**:
```json
{
  "success": true,
  "message": "回饋已更新"
}
```

#### `DELETE /admin/feedbacks/:id`
Delete feedback.

**Response**:
```json
{
  "success": true,
  "message": "回饋已刪除"
}
```

#### `PUT /admin/feedbacks/reorder`
Reorder feedbacks.

**Request body**:
```json
{
  "order": [1, 5, 3, 2, 4, 6, 7, 8, 9]
}
```

**Response**:
```json
{
  "success": true,
  "message": "回饋順序已更新"
}
```

---

#### `POST /admin/api-key`
Update Gemini API key.

**Request body**:
```json
{
  "api_key": "AIzaSy..."
}
```

**Response**:
```json
{
  "success": true,
  "message": "API Key 已更新"
}
```

#### `GET /admin/api-key/status`
Check if API key is configured.

**Response**:
```json
{
  "configured": true,
  "key_preview": "AIzaSy...****"  // Last 4 chars masked
}
```

---

## Frontend Implementation Details

### 1. Main Page (index.html)

**Changes from original**:
- Extract inline CSS to `css/styles.css` (keep structure identical)
- Extract JavaScript to `js/main.js` (refactor data handling)
- Remove hardcoded data arrays
- Add API calls to fetch data dynamically
- Keep all existing design, animations, and interactions

**File structure**:
```html
<!DOCTYPE html>
<html lang="zh-TW">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title id="page-title">Loading...</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/lucide@latest"></script>
    <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@300;500;700&family=Noto+Sans+TC:wght@300;400;500&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/css/styles.css">
</head>
<body>
    <!-- Same HTML structure as original -->
    <!-- Dynamic content will be injected via JavaScript -->

    <script src="/js/api-client.js"></script>
    <script src="/js/main.js"></script>
</body>
</html>
```

**Key changes in main.js**:

```javascript
// OLD (Static):
const feedbacks = [
  { author: "...", content: "...", tag: "..." },
  // ...
];

// NEW (Dynamic):
async function loadFeedbacks() {
  const data = await apiClient.get('/api/feedbacks');
  const feedbacks = data.feedbacks;
  renderFeedbacks(feedbacks);
}

// OLD (Direct Gemini API call):
const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {...});

// NEW (Backend proxy):
const response = await apiClient.post('/api/feedbacks/generate', { keywords });
```

**Data loading flow**:
1. Page load → Show loader
2. Parallel API calls:
   - `GET /api/config` → Update title, hero text, links
   - `GET /api/gallery` → Render gallery images
   - `GET /api/feedbacks` → Render feedback cards
3. Hide loader after all data loaded
4. Initialize animations (Intersection Observer)

---

### 2. Admin Login Page (login.html)

**Design**: Match the concert page aesthetic with dark theme and gold accents.

**Features**:
- Username + password form
- "Remember me" checkbox (optional)
- Error message display
- Redirect to admin.html on successful login

**Key elements**:
```html
<div class="min-h-screen bg-slate-900 flex items-center justify-center">
  <div class="max-w-md w-full bg-slate-800 p-8 rounded-2xl border border-amber-500/30">
    <div class="text-center mb-8">
      <i data-lucide="lock" class="text-amber-500 h-12 w-12 mx-auto mb-4"></i>
      <h1 class="text-2xl font-serif text-amber-50">管理後台登入</h1>
    </div>

    <form id="login-form">
      <div class="mb-4">
        <label class="block text-slate-300 text-sm mb-2">帳號</label>
        <input type="text" name="username" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-amber-500 focus:outline-none">
      </div>

      <div class="mb-6">
        <label class="block text-slate-300 text-sm mb-2">密碼</label>
        <input type="password" name="password" class="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-white focus:border-amber-500 focus:outline-none">
      </div>

      <div id="error-message" class="hidden text-red-400 text-sm mb-4"></div>

      <button type="submit" class="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-3 rounded-lg transition-all">
        登入
      </button>
    </form>

    <div class="mt-6 text-center">
      <a href="/" class="text-sm text-slate-400 hover:text-amber-400 transition-colors">
        返回音樂會頁面
      </a>
    </div>
  </div>
</div>
```

---

### 3. Admin Setup Page (admin.html)

**Design**: Maintain concert page design language with dashboard layout.

**Layout sections**:

1. **Top Navigation Bar**
   - Logo + "管理後台"
   - Logout button
   - Back to main site link

2. **Sidebar Menu** (tabs/sections)
   - 📊 概覽 (Overview)
   - ⚙️ 網站設定 (Site Config)
   - 🖼️ 相簿管理 (Gallery Management)
   - 💬 回饋管理 (Feedback Management)
   - 🔑 API 設定 (API Settings)

3. **Main Content Area** (tab content)

**Tab 1: Overview**
- Total feedbacks count
- Total gallery images count
- API key status (configured/not configured)
- Recent activity list

**Tab 2: Site Config**
Form with fields:
- Site title
- Concert name
- Concert date
- Concert location
- Official site URL
- Hero background image URL
- Polish section image URL

Save button → `POST /admin/config`

**Tab 3: Gallery Management**
- **Image list table**:
  - Columns: Preview thumbnail, URL, Caption, Grid Span (col×row), Actions (Edit/Delete)
  - Drag-to-reorder functionality
  - Add new image button

- **Add/Edit Image Modal**:
  - Image URL input
  - Alt text input
  - Caption input
  - Grid col span dropdown (1-3)
  - Grid row span dropdown (1-2)
  - Gradient color dropdown (black/rose/sky)
  - Preview section
  - Save/Cancel buttons

**Tab 4: Feedback Management**
- **Feedback list table**:
  - Columns: Author, Content preview, Tag, Highlight, Long, AI?, Actions (Edit/Delete)
  - Drag-to-reorder functionality
  - Add new feedback button

- **Add/Edit Feedback Modal**:
  - Author input
  - Content textarea (with character count)
  - Tag input
  - Highlight checkbox
  - Long (2-column span) checkbox
  - Save/Cancel buttons

**Tab 5: API Settings**
- **Gemini API Key section**:
  - Current status indicator (configured/not configured)
  - Masked key preview (if configured)
  - API key input field (password type)
  - Test API key button → Makes test call to verify
  - Save button → `POST /admin/api-key`

- **Security note**:
  > ⚠️ API Key 儲存於伺服器端，不會暴露給前端使用者

**Interactive features**:
- Sortable tables (drag-and-drop reordering)
- Modal dialogs for add/edit operations
- Toast notifications for success/error messages
- Confirmation dialogs for delete operations
- Real-time preview for image URLs

**UI Components** (reusable):
```html
<!-- Table Row Example -->
<tr class="border-b border-slate-700 hover:bg-slate-800/50 transition-colors">
  <td class="px-4 py-3">
    <img src="..." class="w-16 h-16 object-cover rounded-lg">
  </td>
  <td class="px-4 py-3 text-slate-300">Caption text</td>
  <td class="px-4 py-3">
    <span class="text-sm text-slate-400">2×1</span>
  </td>
  <td class="px-4 py-3">
    <button class="text-amber-400 hover:text-amber-300 mr-2">
      <i data-lucide="edit-2" class="h-4 w-4"></i>
    </button>
    <button class="text-red-400 hover:text-red-300">
      <i data-lucide="trash-2" class="h-4 w-4"></i>
    </button>
  </td>
</tr>
```

---

## Backend Implementation Details

### 1. Server Setup (backend/server.js)

**Core functionality**:
```javascript
const express = require('express');
const session = require('express-session');
const helmet = require('helmet');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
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
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../frontend/public')));

// API Routes
app.use('/api', require('./routes/api'));
app.use('/auth', require('./routes/auth'));
app.use('/admin', require('./routes/admin'));

// Fallback to index.html for client-side routing
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/public/index.html'));
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🎵 Concert Memorial Server running on http://localhost:${PORT}`);
});
```

**Environment variables (.env)**:
```env
# Server
PORT=3000
NODE_ENV=development

# Security
SESSION_SECRET=your-random-secret-key-here
ADMIN_PASSWORD_HASH=$2b$10$... (bcrypt hash)

# Gemini API
GEMINI_API_KEY=your-gemini-api-key-here
```

---

### 2. Database Initialization (backend/config/database.js)

**Setup script**:
```javascript
const Database = require('better-sqlite3');
const path = require('path');
const bcrypt = require('bcrypt');

const dbPath = path.join(__dirname, '../database.sqlite');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

function initDatabase() {
  // Create tables
  db.exec(`
    CREATE TABLE IF NOT EXISTS config (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      key TEXT UNIQUE NOT NULL,
      value TEXT,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS gallery_images (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      url TEXT NOT NULL,
      alt_text TEXT,
      caption TEXT,
      grid_col_span INTEGER DEFAULT 1,
      grid_row_span INTEGER DEFAULT 1,
      display_order INTEGER DEFAULT 0,
      gradient_color TEXT DEFAULT 'black',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS feedbacks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      author TEXT NOT NULL,
      content TEXT NOT NULL,
      tag TEXT NOT NULL,
      is_highlight INTEGER DEFAULT 0,
      is_long INTEGER DEFAULT 0,
      is_ai_generated INTEGER DEFAULT 0,
      display_order INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed initial data
  seedInitialData();

  console.log('✅ Database initialized successfully');
}

function seedInitialData() {
  // Check if data already exists
  const configCount = db.prepare('SELECT COUNT(*) as count FROM config').get();
  if (configCount.count > 0) {
    console.log('Database already seeded, skipping...');
    return;
  }

  // Insert config data
  const insertConfig = db.prepare('INSERT INTO config (key, value) VALUES (?, ?)');
  const configData = [
    ['site_title', '弦誦拾光 - 10週年音樂會紀念'],
    ['concert_name', '東吳校友弦誦合唱團'],
    ['concert_date', '2025.12.21'],
    ['concert_location', '中山堂'],
    ['official_site', 'https://sites.google.com/alumni.scu.edu.tw/choir2'],
    ['hero_image_url', 'https://duk.tw/SGgdG1.jpg'],
    ['polish_image_url', 'https://duk.tw/SGgdG1.jpg']
  ];
  configData.forEach(([key, value]) => insertConfig.run(key, value));

  // Insert gallery images (from original HTML)
  const insertImage = db.prepare(`
    INSERT INTO gallery_images (url, alt_text, caption, grid_col_span, grid_row_span, display_order, gradient_color)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  const images = [
    ['https://duk.tw/ZMh0Sq.jpg', 'Concert Highlight 1', '全團合唱的震撼', 2, 2, 1, 'black'],
    ['https://duk.tw/1KuH7i.jpg', 'Concert Highlight 2', '全團大合照', 1, 1, 2, 'black'],
    ['https://duk.tw/DkeWgr.jpg', 'Concert Highlight 3', '董事長風采', 1, 1, 3, 'black'],
    ['https://duk.tw/bkpkCD.jpg', 'Concert Highlight 4', '幕後人聲的對話', 1, 2, 4, 'black'],
    ['https://duk.tw/z9fWkh.jpg', 'Soprano Group', '溫柔婉約・女聲部', 1, 1, 5, 'rose'],
    ['https://duk.tw/hxPo4d.jpg', 'Male Group', '紳士風度・男聲部', 1, 1, 6, 'sky'],
    ['https://duk.tw/yJo8ip.jpg', 'Concert Highlight 5', '謝幕的榮耀', 3, 2, 7, 'black']
  ];
  images.forEach(img => insertImage.run(...img));

  // Insert feedbacks (from original HTML)
  const insertFeedback = db.prepare(`
    INSERT INTO feedbacks (author, content, tag, is_highlight, is_long, display_order)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const feedbacks = [
    ['黃豐志 (專屬車伕)', '多年來身為車伕，在車窗外聽著歌聲... 雲紅老師的一封信，似乎預警著弦誦瀕臨懸崖... 然，隨著上台時刻到來，凝結的空氣頓時化為『美聲』和『美景』。讓人似乎不僅看到水面上優游的天鵝，也看到水面下奮力划水的雙蹼。幕後舞台下的偽醜小鴨，已翩然成為美麗優雅的天鵝鳳凰。', '深刻觀察', 1, 1, 1],
    ['東吳校友', '東吳校友團結生，吳儂軟語好時日。弦歌起舞共歡快，誦曲喜慶同心樂。經典曲目一首又一首，台上台下都在享受音樂，我想這是藝術走入生活中最好的例子了！感謝戴淑姝 阿姨招待！', '校友回饋', 1, 0, 2],
    ['Anita Su', '真的超好聽的！有一首歌印象深刻《如果明天就是下一生》，我聽到都流下眼淚。', '感動落淚', 0, 0, 3],
    ['美花朋友', '恭喜妳們！今天的演出真是精彩極了！已經打破合唱團的窠臼。東吳真是人才濟濟，除了高素質的合唱人才、傑出的指揮家，還有舞王、舞后，氣氛活潑生動，太棒了！', '精彩極了', 0, 0, 4],
    ['朋友分享 (FB)', '拿到節目單後，發現歌單的曲目大部份都是熟悉的... 第一首我不熟悉的歌出現，跟著歌詞感受，不知不覺已淚流滿面... 今天總共19首歌，每一首歌都有新意，唱作俱佳！', '深度聆聽', 0, 1, 5],
    ['合唱團好友', '你們唱得真好，和聲很美，尤其尾音的和諧收束在廳堂裡繚繞。尾音結束得好，是指揮平素對團員的要求與各聲部音準的掌握。歌詞全用背的，指揮在你們最後的跳舞段，動作如同鏡子一般，體貼又溫馨。', '專業點評', 0, 0, 6],
    ['團員致謝', '因為我們有雲紅老師在台上時而輕柔，時而激動著在空氣揮動的那雙巧手，就這麼緊緊牽勾住大家的心，終能可與老師一起呼吸！謝謝雲紅老師對弦誦的苦心的雕琢。', '師生情誼', 0, 0, 7],
    ['妹妹分享 (FB)', '沒想到歌聲意外地動人：旋律優美、洗滌心靈；歌詞雋永、餘韻悠長。在這個冬至日度過了一段美好的時光，也感受到樂齡族活力十足、熱情滿滿的一面。', '洗滌心靈', 0, 0, 8],
    ['音樂朋友', '音樂朋友大半時候整體聲線表現穩定，各聲部融合帶出音樂性... 結束後我第一個感嘆就是，整場完全背譜，真是個壯舉！雲紅老師指導的成果確實非凡。', '專業肯定', 0, 0, 9]
  ];
  feedbacks.forEach(fb => insertFeedback.run(...fb));

  // Create default admin user (username: admin, password: admin123)
  const passwordHash = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)').run('admin', passwordHash);

  console.log('✅ Initial data seeded');
  console.log('⚠️  Default admin credentials: admin / admin123 (CHANGE THIS!)');
}

module.exports = { db, initDatabase };
```

---

## Implementation Order

### Phase 1: Backend Foundation
1. Create project structure and folders
2. Initialize `package.json` with dependencies
3. Set up database schema and seed data (`database.js`)
4. Create environment configuration (`.env` template)
5. Implement Express server (`server.js`)

### Phase 2: API Implementation
6. Implement public API routes (`routes/api.js`)
7. Implement authentication routes (`routes/auth.js`)
8. Implement admin routes (`routes/admin.js`)
9. Implement Gemini service (`services/gemini.js`)
10. Add authentication middleware (`middleware/auth.js`)

### Phase 3: Frontend Refactoring
11. Extract CSS from HTML to separate file (`css/styles.css`)
12. Create API client helper (`js/api-client.js`)
13. Refactor main page JavaScript (`js/main.js`)
14. Update main HTML to use dynamic data (`index.html`)

### Phase 4: Admin Interface
15. Create login page (`login.html` + `js/login.js`)
16. Create admin page structure (`admin.html`)
17. Implement admin page JavaScript (`js/admin.js`)
18. Add drag-and-drop reordering functionality
19. Add modal dialogs for add/edit operations

### Phase 5: Testing & Documentation
20. Test all API endpoints
21. Test admin CRUD operations
22. Test Gemini API integration
23. Create README with setup instructions
24. Document environment variables
25. Add deployment guide

---

## Package Dependencies

### Backend (`backend/package.json`)

```json
{
  "name": "concert-memorial-backend",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "init-db": "node -e \"require('./config/database').initDatabase()\""
  },
  "dependencies": {
    "express": "^4.18.2",
    "express-session": "^1.17.3",
    "better-sqlite3": "^9.2.2",
    "bcrypt": "^5.1.1",
    "dotenv": "^16.3.1",
    "helmet": "^7.1.0",
    "cors": "^2.8.5"
  },
  "devDependencies": {
    "nodemon": "^3.0.2"
  }
}
```

---

## Security Considerations

1. **API Key Protection**:
   - Store Gemini API key in `.env` file (never commit to git)
   - Backend proxies all Gemini API calls
   - Frontend never accesses API key directly

2. **Authentication**:
   - Password hashed with bcrypt (salt rounds: 10)
   - Session-based authentication with HTTP-only cookies
   - Session secret stored in environment variables
   - CSRF protection via same-site cookie policy

3. **Input Validation**:
   - Validate all user inputs on backend
   - Sanitize SQL inputs (prepared statements)
   - Rate limiting for AI generation endpoint (optional enhancement)

4. **Production Deployment**:
   - Use HTTPS in production (secure cookies)
   - Change default admin password immediately
   - Set strong `SESSION_SECRET`
   - Enable `helmet` security headers
   - Configure proper CORS origins

---

## Testing Plan

### Manual Testing Checklist

**Public Site**:
- [ ] Page loads with correct title and config
- [ ] Gallery images display in correct order
- [ ] Feedback cards render properly
- [ ] AI feedback generation works
- [ ] Smooth scroll navigation works
- [ ] Animations trigger on scroll
- [ ] Mobile responsive design

**Admin Login**:
- [ ] Login with correct credentials succeeds
- [ ] Login with wrong credentials fails
- [ ] Session persists on page reload
- [ ] Logout clears session

**Admin Panel**:
- [ ] Config update saves correctly
- [ ] Gallery image add/edit/delete works
- [ ] Gallery reordering saves
- [ ] Feedback add/edit/delete works
- [ ] Feedback reordering saves
- [ ] API key update works
- [ ] API key test validates correctly

---

## Deployment Instructions

### Development
```bash
# Backend
cd backend
npm install
npm run init-db
cp .env.example .env
# Edit .env with your values
npm run dev

# Server runs on http://localhost:3000
```

### Production (Example: Ubuntu/VPS)
```bash
# Install Node.js 18+
# Clone repository
cd backend
npm install --production

# Set up environment
cp .env.example .env
nano .env  # Configure production values

# Initialize database
npm run init-db

# Use PM2 for process management
npm install -g pm2
pm2 start server.js --name concert-memorial
pm2 save
pm2 startup

# Set up nginx reverse proxy (optional)
# Configure SSL with Let's Encrypt
```

---

## Future Enhancements (Out of Scope)

- Image upload functionality (currently external URLs only)
- Multi-language support (English/Chinese toggle)
- Email notifications for new feedbacks
- Analytics dashboard
- Export feedback to PDF/Excel
- Backup/restore database functionality
- Rate limiting for API endpoints
- CAPTCHA for AI generation endpoint

---

## Critical Files Summary

### Must Create/Modify

**Backend**:
- `backend/server.js` - Main server entry point
- `backend/config/database.js` - Database setup and seeding
- `backend/routes/api.js` - Public API routes
- `backend/routes/auth.js` - Authentication routes
- `backend/routes/admin.js` - Admin CRUD routes
- `backend/services/gemini.js` - Gemini API wrapper
- `backend/middleware/auth.js` - Auth middleware
- `backend/.env.example` - Environment template
- `backend/package.json` - Dependencies

**Frontend**:
- `frontend/public/index.html` - Main page (refactored from concert_memory.html)
- `frontend/public/login.html` - Admin login page (NEW)
- `frontend/public/admin.html` - Admin dashboard (NEW)
- `frontend/public/css/styles.css` - Extracted styles
- `frontend/public/js/main.js` - Main page logic (refactored)
- `frontend/public/js/admin.js` - Admin page logic (NEW)
- `frontend/public/js/login.js` - Login page logic (NEW)
- `frontend/public/js/api-client.js` - API helper (NEW)

**Documentation**:
- `README.md` - Setup and deployment guide
- `.gitignore` - Exclude `.env`, `node_modules`, `database.sqlite`

---

## Summary

This plan converts the static HTML memorial website into a modern client-server architecture while preserving the beautiful existing design. The backend uses Node.js + Express + SQLite for simplicity and ease of deployment, with password-protected admin features for content management. The Gemini API integration is moved server-side for security, and all content becomes dynamically manageable through the admin panel.

The implementation maintains the original design language throughout all pages (main site, login, admin), ensuring a cohesive user experience. The modular structure allows for easy maintenance and future enhancements.

# 弦誦拾光 - 10週年音樂會紀念網站

東吳校友弦誦合唱團 10 週年音樂會紀念網站 - 完整的前後端架構

## 🎵 專案概述

這是一個動態的音樂會紀念網站，提供：
- 美觀的相簿展示
- 觀眾回饋管理
- AI 智慧生成回饋功能 (Google Gemini)
- 完整的管理後台介面

## 🏗️ 技術架構

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: SQLite3 (better-sqlite3)
- **Authentication**: Session-based (express-session)
- **Security**: Helmet, CORS, bcrypt
- **AI Integration**: Google Gemini API

### Frontend
- **HTML/CSS/JavaScript** (Vanilla)
- **Tailwind CSS** (CDN)
- **Lucide Icons** (CDN)
- **Google Fonts**: Noto Serif TC, Noto Sans TC

## 📁 專案結構

```
合唱團10週年回饋網站/
├── backend/
│   ├── server.js                 # Express 伺服器
│   ├── config/
│   │   └── database.js           # SQLite 資料庫設定
│   ├── routes/
│   │   ├── api.js                # 公開 API 路由
│   │   ├── auth.js               # 認證路由
│   │   └── admin.js              # 管理員路由
│   ├── services/
│   │   └── gemini.js             # Gemini AI 服務
│   ├── middleware/
│   │   └── auth.js               # 認證中介軟體
│   ├── package.json
│   ├── .env.example              # 環境變數範本
│   └── .gitignore
├── frontend/
│   └── public/
│       ├── index.html            # 主頁面
│       ├── login.html            # 登入頁面
│       ├── admin.html            # 管理後台
│       ├── css/
│       │   └── styles.css        # 自訂樣式
│       └── js/
│           ├── api-client.js     # API 客戶端
│           ├── main.js           # 主頁面邏輯
│           ├── login.js          # 登入邏輯
│           └── admin.js          # 管理後台邏輯
├── concert_memory.html           # 原始靜態 HTML (參考)
├── CLAUDE.md                     # AI 助手專案說明
├── IMPLEMENTATION_PLAN.md        # 實作計畫
└── README.md                     # 本文件
```

## 🚀 快速開始

### 1. 安裝依賴

```bash
cd backend
npm install
```

### 2. 設定環境變數

複製 `.env.example` 並重新命名為 `.env`：

```bash
cp .env.example .env
```

編輯 `.env` 檔案：

```env
# 伺服器設定
PORT=3000
NODE_ENV=development

# 安全性設定
SESSION_SECRET=your-random-secret-key-here

# Gemini API (選用 - 可稍後在管理後台設定)
GEMINI_API_KEY=your-gemini-api-key-here
```

### 3. 初始化資料庫

```bash
npm run init-db
```

這會建立 SQLite 資料庫並填入初始資料（相簿圖片、回饋、預設管理員帳號）。

### 4. 啟動伺服器

**開發模式**（自動重啟）：
```bash
npm run dev
```

**正式模式**：
```bash
npm start
```

### 5. 訪問網站

- **主網站**: http://localhost:3000
- **管理後台**: http://localhost:3000/login.html
- **預設管理員帳號**: `admin` / `admin123`

⚠️ **重要**: 首次登入後請立即更改預設密碼！

## 🔑 功能說明

### 公開網站 (index.html)

1. **序曲** - 英雄區塊展示音樂會資訊
2. **磨礪** - 展示指揮的一封家書（幕後故事）
3. **綻放** - 動態相簿展示
4. **迴響** - 觀眾回饋展示 + AI 生成功能

### 管理後台 (admin.html)

登入後可管理：

1. **概覽** - 顯示統計資料（圖片數、回饋數、API 狀態）
2. **網站設定** - 更新網站標題、日期、地點等資訊
3. **相簿管理** - 新增/刪除相簿圖片
4. **回饋管理** - 新增/刪除觀眾回饋
5. **API 設定** - 設定 Google Gemini API Key

## 🤖 AI 功能設定

網站整合 Google Gemini AI 來生成觀眾回饋：

1. 前往 [Google AI Studio](https://aistudio.google.com/)
2. 申請 Gemini API Key
3. 在管理後台 → API 設定 中填入 API Key
4. 完成後，主網站的「迴響」區域即可使用 AI 生成功能

## 📊 資料庫結構

### 資料表

1. **config** - 網站設定（標題、日期、連結等）
2. **gallery_images** - 相簿圖片（URL、說明、排版設定）
3. **feedbacks** - 觀眾回饋（作者、內容、標籤）
4. **admin_users** - 管理員帳號（帳號、密碼雜湊）

## 🔒 安全性

- 密碼使用 bcrypt 加密（salt rounds: 10）
- Session-based 認證（HTTP-only cookies）
- Gemini API Key 存放於伺服器端，前端無法存取
- Helmet.js 提供 HTTP 安全標頭
- CORS 設定保護 API

## 🌐 部署指南

### 部署至 VPS (Ubuntu/Debian)

1. **安裝 Node.js 18+**:
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

2. **複製專案並安裝依賴**:
```bash
cd backend
npm install --production
```

3. **設定環境變數**:
```bash
cp .env.example .env
nano .env  # 填入正式環境設定
```

4. **初始化資料庫**:
```bash
npm run init-db
```

5. **使用 PM2 管理程序**:
```bash
npm install -g pm2
pm2 start server.js --name concert-memorial
pm2 save
pm2 startup  # 設定開機自動啟動
```

6. **設定 Nginx 反向代理** (選用):
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

7. **設定 SSL** (Let's Encrypt):
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## 🛠️ 開發指令

```bash
# 開發模式（自動重啟）
npm run dev

# 正式模式
npm start

# 重新初始化資料庫（會清除所有資料！）
npm run init-db
```

## 📝 API 端點

### 公開 API

- `GET /api/config` - 取得網站設定
- `GET /api/gallery` - 取得相簿圖片
- `GET /api/feedbacks` - 取得回饋列表
- `POST /api/feedbacks/generate` - AI 生成回饋

### 管理 API (需認證)

- `POST /admin/config` - 更新網站設定
- `POST /admin/gallery` - 新增圖片
- `DELETE /admin/gallery/:id` - 刪除圖片
- `POST /admin/feedbacks` - 新增回饋
- `DELETE /admin/feedbacks/:id` - 刪除回饋
- `POST /admin/api-key` - 設定 API Key
- `GET /admin/stats` - 取得統計資料

### 認證 API

- `POST /auth/login` - 登入
- `POST /auth/logout` - 登出
- `GET /auth/check` - 檢查登入狀態

## ⚠️ 注意事項

1. **備份資料庫**: `database.sqlite` 檔案包含所有資料，請定期備份
2. **API Key 安全**: 不要將 `.env` 檔案提交到 Git
3. **預設密碼**: 記得修改預設管理員密碼 `admin123`
4. **圖片儲存**: 目前圖片僅存 URL（外部連結），不提供上傳功能

## 🔧 故障排除

### 資料庫錯誤

```bash
# 刪除現有資料庫並重新初始化
rm backend/database.sqlite
cd backend
npm run init-db
```

### Port 被佔用

修改 `.env` 檔案中的 `PORT` 設定：
```env
PORT=3001
```

### API Key 無效

1. 確認在 [Google AI Studio](https://aistudio.google.com/) 申請的 Key 有效
2. 在管理後台重新輸入 API Key
3. 檢查伺服器終端機是否有錯誤訊息

## 📄 授權

本專案僅供東吳校友弦誦合唱團使用。

## 🙏 鳴謝

- 陳雲紅指揮
- 王宏琳伴奏
- 所有團員
- 每一位到場的聽眾

---

**建立日期**: 2025-12-24
**版本**: 1.0.0
**維護者**: 東吳校友弦誦合唱團

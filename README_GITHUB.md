# 🎵 弦誦拾光 - 10週年音樂會紀念網站

<div align="center">

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)

**東吳校友弦誦合唱團 10 週年音樂會 - 動態紀念網站**

[功能特色](#-功能特色) • [快速開始](#-快速開始) • [技術架構](#-技術架構) • [部署指南](#-部署指南) • [貢獻](#-貢獻)

</div>

---

## 📖 專案簡介

這是一個為東吳校友弦誦合唱團 10 週年音樂會打造的動態紀念網站，採用前後端分離架構，提供完整的內容管理系統和 AI 智慧生成功能。

### ✨ 功能特色

- 🎨 **精美設計** - 響應式設計，支援各種裝置
- 🖼️ **動態相簿** - 可自由管理的相片展示系統
- 💬 **觀眾回饋** - 收集並展示音樂會觀眾回饋
- 🤖 **AI 智慧生成** - 整合 Google Gemini，智慧生成觀眾留言
- 🔐 **安全管理** - 密碼保護的後台管理系統
- 📊 **內容管理** - 完整的 CRUD 操作介面

## 🖼️ 專案截圖

<details>
<summary>點擊查看截圖</summary>

### 主頁面
<!-- 在此放置主頁面截圖 -->

### 管理後台
<!-- 在此放置管理後台截圖 -->

</details>

## 🚀 快速開始

### 前置需求

- [Node.js](https://nodejs.org/) >= 18.0.0
- npm 或 yarn

### 安裝步驟

1. **Clone 專案**
   ```bash
   git clone https://github.com/your-username/concert-memorial.git
   cd concert-memorial
   ```

2. **安裝依賴**
   ```bash
   cd backend
   npm install
   ```

3. **設定環境變數**
   ```bash
   cp .env.example .env
   ```

   編輯 `.env` 檔案：
   ```env
   PORT=3000
   NODE_ENV=development
   SESSION_SECRET=your-random-secret-key
   GEMINI_API_KEY=your-gemini-api-key  # 選用
   ```

4. **初始化資料庫**
   ```bash
   npm run init-db
   ```

5. **啟動伺服器**
   ```bash
   # 開發模式（自動重啟）
   npm run dev

   # 或正式模式
   npm start
   ```

6. **訪問網站**
   - 主網站: http://localhost:3000
   - 管理後台: http://localhost:3000/login.html
   - 預設帳密: `admin` / `admin123`

> ⚠️ **重要**: 首次登入後請立即修改預設密碼！

## 🏗️ 技術架構

### 後端技術棧

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: SQLite3 (better-sqlite3)
- **Authentication**: express-session
- **Security**: Helmet, CORS, bcrypt
- **AI**: Google Gemini API

### 前端技術棧

- **HTML5 / CSS3 / JavaScript** (Vanilla)
- **Styling**: Tailwind CSS (CDN)
- **Icons**: Lucide Icons (CDN)
- **Fonts**: Google Fonts (Noto Serif TC, Noto Sans TC)

### 專案結構

```
concert-memorial/
├── backend/                 # 後端程式碼
│   ├── server.js           # Express 伺服器
│   ├── config/             # 資料庫設定
│   ├── routes/             # API 路由
│   ├── services/           # 業務邏輯
│   ├── middleware/         # 中介軟體
│   └── package.json
├── frontend/               # 前端程式碼
│   └── public/
│       ├── index.html      # 主頁面
│       ├── admin.html      # 管理後台
│       ├── login.html      # 登入頁面
│       ├── css/            # 樣式表
│       └── js/             # JavaScript
├── docs/                   # 文件
└── README.md
```

## 📚 API 文件

<details>
<summary>公開 API 端點</summary>

| 端點 | 方法 | 描述 |
|------|------|------|
| `/api/config` | GET | 取得網站設定 |
| `/api/gallery` | GET | 取得相簿圖片 |
| `/api/feedbacks` | GET | 取得觀眾回饋 |
| `/api/feedbacks/generate` | POST | AI 生成回饋 |

</details>

<details>
<summary>管理 API 端點（需認證）</summary>

| 端點 | 方法 | 描述 |
|------|------|------|
| `/admin/config` | POST | 更新網站設定 |
| `/admin/gallery` | POST | 新增圖片 |
| `/admin/gallery/:id` | DELETE | 刪除圖片 |
| `/admin/feedbacks` | POST | 新增回饋 |
| `/admin/feedbacks/:id` | DELETE | 刪除回饋 |
| `/admin/api-key` | POST | 設定 API Key |
| `/admin/stats` | GET | 取得統計資料 |

</details>

## 🤖 AI 功能設定

1. 前往 [Google AI Studio](https://aistudio.google.com/)
2. 申請 Gemini API Key
3. 方式一：在 `.env` 檔案中設定 `GEMINI_API_KEY`
4. 方式二：在管理後台 → API 設定中填入

## 🚢 部署指南

### 使用 PM2 部署

```bash
# 安裝 PM2
npm install -g pm2

# 啟動應用
cd backend
pm2 start server.js --name concert-memorial

# 儲存設定
pm2 save

# 設定開機自動啟動
pm2 startup
```

### 使用 Docker 部署

```dockerfile
# Dockerfile 範例
FROM node:18-alpine
WORKDIR /app
COPY backend/package*.json ./
RUN npm install --production
COPY backend/ ./
COPY frontend/ ../frontend/
EXPOSE 3000
CMD ["node", "server.js"]
```

```bash
# 建置並執行
docker build -t concert-memorial .
docker run -p 3000:3000 -v $(pwd)/data:/app/data concert-memorial
```

詳細部署說明請參閱 [部署文件](./docs/DEPLOYMENT.md)

## 🔒 安全性

- ✅ 密碼使用 bcrypt 加密
- ✅ Session-based 認證
- ✅ HTTP 安全標頭 (Helmet)
- ✅ CORS 保護
- ✅ API Key 伺服器端管理
- ✅ SQL Injection 防護 (參數化查詢)

## 🧪 測試

```bash
# 執行測試（待實作）
npm test

# 執行 linter
npm run lint
```

## 📝 更新日誌

### v1.0.0 (2025-12-24)
- ✨ 初始版本發布
- ✨ 完整前後端架構
- ✨ AI 智慧生成功能
- ✨ 管理後台系統
- 🐛 修正回饋卡片邊框顯示
- 🐛 AI 生成內容自動儲存到資料庫

## 🤝 貢獻

歡迎貢獻！請閱讀 [貢獻指南](CONTRIBUTING.md) 了解如何開始。

### 貢獻者

<!-- 自動生成貢獻者列表 -->
<a href="https://github.com/your-username/concert-memorial/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=your-username/concert-memorial" />
</a>

## 📄 授權

本專案採用 MIT 授權 - 詳見 [LICENSE](LICENSE) 檔案

## 🙏 鳴謝

- 陳雲紅指揮
- 王宏琳伴奏
- 東吳校友弦誦合唱團全體團員
- 所有到場的聽眾

## 📧 聯絡方式

- **專案維護者**: [您的名字]
- **Email**: [您的Email]
- **網站**: [合唱團官網](https://sites.google.com/alumni.scu.edu.tw/choir2)
- **Issues**: [GitHub Issues](https://github.com/your-username/concert-memorial/issues)

---

<div align="center">

**用音樂與科技，紀錄美好時光 🎵**

Made with ❤️ by 東吳校友弦誦合唱團

</div>

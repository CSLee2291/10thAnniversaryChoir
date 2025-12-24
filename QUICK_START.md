# 🚀 快速啟動指南

完整的專案已經實作完成！按照以下步驟即可啟動網站。

## ✅ 已完成的功能

### 後端 (Backend)
- ✅ Express.js 伺服器
- ✅ SQLite 資料庫 (含初始資料)
- ✅ REST API 端點
- ✅ Session 認證系統
- ✅ Gemini AI 整合
- ✅ 管理員權限控制

### 前端 (Frontend)
- ✅ 主網站頁面 (index.html)
- ✅ 管理員登入頁面 (login.html)
- ✅ 管理後台介面 (admin.html)
- ✅ 響應式設計 (支援手機/平板/桌面)
- ✅ AI 生成回饋功能

## 📋 啟動步驟

### 1. 安裝 Node.js

如果尚未安裝 Node.js，請至 https://nodejs.org/ 下載並安裝 (建議 v18 以上版本)

### 2. 安裝專案依賴

開啟終端機 (或命令提示字元)，進入專案目錄：

```bash
cd backend
npm install
```

### 3. 設定環境變數

複製 `.env.example` 為 `.env`：

**Windows:**
```cmd
copy .env.example .env
```

**Mac/Linux:**
```bash
cp .env.example .env
```

編輯 `.env` 檔案（可以先使用預設值，稍後再改）：

```env
PORT=3000
NODE_ENV=development
SESSION_SECRET=my-secret-key-2025
GEMINI_API_KEY=
```

> 💡 **提示**: GEMINI_API_KEY 可以留空，稍後在管理後台設定

### 4. 初始化資料庫

```bash
npm run init-db
```

你會看到：
```
🎵 Initializing database...
🌱 Seeding initial data...
✅ Initial data seeded
⚠️  Default admin credentials: admin / admin123
✅ Database initialized successfully
```

### 5. 啟動伺服器

**開發模式** (推薦，支援自動重啟)：
```bash
npm run dev
```

**正式模式**：
```bash
npm start
```

成功啟動後會看到：
```
╔════════════════════════════════════════════════════════════╗
║  🎵 東吳校友弦誦合唱團 10週年音樂會紀念網站                ║
║     Concert Memorial Website Server                       ║
╚════════════════════════════════════════════════════════════╝

🚀 Server running on: http://localhost:3000
📝 Environment: development
🔐 Admin login: http://localhost:3000/login.html

⚠️  Default admin credentials: admin / admin123
⚠️  IMPORTANT: Change the password after first login!
```

### 6. 開啟瀏覽器訪問

#### 🌐 主網站
打開瀏覽器訪問: http://localhost:3000

你會看到完整的音樂會紀念網站，包含：
- 序曲 (Hero Section)
- 磨礪 (幕後故事)
- 綻放 (相簿)
- 迴響 (觀眾回饋 + AI 生成)

#### 🔐 管理後台
訪問: http://localhost:3000/login.html

預設帳號密碼：
- **帳號**: `admin`
- **密碼**: `admin123`

登入後可以：
- 查看統計資料
- 修改網站設定
- 管理相簿圖片
- 管理觀眾回饋
- 設定 Gemini API Key

## 🤖 啟用 AI 功能 (選用)

如果要使用 AI 生成觀眾回饋功能：

1. 前往 https://aistudio.google.com/
2. 登入 Google 帳號
3. 建立 API Key
4. 進入管理後台 → API 設定
5. 貼上 API Key 並儲存

完成後，主網站的「迴響」區域就可以使用 AI 生成功能！

## 📱 測試功能

### 測試主網站
1. ✅ 檢查頁面是否正常載入
2. ✅ 測試平滑捲動導航
3. ✅ 檢查相簿圖片是否顯示
4. ✅ 查看觀眾回饋卡片
5. ✅ (選用) 測試 AI 生成回饋

### 測試管理後台
1. ✅ 登入系統
2. ✅ 查看概覽統計
3. ✅ 修改網站設定
4. ✅ 新增/刪除相簿圖片
5. ✅ 新增/刪除觀眾回饋
6. ✅ 設定 API Key
7. ✅ 登出系統

## 🔧 常見問題

### Q: Port 3000 已被占用怎麼辦？

修改 `.env` 檔案中的 PORT：
```env
PORT=3001
```

### Q: 如何重置資料庫？

```bash
cd backend
rm database.sqlite
npm run init-db
```

### Q: 忘記管理員密碼怎麼辦？

重新初始化資料庫（會重置為 admin/admin123）

### Q: AI 功能不工作？

1. 確認已在管理後台設定 API Key
2. 檢查 API Key 是否有效
3. 查看瀏覽器 Console 或伺服器終端機的錯誤訊息

## 📚 更多資訊

- 完整文件：請參閱 [README.md](README.md)
- 實作計畫：請參閱 [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md)
- 專案說明：請參閱 [CLAUDE.md](CLAUDE.md)
- 進度追蹤：請參閱 [PROGRESS.md](PROGRESS.md)

## 🎉 完成！

恭喜！你的音樂會紀念網站已經成功啟動！

如有任何問題，請檢查：
1. Node.js 版本是否 >= 18
2. 是否正確執行 `npm install`
3. 資料庫是否正確初始化
4. 伺服器終端機的錯誤訊息

---

**建立日期**: 2025-12-24
**版本**: 1.0.0

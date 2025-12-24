# 貢獻指南 (Contributing Guide)

感謝您對東吳校友弦誦合唱團 10 週年音樂會紀念網站的關注！

## 如何貢獻

### 回報問題 (Bug Reports)

如果您發現任何問題，請：

1. 在 GitHub Issues 中搜尋是否已有相同問題
2. 如果沒有，請建立新的 Issue，包含：
   - 問題的詳細描述
   - 重現步驟
   - 預期行為 vs 實際行為
   - 螢幕截圖（如適用）
   - 您的環境資訊（OS、Node.js 版本等）

### 功能建議 (Feature Requests)

歡迎提出新功能建議：

1. 在 Issues 中描述您的想法
2. 說明為什麼這個功能有用
3. 如果可能，提供設計草圖或範例

### Pull Requests

1. Fork 此專案
2. 建立您的功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交您的變更 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 開啟 Pull Request

#### Pull Request 指南

- 保持程式碼風格一致
- 確保所有測試通過
- 更新相關文件
- 提供清晰的 PR 描述

## 開發環境設定

```bash
# 複製專案
git clone https://github.com/your-username/concert-memorial.git
cd concert-memorial

# 安裝依賴
cd backend
npm install

# 設定環境變數
cp .env.example .env
# 編輯 .env 填入必要資訊

# 初始化資料庫
npm run init-db

# 啟動開發伺服器
npm run dev
```

## 程式碼規範

- 使用 2 空格縮排
- 變數和函數使用 camelCase
- 類別使用 PascalCase
- 常數使用 UPPER_SNAKE_CASE
- 檔案名稱使用 kebab-case

## 提交訊息規範

使用清晰的提交訊息：

```
feat: 新增功能
fix: 修復錯誤
docs: 文件更新
style: 格式調整（不影響程式碼運作）
refactor: 重構
test: 新增測試
chore: 雜項（建置、套件管理等）
```

範例：
```
feat: 新增 AI 回饋自動儲存功能
fix: 修正回饋卡片邊框顯示問題
docs: 更新 README 部署說明
```

## 行為準則

- 尊重所有貢獻者
- 保持友善和專業
- 建設性地提供回饋
- 接受不同的觀點和經驗

## 聯絡方式

如有任何問題，請透過以下方式聯絡：
- GitHub Issues
- Email: [Your Email]

感謝您的貢獻！🎵

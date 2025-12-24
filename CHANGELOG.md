# 更新日誌 (Changelog)

本文件記錄所有重要的專案變更。

格式基於 [Keep a Changelog](https://keepachangelog.com/zh-TW/1.0.0/)，
版本號遵循 [Semantic Versioning](https://semver.org/lang/zh-TW/)。

## [Unreleased]

### 計劃中
- [ ] 單元測試
- [ ] E2E 測試
- [ ] Docker 部署檔案
- [ ] CI/CD 設定
- [ ] 圖片上傳功能
- [ ] 多語言支援

## [1.0.0] - 2025-12-24

### Added
- ✨ 完整的前後端架構
  - Node.js + Express 後端伺服器
  - SQLite 資料庫
  - RESTful API 設計
- ✨ 主網站功能
  - 響應式設計
  - 動態相簿展示
  - 觀眾回饋展示
  - 平滑捲動動畫
- ✨ AI 智慧生成功能
  - 整合 Google Gemini API
  - 關鍵字生成觀眾回饋
  - 自動儲存到資料庫
- ✨ 管理後台系統
  - 登入認證機制
  - 網站設定管理
  - 相簿管理 (新增/刪除)
  - 回饋管理 (新增/刪除)
  - API Key 管理
  - 統計資料顯示
- 📝 完整文件
  - README.md
  - QUICK_START.md
  - IMPLEMENTATION_PLAN.md
  - CLAUDE.md
  - API 文件
- 🔒 安全性功能
  - Session-based 認證
  - bcrypt 密碼加密
  - Helmet 安全標頭
  - CORS 保護
  - API Key 伺服器端管理

### Changed
- 🎨 所有回饋卡片統一使用金黃色細邊框
- ♻️ 重構前端 JavaScript 為模組化架構
- ♻️ 分離 CSS 到獨立檔案

### Fixed
- 🐛 修正回饋卡片邊框顯示不一致問題
- 🐛 修正 AI 生成回饋未儲存到資料庫的問題
- 🐛 修正平滑捲動在 iframe 中無法正常運作

### Security
- 🔐 新增 bcrypt 密碼加密 (salt rounds: 10)
- 🔐 新增 Helmet 安全標頭
- 🔐 新增 CORS 設定
- 🔐 新增 SQL Injection 防護

## [0.1.0] - 2025-12-23

### Added
- 🎉 專案初始化
- 📄 靜態 HTML 版本 (concert_memory.html)
- 🎨 基礎設計和樣式

---

## 版本類型說明

- **Added**: 新增功能
- **Changed**: 既有功能的變更
- **Deprecated**: 即將移除的功能
- **Removed**: 已移除的功能
- **Fixed**: 錯誤修正
- **Security**: 安全性相關修正

## 圖示說明

- ✨ 新功能
- 🐛 錯誤修正
- 🔒 安全性
- 📝 文件
- ♻️ 重構
- 🎨 UI/樣式
- ⚡️ 效能改善
- 🔧 設定
- 🚀 部署
- 🧪 測試

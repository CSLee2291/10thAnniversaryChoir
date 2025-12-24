# GitHub 上傳檢查清單

在上傳到 GitHub 之前，請確認以下事項：

## ✅ 文件準備

- [x] README.md - 專案說明文件
- [x] README_GITHUB.md - GitHub 精簡版說明
- [x] LICENSE - MIT 授權
- [x] .gitignore - Git 忽略檔案清單
- [x] CONTRIBUTING.md - 貢獻指南
- [x] SECURITY.md - 安全政策
- [x] CHANGELOG.md - 更新日誌
- [x] GIT_GUIDE.md - Git 使用指南
- [x] QUICK_START.md - 快速開始指南

## ✅ GitHub 範本

- [x] .github/ISSUE_TEMPLATE/bug_report.md - Bug 回報範本
- [x] .github/ISSUE_TEMPLATE/feature_request.md - 功能建議範本
- [x] .github/pull_request_template.md - PR 範本
- [x] .github/workflows/node-ci.yml - CI/CD 設定

## ✅ 安全性檢查

### 敏感資訊
- [ ] 確認 `.env` 檔案已被 .gitignore 忽略
- [ ] 確認 `backend/.env` 不會被上傳
- [ ] 確認 `database.sqlite` 不會被上傳
- [ ] 確認 `node_modules/` 不會被上傳
- [ ] 移除所有真實的 API Keys
- [ ] 移除所有真實的密碼

### 檔案檢查
```bash
# 執行此指令檢查會被上傳的檔案
git status

# 檢查被忽略的檔案
git status --ignored
```

**必須確認以下檔案不在上傳清單中**：
- ❌ `.env`
- ❌ `backend/.env`
- ❌ `*.sqlite`
- ❌ `database.sqlite`
- ❌ `node_modules/`
- ❌ `package-lock.json` (可選)

## ✅ 程式碼檢查

- [ ] 移除所有 console.log() 除錯訊息（保留必要的）
- [ ] 移除所有註解掉的程式碼
- [ ] 確認沒有硬編碼的敏感資訊
- [ ] 確認所有檔案都有適當的註解
- [ ] 確認程式碼格式一致

## ✅ 文件更新

- [ ] 更新 README.md 中的 GitHub URL
- [ ] 更新 package.json 的 repository 欄位
- [ ] 檢查所有文件中的連結是否正確
- [ ] 更新螢幕截圖（如有）
- [ ] 確認安裝步驟正確

## ✅ 專案資訊

需要替換的佔位符：

1. **README_GITHUB.md**:
   - `YOUR_USERNAME` → 您的 GitHub 使用者名稱
   - `YOUR_REPO_NAME` → 您的倉庫名稱
   - 更新截圖連結
   - 更新 Email 和聯絡資訊

2. **package.json**:
   ```json
   {
     "repository": {
       "type": "git",
       "url": "https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git"
     },
     "bugs": {
       "url": "https://github.com/YOUR_USERNAME/YOUR_REPO_NAME/issues"
     }
   }
   ```

3. **SECURITY.md**:
   - 更新安全聯絡 Email

4. **CONTRIBUTING.md**:
   - 更新 Email 和聯絡方式

## 📋 上傳步驟

### 方法一：使用初始化腳本（推薦）

**Windows**:
```cmd
init-git.bat
```

**Mac/Linux**:
```bash
chmod +x init-git.sh
./init-git.sh
```

### 方法二：手動執行

1. **初始化 Git**:
   ```bash
   git init
   git config user.name "Your Name"
   git config user.email "your.email@example.com"
   ```

2. **添加檔案**:
   ```bash
   git add .
   ```

3. **檢查暫存檔案**:
   ```bash
   git status
   ```
   確認沒有敏感檔案在清單中！

4. **提交**:
   ```bash
   git commit -m "🎉 Initial commit: Concert memorial website v1.0.0"
   ```

5. **設定分支**:
   ```bash
   git branch -M main
   ```

6. **在 GitHub 建立 Repository**:
   - 前往 https://github.com/new
   - Repository name: `concert-memorial`（或您喜歡的名稱）
   - Description: `東吳校友弦誦合唱團 10 週年音樂會紀念網站`
   - Public 或 Private
   - **不要**勾選 "Initialize with README"

7. **連結遠端**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   ```

8. **推送**:
   ```bash
   git push -u origin main
   ```

## 🎯 GitHub 設定建議

### Repository Settings

1. **About** (右側欄位):
   - 添加描述
   - 添加網站 URL（如已部署）
   - 添加 Topics: `nodejs`, `express`, `sqlite`, `choir`, `concert`, `memorial`

2. **Options**:
   - ✅ Issues
   - ✅ Projects
   - ✅ Preserve this repository
   - ✅ Sponsorships (如適用)

3. **Branches**:
   - 設定 `main` 為預設分支
   - 啟用 branch protection rules:
     - ✅ Require pull request reviews before merging
     - ✅ Require status checks to pass

4. **GitHub Pages** (可選):
   - 如要發布靜態文件
   - Source: gh-pages branch

### 建議的 Topics

在 GitHub Repository 頁面添加以下 topics：

```
nodejs express sqlite concert memorial
choir taiwan soochow ai gemini tailwindcss
web-application cms content-management
```

## 📸 截圖準備

建議準備以下截圖：

1. **主頁面**:
   - Hero 區域
   - 相簿展示
   - 回饋卡片

2. **管理後台**:
   - 登入頁面
   - 儀表板
   - 內容管理介面

3. **功能展示**:
   - AI 生成功能
   - 響應式設計（手機版）

上傳到 GitHub 後，在 README.md 中添加：
```markdown
![主頁面](https://user-images.githubusercontent.com/YOUR_USER_ID/screenshot1.png)
```

## ✅ 上傳後檢查

- [ ] GitHub 頁面可正常訪問
- [ ] README 正確顯示
- [ ] LICENSE 檔案可見
- [ ] .gitignore 正常運作
- [ ] 所有連結正常
- [ ] 沒有敏感資訊外洩
- [ ] Issues 和 PR 範本正常

## 🚀 後續步驟

1. **啟用 GitHub Actions** (如已設定 CI/CD)
2. **添加 Repository Secrets**:
   - Settings → Secrets → Actions
   - 添加必要的環境變數
3. **建立第一個 Release**:
   - Releases → Create a new release
   - Tag version: v1.0.0
4. **添加 README badges**
5. **設定 GitHub Pages**（如需要）
6. **邀請協作者**（如有）

## 📚 參考資料

- [GIT_GUIDE.md](GIT_GUIDE.md) - 詳細 Git 使用指南
- [CONTRIBUTING.md](CONTRIBUTING.md) - 貢獻指南
- [SECURITY.md](SECURITY.md) - 安全政策

---

✅ 檢查完成後，即可安心上傳到 GitHub！

最後更新: 2025-12-24

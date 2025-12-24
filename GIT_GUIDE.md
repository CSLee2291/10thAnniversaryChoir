# Git 使用指南

## 初次上傳到 GitHub

### 1. 在本地初始化 Git 倉庫

```bash
# 進入專案目錄
cd "C:\Users\cs.lee.ADVANTECH\Documents\合唱團\10週年回饋網站"

# 初始化 Git
git init

# 設定使用者資訊（如果尚未設定）
git config user.name "Your Name"
git config user.email "your.email@example.com"
```

### 2. 在 GitHub 建立新的 Repository

1. 登入 [GitHub](https://github.com)
2. 點擊右上角的 `+` → `New repository`
3. 填寫資訊：
   - **Repository name**: `concert-memorial` (或您喜歡的名稱)
   - **Description**: `東吳校友弦誦合唱團 10 週年音樂會紀念網站`
   - **Public** 或 **Private**: 根據需求選擇
   - **不要**勾選 "Initialize this repository with a README"
4. 點擊 `Create repository`

### 3. 連結本地倉庫到 GitHub

```bash
# 添加所有檔案到暫存區
git add .

# 提交變更
git commit -m "🎉 Initial commit: Concert memorial website v1.0.0"

# 設定預設分支名稱為 main
git branch -M main

# 連結遠端倉庫（替換 YOUR_USERNAME 和 YOUR_REPO_NAME）
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 推送到 GitHub
git push -u origin main
```

## 常用 Git 指令

### 查看狀態

```bash
# 查看檔案狀態
git status

# 查看變更內容
git diff

# 查看提交歷史
git log --oneline
```

### 提交變更

```bash
# 添加特定檔案
git add filename.js

# 添加所有變更
git add .

# 提交變更
git commit -m "feat: 新增功能描述"

# 推送到 GitHub
git push
```

### 分支管理

```bash
# 建立新分支
git checkout -b feature/new-feature

# 切換分支
git checkout main

# 合併分支
git merge feature/new-feature

# 刪除分支
git branch -d feature/new-feature

# 推送分支到遠端
git push origin feature/new-feature
```

### 同步更新

```bash
# 拉取最新變更
git pull

# 只抓取不合併
git fetch
```

### 撤銷變更

```bash
# 撤銷未暫存的變更
git checkout -- filename.js

# 撤銷已暫存的變更
git reset HEAD filename.js

# 撤銷上一次提交（保留變更）
git reset --soft HEAD~1

# 撤銷上一次提交（刪除變更）
git reset --hard HEAD~1
```

## 提交訊息規範

使用 [Conventional Commits](https://www.conventionalcommits.org/zh-hant/v1.0.0/) 格式：

```
<type>(<scope>): <subject>

<body>

<footer>
```

### 常用 Type

- `feat`: 新增功能
- `fix`: 修復錯誤
- `docs`: 文件更新
- `style`: 格式調整（不影響程式碼運作）
- `refactor`: 重構
- `perf`: 效能改善
- `test`: 新增或修改測試
- `chore`: 建置、套件管理等雜項

### 範例

```bash
git commit -m "feat(frontend): 新增 AI 回饋生成功能"
git commit -m "fix(backend): 修正回饋儲存問題"
git commit -m "docs: 更新 README 部署說明"
git commit -m "style(css): 統一回饋卡片邊框樣式"
git commit -m "refactor(api): 重構 API 路由結構"
```

## .gitignore 檢查

確認以下檔案已被忽略（不會上傳到 GitHub）：

```bash
# 檢查 Git 會忽略哪些檔案
git status --ignored

# 確認這些檔案不在追蹤中
git ls-files --others --ignored --exclude-standard
```

**必須忽略的檔案**：
- `node_modules/`
- `.env`
- `backend/.env`
- `*.sqlite`
- `database.sqlite`

## 緊急情況處理

### 不小心提交了敏感資訊

```bash
# 1. 從 Git 歷史中完全移除檔案
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch backend/.env" \
  --prune-empty --tag-name-filter cat -- --all

# 2. 強制推送（危險！）
git push origin --force --all

# 3. 立即更換所有密碼和 API Keys
```

### 重置到遠端版本

```bash
# 放棄所有本地變更，與遠端同步
git fetch origin
git reset --hard origin/main
```

## GitHub 協作流程

### Fork & Pull Request 流程

1. **Fork** 原始倉庫到您的帳號
2. **Clone** Fork 的倉庫到本地
   ```bash
   git clone https://github.com/YOUR_USERNAME/concert-memorial.git
   ```
3. **建立分支**進行開發
   ```bash
   git checkout -b feature/my-feature
   ```
4. **提交變更**
   ```bash
   git add .
   git commit -m "feat: 新增我的功能"
   git push origin feature/my-feature
   ```
5. 在 GitHub 上**建立 Pull Request**
6. 等待審查和合併

## 標籤管理

```bash
# 建立標籤
git tag -a v1.0.0 -m "Release version 1.0.0"

# 推送標籤到遠端
git push origin v1.0.0

# 推送所有標籤
git push origin --tags

# 查看所有標籤
git tag

# 刪除標籤
git tag -d v1.0.0
git push origin :refs/tags/v1.0.0
```

## 有用的 Git 別名

在 `~/.gitconfig` 中添加：

```ini
[alias]
    st = status
    co = checkout
    br = branch
    ci = commit
    unstage = reset HEAD --
    last = log -1 HEAD
    visual = log --oneline --graph --decorate --all
```

使用方式：
```bash
git st       # 等同於 git status
git visual   # 圖形化顯示提交歷史
```

## 常見問題解決

### 問題：推送被拒絕（rejected）

```bash
# 先拉取最新變更
git pull --rebase origin main

# 解決衝突後
git push
```

### 問題：合併衝突

```bash
# 1. 查看衝突檔案
git status

# 2. 手動編輯衝突檔案，解決衝突標記
#    <<<<<<< HEAD
#    你的變更
#    =======
#    別人的變更
#    >>>>>>> branch-name

# 3. 標記衝突已解決
git add conflicted-file.js

# 4. 完成合併
git commit
```

## 最佳實踐

✅ **經常提交**：小步快走，頻繁提交
✅ **清楚的訊息**：寫清楚的提交訊息
✅ **保護主分支**：不直接在 main 上開發
✅ **程式碼審查**：使用 Pull Request
✅ **保持同步**：經常 pull 最新變更
✅ **使用分支**：每個功能一個分支

❌ **避免**：提交大型二進位檔案
❌ **避免**：提交敏感資訊
❌ **避免**：提交 `node_modules/`
❌ **避免**：使用 `git push --force`（除非必要）

## 參考資源

- [Git 官方文件](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Pro Git Book (中文版)](https://git-scm.com/book/zh-tw/v2)
- [Conventional Commits](https://www.conventionalcommits.org/zh-hant/v1.0.0/)

---

最後更新: 2025-12-24

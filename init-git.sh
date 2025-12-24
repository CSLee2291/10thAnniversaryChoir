#!/bin/bash

# Git 初始化腳本
# 用於初始化專案的 Git 倉庫並推送到 GitHub

echo "🎵 東吳校友弦誦合唱團 10 週年音樂會紀念網站"
echo "================================================"
echo ""
echo "Git 倉庫初始化腳本"
echo ""

# 顏色定義
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 檢查是否已初始化 Git
if [ -d ".git" ]; then
    echo -e "${YELLOW}⚠️  Git 倉庫已存在${NC}"
    read -p "是否要重新初始化？(y/N): " response
    if [[ ! "$response" =~ ^[Yy]$ ]]; then
        echo "取消操作"
        exit 0
    fi
    rm -rf .git
fi

# 初始化 Git
echo "📦 初始化 Git 倉庫..."
git init

# 設定使用者資訊
echo ""
echo "請輸入 Git 使用者資訊："
read -p "您的名字: " git_name
read -p "您的 Email: " git_email

git config user.name "$git_name"
git config user.email "$git_email"

echo -e "${GREEN}✓ Git 設定完成${NC}"

# 添加檔案
echo ""
echo "📝 添加檔案到 Git..."
git add .

# 提交
echo ""
echo "💾 提交變更..."
git commit -m "🎉 Initial commit: Concert memorial website v1.0.0

Features:
- ✨ Complete frontend and backend architecture
- 🎨 Responsive design with Tailwind CSS
- 🖼️ Dynamic gallery management
- 💬 Audience feedback system
- 🤖 AI-powered feedback generation (Google Gemini)
- 🔐 Secure admin panel
- 📊 Content management system

Tech Stack:
- Backend: Node.js + Express + SQLite
- Frontend: HTML/CSS/JavaScript
- AI: Google Gemini API

---
Generated with Claude Code"

echo -e "${GREEN}✓ 提交完成${NC}"

# 設定主分支
echo ""
echo "🌿 設定主分支..."
git branch -M main

echo -e "${GREEN}✓ 分支設定完成${NC}"

# 提示連結 GitHub
echo ""
echo "================================================"
echo ""
echo -e "${YELLOW}下一步：連結到 GitHub${NC}"
echo ""
echo "1. 前往 GitHub 建立新的 Repository"
echo "   https://github.com/new"
echo ""
echo "2. 執行以下指令連結遠端倉庫："
echo ""
echo -e "${GREEN}   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git${NC}"
echo -e "${GREEN}   git push -u origin main${NC}"
echo ""
echo "================================================"
echo ""
echo -e "${GREEN}✓ Git 初始化完成！${NC}"
echo ""
echo "更多資訊請參閱 GIT_GUIDE.md"

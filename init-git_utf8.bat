@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion

:: Git 初始化腳本 (Windows 版本)
:: 用於初始化專案的 Git 倉庫並推送到 GitHub

echo.
echo 🎵 東吳校友弦誦合唱團 10 週年音樂會紀念網站
echo ================================================
echo.
echo Git 倉庫初始化腳本 (Windows)
echo.

:: 檢查是否已初始化 Git
if exist ".git" (
    echo [警告] Git 倉庫已存在
    set /p response="是否要重新初始化？(y/N): "
    if /i not "!response!"=="y" (
        echo 取消操作
        exit /b 0
    )
    rmdir /s /q .git
)

:: 初始化 Git
echo 📦 初始化 Git 倉庫...
git init

:: 設定使用者資訊
echo.
echo 請輸入 Git 使用者資訊：
set /p git_name="您的名字: "
set /p git_email="您的 Email: "

git config user.name "%git_name%"
git config user.email "%git_email%"

echo [成功] Git 設定完成
echo.

:: 添加檔案
echo 📝 添加檔案到 Git...
git add .

:: 提交
echo.
echo 💾 提交變更...
git commit -m "🎉 Initial commit: Concert memorial website v1.0.0" -m "" -m "Features:" -m "- ✨ Complete frontend and backend architecture" -m "- 🎨 Responsive design with Tailwind CSS" -m "- 🖼️ Dynamic gallery management" -m "- 💬 Audience feedback system" -m "- 🤖 AI-powered feedback generation (Google Gemini)" -m "- 🔐 Secure admin panel" -m "- 📊 Content management system" -m "" -m "Tech Stack:" -m "- Backend: Node.js + Express + SQLite" -m "- Frontend: HTML/CSS/JavaScript" -m "- AI: Google Gemini API"

echo [成功] 提交完成
echo.

:: 設定主分支
echo 🌿 設定主分支...
git branch -M main

echo [成功] 分支設定完成
echo.

:: 提示連結 GitHub
echo ================================================
echo.
echo [提示] 下一步：連結到 GitHub
echo.
echo 1. 前往 GitHub 建立新的 Repository
echo    https://github.com/new
echo.
echo 2. 執行以下指令連結遠端倉庫：
echo.
echo    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
echo    git push -u origin main
echo.
echo ================================================
echo.
echo [成功] Git 初始化完成！
echo.
echo 更多資訊請參閱 GIT_GUIDE.md
echo.

pause

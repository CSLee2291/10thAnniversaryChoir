@echo off
setlocal enabledelayedexpansion

:: Git Initialization Script for Windows
:: Concert Memorial Website - Soochow Alumni Choir 10th Anniversary

echo.
echo ================================================
echo Concert Memorial Website - Git Setup
echo ================================================
echo.

:: Check if Git repository already exists
if exist ".git" (
    echo [WARNING] Git repository already exists
    set /p response="Do you want to reinitialize? (y/N): "
    if /i not "!response!"=="y" (
        echo Operation cancelled
        exit /b 0
    )
    rmdir /s /q .git
)

:: Initialize Git
echo.
echo [1/6] Initializing Git repository...
git init
if errorlevel 1 (
    echo [ERROR] Failed to initialize Git
    pause
    exit /b 1
)

:: Set user information
echo.
echo [2/6] Please enter your Git user information:
set /p git_name="Your name: "
set /p git_email="Your email: "

git config user.name "%git_name%"
git config user.email "%git_email%"

echo [SUCCESS] Git configuration completed
echo.

:: Add files
echo [3/6] Adding files to Git...
git add .
if errorlevel 1 (
    echo [ERROR] Failed to add files
    pause
    exit /b 1
)

:: Commit
echo.
echo [4/6] Creating initial commit...
git commit -m "Initial commit: Concert memorial website v1.0.0" -m "" -m "Features:" -m "- Complete frontend and backend architecture" -m "- Responsive design with Tailwind CSS" -m "- Dynamic gallery management" -m "- Audience feedback system" -m "- AI-powered feedback generation (Google Gemini)" -m "- Secure admin panel" -m "- Content management system" -m "" -m "Tech Stack:" -m "- Backend: Node.js + Express + SQLite" -m "- Frontend: HTML/CSS/JavaScript" -m "- AI: Google Gemini API"
if errorlevel 1 (
    echo [ERROR] Failed to create commit
    pause
    exit /b 1
)

echo [SUCCESS] Commit completed
echo.

:: Set main branch
echo [5/6] Setting main branch...
git branch -M main
if errorlevel 1 (
    echo [ERROR] Failed to set main branch
    pause
    exit /b 1
)

echo [SUCCESS] Branch configuration completed
echo.

:: Instructions for GitHub
echo.
echo ================================================
echo [6/6] Next Steps: Connect to GitHub
echo ================================================
echo.
echo 1. Go to GitHub and create a new repository:
echo    https://github.com/new
echo.
echo 2. Execute the following commands to link remote repository:
echo.
echo    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
echo    git push -u origin main
echo.
echo ================================================
echo.
echo [SUCCESS] Git initialization completed!
echo.
echo For more information, please refer to GIT_GUIDE.md
echo.

pause

@echo off
echo ========================================
echo   Spotify Clone - GitHub Deployment
echo ========================================
echo.
echo This script will help you deploy to GitHub
echo.
echo IMPORTANT: Make sure you have:
echo   1. Created a repository on GitHub.com
echo   2. Git installed on your computer
echo.
pause
echo.

echo Step 1: Initializing Git...
git init
echo.

echo Step 2: Adding all files...
git add .
echo.

echo Step 3: Creating initial commit...
git commit -m "Initial commit - Spotify clone"
echo.

echo Step 4: Setting up remote...
echo.
echo Please enter your GitHub username:
set /p username=Username: 
echo.
echo Please enter your repository name:
set /p reponame=Repository: 
echo.

git remote add origin https://github.com/%username%/%reponame%.git
git branch -M main
echo.

echo Step 5: Pushing to GitHub...
git push -u origin main
echo.

echo ========================================
echo   Deployment Complete!
echo ========================================
echo.
echo Your code is now on GitHub!
echo.
echo Next steps:
echo 1. Go to: https://github.com/%username%/%reponame%
echo 2. Click Settings -^> Pages
echo 3. Select 'main' branch as source
echo 4. Click Save
echo.
echo Your site will be live at:
echo https://%username%.github.io/%reponame%/
echo.
echo (Wait 1-2 minutes for it to go live)
echo.
pause

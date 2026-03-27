@echo off
color 0A
title Pushing Portfolio to GitHub...
cd /d c:\Users\sysytem\Documents\port

echo.
echo ========================================
echo Starting GitHub Push...
echo ========================================
echo.

REM Configure Git user
echo [1/8] Configuring Git user...
git config --global user.name "Agasshshanmugam"
git config --global user.email "agasshshanmugam@gmail.com"

REM Initialize
echo [2/8] Initializing Git repository...
git init

REM Add files
echo [3/8] Adding all files...
git add .

REM Check if there are changes
git status

REM Commit
echo [4/8] Creating commit...
git commit -m "Animated React Portfolio - Agassh S | B.E AIML Student at K.S.Rangasamy College of Technology"

REM Remove old remote if exists
echo [5/8] Setting up remote...
git remote remove origin 2>nul
git remote add origin https://github.com/Agasshshanmugam/AIML-One-Credit-.git

REM Set main branch
echo [6/8] Setting main branch...
git branch -M main

REM Push
echo [7/8] Pushing to GitHub...
git push -u origin main

echo.
echo [8/8] Complete!
echo.
echo ========================================
echo Portfolio pushed successfully!
echo GitHub: https://github.com/Agasshshanmugam/AIML-One-Credit-
echo ========================================
echo.
pause

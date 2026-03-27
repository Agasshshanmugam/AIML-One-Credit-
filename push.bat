@echo off
cd /d c:\Users\sysytem\Documents\port
git init
git config user.email "agasshshanmugam@gmail.com"
git config user.name "Agasshshanmugam"
git add -A
git commit -m "Portfolio"
git remote remove origin 2>nul
git remote add origin https://github.com/Agasshshanmugam/AIML-One-Credit-.git
git branch -M main
git push -u origin main -f
echo Done!
pause

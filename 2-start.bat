@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 啟動中，完成後打開 http://localhost:4200
echo 要關掉網站：直接關閉這個視窗
start "" http://localhost:4200
call npm start
pause

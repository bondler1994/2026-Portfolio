@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo [1/2] 把 npm 快取設到 D 槽...
call npm config set cache D:\npm-cache
echo [2/2] 安裝套件（第一次約 2-5 分鐘）...
call npm install
if errorlevel 1 (
  echo.
  echo 安裝失敗，請把上面的錯誤訊息截圖給 Claude
  pause
  exit /b 1
)
echo.
echo 安裝完成！接著點兩下 2-start.bat 啟動網站
pause

@echo off
chcp 65001 >nul
cd /d %~dp0
echo START %date% %time% > deploy.log
echo [1/3] Building...
call npm run build >> deploy.log 2>&1
if errorlevel 1 (echo BUILD FAILED, see deploy.log & echo BUILD FAILED >> deploy.log & pause & exit /b 1)
echo [2/3] Cloudflare login + project... (browser may open, please log in and click Allow)
call npx --yes wrangler whoami >> deploy.log 2>&1
call npx --yes wrangler pages project create watson-portfolio --production-branch main >> deploy.log 2>&1
echo [3/3] Deploying...
call npx --yes wrangler pages deploy dist\watson-portfolio\browser --project-name watson-portfolio --branch main --commit-dirty=true >> deploy.log 2>&1
echo END errorlevel=%errorlevel% >> deploy.log
type deploy.log
pause

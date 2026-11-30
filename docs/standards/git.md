# Git 規範

新專案一律照這份設定。

## 1. 全域縮寫（每台電腦做一次）

```bash
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ft fetch
git config --global alias.cm '!f() { git commit -m "$*"; }; f'
```

`git cm` 會把後面所有文字當成 commit 訊息，不用加引號：

```bash
git cm feat(about): 新增工作經歷時間軸
```

- PowerShell 裡括號有特殊意義，`feat(about)` 那段要用引號包起來：`git cm "feat(about): 新增工作經歷時間軸"`
- Git Bash 不用引號。

## 2. Commit 訊息格式（Conventional Commits）

`類型(範圍): 做了什麼`

| 類型 | 用在 |
|---|---|
| feat | 新功能 |
| fix | 修 bug |
| style | 只改樣式、排版，不影響邏輯 |
| refactor | 重構，功能不變 |
| docs | 文件 |
| test | 測試 |
| chore | 雜事：套件、設定、建置 |

範圍寫功能或元件名稱，例如 `about`、`scrollbar`、`i18n`。說明用中文、寫「做了什麼」。

## 3. 新專案第一次上 GitHub

```bash
git init -b main
# 先確認 .gitignore 排除 node_modules、dist、.angular、.wrangler、.env
git add .
git st                      # commit 前一定看清單
git cm "chore: 初始化專案"
# GitHub 建空 repo（README / .gitignore / license 都不勾）
git remote add origin https://github.com/bondler1994/<repo>.git
git push -u origin main
```

## 4. 踩過的坑

- 照 GitHub 建 repo 後頁面上的指令做，只會加 `README.md` 一個檔。要再 `git add .` 才會把整個專案放進去。
- repo 名稱是對外門面，建之前先檢查拼字。

## 5. 不加 AI 浮水印

AI 協作產出的任何東西（commit、PR、程式碼註解、文件、圖片、影片）都不加 AI 署名或浮水印，例如 `Co-Authored-By: Claude`、`Generated with Claude Code`。

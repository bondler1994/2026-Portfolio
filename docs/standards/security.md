# 資安規範

## 1. 金鑰與設定
- 前端程式碼**不放任何金鑰**。前端的東西任何人都看得到
- 後端金鑰（JWT secret、資料庫連線字串、Resend key、R2 key）只放環境變數，本機用 `.env` 或 `dotnet user-secrets`
- `.env`、`appsettings.Development.json` 這類檔案必須在 `.gitignore`
- commit 前掃描金鑰（沿用書記官的 scan-secrets 做法）

## 2. 前公司作品（保密）
- 只放去敏感化的截圖與錄影，**不放可操作的網站，不放公司原始碼**
- 客戶／供應商名稱、金額、單號、員工資料、內部網址：全部換假資料或遮蔽
- 最佳做法：在本機用假資料重跑畫面再截圖，而不是對正式資料打馬賽克
- 想展示互動，就用假資料**自己重寫**一個小 demo
- 頁面上標示「Client work. Screens are recreated or redacted」（已在 `confidential: true` 的作品自動顯示）

## 3. 前端
- 外部連結一律 `target="_blank" rel="noopener"`（已套用）
- 不用 `innerHTML` 插入外部內容；Angular 預設會跳脫，不要用 `bypassSecurityTrust*`
- 部署時加安全標頭（Cloudflare Pages 的 `public/_headers`）：
  ```
  /*
    X-Content-Type-Options: nosniff
    Referrer-Policy: strict-origin-when-cross-origin
    X-Frame-Options: DENY
    Permissions-Policy: camera=(), microphone=(), geolocation=()
  ```
- CSP 等外部資源（Google Fonts、Cloudinary）確定後再加

## 4. 後端（v2）
- 密碼用 ASP.NET Core Identity 的 `PasswordHasher` 雜湊，不存明碼
- JWT 設短效期（例如 1 小時），簽章金鑰夠長且只放環境變數
- CORS 只允許自己的網域
- 聯絡表單與登入加 rate limit（ASP.NET Core 內建 `RateLimiter`）
- 所有輸入都驗證；用 EF Core 參數化查詢，不拼 SQL 字串
- 上傳：限制檔案類型與大小，presigned URL 短時效，檔名由後端產生
- 留言的 IP 只存雜湊值

## 5. 相依套件
- 每月跑一次 `npm audit`、`dotnet list package --vulnerable`
- 只裝有在維護、下載量大的套件

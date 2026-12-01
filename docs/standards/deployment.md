# 部署規範

> 狀態：尚未部署。v1 素材補齊後上線。

## 1. 架構
```
訪客 → Cloudflare Pages（靜態 HTML，全球 CDN）
          ↑ build 時拿資料
後台 → Render（ASP.NET Core API，Docker） → Neon（PostgreSQL）
```

## 2. v1：Cloudflare Pages
| 設定 | 值 |
|---|---|
| 來源 | GitHub repo `watson-portfolio`，`main` 分支 |
| Build command | `npm run build` |
| Output directory | `dist/watson-portfolio/browser` |
| Node 版本 | 環境變數 `NODE_VERSION=22`（或更新的 LTS） |
| 網域 | 先用 `*.pages.dev`，之後買自己的網域 |

- 每個 Pull Request 會自動產生預覽網址，確認沒問題再合併
- 出問題時在 Cloudflare 後台把部署回滾到上一版

## 3. v2：後端
| 角色 | 服務 | 注意 |
|---|---|---|
| API | Render 免費 Web Service（Docker） | 閒置會休眠，冷啟動 30 到 50 秒，所以公開頁面不能即時呼叫 API |
| 資料庫 | Neon 免費方案 | 閒置自動休眠，喚醒很快；用 branch 測試 migration |
| 檔案 | Cloudflare R2 | presigned URL 上傳 |

## 4. CI/CD（GitHub Actions）
1. push 或 PR → 安裝、build、跑測試
2. 測試通過且合併到 `main` → Cloudflare 自動部署前端
3. 後端：build Docker image → 部署到 Render → 跑 EF Core migration
4. 後台改了作品 → 呼叫 Cloudflare deploy hook → 前端重新 build

## 5. 上線前檢查
- [ ] testing.md 的手動檢查全過
- [ ] `projects.data.ts` 沒有 TODO
- [ ] 每張前公司截圖都過了去敏感化檢查
- [ ] `site.data.ts` 的 Email 與連結是真的
- [ ] Lighthouse 跑過，分數符合 frontend.md 目標
- [ ] 加上 `public/_headers`（security.md）

## 實作紀錄（2026-11-30）：Workers 連動 GitHub

- Cloudflare 後台現在預設建 Workers；用指令建的 Direct Upload Pages 專案不能改成連動 Git。
- 靜態網站用 Workers 靜態資源：根目錄 `wrangler.jsonc` 指定 `assets.directory = ./dist/watson-portfolio/browser`、`not_found_handling = 404-page`（找不到的網址回傳 build 時產生的 404.html，狀態碼 404）。
- Build command：`npm run build`；Deploy command：`npx wrangler deploy`；環境變數 `NODE_VERSION=22`。
- push 到 main → 自動 build 與部署。build 失敗不會部署（最基本的 CI）。尚未加入測試。

## 網域：watsonli.com（Gandi 註冊，DNS 交給 Cloudflare）

- 選 Connect a domain，不選 Transfer。
- 刪除 Gandi 預設的 A（@）與 CNAME（www）轉址紀錄，讓給網站。
- email 相關（MX、SRV、TXT 的 SPF/DMARC）保留，維持灰雲。
- 規劃：主網域 = 作品集；子網域給其他網站（dj.、podcast.），各自獨立專案。

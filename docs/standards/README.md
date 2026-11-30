# 開發規範總覽

這是 Watson 所有網站與產品的**共用規範基準**，從 watson-portfolio 開始建立。
新專案開工時，把整個 `docs/standards/` 複製過去，再依專案調整。

| 檔案 | 管什麼 | 目前狀態 |
|---|---|---|
| [design.md](design.md) | 視覺、token、字體、版面、動態、素材 | ✅ 已套用在 v1 |
| [frontend.md](frontend.md) | Angular 寫法、SSG、動畫、資料夾結構 | ✅ 已套用在 v1 |
| [backend.md](backend.md) | ASP.NET Core API、資料庫、驗證、外部服務 | 📝 規劃中（v2） |
| [testing.md](testing.md) | 手動檢查、單元測試、E2E、無障礙 | 🟡 目前只有手動檢查 |
| [security.md](security.md) | 金鑰、前公司作品、標頭、後端防護 | 🟡 前端部分已套用 |
| [deployment.md](deployment.md) | Cloudflare Pages、Render、Neon、CI/CD | 📝 規劃中 |

## 使用規則
1. 開始任何設計或開發前，先讀相關的規範檔。
2. 規範和實作衝突時，**先停下來確認**，不要默默偏離。確認後更新規範或改實作，二選一。
3. 每次開發結束，在專案根目錄的 `DEVLOG.md` 記一筆：做了什麼、為什麼、遇到什麼問題。
4. 規範是「現在的最佳答案」，不是永遠的答案。發現更好的做法就改，並在 DEVLOG 記下原因。

版本：v0.1（2026-11-25）

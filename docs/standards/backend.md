# 後端規範（v2，規劃中）

> 狀態：尚未開始。v1 靜態網站上線後，在本機依階段實作，最後才部署。

## 1. 技術選擇
| 項目 | 選擇 | 原因 |
|---|---|---|
| 框架 | ASP.NET Core Web API（.NET 最新 LTS） | 履歷上有寫，台灣常見 Angular + .NET 組合 |
| 資料庫 | PostgreSQL（本機 Docker，雲端 Neon） | 業界標準、免費方案足夠 |
| ORM | EF Core + migrations | .NET 標準，資料表結構可版本控制 |
| 驗證 | JWT（只有後台管理員） | 前後端分離、無狀態 |
| 檔案 | Cloudflare R2（S3 相容）+ presigned URL | 學業界通用做法；v1 素材先用 Cloudinary |
| 寄信 | Resend | 聯絡表單通知 |

## 2. 架構：三層分層
```
Controller   只處理 HTTP：收請求、驗證格式、回應（Thin Controller）
   ↓
Service      商業邏輯與規則（Fat Service）
   ↓
Repository   資料存取（EF Core DbContext）
```
- Controller 不可以直接碰 DbContext
- Entity（資料庫結構）和 DTO（API 傳輸格式）分開，不直接回傳 Entity
- 前端 `data/project.model.ts` 就是 DTO 的形狀，前後端共用同一份契約

## 3. API 規則
- RESTful，資源用複數名詞：`/api/projects`、`/api/projects/{slug}`、`/api/messages`
- 狀態碼：200 讀取成功、201 建立成功、204 刪除成功、400 格式錯誤、401 未登入、403 沒權限、404 找不到、429 太頻繁
- 錯誤回應統一用 `ProblemDetails`（RFC 9457）格式
- 全部用 async/await

## 4. 資料表（初版）
| 表 | 欄位重點 |
|---|---|
| `projects` | id、slug（唯一）、title、kicker、summary、role、year、stack、cover_url、is_confidential、is_published、sort_order |
| `project_images` | id、project_id、url、alt、caption、sort_order |
| `users` | id、email、password_hash（不存明碼） |
| `messages` | id、name、email、body、created_at、ip_hash |

## 5. 實作階段
| 階段 | 功能 | 學習重點 |
|---|---|---|
| 1 | `GET /api/projects` | REST、分層 |
| 2 | PostgreSQL + EF Core | ORM、migration |
| 3 | 新增／編輯作品 | DTO、validation |
| 4 | 後台登入 | JWT、密碼雜湊、Angular guard + interceptor |
| 5 | 聯絡表單 | Resend、rate limit |
| 6 | 圖片上傳 | presigned URL、R2 |
| 7 | 瀏覽數 | 統計、快取 |
| 8 | 部署 | Docker、Render、Neon、GitHub Actions |

## 6. 和前端的關係（讀寫分離）
- 公開頁面**不在執行時呼叫 API**：build 時從 API 拿資料產生靜態頁
- API 只服務後台與聯絡表單
- 後台存檔後觸發 Cloudflare Pages 的 deploy hook 重新 build
- 原因：免費後端會休眠，冷啟動 30 秒以上，不能讓面試官等

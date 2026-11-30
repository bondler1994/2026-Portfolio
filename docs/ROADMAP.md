# Roadmap

## v1｜靜態上線（目標：3～5 天）
- [x] Angular 21 + SSG 骨架
- [x] 改為瑞士粗體風格（參考影片）：藍綠色塊、游標預覽、亂碼文字、換頁、視差
- [x] 首頁、作品頁、404，作品資料草稿
- [ ] 補上 projects.data.ts 裡所有 TODO
- [ ] 4:5 封面截圖（＋選配 Higgsfield 預覽短片）
- [ ] 部署到 Cloudflare Pages，放進 Cake / LinkedIn

## v2｜後端練習（在本機開發，最後才部署）
| 階段 | 功能 | 觀念 |
|---|---|---|
| 1 | `GET /api/projects` | REST、Controller → Service → Repository |
| 2 | PostgreSQL（Docker）+ EF Core | ORM、migration |
| 3 | 新增 / 編輯作品 + 驗證 | DTO、validation |
| 4 | 後台登入 | JWT、密碼雜湊、Angular guard + interceptor |
| 5 | 聯絡表單 | Resend 寄信、rate limit |
| 6 | 圖片上傳 | Cloudinary，DB 只存網址 |
| 7 | 作品瀏覽數 | 統計、快取 |
| 8 | 部署 | Docker → Render，Neon，GitHub Actions，webhook 觸發前端重 build |

v2 完成後：`app.routes.server.ts` 的 `getPrerenderParams` 和 `projects.data.ts` 改成 build 時呼叫 API。

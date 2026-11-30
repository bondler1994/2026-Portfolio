# 素材準備清單

## A. 作品截圖（真實畫面，最重要）

### 通用規格
- 解析度：瀏覽器縮放 100%，視窗寬 1440px，用 2x 截圖（DevTools → Capture full size screenshot）
- 格式：存 PNG，丟給 Claude 轉 WebP 壓縮
- 檔名：`cover.webp`、`01-dashboard.webp`、`02-tokens.webp`……
- 錄影：10～20 秒，1080p，無聲，存 MP4（之後壓成 < 3MB）

### 去敏感化檢查（前公司作品每張都要過）
- [ ] 客戶 / 供應商名稱 → 換成假名（Acme Logistics、Northwind Freight）
- [ ] 金額、單號、櫃號、提單號 → 假資料
- [ ] 員工姓名、Email、頭像 → 假資料
- [ ] 內部網址、IP、系統代號 → 裁掉或模糊
- [ ] 最好的做法：在本機用假資料把畫面重新跑出來再截，而不是對正式資料打馬賽克

### 各作品需要的素材
| 作品 | 封面 | 內頁 | 錄影 |
|---|---|---|---|
| Group Information Platform | Dashboard（假資料） | Token 三層架構圖、10 種版型總覽、4 角色行為矩陣、配色規則 | 列表篩選 → 詳細頁 |
| T3CO Coworking Website | 首頁 | 你改過的區塊 before / after | 首頁捲動 |
| Annual Event Microsite | 首頁 | 2～3 個主要頁面 | 首頁捲動 |
| AI Cut | Premiere 裡的面板 | 靜音審查視窗、字幕結果 | 一鍵剪靜音的過程 |
| Comment Pilot | 主畫面 | 關鍵字設定、DM 預覽 | 留言 → 自動私訊 |

設計稿類（Token、版型、矩陣）可以直接從 Figma 匯出，這些不含業務資料，風險最低，也最能證明你的設計能力。

---

## B. 封面規格（新設計）

首頁滑鼠移到作品名稱上時，會有一張預覽圖跟著游標飄動。所以每個作品的 **cover 要用直式 4:5**（建議 1200×1500），內頁拼貼也用 4:5。

- 封面可以是截圖放進裝置框、截圖局部放大，或是 3～5 秒的 MP4 錄影（直接把 src 指到 .mp4，網站會自動循環播放）
- 色彩要能撐住電光藍（#3347FF）和螢光綠（#CCF33A）的背景：避免整張也是藍色或綠色

## C. Higgsfield 素材（選配）

新設計靠的是排版和色塊，不需要 hero 背景影片。Higgsfield 改用在 **作品的預覽短片**：

- 比例 4:5 直式，3～5 秒，可循環
- 以你的真實截圖當首幀（image-to-video），讓畫面做緩慢推近、視差、光線掃過
- Prompt 範例：
  > Slow cinematic push-in on this UI screenshot displayed on a floating laptop screen, soft studio lighting, subtle light sweep across the screen, clean light grey background, minimal, seamless loop, keep all UI text unchanged.
- 注意：AI 可能會改動畫面上的文字，生成後要確認 UI 沒有被亂改，不然寧可用原截圖

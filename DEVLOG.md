# DEVLOG

新的紀錄寫在最上面。

## 2026-12-01 · 全站檢視：機密、文案、SEO、404、無障礙
**機密**
- T3CO 未上線影片原本放在 `public/`，`.gitignore` 擋得住 git、擋不住 build，會被打包進 dist。移到 `_private/`（已 gitignore）
- 舊的 Pages 站（watson-portfolio.pages.dev，11/26 用 3-deploy.bat 直傳）裡有這些影片，要到 Cloudflare 後台刪掉整個 Pages 專案

**文案**
- 全部改成口語；首頁和平台頁的角色描述統一為 UI/UX；平台中文說明改用虛構品牌呈現
- T3CO 成效改寫為「期間新客戶月增 20%」，描述更精確
- 技術欄與技能表精簡，只列實際使用、能深入說明的項目；AI Cut、Comment Pilot 的角色改成「產品設計，用 Claude Code 開發」，寫清楚分工
- About 頁原本沒有看得到的自我介紹（`about.title` 沒用到），補在照片旁邊

**程式**
- 新增 `core/seo.ts`：title、description、Open Graph、canonical 集中處理；作品內頁的預覽圖用錄影封面；新增 `public/og.png`
- 404：新增 `/404` 路由，postbuild 複製成 `404.html`，wrangler 改 `404-page`。原本 SPA fallback 會拿預先渲染的首頁去 hydrate 404，狀態碼也是 200
- `app-media`：`[muted]="true"` 改用 property binding，動態建立的 video 只有 attribute 不會真的靜音，autoplay 會被擋
- 作品列表：右側預覽只在有滑鼠的裝置渲染，手機不再偷載 6 支影片
- Scramble：每幀讀最新文字（切換語言不會卡在舊語言），中文用中文亂碼避免寬度跳動
- Lightbox 改用原生 `<dialog>` + `showModal()`：焦點鎖定、Esc、背景 inert 交給瀏覽器
- 游標停下來就不跑 requestAnimationFrame；aria-label 全部雙語；README 重寫（原本結尾有 UTF-16 亂碼）

**待辦**
- 語言：SSG 只輸出英文，中文訪客會先看到英文再切換。之後做 `/zh`、`/en` 兩組預先渲染路由加 `hreflang`
- 測試：先寫資料完整性測試（每個 media 檔案都存在）

## 2026-11-30 · 集團平台錄影重錄（新版設計稿）
- 來源：`Downloads\FARSAIL-新版\FARSAIL Dashboard 新版.html`（新增深色模式與更多側欄頁面），原檔沒有修改
- 用無頭 Chrome + CDP screencast 錄 30 秒、1440×938、30fps；藏掉設計交付外層的導覽列，只錄 App 本體，加上假游標與點擊漣漪
- 流程：總覽 → 集團架構樹 → 關係企業列表 → 集團年曆 → ESG 登錄冊 → 回總覽切深色模式 → 閱覽者／IT（403）／ESG 填報 → 回管理員、淺色（首尾相接可循環）
- 錄影時在瀏覽器層替換文字去敏感化：股票代號 2636→9876、員工數 1,842→1,260、所有人名換成假名（Annie Hsu→Alex Chen 等）
- 覆蓋 `public/media/projects/t3ex-information-platform/demo.mp4`、`demo-poster.jpg`，alt 文字同步更新

## 2026-11-25（晚上）｜作品圖改成去背樣式
- 依 Watson 要求：作品圖拿掉白底與色底，改成透明背景，只留手機外框或畫面卡片
- 泰國年會：logo 改回公司原本的，不再替換；手機外框加動態島與狀態列空間（避免蓋住 header 的 logo）
- `media.ts` 拿掉灰色底色，預覽圖拿掉外陰影（陰影已經在圖片裡）
- design.md 第 7 節更新素材規格

## 2026-11-25（傍晚）｜泰國年會作品圖完成
**做了什麼**
- 從 E 槽備份讀取 `2025_AnnualConference` 已 build 好的 `dist`，在 Claude 工作區用無頭 Chrome（iPhone 尺寸、3 倍解析度）渲染
- 用 Playwright 攔截所有 API 請求回傳假資料（假使用者 Alex Chen、假行程），公司 logo 換成 FARSAIL，Google Fonts 請求擋掉；**沒有任何請求送到公司 API**
- 合成 4 張 4:5 作品圖（封面、議程、場次詳情、登入），更新 `projects.data.ts`：改名 Annual Conference App、年份 2025、補上 brief 與做了什麼
- 「What I learned」留 TODO，要 Watson 用自己的話寫

**原則**
- 原始程式碼只在工作區讀取，不放進作品集專案

## 2026-11-25（下午）｜集團平台作品圖完成
**做了什麼**
- 從 Claude Design 匯出「T3EX 設計交付」（已用虛構品牌 FARSAIL 去敏感化）的單一檔 HTML
- 在 Claude 的工作區用無頭 Chrome 以 2 倍解析度渲染 9 個畫面 × 4 個角色，共 36 張
- 再做一次去敏感化：「台空」→「遠帆航空」、股票代號 2636→9876、使用者姓名、會議地點範例、電話、員工數
- 合成 7 張 4:5 作品圖（封面、Design tokens、元件狀態、四角色對照、架構樹、公司檔案、ESG 登錄冊），放進 `public/media/projects/t3ex-information-platform/`
- `projects.data.ts` 的封面和圖庫改用新圖；之前別的工作階段留下的 `cover.svg`（舊暗色風格）保留沒刪

**決定與原因**
- 用渲染而不是在 Claude Design 裡截圖：頁面太重截圖會逾時，而且只有螢幕解析度
- 原始 HTML 不放進專案：只放輸出的圖片

**待辦**
- 作品圖在拼貼裡偏小，之後加「點圖片放大」的 lightbox

## 2026-11-25｜v1 開工：骨架、瑞士粗體重設計、規範文件
**做了什麼**
- 建立 Angular 21 + SSG 專案（D:\watson-portfolio，因為 C 槽不夠從「文件」搬過來）
- 第一版是暗色電影感風格；同一天依參考影片改成瑞士粗體：藍綠色塊、超大全大寫清單、亂碼解碼文字、整頁色塊換頁、視差拼貼
- 依 Watson 要求調整：圓形自訂游標；hover 預覽圖從「跟著游標」改成「固定在畫面右側」
- 寫了 5 個作品的英文 case study 草稿（含 TODO）
- 建立 `docs/standards/` 六份規範與 `CLAUDE.md`

**決定與原因**
- 前公司作品只放圖片：保密考量，可以用假資料自己重寫小 demo 加分
- v1 純靜態、v2 才加後端：先上線拿去投履歷，後端當練習
- 素材 v1 用 Cloudinary，v2 上傳功能改學 R2 + presigned URL：前者方便，後者是業界標準

**問題**
- ng serve 當掉：scramble directive 在 onDestroy 呼叫 cancelAnimationFrame，SSG 在 Node 執行時沒有這個 API。已加判斷，規則寫進 frontend.md 第 4 節
- Watson 無法直接用 PowerShell 跑指令：改成 `1-setup.bat`、`2-start.bat` 點兩下執行
- 藍底黑色小字對比不足（約 3.3:1），記在 design.md 待修

**下一步**
- 補 `projects.data.ts` 的 TODO、準備 4:5 截圖
- 修藍底小字對比
- 部署到 Cloudflare Pages

## 2026-11-25 · 獨立路由、中英切換、只放動態錄影
- 路由拆開：`/` 自我介紹、`/work` 作品列表（hover 右側固定播放錄影）、`/work/:slug` 作品內頁、`/contact` 聯絡。header 改成 作品 / 聯絡 / 語言切換。藍底：`/`、`/work`；綠底：其他頁。
- i18n：`core/i18n.ts`，signal 版的語系服務，不加套件。`t(key)` 取介面字、`tr({en,zh})` 取資料字。build（SSG）輸出英文，瀏覽器載入後套用 localStorage 或瀏覽器語言。作品資料全部改成雙語。
- 作品展示只留影片：刪掉所有 webp／svg 靜態圖。`ProjectImage` 改成 `ProjectMedia`（device: phone | laptop，必有 poster）。
- 新增 MacBook 外框 `public/media/frames/macbook.webp`（800×485，螢幕 x 81–720、y 15–431）。取代原本的 CSS 視窗框。
- 新錄影：集團平台、官網桌機版、T3CO 改版規劃與空間方案、Comment Pilot、AI Cut（無聲審查視窗）。全部用假資料重建，沒有連公司 API。
- 作品列表的預覽只播目前 hover 的那一支（`[playing]`），其他暫停，省效能。
- 驗證：ngc 型別檢查通過；Chrome 檢查 / 、/work、/work/t3ex-website、/contact 中英兩種語系，無 console error。

## 2026-11-26 · 導覽、捲軸、About 頁、內容校正
- Header：新增 HOME，移除「/」分隔，目前頁面用實心膠囊標示；往下捲收起、往上捲出現（`app.ts` barHidden）。語言切換改成「中 | EN」兩格。
- 自訂捲軸 `components/scrollbar`：上下實心節點 + 直線 + 實心滑動桿；桿的行程卡在兩個節點之間，不重疊。只在有滑鼠的裝置啟用，系統捲軸隱藏。
- 新增 `/about`：左側黑白人像（sticky），右側工作經歷時間軸（直線隨捲動長出）與技能總覽；下方 FitFam（共同經營者，黑白團體照）、熱愛學習、合作 CTA。DJ 區塊移除。首頁「我會什麼」移到 About。
- 首頁大標改成「從設計到前端，一手包辦。」。
- 內容校正（Watson 確認）：
  - 集團平台：角色只寫 UI/UX 設計、技術 Claude Design，拿掉前端架構段落。
  - 官網 V2：63 頁是公司設計師交付的 HTML，透過我設計的 Claude harness 規格書轉成 Angular。
  - T3CO 官網從主要作品移到「其他參與」，只寫維護與月增 20%。WMS 只寫「專案中途接手」。
  - 聯絡方式換成真實 email、LinkedIn、GitHub。
- 技能表精簡：只留實際使用的技術（拿掉 Docker、CI/CD、EF Core、GSAP、SSR、Electron、FFmpeg），AI Cut 和 Comment Pilot 的技術欄標明「Claude Code (AI-assisted)」。原則：網站上每一項都要能深入說明，並回答「為什麼」。
- Datebook 作品頁：用 6/18 的 Claude Design 原型（Downloads\2026 DateBook\6.18）錄手機版操作影片。原型的照片來自 pravatar／picsum，錄影時從 Watson 的 Chrome 下載 15 張圖（Downloads\datebook-avatars.json）再在本機替換，不改原型檔。角色寫 UI/UX 設計，技術只寫 Claude Design。
- 往後規則：做到後端或新技術時，先學會再加進技能表。

## 2026-11-30 ～ 12-01 · 上線、網域、作品頁優化
- 程式放上 GitHub（bondler1994/2026-Profolio），本機 .bat、T3CO 影片、wrangler 暫存不上傳。
- Cloudflare Workers 連動 GitHub：push 到 main 自動 build、部署（`wrangler.jsonc`）。
- 網域 watsonli.com：DNS 從 Gandi 交給 Cloudflare，綁定 Worker 自訂網域，HTTPS 自動。
- 藍色調亮為 #4F6BFF（黑字對比 4.6:1，WCAG AA）。
- 作品內頁：錄影改為置中排列，點擊開啟放大檢視（遮罩、✕、Esc 關閉，焦點管理）。
- 用詞校正：「UI 行為矩陣」改為業界通用的「角色權限矩陣」；Design Token 改為兩層（原始值、語意）。
- 作品說明改為口語（speak-human-tw 審稿 11 處，中英同步）；集團平台拿掉 44 家 / 95 據點兩個規模數字。
- 聯絡頁大標改為「有職缺或案子，歡迎找我聊。」
- About 社群經營新增「屈程式 Watson」IG（@watson_podcast，2026.10 起，約 3,300 追蹤），放在 FitFam 上方。

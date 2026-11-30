# 前端規範

## 1. 技術選擇
| 項目 | 選擇 | 原因 |
|---|---|---|
| 框架 | Angular 21（standalone、signals、zoneless） | Watson 的主力技能，作品集本身就是作品 |
| 渲染 | SSG（`outputMode: "static"`） | 秒開、SEO 好、不依賴後端是否醒著 |
| 樣式 | SCSS + CSS 變數 token | 不用 Tailwind，因為這個風格的大字與動態需要細調 |
| 動畫 | GSAP + ScrollTrigger（動態 import） | 捲動動畫的業界標準；只在瀏覽器下載 |
| 換頁 | View Transitions API（`withViewTransitions()`） | 不用套件就能做整頁色塊轉場 |

## 2. 資料夾結構
```
src/app/
├─ core/          不含畫面的共用邏輯（scroll-motion、scramble directive）
├─ components/    可重用的畫面元件（media、cursor）
├─ pages/         路由頁面（home、work-detail、not-found），全部 lazy load
├─ data/          型別（*.model.ts）與資料（v1 寫死，v2 換成 API）
├─ app.routes.ts          前端路由
└─ app.routes.server.ts   SSG 設定：哪些頁面 build 時產生
```

## 3. 寫法規則
- **檔名**：Angular 20+ 新慣例，不加 `.component` 後綴（`home.ts`、`home.html`、`home.scss`）
- **元件**：全部 standalone；輸入用 `input()` / `input.required()`；衍生狀態用 `computed()`；本地狀態用 `signal()`
- **模板**：用新的控制流 `@if` / `@for`（`track` 必填）；不用 `*ngIf` / `*ngFor`
- **DI**：用 `inject()`，不用建構子參數注入
- **型別**：`strict` 全開，不用 `any`；資料都要有 interface（`data/*.model.ts`）
- **文字內容**：寫在 `data/`，不要散在模板裡，v2 才好換成 API

## 4. SSG / SSR 安全規則（踩過坑）
build 時頁面會在 **Node.js** 裡跑一次，那裡沒有 `window`、`document`、`requestAnimationFrame`、`cancelAnimationFrame`、`matchMedia`。
1. 所有瀏覽器 API 只能寫在 `afterNextRender()` 裡面
2. 清理函式（`DestroyRef.onDestroy`）在 Node 也會被呼叫，**呼叫瀏覽器 API 前要先檢查**，例如 `if (this.frame) cancelAnimationFrame(this.frame)`
3. 動畫函式庫用動態 `import()`，不要在檔案頂部 import
4. 每一頁都要用 `Title` / `Meta` 設定自己的標題與描述

> 2026-11-25 實際發生過：scramble directive 在 onDestroy 呼叫 cancelAnimationFrame，ng serve 直接當掉。

## 5. 動畫規則
- 捲動動畫一律透過 `core/scroll-motion.ts` 的 `useScrollMotion()`，它會處理：只在瀏覽器跑、減少動態時不跑、元件銷毀時 `ctx.revert()`
- 進場動畫加 `data-reveal`；視差加 `data-speed`
- 只動 `transform` 和 `opacity`，不要動 `width`、`top` 這類會觸發重排的屬性（游標放大是例外，元素很小）
- 規格數字以 [design.md](design.md) 第 6 節為準

## 6. 樣式規則
- 全站 token 和共用 class（`.huge`、`.label`、`.container`）放 `styles.scss`
- 元件樣式寫在元件自己的 scss，class 用 BEM 風格（`row__title`、`row--active`）
- 元件樣式上限 8kB（angular.json budgets）
- RWD 斷點：640px（手機）、760px、900px（桌機）

## 7. 無障礙
- 有 skip link；所有可點的東西都能用 Tab 到達
- hover 效果必須同時綁 `focus`（例如清單列的 `(pointerenter)` 和 `(focus)`）
- 裝飾性元素加 `aria-hidden="true"`；圖片要有有意義的 `alt`
- 尊重 `prefers-reduced-motion`

## 8. 效能目標
- Lighthouse Performance ≥ 90、Accessibility ≥ 95
- 初始 bundle < 600kB（警告）／1MB（錯誤）
- 圖片 WebP、`loading="lazy"`；影片 < 3MB、`muted playsinline`
- 之後改用 `NgOptimizedImage`（`ngSrc`）搭配圖片 CDN loader

## 9. 教學對照（給 Watson 複習用）
| 這裡的做法 | React / Next.js 的對應 |
|---|---|
| `signal()` / `computed()` | `useState` / `useMemo` |
| `afterNextRender()` | `useEffect(() => {}, [])` |
| `DestroyRef.onDestroy` | `useEffect` 回傳的清理函式 |
| `outputMode: static` + `getPrerenderParams` | Next.js `generateStaticParams` |
| directive（appScramble） | 自訂 hook + ref |

## 路由（2026-11 更新）
- 每一頁獨立 route，全部 lazy load：`/`、`/work`、`/work/:slug`、`/contact`、`**`。
- `app.routes.server.ts` 用 `**` Prerender 產出靜態頁，`work/:slug` 用 getPrerenderParams 列出所有作品。

## i18n
- 不用 @angular/localize（那會 build 兩份網站、要分網址）。改用 `core/i18n.ts` 的 signal 服務，執行時切換。
- 介面字放 `UI` 字典，用 `i18n.t('key')`；資料用 `Txt = {en, zh}`，用 `i18n.tr(txt)`。
- 新增任何顯示文字都要同時給 en 和 zh。中文文案不用破折號。
- localStorage 一定包 try/catch；讀取放在 afterNextRender（SSG 時沒有 window）。

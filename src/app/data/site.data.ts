import { Txt } from '../core/i18n';

export const SITE = {
  name: 'Watson Li',
  role: { en: 'Front-end Engineer & UI/UX Designer', zh: '前端工程師 兼 UI/UX 設計' } as Txt,
  location: { en: 'Taipei, Taiwan · Open to remote', zh: '台灣台北 · 可遠端' } as Txt,
  email: 'bbcallyou2@gmail.com',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/huashenli/' },
    { label: 'GitHub', href: 'https://github.com/bondler1994' },
    { label: 'Instagram', href: 'https://www.instagram.com/watson_podcast/' },
  ],
};

/** 關於我的照片 */
export const PORTRAIT = '/media/about/portrait.webp';

/** 關於我：工作經歷時間軸（新到舊） */
export const EXPERIENCE: { period: string; org: Txt; role: Txt; place: Txt; points: Txt[] }[] = [
  {
    period: "2026.10 –",
    org: { en: "Independent", zh: "自主開發" },
    role: { en: "Front-end Engineer · Personal projects", zh: "前端工程師 · 個人專案" },
    place: { en: "Taipei", zh: "台北" },
    points: [
      { en: "Built an AI workflow that handles editing, graphics, copywriting and scheduling for my content, cutting 1–2 days of work down to about an hour.", zh: "打造 AI 自動化工作流程，從剪輯、做圖、寫文案到排程上架一條龍，原本 1 到 2 天的工作，現在大約 1 小時做完。" },
      { en: "Built AI Cut, a Premiere Pro plug-in that finds pauses and generates Traditional Chinese captions, cutting a 4-hour edit to under an hour.", zh: "做了 AI Cut，一個 Premiere Pro 剪輯外掛，自動找停頓、產生繁中字幕，剪一支片從 4 小時縮短到 1 小時內。" },
      { en: "Built Comment Pilot, a desktop tool that DMs a link to anyone who comments a keyword on Instagram and collects their email, replacing a US$39/month ManyChat plan.", zh: "做了 Comment Pilot，粉絲在 IG 留言關鍵字，就自動私訊連結並蒐集 Email，取代每月 US$39 的 ManyChat。" },
      { en: "Designed and built this bilingual site on my own with Angular 21.", zh: "用 Angular 21 從設計到開發，獨立完成這個中英雙語作品集網站。" },
    ],
  },
  {
    period: "2025.06 – 2026.09",
    org: { en: "T3EX Global Holdings", zh: "台驊控股集團" },
    role: { en: "Front-end Engineer & UI/UX Designer · MIS", zh: "前端工程師 兼 UI/UX 設計 · 資訊部" },
    place: { en: "Taipei", zh: "台北" },
    points: [
      { en: "Learned Angular in two weeks, then built the front-end of a mobile web app for an international partner conference on my own in one month: login, agenda and schedule, plus a live-translation bot integration used by 100+ overseas attendees.", zh: "兩週自學 Angular，一個人在一個月內做完國際年會的手機網頁 App 前端：登入、議程、行程表，還串接公司的翻譯機器人，讓 100 多位海外與會者即時看到翻譯。" },
      { en: "Rebuilt the 63-page corporate website in Angular through a design-to-code AI workflow I created with Claude Code, cutting 12 weeks off the original estimate.", zh: "用 Claude Code 建立「設計稿轉程式碼」的 AI 流程，把 63 頁官網改版成 Angular，比原本預估縮短 12 週。" },
      { en: "Took over the T3CO coworking website (ASP.NET Core MVC) and worked with marketing to add LINE and WhatsApp contact options, pop-up promotions and blog posts. New customers grew 20% month over month within two months.", zh: "接手 T3CO 共享空間官網（ASP.NET Core MVC），跟行銷團隊一起加上 LINE、WhatsApp 聯絡方式、彈跳廣告和 Blog 文章，2 個月內新客數每月成長 20%。" },
      { en: "Took over the warehouse management system (WMS) mid-project and finished its front-end with the back-end team.", zh: "中途接手 WMS 倉儲系統，跟後端一起完成前端開發。" },
      { en: "Led the UI/UX design of the group's information integration platform.", zh: "主導集團資訊整合平台的整體 UI/UX 設計。" },
      { en: "Co-chaired the employee welfare committee, leading 11 members and an NT$2M budget across 5 departments to run the year-end party and staff trips.", zh: "擔任福委會雙主委，帶 11 人、管理 200 萬預算，跨 5 個部門辦尾牙和員工旅遊。" },
    ],
  },
  {
    period: "2025.05 – 2025.07",
    org: { en: "Datebook", zh: "Datebook" },
    role: { en: "UI/UX Designer · Side project", zh: "UI/UX 設計師 · Side Project" },
    place: { en: "Travel-dating app startup", zh: "旅行交友 App 新創" },
    points: [
      { en: "Designed the full UI/UX and brand identity (colors, type and mascots) with two co-founders.", zh: "跟兩位共同創辦人合作，負責整個 App 的 UI/UX 和品牌識別（配色、字體、吉祥物）。" },
      { en: "Mapped user flows for 7 core features and designed a dual Traveler/Local interface with an in-person meet-up check.", zh: "規劃 7 大功能的使用流程，設計「旅人／在地人」雙角色介面和見面驗證機制。" },
    ],
  },
  {
    period: "2024.01 – 2025.03",
    org: { en: "GoodIdeas Studio", zh: "好想工作室" },
    role: { en: "Front-end Trainee", zh: "前端培訓生" },
    place: { en: "Tainan", zh: "台南" },
    points: [
      { en: "Built the Vue.js front-end of a tarot journal app with a remote back-end developer, using a mock API so both sides could work in parallel.", zh: "跟遠端的後端夥伴合作，用 Vue.js 做塔羅牌日誌的前端；後端還沒好之前先用 Mock API 開發，兩邊可以同時進行。" },
      { en: "Built responsive pages for an early-intervention assessment system.", zh: "完成早療聯合評估系統的 RWD 切版。" },
      { en: "Trained in HTML, SCSS, JavaScript, Tailwind and Vue.js through a hands-on web camp.", zh: "在 Web Camp 實作訓練 HTML、SCSS、JavaScript、Tailwind 和 Vue.js。" },
    ],
  },
  {
    period: "2021.04 – 2023.06",
    org: { en: "ALLIN Interior Design", zh: "ALLIN 室內設計" },
    role: { en: "Interior Design Assistant", zh: "室內設計助理" },
    place: { en: "Tainan", zh: "台南" },
    points: [
      { en: "Served as the bridge between clients, suppliers and contractors, keeping projects moving while learning to speak each field's language.", zh: "擔任業主、廠商和工班之間的橋樑，讓案子穩定推進，也學會聽懂不同領域的行話。" },
    ],
  },
];

/** 關於我：學歷 */
export const EDUCATION: Txt = { en: 'Tung Fang Design University', zh: '東方設計大學' };

/** 關於我：經營的社群 */
export const COMMUNITIES: { name: string; role: Txt; since: string; body: Txt; tags: string[]; photo?: string; link?: string }[] = [
  {
    name: '屈程式 Watson',
    role: { en: 'Creator · AI on Instagram', zh: '經營者 · AI 技術 IG' },
    since: '2026.10 –',
    body: {
      en: 'I run @watson_podcast on Instagram, where I talk about AI tools and share what I\'m learning as I go. Over 3,000 people follow along.',
      zh: '我經營 IG @watson_podcast，聊 AI 工具，也把自己一路學到的東西分享出來。目前有超過 3,000 人追蹤。',
    },
    tags: ['@watson_podcast', 'AI', 'Reels'],
    photo: '/media/about/quchengshi.webp',
    link: 'https://www.instagram.com/watson_podcast/',
  },
  {
    name: 'FitFam',
    role: { en: 'Co-organizer · fitness community', zh: '共同經營者 · 運動社群' },
    since: '2026 –',
    body: {
      en: 'I co-run FitFam, a group that trains together every week: running, HIIT and yoga. The job is planning sessions, getting people to keep showing up, and making hard workouts fun.',
      zh: '我是 FitFam 運動團的共同經營者，大家每週一起練跑步、HIIT、瑜伽。要做的事是排課、讓大家願意一直來，還有把很累的訓練變好玩。',
    },
    tags: ['Running', 'HIIT', 'Yoga'],
    photo: '/media/about/fitfam.webp',
  },
];

/** 關於我：熱愛學習 */
export const LEARNING: Txt[] = [
  {
    en: 'Coming from a design degree, I spent 15 months learning front-end, on my own and as a studio trainee, before my first engineering job.',
    zh: '設計系畢業後，我花了 1 年 3 個月學前端，自學加上在工作室當培訓生，才拿到第一份工程師工作。',
  },
  {
    en: 'When I took over a live website built with ASP.NET Core MVC, I learned the framework on the job.',
    zh: '接手一個用 ASP.NET Core MVC 做的線上網站，就邊做邊學。',
  },
  {
    en: 'Now I\'m learning back-end by building the next version of this site, and working on my English for international teams.',
    zh: '現在用這個網站的下一版學後端，同時練英文，準備跟國際團隊合作。',
  },
  {
    en: 'I write down what I learn in a dev log, so every project leaves notes the next one can use.',
    zh: '學到的東西我都寫進開發日誌，讓每個專案都留下下一個專案用得到的筆記。',
  },
];

/**
 * 關於我：技能總覽
 * 規則：只放實際用過、能深入說明的技術。新技術先學會，再加進來。
 */
export const CAPABILITIES: { title: Txt; items: Txt[] }[] = [
  {
    title: { en: 'Design', zh: '設計' },
    items: [
      { en: 'UI/UX for complex internal tools', zh: '複雜內部系統的 UI/UX' },
      { en: 'Turning messy screens into a few reusable layouts', zh: '把雜亂的畫面整理成幾種可重複用的版型' },
      { en: 'Prototyping in Claude Design', zh: '用 Claude Design 做原型' },
    ],
  },
  {
    title: { en: 'Front-end', zh: '前端' },
    items: [
      { en: 'Angular, TypeScript, RxJS', zh: 'Angular、TypeScript、RxJS' },
      { en: 'SCSS, Tailwind CSS', zh: 'SCSS、Tailwind CSS' },
      { en: 'PrimeNG, Angular Material', zh: 'PrimeNG、Angular Material' },
      { en: 'Consuming RESTful APIs (GET, POST, PUT, DELETE)', zh: 'RESTful API 串接（GET／POST／PUT／DELETE）' },
    ],
  },
  {
    title: { en: 'Back-end (learning)', zh: '後端（學習中）' },
    items: [{ en: 'Maintaining an ASP.NET Core MVC site', zh: '維護 ASP.NET Core MVC 網站' }],
  },
  {
    title: { en: 'AI workflow', zh: 'AI 協作' },
    items: [
      { en: 'Writing rulebooks (harness specs) for Claude Code', zh: '幫 Claude Code 寫規則書（harness 規格）' },
      { en: 'Building my own tools with AI', zh: '跟 AI 一起做自己要用的工具' },
    ],
  },
];

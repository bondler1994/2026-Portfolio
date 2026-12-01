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
    period: '2026.10 –',
    org: { en: 'Independent', zh: '自主開發' },
    role: { en: 'Building tools & this portfolio', zh: '開發工具與作品集' },
    place: { en: 'Taipei', zh: '台北' },
    points: [
      { en: 'Built AI Cut and Comment Pilot, two tools I use every day.', zh: '做出 AI Cut 和 Comment Pilot，兩個我每天都在用的工具。' },
      { en: 'Built this site. Next up: its back-end.', zh: '做了這個作品集網站，下一步是幫它加上後端。' },
    ],
  },
  {
    period: '2025.06 – 2026.09',
    org: { en: 'T3EX Global Holdings', zh: '台驊控股集團' },
    role: { en: 'Front-end Engineer & UI/UX · MIS', zh: '前端工程師 兼 UI/UX · 資訊部' },
    place: { en: 'Taipei', zh: '台北' },
    points: [
      { en: 'Designed the UI/UX of the group\'s internal platform: boiled 75 prototype pages down to 10 layouts, plus a permission table for 4 roles.', zh: '負責集團內部平台的 UI/UX：把 75 頁原型整理成 10 種版型，加上 4 種角色的權限表。' },
      { en: 'Learned Angular in two weeks, then built the conference app\'s front-end on my own in about a month.', zh: '兩週學會 Angular，再用大約一個月，一個人做完年會 App 的前端。' },
      { en: 'Moved the 63-page corporate website into Angular, with an AI workflow I set up.', zh: '用自己設計的 AI 工作流程，把 63 頁官網搬進 Angular。' },
      { en: 'Maintained the T3CO website (ASP.NET MVC) and shipped the marketing team\'s updates; new customers grew 20% month over month in that period.', zh: '維護 T3CO 官網（ASP.NET MVC），配合行銷團隊改版，期間新客戶月增 20%。' },
    ],
  },
  {
    period: '2024.01 – 2025.03',
    org: { en: 'GoodIdeas Studio', zh: '好想工作室' },
    role: { en: 'Front-end Trainee', zh: '前端培訓生' },
    place: { en: 'Tainan', zh: '台南' },
    points: [
      { en: 'Learned HTML, SCSS, JavaScript, Tailwind and Vue.js by building real client pages.', zh: '從實際的客戶案子裡，學會 HTML、SCSS、JavaScript、Tailwind 和 Vue.js。' },
    ],
  },
  {
    period: '2021.04 – 2023.06',
    org: { en: 'ALLIN Interior Design', zh: 'ALLIN 室內設計' },
    role: { en: 'Interior Design Assistant', zh: '室內設計助理' },
    place: { en: 'Tainan', zh: '台南' },
    points: [
      { en: 'Worked between clients, suppliers and contractors. Learned how to talk with experts from very different fields and keep a project moving.', zh: '在客戶、廠商和工班之間協調，學會跟完全不同領域的專家溝通，讓案子順利往前走。' },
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
    en: 'When I took over a live website built with ASP.NET MVC, I learned it on the job.',
    zh: '接手一個用 ASP.NET MVC 做的線上網站，就邊做邊學。',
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
      { en: 'Angular, TypeScript', zh: 'Angular、TypeScript' },
      { en: 'SCSS, Tailwind CSS', zh: 'SCSS、Tailwind CSS' },
      { en: 'PrimeNG', zh: 'PrimeNG' },
    ],
  },
  {
    title: { en: 'Back-end (learning)', zh: '後端（學習中）' },
    items: [{ en: 'Maintaining an ASP.NET MVC site', zh: '維護 ASP.NET MVC 網站' }],
  },
  {
    title: { en: 'AI workflow', zh: 'AI 協作' },
    items: [
      { en: 'Writing rulebooks (harness specs) for Claude Code', zh: '幫 Claude Code 寫規則書（harness 規格）' },
      { en: 'Building my own tools with AI', zh: '跟 AI 一起做自己要用的工具' },
    ],
  },
];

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
    role: { en: 'Building tools & portfolio', zh: '開發工具與作品集' },
    place: { en: 'Taipei', zh: '台北' },
    points: [
      { en: 'Built AI Cut and Comment Pilot, two tools I use every day.', zh: '做出 AI Cut 和 Comment Pilot 兩個自己每天在用的工具。' },
      { en: 'Building this site, next up: its back-end.', zh: '打造這個作品集網站，下一步做後端。' },
    ],
  },
  {
    period: '2025.06 – 2026.09',
    org: { en: 'T3EX Global Holdings', zh: '台驊控股集團' },
    role: { en: 'Front-end Engineer & UI/UX · MIS', zh: '前端工程師 兼 UI/UX · 資訊部' },
    place: { en: 'Taipei', zh: '台北' },
    points: [
      { en: 'Designed the UI/UX of the group information platform: audited a 75-page prototype into 10 layout archetypes and a 4-role permission matrix.', zh: '負責集團資訊整合平台的 UI/UX 設計：把 75 頁原型整理成 10 種版型和 4 種角色的權限矩陣。' },
      { en: 'Learned Angular in two weeks and shipped the annual conference app solo in about a month.', zh: '兩週學會 Angular，約一個月獨立完成年會 App。' },
      { en: 'Migrated the 63-page corporate website to Angular with an AI-assisted workflow.', zh: '用 AI 分階段工作流，把 63 頁官網搬進 Angular。' },
      { en: 'Maintained the T3CO website (ASP.NET MVC), contributing to +20% new customers month over month.', zh: '維護 T3CO 官網（ASP.NET MVC），帶動新客戶月增 20%。' },
    ],
  },
  {
    period: '2024.01 – 2025.03',
    org: { en: 'GoodIdeas Studio', zh: '好想工作室' },
    role: { en: 'Front-end Trainee', zh: '前端培訓生' },
    place: { en: 'Tainan', zh: '台南' },
    points: [
      { en: 'HTML, SCSS, JavaScript, Tailwind and Vue.js through real client pages.', zh: '在實際案子中學會 HTML、SCSS、JavaScript、Tailwind 和 Vue.js。' },
    ],
  },
  {
    period: '2021.04 – 2023.06',
    org: { en: 'ALLIN Interior Design', zh: 'ALLIN 室內設計' },
    role: { en: 'Interior Design Assistant', zh: '室內設計助理' },
    place: { en: 'Tainan', zh: '台南' },
    points: [
      { en: 'Worked between clients, vendors and contractors, learning to talk with experts from very different fields and keep a project moving.', zh: '在客戶、廠商和工班之間協調，學會和不同領域的專家溝通，讓專案順利推進。' },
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
      en: 'I run @watson_podcast on Instagram, where I talk about AI tools and techniques and share what I learn along the way. It has about 3,300 followers so far.',
      zh: '我經營 IG 帳號 @watson_podcast，講 AI 技術，也把自己持續學到的東西分享出來。目前大約 3,300 人追蹤。',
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
      en: 'I co-organize FitFam, a fitness group that trains together every week: running, HIIT and yoga. Helping run it means planning sessions, keeping people showing up, and making hard training fun.',
      zh: '我是 FitFam 運動團的共同經營者，每週固定一起訓練：跑步、HIIT、瑜伽。經營社群要排課、讓大家持續出現，也要讓辛苦的訓練變好玩。',
    },
    tags: ['Running', 'HIIT', 'Yoga'],
    photo: '/media/about/fitfam.webp',
  },
];

/** 關於我：熱愛學習 */
export const LEARNING: Txt[] = [
  {
    en: 'Taught myself to code for 1 year and 3 months, coming from a design degree, until I landed my first front-end job.',
    zh: '設計系畢業，自學寫程式 1 年 3 個月，拿到第一份前端工作。',
  },
  {
    en: 'Learned Angular in two weeks to ship a conference app, and picked up ASP.NET MVC on the job when I took over a live website.',
    zh: '為了做年會 App，兩週學會 Angular；接手正在運作的官網時，邊做邊學 ASP.NET MVC。',
  },
  {
    en: 'Now learning back-end architecture by building this site\'s next version, and improving my English for international work.',
    zh: '現在用這個網站的下一版練習後端架構，同時加強英文，準備走向國際。',
  },
  {
    en: 'I write down everything I learn in a dev log, so each project leaves notes the next one can use.',
    zh: '學到的東西我都寫進開發日誌，讓每個專案都留下下一個專案用得上的筆記。',
  },
];

/** 關於我：技能總覽 */
export const CAPABILITIES: { title: Txt; items: Txt[] }[] = [
  {
    title: { en: 'Design', zh: '設計' },
    items: [
      { en: 'UI/UX for complex internal tools', zh: '複雜內部系統的 UI/UX' },
      { en: 'Design systems & tokens', zh: '設計系統與 Design Token' },
      { en: 'Prototyping in Claude Design', zh: '用 Claude Design 做原型' },
    ],
  },
  {
    title: { en: 'Front-end', zh: '前端' },
    items: [
      { en: 'Angular (standalone components, signals)', zh: 'Angular（standalone component、signals）' },
      { en: 'TypeScript, SCSS, Tailwind', zh: 'TypeScript、SCSS、Tailwind' },
      { en: 'RxJS, PrimeNG', zh: 'RxJS、PrimeNG' },
    ],
  },
  {
    title: { en: 'Back-end (growing)', zh: '後端（學習中）' },
    items: [
      { en: 'Maintaining ASP.NET MVC sites', zh: '維護 ASP.NET MVC 網站' },
      { en: 'SQL basics', zh: 'SQL 基礎' },
    ],
  },
  {
    title: { en: 'AI workflow', zh: 'AI 協作' },
    items: [
      { en: 'Writing harness specs for Claude Code', zh: '撰寫 Claude Code 的 harness 規格書' },
      { en: 'Building my own tools with AI', zh: '和 AI 一起開發自己的工具' },
    ],
  },
];

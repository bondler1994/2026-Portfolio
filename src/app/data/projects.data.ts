import { OtherWork, Project } from './project.model';

/**
 * v1：作品資料先寫死在前端。v2：改成從 ASP.NET Core API 拿。
 * 每段文字都有 en / zh 兩個版本。
 * 標 TODO 的地方是我不確定的事實，請你確認或補上，不要放沒有根據的數字。
 */
const M = (slug: string) => `/media/projects/${slug}/`;

export const PROJECTS: Project[] = [
  {
    slug: 't3ex-information-platform',
    title: { en: 'Group Information Platform', zh: '集團資訊整合平台' },
    kicker: { en: 'UI/UX design for an internal group platform', zh: '集團內部平台 UI/UX 設計' },
    year: '2025 – 2026',
    role: { en: 'UI/UX Designer', zh: 'UI/UX 設計' },
    context: {
      en: 'Logistics holding group · shown under a fictional brand (FARSAIL)',
      zh: '物流控股集團 · 以虛構品牌 FARSAIL 呈現',
    },
    summary: {
      en: 'An internal platform that brings the group\'s scattered systems into one place. I owned the UI/UX end to end.',
      zh: '處理台驊集團各部門資料，把分散在各處的系統整合到同一個平台。',
    },
    stack: ['Claude Design'],
    media: [
      {
        src: `${M('t3ex-information-platform')}demo.mp4`,
        poster: `${M('t3ex-information-platform')}demo-poster.jpg`,
        device: 'laptop',
        alt: {
          en: 'Screen recording: dashboard, structure tree, company list, group calendar, ESG register, dark mode, then the same dashboard for four roles',
          zh: '操作錄影：總覽、集團架構樹、關係企業列表、集團年曆、ESG 登錄冊、深色模式，最後切換四種角色看同一個畫面',
        },
        caption: { en: 'Walkthrough · four roles, one screen', zh: '操作流程 · 同一畫面、四種角色' },
      },
    ],
    confidential: true,
    metrics: [
      { value: '75', label: { en: 'prototype pages audited', zh: '頁原型逐一盤點' } },
      { value: '10', label: { en: 'layout archetypes extracted', zh: '種版型歸納' } },
      { value: '4', label: { en: 'user roles mapped in a role-permission matrix', zh: '種角色的權限矩陣' } },
      { value: '2', label: { en: 'layers of design tokens', zh: '層 Design Token' } },
    ],
    sections: [
      {
        heading: { en: 'The problem', zh: '問題' },
        body: [
          {
            en: 'The group runs several companies, each with its own tools. Staff jumped between systems that looked and behaved differently, and every new screen was designed from scratch.',
            zh: '集團旗下有好幾間公司，各自用不同的系統。同事得在長相、操作都不一樣的工具之間切換，每做一個新畫面都要從零開始設計。',
          },
        ],
      },
      {
        heading: { en: 'From 75 pages to 10 archetypes', zh: '從 75 頁到 10 種版型' },
        body: [
          {
            en: 'I went through all 75 prototype pages one by one. Ignoring what each page said, I looked only at how it was laid out, and ended up with 10 layout types. Every new feature now starts from one of them instead of from scratch.',
            zh: '我把 75 頁原型一頁一頁看過，不管頁面寫什麼，只看它的骨架怎麼排，最後歸納出 10 種版型。之後要做新功能，直接從這 10 種挑一個開始，不用每次從零設計。',
          },
          {
            en: 'Then I made a role-permission matrix: for each of the 4 roles, what they can see and what they can click on every layout type. Developers had a clear reference and stopped asking who should see which button.',
            zh: '接著做了一張角色權限矩陣，列出 4 種角色在每種版型上看得到什麼、能按什麼。開發時有依據，不用一直回頭問「這顆按鈕誰看得到」。',
          },
        ],
      },
      {
        heading: { en: 'A calm, functional visual language', zh: '安靜、實用的視覺語言' },
        body: [
          {
            en: 'The whole platform uses flat blues with no gradients. Red, amber and green only ever appear as status colours, so when you see one, you know something needs attention.',
            zh: '整體用扁平的藍色系，不用漸層。紅、黃、綠只用在狀態提示，平常不會出現，所以一看到就知道有事要處理。',
          },
          {
            en: 'Colours and styles are organised as design tokens in two layers: the raw palette, and names that say what each colour is for, like primary or warning. Changing the brand colour means editing one line.',
            zh: '顏色和樣式整理成 Design Token，分兩層：一層是色票，一層是用途，例如「主色」「警示色」。要換品牌色時，改一個地方就好。',
          },
        ],
      },
    ],
  },
  {
    slug: 't3ex-website',
    title: { en: 'Corporate Website V2', zh: '集團官網 V2' },
    kicker: { en: 'A 63-page corporate site, rebuilt in Angular', zh: '63 頁企業官網，以 Angular 重建' },
    year: '2026',
    role: { en: 'Front-end Engineer · Unreleased', zh: '前端工程師 · 尚未上線' },
    context: {
      en: 'Logistics holding group · corporate & investor relations site',
      zh: '物流控股集團 · 企業與投資人關係網站',
    },
    summary: {
      en: 'The group\'s public website: services, ESG, investor relations and news. The company\'s designer built 63 HTML pages, and I turned them into Angular one page at a time with an AI workflow I designed. It was done before I left, just not launched yet.',
      zh: '集團的對外官網，包含服務、ESG、投資人關係與最新消息。公司設計師做好了 63 頁 HTML，我用自己設計的 AI 工作流，把它們一頁頁轉成 Angular。離職前已經做完，只是還沒上線。',
    },
    stack: ['Angular 20', 'SSR / prerender', 'PrimeNG', 'Tailwind CSS v4', 'SCSS', 'Claude Code'],
    media: [
      {
        src: `${M('t3ex-website')}demo-desktop.mp4`,
        poster: `${M('t3ex-website')}demo-desktop-poster.jpg`,
        device: 'laptop',
        alt: { en: 'Scrolling through the desktop homepage', zh: '桌機版首頁捲動瀏覽' },
        caption: { en: 'Desktop', zh: '桌機版' },
      },
      {
        src: `${M('t3ex-website')}demo-mobile.mp4`,
        poster: `${M('t3ex-website')}demo-mobile-poster.jpg`,
        device: 'phone',
        alt: { en: 'Scrolling through the mobile homepage', zh: '手機版首頁捲動瀏覽' },
        caption: { en: 'Mobile', zh: '手機版' },
      },
    ],
    confidential: true,
    metrics: [
      { value: '63', label: { en: 'designer HTML pages turned into Angular via a harness', zh: '頁設計師 HTML，透過 harness 轉成 Angular' } },
      {
        value: '7',
        label: {
          en: 'site sections: home, about, services, news, investor, ESG, other',
          zh: '大區塊：首頁、關於、服務、新聞、投資人、ESG、其他',
        },
      },
    ],
    sections: [
      {
        heading: { en: 'The brief', zh: '任務' },
        body: [
          {
            en: 'The designer handed me a finished, approved site: 63 static HTML pages. I had to turn it into Angular (standalone components plus prerendering), and the layout and animations had to match the original exactly.',
            zh: '設計師交來已經定稿的網站，一共 63 頁靜態 HTML。我要把它轉成 Angular（standalone component 加預先渲染），而且版面和動畫都要跟原稿一模一樣。',
          },
        ],
      },
      {
        heading: { en: 'How I ran it', zh: '我怎麼執行' },
        body: [
          {
            en: 'I designed a Claude harness spec. It spells out where folders, components and routes go; a DO-NOT-TOUCH list keeps the AI from editing the original HTML; and every phase starts with a checkpoint.',
            zh: '我設計了一套 Claude harness 規格書，寫清楚資料夾、元件和路由要怎麼放；另外列了一份「不准動」清單，讓 AI 不會改到原始 HTML；每個階段開始前，都要先過一次檢查點。',
          },
          {
            en: 'Each phase had to pass three gates before moving on: a clean build, every route reachable, and a side-by-side visual check against the original HTML. After each phase, I made a commit and wrote a DEVLOG entry.',
            zh: '每個階段都要通過三道關卡才能往下走：build 成功、每條路由都能開、和原始 HTML 並排比對畫面。每做完一個階段，就 commit 一次、寫一則 DEVLOG。',
          },
        ],
      },
    ],
  },
  {
    slug: 'thailand-annual-event',
    title: { en: 'Annual Conference App', zh: '年會活動 App' },
    kicker: { en: 'From zero Angular to shipped in a month', zh: '從零學 Angular 到一個月上線' },
    year: '2025',
    role: { en: 'Front-end Engineer', zh: '前端工程師' },
    context: {
      en: 'Logistics group · annual partner conference in Bangkok',
      zh: '物流集團 · 曼谷年度合作夥伴大會',
    },
    summary: {
      en: 'A mobile web app for an international partner conference. I spent two weeks teaching myself Angular, then built the front-end by myself in about a month.',
      zh: '這是一場國際合作夥伴大會用的手機網頁 App。我花兩週自學 Angular，再用大約一個月，一個人把前端做完。',
    },
    stack: ['Angular', 'TypeScript', 'PrimeNG', 'Tailwind CSS', 'Swiper'],
    media: [
      {
        src: `${M('thailand-annual-event')}demo.mp4`,
        poster: `${M('thailand-annual-event')}demo-poster.jpg`,
        device: 'phone',
        alt: {
          en: 'Screen recording: login, agenda by day and session details',
          zh: '操作錄影：登入、每日議程、場次詳情',
        },
        caption: { en: 'Login → agenda → session', zh: '登入 → 議程 → 場次詳情' },
      },
    ],
    confidential: true,
    metrics: [
      { value: '2 wks', label: { en: 'to learn Angular', zh: '學會 Angular' } },
      { value: '~1 mo', label: { en: 'to ship the front-end solo', zh: '獨立完成前端' } },
    ],
    sections: [
      {
        heading: { en: 'The brief', zh: '任務' },
        body: [
          {
            en: 'Guests from partner companies abroad needed one place to see their own agenda, rooms and tables during a three-day conference, mostly on their phones.',
            zh: '來自海外合作夥伴的來賓，需要在三天的大會期間，用手機就能查到自己的議程、場地和桌號。',
          },
        ],
      },
      {
        heading: { en: 'What I built', zh: '我做了什麼' },
        body: [
          {
            en: 'A passwordless login with email and date of birth, so guests never had to create an account.',
            zh: '用 Email 加生日登入，來賓不需要另外註冊帳號。',
          },
          {
            en: 'A day-by-day agenda with swipeable date tabs, and a detail page for every session with location, time, room, speaker and table number.',
            zh: '可以左右滑動切換日期的議程，每個場次都有詳情頁，列出地點、時間、廳別、講者和桌號。',
          },
          {
            en: 'You can\'t reach the agenda without signing in; a route guard handles that. The layout was designed for phones first, with PrimeNG components and Tailwind CSS styling.',
            zh: '沒登入就進不了議程頁，這是用 route guard 擋的。版面先為手機設計，元件用 PrimeNG，樣式用 Tailwind CSS。',
          },
        ],
      },
      {
        heading: { en: 'What I learned', zh: '我學到的事' },
        body: [
          {
            en: 'Building something that really had to launch forced me to understand Angular fast: built-in control flow like @if, the forms API, passing data between components with @Input and @Output, and handling async data with RxJS.',
            zh: '做一個真的要上線的產品，逼著我很快搞懂 Angular：@if 這類內建流程控制、表單 API、元件之間用 @Input 和 @Output 傳資料，還有用 RxJS 處理非同步資料。',
          },
        ],
      },
    ],
  },
  {
    slug: 'datebook',
    title: { en: 'Datebook', zh: 'Datebook 旅行交友 App' },
    kicker: { en: 'UI/UX for a travel-meetup app', zh: '旅行交友 App 的 UI/UX 設計' },
    year: '2026',
    role: { en: 'UI/UX Designer · Co-founder team', zh: 'UI/UX 設計 · 共同創辦團隊' },
    context: { en: 'Side project with two co-founders · in development', zh: '與兩位共同創辦人的 side project · 開發中' },
    summary: {
      en: 'An iOS app that matches travelers with locals for a coffee, a walk or a night out. I designed the whole product experience, from sign-up and ID verification to browsing, requests, chat and guided experiences.',
      zh: '一個讓旅人和在地人約喝咖啡、散步或一起出門的 iOS App。我負責整個產品的 UI/UX，從註冊、身分驗證，到瀏覽、邀約、聊天和在地體驗。',
    },
    stack: ['Claude Design'],
    media: [
      {
        src: `${M('datebook')}demo.mp4`,
        poster: `${M('datebook')}demo-poster.jpg`,
        device: 'phone',
        alt: {
          en: 'Prototype walkthrough: travelers list, a local\'s profile, requests, chats, experiences and my profile',
          zh: '原型操作：旅人列表、在地人個人頁、邀約、聊天、在地體驗與個人檔案',
        },
        caption: { en: 'Interactive prototype', zh: '互動原型' },
      },
    ],
    confidential: false,
    metrics: [
      { value: '2', label: { en: 'user types: Traveler and Local', zh: '種使用者：旅人與在地人' } },
      { value: '4-digit', label: { en: 'code to verify every real-life meetup', zh: '碼確認每一次真實見面' } },
    ],
    sections: [
      {
        heading: { en: 'The idea', zh: '概念' },
        body: [
          {
            en: 'Travelers want someone who knows the city. Locals enjoy showing it. Datebook gets them to meet up for a coffee or a walk, without the endless swiping.',
            zh: '旅人想認識懂這座城市的人，在地人也樂意帶路。Datebook 讓雙方約出來見一面，喝杯咖啡或走一走，不用一直滑卡片。',
          },
        ],
      },
      {
        heading: { en: 'Designing for trust', zh: '為信任而設計' },
        body: [
          {
            en: 'Meeting a stranger needs trust, so it is built into the flow: a face scan verifies every account, ratings and meet counts sit on every profile, and both people confirm the meetup with a 4-digit code.',
            zh: '和陌生人見面需要信任，所以我把它放進流程裡：每個帳號都要臉部驗證，個人頁一定看得到評分和見面次數，見面時雙方再用 4 位數密碼互相確認。',
          },
          {
            en: 'Credits replace money, and you only earn them by meeting someone from a different city.',
            zh: '用點數取代金錢交易，而且只有跟不同城市的人見面，才拿得到點數。',
          },
        ],
      },
      {
        heading: { en: 'Visual language', zh: '視覺語言' },
        body: [
          {
            en: 'Mostly black and white with a single lime accent and big editorial headings. Cards lead with photos, so the first thing you see is people and places.',
            zh: '以黑白為主，只用一個萊姆綠點綴，配上雜誌感的大標題。卡片以照片為主，打開第一眼先看到人和地方。',
          },
        ],
      },
    ],
  },
  {
    slug: 'ai-cut',
    title: { en: 'AI Cut', zh: 'AI Cut 剪輯助手' },
    kicker: { en: 'An editing assistant for Premiere Pro', zh: 'Premiere Pro 剪輯助手' },
    year: '2026',
    role: { en: 'Designer & Developer (personal project)', zh: '設計與開發（個人專案）' },
    context: { en: 'Built for my own content production', zh: '為自己的影音創作而做' },
    summary: {
      en: 'Editing talking-head videos meant hours of cutting silences and typing captions. AI Cut handles the boring part: it detects silences for me to review, generates Traditional Chinese captions, and suggests short-form clips.',
      zh: '剪口播影片，最花時間的是剪掉停頓和打字幕。AI Cut 把這些無聊的工作接過去：找出無聲片段讓我確認、產生繁體中文字幕，還會建議可以剪成短影音的段落。',
    },
    stack: ['Claude Code (AI-assisted)', 'Premiere Pro CEP', 'JavaScript', 'Python', 'FFmpeg'],
    media: [
      {
        src: `${M('ai-cut')}demo.mp4`,
        poster: `${M('ai-cut')}demo-poster.jpg`,
        device: 'laptop',
        alt: {
          en: 'Screen recording: silence review window, toggling a region, adjusting the threshold and confirming the cut',
          zh: '操作錄影：無聲審查視窗、點選片段改為保留、調整門檻、確認切分',
        },
        caption: { en: 'Silence review window', zh: '無聲剪輯審查視窗' },
      },
    ],
    confidential: false,
    metrics: [],
    sections: [
      {
        heading: { en: 'The pain', zh: '痛點' },
        body: [
          {
            en: 'Existing tools either sat behind subscriptions or handled Traditional Chinese poorly. I wanted something that fit my exact workflow.',
            zh: '現有工具不是要訂閱，就是對繁體中文支援不好。我想要一個完全符合自己流程的工具。',
          },
        ],
      },
      {
        heading: { en: 'How it works', zh: '怎麼運作' },
        body: [
          {
            en: 'A review window shows the waveform with every silence marked in red. I can scrub, preview with silences skipped, and click any region to keep it. Confirming splits the timeline and selects the silent clips, so one keystroke deletes them.',
            zh: '審查視窗會顯示波形，無聲片段標成紅色。可以拖曳預覽、開啟「跳過無聲」直接聽剪完的節奏，點任何一段就能改成保留。按下確認後，時間軸會在無聲處切開並自動選取，一個按鍵就能刪掉。',
          },
          {
            en: 'Captions are generated in Traditional Chinese and land on the timeline as an editable caption track. A shorts mode exports 9:16 clips with burned-in captions.',
            zh: '字幕以繁體中文產生，直接變成時間軸上可編輯的字幕軌。短影音模式會輸出字幕燒好的 9:16 影片。',
          },
        ],
      },
      {
        heading: { en: 'What\'s next', zh: '下一步' },
        body: [
          { en: 'Still refining the UI; it will be open-sourced on GitHub.', zh: '還在調整介面，之後會放上 GitHub 開源。' },
        ],
      },
    ],
  },
  {
    slug: 'comment-pilot',
    title: { en: 'Comment Pilot', zh: 'Comment Pilot' },
    kicker: { en: 'Instagram comment-to-DM automation', zh: 'IG 留言自動私訊工具' },
    year: '2026',
    role: { en: 'Designer & Developer (personal project)', zh: '設計與開發（個人專案）' },
    context: { en: 'Built for my Instagram channel', zh: '為自己的 IG 頻道而做' },
    summary: {
      en: 'A desktop app that watches Instagram comments for a keyword and replies with a DM containing link buttons, a self-hosted alternative to ManyChat. No monthly fee, no contact limit, and all data stays on my own computer.',
      zh: '一個桌面 App：有人在 IG 留言關鍵字，就自動私訊他，私訊可以帶按鈕連結，功能類似 ManyChat。不收月費、不限聯絡人數，資料全部存在自己的電腦。',
    },
    stack: ['Claude Code (AI-assisted)', 'Electron', 'JavaScript', 'Instagram Graph API'],
    media: [
      {
        src: `${M('comment-pilot')}demo.mp4`,
        poster: `${M('comment-pilot')}demo-poster.jpg`,
        device: 'laptop',
        alt: {
          en: 'Screen recording: dashboard, automation editor with live DM preview',
          zh: '操作錄影：總覽、自動化編輯器與即時私訊預覽',
        },
        caption: { en: 'Dashboard → editor', zh: '總覽 → 編輯器' },
      },
    ],
    confidential: false,
    metrics: [],
    sections: [
      {
        heading: { en: 'Why I built it', zh: '為什麼做' },
        body: [
          {
            en: 'I wanted the ManyChat workflow without being locked into another subscription, and I wanted to own my audience data.',
            zh: '我想要 ManyChat 的流程，但不想再多綁一個訂閱，也想把受眾資料留在自己手上。',
          },
        ],
      },
      {
        heading: { en: 'How it works', zh: '怎麼運作' },
        body: [
          {
            en: 'An automation is a trigger (selected posts or the latest ten), an optional public reply, and a DM with link buttons. A live preview on the right shows exactly what the follower will see.',
            zh: '一個自動化由三部分組成：觸發（指定貼文或最近 10 則）、選用的公開回覆、帶按鈕的私訊。右側的即時預覽，就是對方實際會看到的畫面。',
          },
          {
            en: 'Keyword matching ignores case and full-width characters. Each person gets the DM once, failed sends retry three times, and the access token renews itself every 30 days.',
            zh: '關鍵字比對不分大小寫與全形半形。每個人只會收到一次，失敗會自動重試 3 次，Token 每 30 天自動延長。',
          },
          {
            en: 'It polls the official Graph API instead of using webhooks, so there is no server to run. Comments made while the app was closed are picked up within seven days.',
            zh: '透過官方 Graph API 定時讀取，不用 Webhook，也就不需要架伺服器。程式關掉期間的留言，7 天內重新打開都會補發。',
          },
        ],
      },
      {
        heading: { en: 'Privacy by default', zh: '預設保護隱私' },
        body: [
          {
            en: 'Tokens and collected emails are encrypted with the operating system\'s keychain, so copying the data file elsewhere reveals nothing.',
            zh: 'Token 和收集到的 Email 都用作業系統的金鑰加密，資料檔就算被複製走也讀不出內容。',
          },
        ],
      },
    ],
  },
];

/** 不做完整 case study 的工作，在作品頁清單下方一行帶過 */
export const OTHER_WORK: OtherWork[] = [
  {
    title: 'T3CO Website',
    note: {
      en: 'Coworking-space website (ASP.NET MVC): took over maintenance with the marketing team, contributing to +20% new customers month over month',
      zh: '共享辦公空間官網（ASP.NET MVC）：接手維護並配合行銷團隊改版，帶動新客戶月增 20%',
    },
    year: '2025 – 2026',
  },
  {
    title: 'WMS',
    note: {
      en: 'Warehouse management system, taken over mid-project',
      zh: '倉儲管理系統，專案中途接手',
    },
    year: '2025',
  },
  {
    title: 'T3CO Monitor',
    note: {
      en: 'Digital signage for the coworking space: content updates and AI-retouched photography',
      zh: '共享辦公空間的電子看板：內容更新與 AI 修圖',
    },
    year: '2026',
  },
];

export function findProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

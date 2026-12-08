import { OtherWork, Project } from './project.model';

/**
 * v1：作品資料先寫死在前端。v2：改成從 ASP.NET Core API 拿。
 * 每段文字都有 en / zh 兩個版本，語氣要口語，像在跟人講話。
 * 原則：只寫實際用到、能深入說明的技術。
 */
const M = (slug: string) => `/media/projects/${slug}/`;

export const PROJECTS: Project[] = [
  {
    slug: 't3ex-information-platform',
    title: { en: 'Group Information Platform', zh: '集團資訊整合平台' },
    kicker: { en: 'UI/UX for an internal group platform', zh: '集團內部平台的 UI/UX 設計' },
    year: '2025 – 2026',
    role: { en: 'UI/UX Designer', zh: 'UI/UX 設計' },
    context: {
      en: 'Logistics holding group · shown under a fictional brand (FARSAIL)',
      zh: '物流控股集團 · 以虛構品牌 FARSAIL 呈現',
    },
    summary: {
      en: 'Each company in the group had its own systems, spread all over the place. This platform puts them in one spot. I owned the UI/UX from start to finish.',
      zh: '集團旗下每間公司都有自己的系統，散在各處。這個平台把它們收進同一個地方，UI/UX 從頭到尾都是我負責。',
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
      { value: '75', label: { en: 'prototype pages, checked one by one', zh: '頁原型，一頁一頁看過' } },
      { value: '10', label: { en: 'layout types pulled out of them', zh: '種版型，從裡面整理出來' } },
      { value: '4', label: { en: 'roles, each with its own permissions', zh: '種角色，各自有不同權限' } },
    ],
    sections: [
      {
        heading: { en: 'The problem', zh: '問題' },
        body: [
          {
            en: 'The group has several companies, and each one used its own tools. People jumped between systems that looked and worked differently. And every new screen was designed from scratch.',
            zh: '集團有好幾間公司，每間都用自己的系統。同事每天在長相、操作都不一樣的工具之間跳來跳去，而且每做一個新畫面，都要從零開始畫。',
          },
        ],
      },
      {
        heading: { en: 'From 75 pages to 10 layouts', zh: '從 75 頁到 10 種版型' },
        body: [
          {
            en: 'I went through all 75 prototype pages. I ignored what each page said and only looked at how it was laid out. That gave me 10 layout types. Now a new feature starts by picking one of them, not from a blank page.',
            zh: '我把 75 頁原型全部看過一遍。不看頁面寫什麼，只看它的骨架怎麼排，最後整理出 10 種版型。現在要做新功能，先從這 10 種挑一個，不用再從白紙開始。',
          },
          {
            en: 'Then I made one table for the 4 roles: on each layout, what can they see and what can they click? Developers stopped asking me who gets which button, because the answer was already in the table.',
            zh: '接著我做了一張表，列出 4 種角色在每種版型上看得到什麼、按得到什麼。工程師不用再跑來問「這顆按鈕誰看得到」，答案都在表上。',
          },
        ],
      },
      {
        heading: { en: 'Quiet on purpose', zh: '刻意安靜的畫面' },
        body: [
          {
            en: 'Everything is flat blue, no gradients. Red, yellow and green only show up for status. So when you see one, something actually needs you.',
            zh: '整個平台都用扁平的藍色，不用漸層。紅、黃、綠只拿來表示狀態，平常不出現，所以一看到就知道有事要處理。',
          },
          {
            en: 'Colours are set up in two layers. One is the palette itself. The other says what each colour is for, like "main" or "warning". To change the brand colour, you change one line.',
            zh: '顏色分成兩層管理：一層是色票本身，一層是用途，例如「主色」「警示色」。要換品牌色，只要改一個地方。',
          },
        ],
      },
    ],
  },
  {
    slug: 't3ex-website',
    title: { en: 'Corporate Website V2', zh: '集團官網 V2' },
    kicker: { en: 'A 63-page corporate site, rebuilt in Angular', zh: '63 頁的企業官網，用 Angular 重建' },
    year: '2026',
    role: { en: 'Front-end Engineer · Unreleased', zh: '前端工程師 · 尚未上線' },
    context: {
      en: 'Logistics holding group · corporate & investor relations site',
      zh: '物流控股集團 · 企業與投資人關係網站',
    },
    summary: {
      en: 'The group\'s public website: services, ESG, investor relations and news. The designer handed me 63 finished HTML pages, and I moved them into Angular one by one, with an AI workflow I set up myself. It was done before I left. It just hasn\'t launched yet.',
      zh: '集團的對外官網，有服務、ESG、投資人關係和最新消息。設計師給了我 63 頁做好的 HTML，我用自己設計的 AI 工作流程，一頁一頁搬進 Angular。離職前就做完了，只是還沒上線。',
    },
    stack: ['Angular 20', 'PrimeNG', 'Tailwind CSS', 'SCSS', 'Claude Code'],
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
      { value: '63', label: { en: 'designer HTML pages moved into Angular', zh: '頁設計師 HTML，搬進 Angular' } },
      { value: '3', label: { en: 'checks every phase had to pass', zh: '道檢查，每個階段都要過' } },
    ],
    sections: [
      {
        heading: { en: 'The brief', zh: '任務' },
        body: [
          {
            en: 'The design was already approved: 63 static HTML pages. My job was to turn them into Angular without changing a thing. Same layout, same animations.',
            zh: '設計已經定稿了，一共 63 頁靜態 HTML。我的任務是把它們轉成 Angular，而且什麼都不能變，版面一樣、動畫也一樣。',
          },
        ],
      },
      {
        heading: { en: 'How I did it', zh: '我怎麼做' },
        body: [
          {
            en: 'Before letting AI touch anything, I wrote it a rulebook (a harness spec): where folders, components and routes go, a do-not-touch list so it never edits the original HTML, and a checkpoint before every phase.',
            zh: '在讓 AI 動手之前，我先幫它寫了一份規則書（harness 規格）：資料夾、元件、路由要放哪裡；一份「不准動」清單，讓它不會改到原始 HTML；還有每個階段開始前都要過的檢查點。',
          },
          {
            en: 'Each phase had to pass three checks before moving on: the build works, every page opens, and it looks the same as the original side by side. Then I committed and wrote down what happened in a dev log.',
            zh: '每個階段都要過三關才能往下走：build 成功、每一頁都打得開、跟原始 HTML 並排比對長得一樣。過了就 commit，再把過程記進開發日誌。',
          },
        ],
      },
    ],
  },
  {
    slug: 'thailand-annual-event',
    title: { en: 'Annual Conference App', zh: '年會活動 App' },
    kicker: { en: 'Learned Angular in two weeks, shipped in a month', zh: '兩週學會 Angular，一個月上線' },
    year: '2025',
    role: { en: 'Front-end Engineer', zh: '前端工程師' },
    context: {
      en: 'Logistics group · annual partner conference in Bangkok',
      zh: '物流集團 · 曼谷年度合作夥伴大會',
    },
    summary: {
      en: 'A mobile web app for an international partner conference in Bangkok. I had never used Angular. I spent two weeks learning it, then built the whole front-end on my own in about a month.',
      zh: '這是曼谷一場國際合作夥伴大會用的手機網頁 App。我之前沒碰過 Angular，花兩週自學，再用大約一個月，一個人把整個前端做完。',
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
      { value: '~1 mo', label: { en: 'to build the front-end on my own', zh: '一個人做完前端' } },
    ],
    sections: [
      {
        heading: { en: 'The brief', zh: '任務' },
        body: [
          {
            en: 'Guests flew in from partner companies abroad for three days. They needed one place, on their phone, to check their agenda, rooms and table numbers.',
            zh: '海外合作夥伴的來賓要來參加三天的大會，他們需要一個地方，用手機就能查自己的議程、場地和桌號。',
          },
        ],
      },
      {
        heading: { en: 'What I built', zh: '我做了什麼' },
        body: [
          {
            en: 'Guests sign in with their email and date of birth, so nobody has to create an account.',
            zh: '來賓用 Email 加生日登入，不用另外註冊帳號。',
          },
          {
            en: 'An agenda you swipe through day by day. Tap any session to see where, when, which room, who is speaking and your table.',
            zh: '議程可以左右滑動切換日期，點進任何一個場次，就看得到地點、時間、廳別、講者和自己的桌號。',
          },
          {
            en: 'If you\'re not signed in, you can\'t open the agenda; a route guard takes care of that. Everything was designed for phones first.',
            zh: '沒登入就進不了議程頁，這是用 route guard 擋的。整個版面都是先為手機設計。',
          },
        ],
      },
      {
        heading: { en: 'What I learned', zh: '我學到的事' },
        body: [
          {
            en: 'A real launch date forced me to learn Angular fast: how to split a page into components, how to pass data between them, and how to get data from an API onto the screen.',
            zh: '有一個真的要上線的日期壓著，逼我很快把 Angular 的基本功學起來：畫面怎麼拆成元件、元件之間怎麼傳資料、怎麼把 API 的資料顯示到畫面上。',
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
    context: { en: 'Side project with two co-founders · in development', zh: '跟兩位共同創辦人一起做的 side project · 開發中' },
    summary: {
      en: 'An iOS app that gets travelers and locals together for a coffee, a walk or a night out. I designed the whole experience: sign-up, ID check, browsing, requests, chat and local experiences.',
      zh: '一個讓旅人跟在地人約出來喝咖啡、散步或一起出門的 iOS App。整個體驗都是我設計的：註冊、身分驗證、瀏覽、邀約、聊天，還有在地體驗。',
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
      { value: '2', label: { en: 'kinds of users: travelers and locals', zh: '種使用者：旅人和在地人' } },
      { value: '4', label: { en: 'digit code to confirm every real meetup', zh: '位數密碼，確認每一次真的見到面' } },
    ],
    sections: [
      {
        heading: { en: 'The idea', zh: '概念' },
        body: [
          {
            en: 'Travelers want someone who knows the city. Locals like showing it off. Datebook gets them to actually meet, for a coffee or a walk, without endless swiping.',
            zh: '旅人想找懂這座城市的人，在地人也喜歡帶路。Datebook 讓兩邊真的約出來見面，喝杯咖啡、走一走，不用一直滑卡片。',
          },
        ],
      },
      {
        heading: { en: 'Designing for trust', zh: '為信任而設計' },
        body: [
          {
            en: 'Meeting a stranger takes trust, so I built it into the flow. Every account does a face scan. Every profile shows ratings and how many meetups they\'ve done. And when you meet, you both confirm with a 4-digit code.',
            zh: '跟陌生人見面需要信任，所以我把信任放進流程裡：每個帳號都要做臉部驗證，個人頁一定看得到評分和見面次數，見面時雙方再用 4 位數密碼互相確認。',
          },
          {
            en: 'No money changes hands. You earn credits, and only by meeting someone from a different city.',
            zh: '這裡不用錢，用點數。而且只有跟不同城市的人見面，才拿得到點數。',
          },
        ],
      },
      {
        heading: { en: 'Visual language', zh: '視覺語言' },
        body: [
          {
            en: 'Mostly black and white, one lime accent, big magazine-style headlines. Cards lead with photos, so the first thing you see is people and places.',
            zh: '以黑白為主，只用一個萊姆綠點綴，配上雜誌感的大標題。卡片以照片為主，打開第一眼看到的是人和地方。',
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
    role: { en: 'Product design, built with Claude Code (personal project)', zh: '產品設計，用 Claude Code 開發（個人專案）' },
    context: { en: 'Built for my own videos', zh: '為自己的影片而做' },
    summary: {
      en: 'Editing talking-head videos used to mean hours of cutting pauses and typing captions. AI Cut takes over the boring part. It finds the silences for me to check, writes Traditional Chinese captions, and suggests clips for short-form videos.',
      zh: '剪口播影片，最花時間的是剪掉停頓和打字幕。AI Cut 把這些無聊的事接過去：找出沒聲音的片段讓我確認、產生繁體中文字幕，還會建議哪些段落可以剪成短影音。',
    },
    stack: ['Claude Code', 'Premiere Pro plugin'],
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
            en: 'The tools out there either wanted a monthly subscription or were bad at Traditional Chinese. So I thought: why not build one that fits exactly how I edit?',
            zh: '市面上的工具，不是要月費，就是繁體中文做得不好。所以我想：為什麼不自己做一個，完全照我剪片的習慣來？',
          },
        ],
      },
      {
        heading: { en: 'How it works', zh: '怎麼運作' },
        body: [
          {
            en: 'A review window shows the audio waveform with every silence marked in red. I can scrub through it, play it back with the silences skipped, and click any red part to keep it. When I confirm, it cuts the timeline and selects all the silent clips, so one key deletes them.',
            zh: '審查視窗會顯示聲音的波形，沒聲音的地方標成紅色。我可以拖著預覽，也可以開「跳過無聲」直接聽剪完的節奏，哪一段想留就點一下。按下確認，時間軸就會在無聲處切開並全選，按一個鍵就刪掉。',
          },
          {
            en: 'Captions come out in Traditional Chinese and land on the timeline as a track I can still edit. There\'s also a shorts mode that exports 9:16 clips with the captions burned in.',
            zh: '字幕直接用繁體中文產生，變成時間軸上一條還能編輯的字幕軌。另外有短影音模式，會輸出字幕已經壓好的 9:16 影片。',
          },
        ],
      },
      {
        heading: { en: 'How I built it', zh: '我怎麼做的' },
        body: [
          {
            en: 'I designed how it works and how it looks, and wrote the code together with Claude Code. My part was deciding what to build, testing it on my own videos, and sending it back whenever something felt wrong.',
            zh: '怎麼運作、長什麼樣子是我設計的，程式是跟 Claude Code 一起寫的。我負責決定要做什麼，拿自己的影片實際測，哪裡不順就退回去改。',
          },
        ],
      },
      {
        heading: { en: 'What\'s next', zh: '下一步' },
        body: [
          { en: 'I\'m still polishing the UI. After that, it goes open source on GitHub.', zh: '介面還在調，之後會放上 GitHub 開源。' },
        ],
      },
    ],
  },
  {
    slug: 'comment-pilot',
    title: { en: 'Comment Pilot', zh: 'Comment Pilot' },
    kicker: { en: 'Instagram comment-to-DM automation', zh: 'IG 留言自動私訊工具' },
    year: '2026',
    role: { en: 'Product design, built with Claude Code (personal project)', zh: '產品設計，用 Claude Code 開發（個人專案）' },
    context: { en: 'Built for my Instagram account', zh: '為自己的 IG 帳號而做' },
    summary: {
      en: 'A desktop app that works like ManyChat. When someone comments a keyword on my Instagram post, it sends them a DM with link buttons. No monthly fee, and all the data stays on my own computer.',
      zh: '一個像 ManyChat 的桌面 App：有人在我的 IG 貼文留言關鍵字，它就自動私訊對方，訊息裡可以放按鈕連結。不用月費，資料也全部留在自己的電腦。',
    },
    stack: ['Claude Code', 'Electron', 'Instagram API'],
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
            en: 'I wanted the ManyChat workflow without paying for one more subscription. And I wanted my audience data to stay with me.',
            zh: '我想要 ManyChat 那套流程，但不想再多付一個訂閱，也想把受眾資料留在自己手上。',
          },
        ],
      },
      {
        heading: { en: 'How it works', zh: '怎麼運作' },
        body: [
          {
            en: 'Each automation has three parts: which posts to watch (ones I pick, or the latest ten), an optional public reply, and the DM with buttons. A live preview on the right shows exactly what the person will get.',
            zh: '每個自動化有三個部分：要盯哪些貼文（自己挑，或最近 10 則）、要不要公開回覆、還有帶按鈕的私訊。右邊的即時預覽，就是對方實際會收到的樣子。',
          },
          {
            en: 'Keywords match whether they\'re typed in upper or lower case, full-width or half-width. Each person only gets the DM once, and if sending fails, it tries again, up to three times.',
            zh: '關鍵字不管大小寫、全形半形都對得到。每個人只會收到一次，發送失敗會自動再試，最多 3 次。',
          },
          {
            en: 'Instead of waiting for Instagram to notify a server, the app checks for new comments every so often. So there\'s no server to run. If the app was closed, it catches up on the last seven days of comments when I open it again.',
            zh: '它不是等 IG 通知伺服器，而是自己每隔一段時間去問有沒有新留言，所以不用架伺服器。程式關掉的那段時間，重新打開時會把 7 天內的留言補發。',
          },
        ],
      },
      {
        heading: { en: 'How I built it', zh: '我怎麼做的' },
        body: [
          {
            en: 'Same as AI Cut: I designed the flows and screens, and wrote the code together with Claude Code. Login tokens and collected emails are locked with the computer\'s own built-in encryption, so the data file is useless on any other machine.',
            zh: '跟 AI Cut 一樣，流程和畫面是我設計的，程式是跟 Claude Code 一起寫的。登入用的 Token 和收集到的 Email，都用電腦內建的加密功能鎖起來，資料檔複製到別台電腦也打不開。',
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
      en: 'Coworking-space website (ASP.NET Core MVC). Took it over and worked with marketing on new contact options, promotions and blog posts; new customers grew 20% month over month within two months',
      zh: '共享辦公空間官網（ASP.NET Core MVC）：接手維護，跟行銷團隊一起上架聯絡管道、廣告和 Blog，2 個月內新客數每月成長 20%',
    },
    year: '2025 – 2026',
  },
  {
    title: 'WMS',
    note: {
      en: 'Warehouse management system, joined halfway through the project',
      zh: '倉儲管理系統，專案做到一半接手',
    },
    year: '2025',
  },
  {
    title: 'T3CO Monitor',
    note: {
      en: 'Digital signage for the coworking space: kept the content updated and retouched photos with AI',
      zh: '共享辦公空間的電子看板：更新內容、用 AI 修照片',
    },
    year: '2026',
  },
];

export function findProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

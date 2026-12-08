import { DOCUMENT, Injectable, afterNextRender, inject, signal } from '@angular/core';

/** 網站支援的語系 */
export type Lang = 'en' | 'zh';

/** 雙語文字：資料檔裡所有會顯示的字都用這個型別 */
export interface Txt {
  en: string;
  zh: string;
}

const STORAGE_KEY = 'lang';

/** 介面上固定的字（導覽、標籤、按鈕）。作品內容放在 projects.data.ts */
const UI = {
  'nav.work': { en: 'Work', zh: '作品' },
  'nav.contact': { en: 'Contact', zh: '聯絡' },
  'nav.about': { en: 'About', zh: '關於' },
  'nav.home': { en: 'Home', zh: '首頁' },
  'nav.label': { en: 'Main', zh: '主選單' },
  'lang.switchLabel': { en: 'Language: English. Switch to Chinese', zh: '語言：中文，切換成英文' },
  'skip': { en: 'Skip to content', zh: '跳到主要內容' },

  'home.eyebrow': { en: 'Front-end Engineer & UI/UX · Taipei', zh: '前端工程師 兼 UI/UX · 台北' },
  'home.title1': { en: 'From design to code,', zh: '從設計到前端，' },
  'home.title2': { en: 'I own it all.', zh: '一手包辦。' },
  'home.lede': {
    en: 'Design school, self-taught code. At my last job, at a logistics group, I designed the UI/UX of its internal platform and built Angular front-ends for its conference app and corporate site. I like turning messy tools into calm, consistent products.',
    zh: '設計系出身，自學寫程式。上一份工作在物流集團，我負責內部平台的 UI/UX，也用 Angular 做了年會 App 和集團官網。我喜歡把雜亂的系統，整理成清楚、一致的產品。',
  },
  'home.ctaWork': { en: 'See selected work', zh: '看作品' },
  'home.ctaContact': { en: 'Get in touch', zh: '聯絡我' },
  'home.ctaAbout': { en: 'More about me', zh: '更多關於我' },

  'about.eyebrow': { en: 'About', zh: '關於我' },
  'about.title': { en: 'Designer by training, engineer by obsession.', zh: '學設計出身，後來迷上寫程式。' },
  'about.lede': {
    en: "I'm Watson, a front-end engineer in Taipei with a design background. I turn Figma designs into clean, component-based Angular interfaces, and I use AI to ship faster. Because I own both the design and the code, what gets built matches what was designed. Outside work, I co-run a fitness community and keep learning.",
    zh: '我是 Watson，台北的前端工程師，設計出身。我擅長把 Figma 設計稿做成乾淨、元件化的 Angular 介面，也會用 AI 加快開發。設計和程式都自己來，做出來的成品就會跟設計稿一致。工作之外，我跟夥伴一起經營運動社群，也一直在學新東西。',
  },
  'about.experience': { en: 'Experience', zh: '工作經歷' },
  'about.education': { en: 'Education', zh: '學歷' },
  'about.communities': { en: 'Community', zh: '社群經營' },
  'about.skills': { en: 'Skills', zh: '技能總覽' },
  'about.learning': { en: 'Always learning', zh: '熱愛學習' },
  'about.cta': { en: 'Let\'s work together', zh: '一起合作' },

  'work.title': { en: 'Selected work', zh: '精選作品' },
  'work.also': { en: 'Also worked on', zh: '其他參與' },

  'detail.role': { en: 'Role', zh: '角色' },
  'detail.year': { en: 'Year', zh: '年份' },
  'detail.context': { en: 'Context', zh: '背景' },
  'detail.stack': { en: 'Stack', zh: '技術' },
  'detail.confidential': {
    en: 'Client work. Screens are recreated or redacted with sample data to protect confidential information.',
    zh: '公司專案：畫面用假資料重建或遮掉，保護機密。',
  },
  'detail.enlarge': { en: 'View larger', zh: '放大檢視' },
  'detail.demos': { en: 'Demos', zh: '作品錄影' },
  'detail.metrics': { en: 'Key numbers', zh: '關鍵數字' },
  'detail.more': { en: 'More projects', zh: '更多作品' },
  'detail.close': { en: 'Close', zh: '關閉' },
  'detail.allWork': { en: 'All work', zh: '全部作品' },
  'detail.next': { en: 'Next', zh: '下一個' },
  'detail.notFound': { en: 'Project not found', zh: '找不到這個作品' },
  'detail.back': { en: '← Back to work', zh: '← 回到作品' },

  'contact.eyebrow': { en: 'Contact', zh: '聯絡' },
  'contact.title': { en: 'Hiring or have a project? Let\'s talk.', zh: '有職缺或案子，歡迎找我聊。' },
  'contact.lede': {
    en: 'Open to front-end and design-engineer roles, remote or in Taipei, and to freelance projects.',
    zh: '正在找前端或設計工程師的工作（遠端或台北），也接案。',
  },
  'contact.sayHello': { en: 'Say hello', zh: '寄信給我' },
  'contact.open': { en: 'Open', zh: '開啟' },

  'notFound.code': { en: 'Error 404', zh: '錯誤 404' },
  'notFound.title': { en: 'Page not found', zh: '找不到這一頁' },
  'notFound.back': { en: '← Back home', zh: '← 回到首頁' },
} satisfies Record<string, Txt>;

export type UiKey = keyof typeof UI;

/**
 * 語系服務（不用額外套件）：
 * - lang 是 signal，切換時所有用到的畫面自動更新
 * - build 時（SSG）一律輸出英文；瀏覽器載入後，再套用使用者上次的選擇或瀏覽器語言
 * - 對應：React 會用 Context + useState；Angular 這裡用 root service + signal
 */
@Injectable({ providedIn: 'root' })
export class I18n {
  private readonly doc = inject(DOCUMENT);
  readonly lang = signal<Lang>('en');

  constructor() {
    afterNextRender(() => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(STORAGE_KEY);
      } catch {
        /* 無痕模式等情況讀不到，就用瀏覽器語言 */
      }
      const initial: Lang =
        saved === 'zh' || saved === 'en' ? saved : navigator.language.toLowerCase().startsWith('zh') ? 'zh' : 'en';
      this.set(initial, false);
    });
  }

  set(lang: Lang, remember = true): void {
    this.lang.set(lang);
    this.doc.documentElement.lang = lang === 'zh' ? 'zh-Hant-TW' : 'en';
    if (!remember) return;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* 存不了也沒關係，只是下次不會記得 */
    }
  }

  toggle(): void {
    this.set(this.lang() === 'en' ? 'zh' : 'en');
  }

  /** 介面字串 */
  t(key: UiKey): string {
    return UI[key][this.lang()];
  }

  /** 資料裡的雙語文字 */
  tr(text: Txt): string {
    return text[this.lang()];
  }
}

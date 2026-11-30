import { Txt } from '../core/i18n';

/** 作品資料的型別。v2 時後端的 DTO 也會長這樣，前後端共用同一份「契約」。 */
export interface ProjectMetric {
  value: string;
  label: Txt;
}

export interface ProjectSection {
  heading: Txt;
  body: Txt[];
}

/**
 * 作品的動態展示（只放影片，不放靜態圖）。
 * src 是「螢幕畫面」的錄影：
 * - phone：直式 780×1688，放進 iPhone 外框
 * - laptop：16:10 左右的橫式錄影，放進 MacBook 外框
 */
export interface ProjectMedia {
  src: string;
  poster: string;
  device: 'phone' | 'laptop';
  alt: Txt;
  caption?: Txt;
}

export interface Project {
  slug: string;
  title: Txt;
  kicker: Txt;
  year: string;
  role: Txt;
  context: Txt;
  summary: Txt;
  stack: string[];
  /** 第一支影片同時當作封面（作品列表 hover 預覽也用它） */
  media: ProjectMedia[];
  /** 前公司作品：只放去敏感化畫面，頁面上會顯示說明 */
  confidential: boolean;
  metrics: ProjectMetric[];
  sections: ProjectSection[];
}

export interface OtherWork {
  title: string;
  note: Txt;
  year: string;
}

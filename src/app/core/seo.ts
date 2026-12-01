import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

/** 正式網址：canonical 和社群預覽圖都要用完整網址 */
export const SITE_URL = 'https://watsonli.com';
const DEFAULT_IMAGE = '/og.png';

export interface SeoData {
  title: string;
  description: string;
  /** 這一頁的路徑，例如 '/work/datebook' */
  path: string;
  /** 社群預覽圖（站內路徑），沒給就用預設的 og.png */
  image?: string;
  /** 404 這種不該被搜尋引擎收錄的頁面 */
  noindex?: boolean;
}

/**
 * 每一頁的 <title>、description、Open Graph（LinkedIn、LINE、FB 預覽）和 canonical。
 * SSG 時在 build 階段就寫進每一頁的 HTML，爬蟲和社群預覽都讀得到。
 * 對照：React 會用 react-helmet 或 Next.js 的 metadata；Angular 用內建的 Title + Meta service。
 */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly titleSvc = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  set({ title, description, path, image = DEFAULT_IMAGE, noindex = false }: SeoData): void {
    const url = SITE_URL + path;
    const imageUrl = SITE_URL + image;

    this.titleSvc.setTitle(title);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: noindex ? 'noindex' : 'index, follow' });

    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: 'Watson Li' });
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:image', content: imageUrl });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });

    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.doc.createElement('link');
      link.rel = 'canonical';
      this.doc.head.appendChild(link);
    }
    link.href = url;
  }
}

import { Component, afterNextRender, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { OTHER_WORK, PROJECTS } from '../../data/projects.data';
import { SITE } from '../../data/site.data';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';
import { Media } from '../../components/media/media';
import { Scramble } from '../../core/scramble';
import { revealOnScroll, useScrollMotion } from '../../core/scroll-motion';

/** 作品列表：大字清單，滑到哪一列，右側固定位置就播那一個作品的錄影 */
@Component({
  selector: 'app-work',
  imports: [RouterLink, Media, Scramble],
  templateUrl: './work.html',
  styleUrl: './work.scss',
})
export class Work {
  protected readonly i18n = inject(I18n);
  protected readonly projects = PROJECTS;
  protected readonly otherWork = OTHER_WORK;
  protected readonly site = SITE;
  /** 目前滑鼠停在哪一個作品上（null = 沒有） */
  protected readonly active = signal<number | null>(null);
  /** 有滑鼠的裝置才渲染右側預覽；手機不渲染，就不會偷偷下載 6 支影片 */
  protected readonly canHover = signal(false);

  constructor() {
    const seo = inject(Seo);
    effect(() =>
      seo.set({ title: `${this.i18n.t('work.title')} · ${SITE.name}`, description: this.i18n.t('home.lede'), path: '/work' }),
    );
    afterNextRender(() => this.canHover.set(window.matchMedia('(hover: hover) and (pointer: fine)').matches));
    useScrollMotion(({ gsap, root }) => revealOnScroll(gsap, root));
  }

  protected pad(i: number): string {
    return String(i + 1).padStart(2, '0');
  }

  protected enter(i: number): void {
    this.active.set(i);
  }

  protected leave(): void {
    this.active.set(null);
  }
}

import { Component, DestroyRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';
import { SITE } from './data/site.data';
import { Cursor } from './components/cursor/cursor';
import { Scrollbar } from './components/scrollbar/scrollbar';
import { I18n } from './core/i18n';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Cursor, Scrollbar],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly site = SITE;
  protected readonly i18n = inject(I18n);

  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );
  /** 首頁和作品列表是藍底，其他頁（作品內頁、聯絡、404）是綠底；固定 header 跟著頁面走 */
  protected readonly onBlue = computed(() => {
    const path = this.url().split(/[?#]/)[0];
    return path === '/' || path === '/work';
  });

  /** 往下捲就把 header 收起來，往上捲（或回到頂端）再出現 */
  protected readonly barHidden = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      let lastY = window.scrollY;
      let ticking = false;
      const update = () => {
        const y = window.scrollY;
        const delta = y - lastY;
        if (y < 80) this.barHidden.set(false);
        else if (delta > 6) this.barHidden.set(true);
        else if (delta < -6) this.barHidden.set(false);
        if (Math.abs(delta) > 6 || y < 80) lastY = y;
        ticking = false;
      };
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(update);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });
    // 換頁時一定先把 header 叫回來
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe(() => this.barHidden.set(false));
  }
}

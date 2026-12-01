import { Component, ElementRef, computed, effect, inject, input, viewChild } from '@angular/core';
import { ProjectMedia } from '../../data/project.model';
import { I18n } from '../../core/i18n';

/**
 * 作品的動態展示（只放螢幕錄影）：
 * - phone：錄影放進 iPhone 外框（389×800，螢幕 x 17–373、y 14–787）
 * - laptop：錄影放進 MacBook 外框（800×485，螢幕 x 81–720、y 15–431）
 * 外框圖疊在最上層，錄影墊在底下的螢幕區域。
 * playing=false 時暫停（作品列表的 hover 預覽只播目前那一支，省效能）。
 */
@Component({
  selector: 'app-media',
  // 影片 autoplay 會在 hydration 前就改動 DOM，這個元件交給瀏覽器端重新渲染比較穩
  host: { ngSkipHydration: 'true', '[class]': '"is-" + media().device' },
  template: `
    <div [class]="media().device">
      <div class="screen">
        <video #vid [src]="media().src" [attr.poster]="media().poster" [muted]="true" loop playsinline
               [autoplay]="playing()" preload="metadata" [attr.aria-label]="alt()"></video>
      </div>
      <img class="frame" [src]="frame()" alt="" aria-hidden="true" />
    </div>
  `,
  styles: `
    :host { display: grid; place-items: center; aspect-ratio: var(--ratio, 4 / 5); }
    :host(.is-laptop) { --ratio: 800 / 485; }
    video { width: 100%; height: 100%; object-fit: cover; object-position: top; display: block; }
    .phone, .laptop { position: relative; filter: drop-shadow(0 1.5rem 2rem rgb(0 0 0 / .22)); }
    .phone { height: 100%; aspect-ratio: 389 / 800; }
    .laptop { width: 100%; aspect-ratio: 800 / 485; }
    .screen { position: absolute; overflow: hidden; background: #fff; }
    .phone .screen { left: 4.37%; top: 1.75%; width: 91.52%; height: 96.63%; border-radius: 12% / 5.6%; }
    .laptop .screen { left: 10.125%; top: 3.093%; width: 79.875%; height: 85.773%; border-radius: .6% / 1%; background: #000; }
    .frame { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: fill; pointer-events: none; }
  `,
})
export class Media {
  readonly media = input.required<ProjectMedia>();
  readonly playing = input(true);

  private readonly i18n = inject(I18n);
  private readonly video = viewChild<ElementRef<HTMLVideoElement>>('vid');

  protected readonly alt = computed(() => this.i18n.tr(this.media().alt));
  protected readonly frame = computed(() =>
    this.media().device === 'phone' ? '/media/frames/iphone.webp' : '/media/frames/macbook.webp',
  );

  constructor() {
    // 注意：muted 用 [muted]="true" 綁 property。元件由瀏覽器端重新渲染（ngSkipHydration），
    // video 是 JS 動態建立的，只寫 muted attribute 不會讓它真的靜音，瀏覽器就會擋掉自動播放。
    effect(() => {
      const el = this.video()?.nativeElement;
      if (!el || typeof el.play !== 'function') return; // SSG（Node）沒有真正的 video
      if (this.playing()) el.play().catch(() => {});
      else el.pause();
    });
  }
}

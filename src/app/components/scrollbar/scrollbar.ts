import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal, viewChild } from '@angular/core';

const CAP = 12; // 上下節點直徑（px）
const THUMB = 16; // 滑動桿直徑（px）

/**
 * 自訂捲軸：上下兩個實心圓是頭尾節點，中間一條直線，實心圓滑動桿。
 * 滑動桿最高只到上節點的下緣、最低只到下節點的上緣，不會重疊。
 * 只在有滑鼠的裝置顯示（觸控裝置保留系統捲軸），頁面不夠長時自動隱藏。
 */
@Component({
  selector: 'app-scrollbar',
  host: {
    'aria-hidden': 'true',
    '[class.is-on]': 'visible()',
    '(pointerdown)': 'down($event)',
    '(pointermove)': 'move($event)',
    '(pointerup)': 'up()',
    '(pointercancel)': 'up()',
  },
  template: `
    <i class="line"></i>
    <i class="cap cap--top"></i>
    <i class="cap cap--bottom"></i>
    <i #thumb class="thumb" [class.is-drag]="dragging()"></i>
  `,
  styles: `
    :host {
      position: fixed; z-index: 40; right: .9rem; top: 5.5rem; bottom: 1rem; width: 20px;
      cursor: pointer; touch-action: none; opacity: 0; pointer-events: none;
      transition: opacity .3s var(--ease-out);
    }
    :host(.is-on) { opacity: 1; pointer-events: auto; }
    @media (hover: none), (pointer: coarse) { :host { display: none; } }
    i { position: absolute; left: 50%; translate: -50% 0; display: block; }
    .line { top: 0; bottom: 0; width: 1.5px; background: var(--fg); }
    .cap { width: 12px; height: 12px; border-radius: 50%; background: var(--fg); }
    .cap--top { top: 0; }
    .cap--bottom { bottom: 0; }
    .thumb {
      top: 0; width: 16px; height: 16px; border-radius: 50%; background: var(--fg);
      will-change: transform; transition: scale .15s var(--ease-out);
    }
    :host(:hover) .thumb, .thumb.is-drag { scale: 1.2; }
  `,
})
export class Scrollbar {
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly thumb = viewChild.required<ElementRef<HTMLElement>>('thumb');
  protected readonly visible = signal(false);
  protected readonly dragging = signal(false);
  private grabOffset = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const doc = document.documentElement;
      doc.classList.add('custom-scrollbar');
      let frame = 0;
      const sync = () => {
        frame = 0;
        const max = doc.scrollHeight - window.innerHeight;
        this.visible.set(max > 8);
        const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        const { min, range } = this.track();
        this.thumb().nativeElement.style.transform = `translateY(${min - THUMB / 2 + p * range}px)`;
      };
      const schedule = () => { if (!frame) frame = requestAnimationFrame(sync); };
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
      // 換頁、圖片或影片載入後頁面長度會變
      const ro = new ResizeObserver(schedule);
      ro.observe(document.body);
      sync();
      destroyRef.onDestroy(() => {
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
        ro.disconnect();
        if (frame) cancelAnimationFrame(frame);
        doc.classList.remove('custom-scrollbar');
      });
    });
  }

  /** 滑動桿中心可移動的範圍：上節點下緣 + 半顆桿 到 下節點上緣 - 半顆桿 */
  private track(): { min: number; range: number } {
    const h = (this.host.nativeElement as HTMLElement).clientHeight;
    const min = CAP + THUMB / 2;
    return { min, range: Math.max(0, h - 2 * CAP - THUMB) };
  }

  protected down(e: PointerEvent): void {
    const el = this.host.nativeElement as HTMLElement;
    el.setPointerCapture(e.pointerId);
    this.dragging.set(true);
    const thumbRect = this.thumb().nativeElement.getBoundingClientRect();
    const onThumb = e.clientY >= thumbRect.top && e.clientY <= thumbRect.bottom;
    // 抓住滑動桿時保持抓的位置；點在線上則讓桿中心直接跳過去
    this.grabOffset = onThumb ? e.clientY - (thumbRect.top + THUMB / 2) : 0;
    this.scrollTo(e.clientY, !onThumb);
  }

  protected move(e: PointerEvent): void {
    if (this.dragging()) this.scrollTo(e.clientY, false);
  }

  protected up(): void {
    this.dragging.set(false);
  }

  private scrollTo(clientY: number, smooth: boolean): void {
    const top = (this.host.nativeElement as HTMLElement).getBoundingClientRect().top;
    const { min, range } = this.track();
    const p = range ? Math.min(1, Math.max(0, (clientY - this.grabOffset - top - min) / range)) : 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({ top: p * max, behavior: smooth ? 'smooth' : 'instant' });
  }
}

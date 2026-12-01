import { Component, DestroyRef, ElementRef, afterNextRender, inject, signal } from '@angular/core';

/**
 * 自訂圓形游標：
 * - 只在有滑鼠的裝置啟用（觸控裝置不顯示，也不隱藏原生游標）
 * - 圓點跟著滑鼠走，帶一點延遲（lerp）讓移動有黏滯感
 * - 移到連結或按鈕上會放大，用 difference 混合模式在藍、綠、白底上都看得清楚
 */
@Component({
  selector: 'app-cursor',
  template: `<div class="cursor" [class.cursor--hover]="hovering()" [class.cursor--on]="visible()"></div>`,
  styles: `
    .cursor {
      position: fixed; left: 0; top: 0; z-index: 1000;
      width: 18px; height: 18px; margin: -9px 0 0 -9px;
      border-radius: 50%;
      background: #fff;
      mix-blend-mode: difference;
      pointer-events: none;
      opacity: 0;
      transition: width .3s var(--ease-out), height .3s var(--ease-out), margin .3s var(--ease-out), opacity .2s;
      will-change: transform;
    }
    .cursor--on { opacity: 1; }
    .cursor--hover { width: 64px; height: 64px; margin: -32px 0 0 -32px; }
  `,
})
export class Cursor {
  protected readonly hovering = signal(false);
  protected readonly visible = signal(false);

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly target = { x: -100, y: -100 };
  private readonly pos = { x: -100, y: -100 };
  private frame = 0;

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

      const el = (this.host.nativeElement as HTMLElement).querySelector<HTMLElement>('.cursor')!;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.documentElement.classList.add('custom-cursor');

      // 只有在圓點還沒追上滑鼠時才跑動畫；停下來就不再每幀重算，省電
      let running = false;
      const step = () => {
        const ease = reduce ? 1 : 0.2;
        const dx = this.target.x - this.pos.x;
        const dy = this.target.y - this.pos.y;
        const settled = Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1;
        this.pos.x = settled ? this.target.x : this.pos.x + dx * ease;
        this.pos.y = settled ? this.target.y : this.pos.y + dy * ease;
        el.style.transform = `translate3d(${this.pos.x}px, ${this.pos.y}px, 0)`;
        if (settled) running = false;
        else this.frame = requestAnimationFrame(step);
      };
      const kick = () => {
        if (running) return;
        running = true;
        this.frame = requestAnimationFrame(step);
      };

      const onMove = (e: PointerEvent) => {
        this.target.x = e.clientX;
        this.target.y = e.clientY;
        this.visible.set(true);
        const interactive = (e.target as Element | null)?.closest('a, button, [role="button"]');
        this.hovering.set(!!interactive);
        kick();
      };
      const onLeave = () => this.visible.set(false);

      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave);

      destroyRef.onDestroy(() => {
        window.removeEventListener('pointermove', onMove);
        document.documentElement.removeEventListener('pointerleave', onLeave);
        cancelAnimationFrame(this.frame);
        document.documentElement.classList.remove('custom-cursor');
      });
    });
  }
}

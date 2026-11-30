import { DestroyRef, Directive, ElementRef, afterNextRender, inject, input } from '@angular/core';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/';

/**
 * 亂碼閃爍文字：文字先變成隨機字元，再從左到右一個個「解碼」回原文。
 *   <span [appScramble]="'Calendar'">               滑鼠移入或 focus 時觸發
 *   <h1 [appScramble]="title" scrambleOn="load">   頁面載入時觸發
 *   <span #t="appScramble" [appScramble]="x" scrambleOn="manual">  由父層呼叫 t.play()（例如整列 hover 時）
 *
 * 文字用 host 的 textContent 綁定，SSG 產出的 HTML 一樣有正確文字（SEO 不受影響）。
 * 動畫只在瀏覽器跑，開啟「減少動態效果」時不跑。
 */
@Directive({
  selector: '[appScramble]',
  exportAs: 'appScramble',
  host: {
    '[textContent]': 'text()',
    '(mouseenter)': 'onHover()',
    '(focusin)': 'onHover()',
  },
})
export class Scramble {
  readonly text = input.required<string>({ alias: 'appScramble' });
  readonly scrambleOn = input<'hover' | 'load' | 'manual'>('hover');
  readonly duration = input(550);
  /** load 模式延遲幾毫秒才播，做成一列一列依序播 */
  readonly delay = input(0, { alias: 'scrambleDelay' });

  private readonly host = inject(ElementRef<HTMLElement>);
  private frame = 0;
  private ready = false;
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    afterNextRender(() => {
      this.ready = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (this.scrambleOn() === 'load') {
        const d = this.delay();
        if (d > 0) {
          // 先顯示亂碼，輪到時再解碼，避免原文先閃一下
          this.fill();
          this.timer = setTimeout(() => this.play(), d);
        } else this.play();
      }
    });
    inject(DestroyRef).onDestroy(() => {
      // SSG 時在 Node 執行，沒有 cancelAnimationFrame；frame 只有在瀏覽器才會 > 0
      if (this.frame) cancelAnimationFrame(this.frame);
      if (this.timer) clearTimeout(this.timer);
    });
  }

  protected onHover(): void {
    if (this.scrambleOn() === 'hover') this.play();
  }

  private fill(): void {
    if (!this.ready) return;
    const t = this.text();
    let out = '';
    for (const ch of t) out += ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
    (this.host.nativeElement as HTMLElement).textContent = out;
  }

  play(): void {
    if (!this.ready) return;
    const el = this.host.nativeElement as HTMLElement;
    const target = this.text();
    const start = performance.now();
    cancelAnimationFrame(this.frame);

    const tick = (now: number) => {
      const progress = Math.min((now - start) / this.duration(), 1);
      const revealed = Math.floor(progress * target.length);
      let out = '';
      for (let i = 0; i < target.length; i++) {
        const ch = target[i];
        out += i < revealed || ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      if (progress < 1) this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }
}

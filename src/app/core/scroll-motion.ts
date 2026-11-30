import { DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';

/**
 * 在元件裡呼叫 useScrollMotion(setup)：
 * - afterNextRender 只在瀏覽器執行，SSG 時伺服器端沒有 window，不會壞掉
 * - GSAP 用動態 import，只有瀏覽器才下載，首頁初始 bundle 比較小
 * - 元件銷毀時 ctx.revert() 會清掉所有動畫和 ScrollTrigger，避免記憶體洩漏
 * - 使用者開啟「減少動態效果」時完全不跑動畫
 */
export function useScrollMotion(
  setup: (tools: {
    gsap: typeof import('gsap').gsap;
    ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger;
    root: HTMLElement;
  }) => void,
): void {
  const host = inject(ElementRef<HTMLElement>);
  let revert: (() => void) | undefined;
  let destroyed = false;

  inject(DestroyRef).onDestroy(() => {
    destroyed = true;
    revert?.();
  });

  afterNextRender(async () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const [{ gsap }, { ScrollTrigger }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
    ]);
    if (destroyed) return;

    gsap.registerPlugin(ScrollTrigger);
    const root = host.nativeElement as HTMLElement;
    const ctx = gsap.context(() => setup({ gsap, ScrollTrigger, root }), root);
    revert = () => ctx.revert();
  });
}

/** 通用的進場動畫：[data-reveal] 元素捲進畫面時小幅淡入上移，只播一次 */
export function revealOnScroll(
  gsap: typeof import('gsap').gsap,
  root: HTMLElement,
): void {
  root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 16,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
}

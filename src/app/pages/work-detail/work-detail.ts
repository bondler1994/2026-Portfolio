import { Component, DOCUMENT, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PROJECTS, findProject } from '../../data/projects.data';
import { ProjectMedia } from '../../data/project.model';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';
import { SITE } from '../../data/site.data';
import { Media } from '../../components/media/media';
import { Scramble } from '../../core/scramble';
import { revealOnScroll, useScrollMotion } from '../../core/scroll-motion';

@Component({
  selector: 'app-work-detail',
  imports: [RouterLink, Media, Scramble],
  templateUrl: './work-detail.html',
  styleUrl: './work-detail.scss',
})
export class WorkDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(Seo);
  protected readonly i18n = inject(I18n);

  private readonly slug = toSignal(this.route.paramMap.pipe(map((p) => p.get('slug') ?? '')), {
    initialValue: '',
  });

  protected readonly project = computed(() => findProject(this.slug()));

  /** 所有錄影，置中一支接一支排列 */
  protected readonly collage = computed<ProjectMedia[]>(() => this.project()?.media ?? []);

  /** 目前放大檢視的錄影（null = 沒有開啟） */
  protected readonly zoomed = signal<ProjectMedia | null>(null);
  private readonly doc = inject(DOCUMENT);
  private readonly dlg = viewChild<ElementRef<HTMLDialogElement>>('dlg');
  /** 關閉後把焦點還給原本點的那個按鈕（鍵盤使用者才不會迷路） */
  private opener: HTMLElement | null = null;

  protected readonly next = computed(() => {
    const i = PROJECTS.findIndex((p) => p.slug === this.slug());
    return i === -1 ? undefined : PROJECTS[(i + 1) % PROJECTS.length];
  });

  constructor() {
    effect(() => {
      const p = this.project();
      if (!p) return;
      this.seo.set({
        title: `${this.i18n.tr(p.title)} · ${SITE.name}`,
        description: this.i18n.tr(p.summary),
        path: `/work/${p.slug}`,
        // 社群預覽圖直接用第一支錄影的封面
        image: p.media[0]?.poster,
      });
    });

    // dialog 一出現就用 showModal() 打開：瀏覽器會把焦點移到第一個按鈕（關閉），並鎖住焦點
    effect(() => {
      const d = this.dlg()?.nativeElement;
      if (d && !d.open) d.showModal();
    });

    useScrollMotion(({ gsap, root }) => {
      // 作品錄影：捲到時從下往上浮現並淡入
      root.querySelectorAll<HTMLElement>('.collage__item').forEach((item) => {
        const media = item.querySelector('app-media');
        if (!media) return;
        gsap.from(media, {
          y: 160,
          opacity: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 92%' },
        });
      });
      revealOnScroll(gsap, root);
    });
  }

  protected open(m: ProjectMedia, ev: Event): void {
    this.opener = ev.currentTarget as HTMLElement;
    this.zoomed.set(m);
    // 鎖住背景捲動
    this.doc.documentElement.classList.add('lightbox-open');
  }

  /** 點到 dialog 本身（不是裡面的影片或按鈕）就是點到遮罩 */
  protected onBackdrop(ev: MouseEvent): void {
    if (ev.target === ev.currentTarget) this.close();
  }

  protected close(): void {
    if (!this.zoomed()) return;
    this.zoomed.set(null);
    this.doc.documentElement.classList.remove('lightbox-open');
    this.opener?.focus();
  }
}

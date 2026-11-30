import { Component, DOCUMENT, ElementRef, computed, effect, inject, signal, viewChild } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { map } from 'rxjs';
import { PROJECTS, findProject } from '../../data/projects.data';
import { ProjectMedia } from '../../data/project.model';
import { I18n } from '../../core/i18n';
import { SITE } from '../../data/site.data';
import { Media } from '../../components/media/media';
import { Scramble } from '../../core/scramble';
import { revealOnScroll, useScrollMotion } from '../../core/scroll-motion';

@Component({
  selector: 'app-work-detail',
  imports: [RouterLink, Media, Scramble],
  host: { '(document:keydown.escape)': 'close()' },
  templateUrl: './work-detail.html',
  styleUrl: './work-detail.scss',
})
export class WorkDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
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
  private readonly closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');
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
      this.title.setTitle(`${this.i18n.tr(p.title)} · ${SITE.name}`);
      this.meta.updateTag({ name: 'description', content: this.i18n.tr(p.summary) });
    });

    // 放大檢視一出現在畫面上，就把焦點移到關閉按鈕（鍵盤和螢幕閱讀器使用者需要）
    effect(() => this.closeBtn()?.nativeElement.focus());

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
    // 鎖住背景捲動，焦點移到關閉按鈕
    this.doc.documentElement.classList.add('lightbox-open');
  }

  protected close(): void {
    if (!this.zoomed()) return;
    this.zoomed.set(null);
    this.doc.documentElement.classList.remove('lightbox-open');
    this.opener?.focus();
  }
}

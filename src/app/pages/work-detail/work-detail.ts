import { Component, computed, effect, inject } from '@angular/core';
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

  /** 所有錄影排成左右錯落的拼貼 */
  protected readonly collage = computed<ProjectMedia[]>(() => this.project()?.media ?? []);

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

    useScrollMotion(({ gsap, root }) => {
      // 視差：data-speed 越大，捲動時移動得越快，造成前後景的層次
      root.querySelectorAll<HTMLElement>('[data-speed]').forEach((el) => {
        const speed = Number(el.dataset['speed'] ?? 0);
        gsap.fromTo(
          el,
          { y: () => speed * window.innerHeight * 0.12 },
          {
            y: () => -speed * window.innerHeight * 0.12,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
      // 作品圖：捲到時從下往上浮現並淡入（視差加在外層 figure，這裡動內層，兩者不衝突）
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

  /** 拼貼的速度：左欄慢、右欄快 */
  protected speed(i: number): number {
    return i % 2 === 0 ? 0.4 : 1.2;
  }
}

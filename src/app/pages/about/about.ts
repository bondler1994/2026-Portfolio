import { Component, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CAPABILITIES, COMMUNITIES, EDUCATION, EXPERIENCE, LEARNING, PORTRAIT, SITE } from '../../data/site.data';
import { I18n } from '../../core/i18n';
import { Scramble } from '../../core/scramble';
import { revealOnScroll, useScrollMotion } from '../../core/scroll-motion';

/** 關於我：照片 + 工作經歷時間軸、技能總覽，之後是社群經營、熱愛學習 */
@Component({
  selector: 'app-about',
  imports: [RouterLink, Scramble],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  protected readonly i18n = inject(I18n);
  protected readonly site = SITE;
  protected readonly portrait = PORTRAIT;
  protected readonly experience = EXPERIENCE;
  protected readonly education = EDUCATION;
  protected readonly communities = COMMUNITIES;
  protected readonly skills = CAPABILITIES;
  protected readonly learning = LEARNING;

  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    effect(() => {
      title.setTitle(`${this.i18n.t('nav.about')} · ${SITE.name}`);
      meta.updateTag({ name: 'description', content: this.i18n.t('about.lede') });
    });

    useScrollMotion(({ gsap, root }) => {
      // 照片：由下往上揭開
      const photo = root.querySelector<HTMLElement>('.portrait');
      if (photo) {
        gsap.from(photo, { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'power4.out' });
        gsap.from(photo.querySelector('img'), { scale: 1.2, duration: 1.8, ease: 'power3.out' });
      }
      // 時間軸：直線隨捲動由上往下長出來
      const line = root.querySelector<HTMLElement>('.tl__line');
      if (line) {
        gsap.fromTo(line, { scaleY: 0 }, {
          scaleY: 1, ease: 'none', transformOrigin: 'top',
          scrollTrigger: { trigger: '.tl', start: 'top 75%', end: 'bottom 60%', scrub: true },
        });
      }
      revealOnScroll(gsap, root);
    });
  }

  protected pad(i: number): string {
    return String(i + 1).padStart(2, '0');
  }
}

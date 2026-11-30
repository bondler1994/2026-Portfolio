import { Component, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { SITE } from '../../data/site.data';
import { I18n } from '../../core/i18n';
import { Scramble } from '../../core/scramble';
import { revealOnScroll, useScrollMotion } from '../../core/scroll-motion';

/** 首頁：簡短自我介紹 */
@Component({
  selector: 'app-home',
  imports: [RouterLink, Scramble],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly i18n = inject(I18n);
  protected readonly site = SITE;

  constructor() {
    const title = inject(Title);
    const meta = inject(Meta);
    effect(() => {
      title.setTitle(`${SITE.name} · ${this.i18n.tr(SITE.role)}`);
      meta.updateTag({ name: 'description', content: this.i18n.t('home.lede') });
    });
    useScrollMotion(({ gsap, root }) => revealOnScroll(gsap, root));
  }
}

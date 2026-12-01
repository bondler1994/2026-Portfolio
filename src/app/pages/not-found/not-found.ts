import { Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';
import { SITE } from '../../data/site.data';
import { Scramble } from '../../core/scramble';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, Scramble],
  template: `
    <section class="container">
      <p class="label">{{ i18n.t('notFound.code') }}</p>
      <h1 class="huge" [appScramble]="i18n.t('notFound.title')" scrambleOn="load"></h1>
      <a routerLink="/" class="label">{{ i18n.t('notFound.back') }}</a>
    </section>
  `,
  styles: `
    :host { display: block; background: var(--lime-400); }
    section { min-height: 100svh; display: grid; align-content: center; gap: 1.5rem; }
  `,
})
export class NotFound {
  protected readonly i18n = inject(I18n);

  constructor() {
    const seo = inject(Seo);
    effect(() =>
      seo.set({
        title: `${this.i18n.t('notFound.title')} · ${SITE.name}`,
        description: this.i18n.t('notFound.title'),
        path: '/404',
        noindex: true,
      }),
    );
  }
}

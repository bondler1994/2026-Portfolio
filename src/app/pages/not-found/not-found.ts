import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../core/i18n';
import { Scramble } from '../../core/scramble';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, Scramble],
  template: `
    <section class="container">
      <p class="label">Error 404</p>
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
}

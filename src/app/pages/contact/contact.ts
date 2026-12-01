import { Component, effect, inject } from '@angular/core';
import { SITE } from '../../data/site.data';
import { I18n } from '../../core/i18n';
import { Seo } from '../../core/seo';
import { Scramble } from '../../core/scramble';

@Component({
  selector: 'app-contact',
  imports: [Scramble],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly i18n = inject(I18n);
  protected readonly site = SITE;

  constructor() {
    const seo = inject(Seo);
    effect(() =>
      seo.set({ title: `${this.i18n.t('nav.contact')} · ${SITE.name}`, description: this.i18n.t('contact.lede'), path: '/contact' }),
    );
  }
}

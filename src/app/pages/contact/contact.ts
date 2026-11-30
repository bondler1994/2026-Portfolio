import { Component, effect, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE } from '../../data/site.data';
import { I18n } from '../../core/i18n';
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
    const title = inject(Title);
    const meta = inject(Meta);
    effect(() => {
      title.setTitle(`${this.i18n.t('nav.contact')} · ${SITE.name}`);
      meta.updateTag({ name: 'description', content: this.i18n.t('contact.lede') });
    });
  }
}

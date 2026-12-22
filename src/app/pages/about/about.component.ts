import { Component, signal } from '@angular/core';
import { SITE } from '../../data/site';
import { RevealDirective } from '../../core/reveal.directive';

type Tab = 'fiche' | 'parcours' | 'competences';

@Component({
  selector: 'app-about',
  imports: [RevealDirective],
  templateUrl: './about.component.html',
})
export class AboutComponent {
  protected readonly site = SITE;
  protected readonly tabs: { id: Tab; label: string }[] = [
    { id: 'fiche', label: 'Fiche' },
    { id: 'parcours', label: 'Parcours' },
    { id: 'competences', label: 'Compétences' },
  ];
  protected readonly active = signal<Tab>('fiche');

  /** Navigation clavier d'un tablist : flèches, Début, Fin. */
  protected onKey(event: KeyboardEvent): void {
    const i = this.tabs.findIndex((t) => t.id === this.active());
    const n = this.tabs.length;
    const next = { ArrowDown: (i + 1) % n, ArrowRight: (i + 1) % n, ArrowUp: (i - 1 + n) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    this.active.set(this.tabs[next].id);
    queueMicrotask(() => (event.currentTarget as HTMLElement).querySelector<HTMLElement>('[aria-selected="true"]')?.focus());
  }
}

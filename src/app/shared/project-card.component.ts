import { Component, computed, input, signal } from '@angular/core';
import type { Project } from '../data/project.model';

/**
 * Fiche projet façon « classeur » : le recto montre l'essentiel, le verso la fiche détaillée.
 * Le retournement est un transform CSS 3D ; la face cachée est `inert` (ni focus, ni lecture d'écran).
 */
@Component({
  selector: 'app-project-card',
  templateUrl: './project-card.component.html',
})
export class ProjectCardComponent {
  readonly project = input.required<Project>();
  readonly numero = input.required<number>();

  protected readonly flipped = signal(false);
  protected readonly serial = computed(() => {
    const p = this.project();
    return `N° ${String(this.numero()).padStart(3, '0')}${p.categorie ? ` / ${p.categorie}` : ''}`;
  });

  protected toggle(): void {
    this.flipped.update((v) => !v);
  }
}

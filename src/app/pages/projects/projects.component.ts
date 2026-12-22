import { Component, computed, signal } from '@angular/core';
import { PROJECTS } from '../../data/project.model';
import { ProjectCardComponent } from '../../shared/project-card.component';

const ALL = 'Tous';

@Component({
  selector: 'app-projects',
  imports: [ProjectCardComponent],
  templateUrl: './projects.component.html',
})
export class ProjectsComponent {
  protected readonly all = ALL;
  /** Numéro de fiche stable, indépendant du filtre actif. */
  protected readonly items = PROJECTS.map((project, i) => ({ project, numero: i + 1 }));
  protected readonly categories = [ALL, ...new Set(PROJECTS.map((p) => p.categorie).filter((c): c is string => !!c))];
  protected readonly filter = signal<string>(ALL);
  protected readonly visible = computed(() =>
    this.filter() === ALL ? this.items : this.items.filter((it) => it.project.categorie === this.filter()),
  );

  protected countOf(cat: string): number {
    return cat === ALL ? this.items.length : this.items.filter((it) => it.project.categorie === cat).length;
  }
}

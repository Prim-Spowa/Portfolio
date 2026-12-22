import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <section>
      <div class="wrap">
        <p class="eyebrow">Erreur — 404</p>
        <h1 class="section-title">Fiche introuvable</h1>
        <p class="lede">Cette page n'existe pas (ou plus) dans le classeur.</p>
        <a class="btn primary" routerLink="/">Retour à l'accueil</a>
      </div>
    </section>
  `,
})
export class NotFoundComponent {}

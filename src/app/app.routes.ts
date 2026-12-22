import { Routes } from '@angular/router';
import { SITE } from './data/site';

const suffix = ` · ${SITE.nom}`;

export const routes: Routes = [
  { path: '', title: `Accueil${suffix}`, loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent) },
  { path: 'projets', title: `Projets${suffix}`, loadComponent: () => import('./pages/projects/projects.component').then((m) => m.ProjectsComponent) },
  { path: 'a-propos', title: `À propos${suffix}`, loadComponent: () => import('./pages/about/about.component').then((m) => m.AboutComponent) },
  { path: 'contact', title: `Contact${suffix}`, loadComponent: () => import('./pages/contact/contact.component').then((m) => m.ContactComponent) },
  { path: 'merci', title: `Message envoyé${suffix}`, loadComponent: () => import('./pages/thanks/thanks.component').then((m) => m.ThanksComponent) },
  { path: '**', title: `Fiche introuvable${suffix}`, loadComponent: () => import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent) },
];

import { RenderMode, ServerRoute } from '@angular/ssr';

// Site 100 % statique : toutes les routes sont prérendues au build (hébergement Netlify sans serveur).
export const serverRoutes: ServerRoute[] = [{ path: '**', renderMode: RenderMode.Prerender }];

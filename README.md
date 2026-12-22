# Portfolio

Site portfolio d'Ali Guicheri : **Angular** (prérendu statique, routes lazy, zoneless) + **GSAP** pour les animations,
hébergé sur **Netlify**. Direction graphique « classeur / archives » (papier, encre, laiton, bleu-vert ;
Fraunces + IBM Plex).

## Commandes

```bash
npm install
npm run dev     # serveur de développement : http://localhost:4200
npm run build   # prérendu statique -> dist/portfolio/browser (publié par Netlify)
npm test        # tests unitaires (Vitest, via ng test)
```

> Sans accès à Google Fonts (sandbox, CI hors-ligne) : `npx ng build --configuration=offline`.

## Structure

```text
src/
├── index.html, main.ts, styles.css      # design system global (variables, composants, animations CSS)
└── app/
    ├── app.*                            # coque : en-tête (sceau + nav), barre de progression, pied de page
    ├── app.routes.ts                    # routes lazy + titres ; app.routes.server.ts : tout est prérendu
    ├── data/
    │   ├── projects.json                # source des projets (voir ci-dessous)
    │   ├── project.model.ts             # type Project + chargement du JSON
    │   └── site.ts                      # nom, bio, parcours, compétences (page « À propos »)
    ├── core/
    │   ├── motion.service.ts            # charge GSAP à la demande ; désactivé si prefers-reduced-motion
    │   └── reveal.directive.ts          # [appReveal] : apparition au scroll
    ├── shared/                          # sceau animé, bande perforée, fiche projet (flip 3D)
    ├── pages/                           # home, projects, about, contact, thanks, not-found
    └── lib/contact-validation.ts(.spec) # validation du formulaire, testée unitairement
public/cv/cv.pdf                         # CV téléchargeable (nom fixe attendu par les liens)
```

## Contenu

- **Ajouter un projet** : ajouter un objet dans `src/app/data/projects.json`, puis redéployer.

  | Champ          | Type     | Obligatoire | Description                                  |
  | -------------- | -------- | :---------: | -------------------------------------------- |
  | `id`           | string   | oui         | Identifiant unique                           |
  | `titre`        | string   | oui         | Titre affiché                                |
  | `description`  | string   | non         | Description courte                           |
  | `technologies` | string[] | non         | Technologies utilisées                       |
  | `lien`         | URL      | non         | Dépôt / site (nouvel onglet)                 |
  | `categorie`    | string   | non         | `OSS`, `Perso`… (génère les onglets de filtre) |

- **Bio, parcours, compétences** : `src/app/data/site.ts`.
- **CV** : remplacer `public/cv/cv.pdf`, puis redéployer.

## Animations

GSAP (+ ScrollTrigger) est chargé en différé dans un chunk séparé (`MotionService`). Tout est désactivé si
l'utilisateur demande moins d'animations ; le contenu est alors affiché tel quel. Les transitions de page
utilisent la View Transitions API du routeur. Les retournements de fiches et onglets sont en CSS.

## Formulaire de contact

Géré par **Netlify Forms** : le HTML prérendu de `/contact` contient `data-netlify="true"` (détecté au
déploiement) et un champ honeypot. Validation côté client dans `src/app/lib/contact-validation.ts`; l'envoi reste
un POST natif vers `/merci`.

## Contrôle de sécurité

`.github/workflows/secu-echo.yml` exécute [Secu-Echo](https://github.com/Prim-Spowa/Secu-Echo) à chaque push / PR.

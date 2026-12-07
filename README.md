<p align="center">
  <img src="assets/logo.svg" alt="Logo Portfolio" width="96" height="96">
</p>

# Portfolio

Site portfolio statique (Astro) + hébergement Netlify.

Architecture, epics et découpage technique définis dans les documents de cadrage (non versionnés,
voir la note en fin de fichier). Ce README documente ce qui a été mis en place pour démarrer
le développement des user stories.

## 🚀 Structure du projet

```text
/
├── public/
│   └── cv/               # CV téléchargeable (story 3.1) — cv.pdf
├── src/
│   ├── components/
│   │   └── ProjectCard.astro   # carte "catalogue" projet (stories 1.2 / 1.3)
│   ├── content/
│   │   └── bio/index.md        # bio en Markdown (story 2.1), édité indépendamment du template
│   ├── content.config.ts       # déclaration de la collection "bio" (content layer Astro)
│   ├── data/
│   │   ├── projects.json       # source de données des projets (story 1.1)
│   │   └── site.ts             # nom / tagline réutilisés dans le header et la page à propos
│   ├── layouts/
│   │   └── Layout.astro        # layout commun + navigation + import du CSS global
│   ├── styles/
│   │   └── global.css          # design system extrait de la maquette (voir ci-dessous)
│   └── pages/
│       ├── index.astro         # accueil
│       ├── projets.astro       # liste des projets (story 1.1)
│       ├── a-propos.astro      # page "dossier" (story 2.1)
│       ├── contact.astro       # formulaire de contact Netlify (story 4.1)
│       └── merci.astro         # confirmation d'envoi du formulaire
├── netlify.toml
└── package.json
```

## Design system (CSS)

Le CSS de [`Claude output/maquette-portfolio.html`](<Claude output/maquette-portfolio.html>) a été
extrait dans [`src/styles/global.css`](src/styles/global.css) (variables de couleurs, typographies
Fraunces/IBM Plex, composants `.card`, `.catalog`, `.dossier`, `.slip`, `.dispatch`, `.btn`,
etc.). Il est importé une seule fois dans [`src/layouts/Layout.astro`](src/layouts/Layout.astro)
et s'applique donc à toutes les pages.

Pour une nouvelle story qui a besoin d'un nouveau composant visuel : réutiliser les classes déjà
définies dans `global.css` si elles correspondent (ex. `.card` pour une nouvelle liste, `.field`
pour un nouveau champ de formulaire) avant d'en ajouter de nouvelles, pour rester cohérent avec la
maquette.

## Schéma `src/data/projects.json`

Chaque entrée représente un projet affiché sur `/projets` :

| Champ          | Type       | Obligatoire | Description                                  |
| -------------- | ---------- | :---------: | --------------------------------------------- |
| `id`           | string     | oui         | Identifiant unique du projet                  |
| `titre`        | string     | oui         | Titre affiché                                 |
| `description`  | string     | non         | Description courte                            |
| `technologies` | string[]   | non         | Liste des technologies utilisées              |
| `lien`         | string URL | non         | Lien vers le dépôt/site du projet (nouvel onglet) |

Pour ajouter un projet : ajouter une entrée dans `src/data/projects.json`, puis rebuild/redéployer.

## CV téléchargeable

Le fichier `public/cv/cv.pdf` (nom fixe attendu par le lien de téléchargement) est remplacé à chaque mise à jour du CV, puis le site est redéployé.

## Formulaire de contact

Géré nativement par **Netlify Forms** (`data-netlify="true"` sur le formulaire de
`src/pages/contact.astro`), avec un champ honeypot anti-spam. Aucun service tiers requis
tant que l'hébergement Netlify est conservé (voir point bloquant tranché : hébergeur = Netlify).

Validation des champs obligatoires (nom, email, message) : la logique est isolée dans
[`src/scripts/contact-validation.js`](src/scripts/contact-validation.js) (pure, sans DOM) pour
être testable unitairement, et réutilisée côté client dans `contact.astro` pour afficher les
erreurs de façon accessible (message par champ, `role="alert"`, `aria-invalid`, focus sur le
premier champ en erreur) plutôt que de laisser les bulles de validation natives du navigateur.
L'attribut `required`/`type="email"` HTML reste en place comme filet de sécurité si JS est
désactivé (soumission Netlify Forms toujours possible dans ce cas).

## 🧞 Commandes

| Commande           | Action                                        |
| ------------------ | ---------------------------------------------- |
| `npm install`       | Installe les dépendances                       |
| `npm run dev`        | Démarre le serveur local sur `localhost:4321` |
| `npm run build`      | Build de production dans `./dist/`            |
| `npm run preview`    | Prévisualise le build en local                |
| `npm test`            | Lance les tests unitaires (Node test runner)  |

## Documents de cadrage

Le cahier des charges, la maquette et le découpage en stories techniques sont dans le
dossier `Claude output/` (exclu du dépôt Git via `.gitignore` — ce sont des notes de
travail, pas du code source à versionner). S'y référer pour le détail des user stories,
des epics et des points d'attention avant de développer chaque story.

## Développement

Site Angular (prérendu statique, GSAP pour les animations), hébergé sur Netlify.

```
npm install
npm run dev          # ng serve sur http://localhost:4200
npm run build        # prérendu statique -> dist/portfolio/browser
npm test             # tests unitaires (Vitest via ng test)
```

Pas d'accès à Google Fonts (sandbox, CI sans réseau) : `npx ng build --configuration=offline`
désactive seulement l'inlining des polices.

Documentation : https://angular.dev

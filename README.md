# Thierno Mawiatou Bah · Développeur Full-Stack Java / Angular

Développeur full-stack basé à Lyon, je présente ici mes projets Java et Angular. Vous pouvez consulter ou télécharger mon [CV au format PDF](public/documents/cv-thierno-mawiatou-bah.pdf) et me contacter par e-mail ou consulter mon profil [GitHub](https://github.com/Thierno-224).

[![Accueil du portfolio en mode clair](docs/accueil.png)](docs/accueil.png)

[Voir le mode sombre](docs/sombre.png) · [Voir la version mobile](docs/mobile.png)

## Projets présentés

[Voir la section Projets](docs/projets.webp)

| Projet et dépôt                                                      | Point technique illustré                                                                                                                          |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Monde de Dev](https://github.com/Thierno-224/Monde-de-dev)          | Fil d’articles filtré par abonnement et trié par date avec Angular 20, Java 21 et Spring Boot.                                                    |
| [Coworking Booking](https://github.com/Thierno-224/coworking)        | [Interface Angular](https://github.com/Thierno-224/coworking-frontend) et API Spring Boot. Réservations concurrentes et tarification à la minute. |
| [MicroCRM](https://github.com/Thierno-224/fullstack-devops-pipeline) | Tests, analyse SonarQube Cloud et publication d’images Docker avec GitHub Actions pour une application fournie par OpenClassrooms.                |

Chaque fiche décrit ma contribution et explique un choix technique. Elle renvoie au code, à un scénario reproductible ou au pipeline du projet.

## Démarrer en local

Le projet utilise **Node.js 24** (à partir de 24.15) et **npm 11**. Le CLI Angular est une dépendance locale. Depuis la racine du projet, qui contient `package.json`, exécuter les commandes suivantes.

```bash
npm ci
npm start
```

Ouvrir [localhost:4200](http://localhost:4200/). Le premier démarrage compile les dépendances et peut prendre plus de temps que les suivants. Aucun serveur applicatif, compte externe ou secret n’est requis.

L’installation télécharge le binaire Cypress. Sous Linux, installer au besoin les [bibliothèques système requises par Cypress](https://docs.cypress.io/app/get-started/install-cypress#Linux-Prerequisites), notamment Xvfb sur un système sans écran. La commande `npx cypress verify` vérifie le binaire.

## Architecture

Cette page unique utilise **Angular 22**, **TypeScript 6** en mode strict et **Tailwind CSS 4**. Angular génère le HTML à la compilation et l’hydrate dans le navigateur. Les ancres natives rendent chaque section partageable, y compris quand GitHub Pages sert le site sous un chemin comme `/portfolio/`.

Le dossier [src/app](src/app) comporte trois sous-dossiers. Les fichiers `app.*` à sa racine configurent Angular et assemblent l’en-tête, la page et le pied de page.

```text
src/app/
├── core/
│   ├── header/
│   ├── portfolio.data.ts
│   └── seo.ts
├── features/
│   ├── contact/
│   ├── education/
│   ├── hero/
│   ├── projects/
│   └── portfolio.component.{ts,html}
├── shared/
│   ├── github-link.component.ts
│   └── icon.component.ts
├── app.component.{ts,html}
├── app.config.ts
└── app.config.server.ts
```

- **[core](src/app/core)** regroupe les données typées, les métadonnées SEO et l’en-tête avec sa navigation et son sélecteur de thème.
- **[features](src/app/features)** contient les sections du portfolio. Le [gabarit de la page](src/app/features/portfolio.component.html) définit leur ordre et contient directement les blocs de présentation, de compétences et de CV.
- **[shared](src/app/shared)** fournit les pictogrammes et le lien GitHub. Ces composants reçoivent leurs données par des entrées Angular et restent indépendants des deux autres dossiers.

Les composants sont autonomes. Angular 22 utilise `OnPush` par défaut. Les signaux gardent l’état du menu, du thème et de la copie de l’adresse à proximité des contrôles. Les fichiers `*.spec.ts` sont placés à côté du code testé.

### Mettre à jour le contenu

Le fichier [core/portfolio.data.ts](src/app/core/portfolio.data.ts) centralise le profil, les coordonnées, les compétences, les projets et la formation. Le [référencement](src/app/core/seo.ts) réutilise ces données au moment de la compilation.

- **Projets** — Ajouter une entrée à `projects` avec un identifiant unique. Le premier projet occupe toute la largeur sur grand écran. Renseigner `images` avec un visuel ou deux captures mobiles et leurs textes alternatifs dans [public/images/projets](public/images/projets). La fiche reprend les visuels de la carte sauf si `detailImage` est définie. Les liens `repository` et `resource` sont facultatifs.
- **Formation et certifications** — Compléter `education` avec `title`, `institution`, `period` et, si disponible, `credentialUrl`. La section et son lien de navigation apparaissent dès la première entrée. Le CSS renumérote les titres automatiquement.
- **CV** — Remplacer [le PDF](public/documents/cv-thierno-mawiatou-bah.pdf) en conservant son nom pour actualiser les trois accès. Le document est indépendant des données du site. En cas de changement de coordonnées, actualiser aussi les assertions du [parcours Cypress](cypress/e2e/portfolio.cy.ts).
- **Pictogrammes** — Pour ajouter une icône, déclarer son symbole dans [icons.svg](public/images/icons.svg) et son identifiant dans [IconName](src/app/shared/icon.component.ts). Les icônes sont décoratives. Chaque bouton sans texte doit garder un nom accessible.

### Thèmes et accessibilité

Le site suit le thème du système jusqu’au premier choix manuel. Le navigateur restaure la préférence depuis `localStorage` avant le premier affichage. Supprimer la clé `theme` et recharger la page pour revenir au choix automatique.

Un lien d’évitement précède la navigation. Échap ferme le menu mobile ou la fiche ouverte et rend le focus au bouton d’origine. Les fiches utilisent le [dialogue HTML natif](src/app/features/projects/project-card.component.html), qui assure la navigation au clavier sans bibliothèque supplémentaire. Le site respecte `prefers-reduced-motion`. Le lien de contact ouvre la messagerie et reste accessible si le navigateur refuse l’accès au presse-papiers. Les polices Inter et JetBrains Mono sont servies localement.

## Vérifier le projet

| Commande                | Fonction                                                                          |
| ----------------------- | --------------------------------------------------------------------------------- |
| `npm run format:check`  | Vérification du formatage avec Prettier                                           |
| `npm run format`        | Application du formatage                                                          |
| `npm run lint`          | ESLint sur les composants, gabarits et tests, puis contrôle TypeScript de Cypress |
| `npm test`              | Exécution unique des tests unitaires Vitest avec Angular TestBed                  |
| `npm run test:coverage` | Rapport HTML dans `coverage/portfolio/index.html`                                 |
| `npm run build`         | Construction de la version statique dans `dist/portfolio/browser/`                |
| `npm run e2e`           | Tests Cypress sur la dernière version compilée                                    |
| `npm run e2e:open`      | Interface graphique de Cypress sur la dernière version compilée                   |

Pour reproduire les contrôles d’intégration après une modification, reconstruire le site avant Cypress.

```bash
npm run format:check
npm run lint
npm run test:coverage
npm run build
npm run e2e
```

Le script de test démarre un serveur HTTP local sur un port libre, reprend le chemin de base inscrit dans le HTML, puis ferme le serveur à la fin de la session. Par défaut, Cypress utilise son navigateur Electron intégré. Pour utiliser un navigateur installé, lancer par exemple `E2E_BROWSER=chromium npm run e2e` dans un terminal compatible avec Bash.

- **Vitest** vérifie les comportements des composants, notamment [les liens facultatifs des projets](src/app/features/projects/project-card.component.spec.ts), [la formation vide](src/app/features/education/education.component.spec.ts), [le refus d’accès au presse-papiers](src/app/features/contact/contact.component.spec.ts) et [les préférences de thème](src/app/core/header/theme-toggle.component.spec.ts).
- **[Cypress](cypress/e2e/portfolio.cy.ts)** vérifie le HTML pré-rendu, le téléchargement du PDF, les coordonnées et la navigation de 320 à 2 560 pixels. Les scénarios couvrent aussi l’ouverture et la fermeture d’une fiche au clavier, le retour du focus, les liens des dépôts sur mobile et le rechargement sur une ancre.
- **axe-core** analyse les deux thèmes et la fiche de Monde de Dev pendant les tests Cypress. Compléter ces vérifications automatiques par des essais au clavier, au zoom et au lecteur d’écran.

## Build et référencement

La commande `npm run build` produit un site autonome à la racine du domaine. Le [script de compilation](scripts/build.mjs) vérifie la présence du contenu pré-rendu et génère `robots.txt`. Il accepte une variable `SITE_URL` pour définir le chemin de base, l’URL canonique, les liens Open Graph absolus et `sitemap.xml`. Sans adresse publique, ces URL absolues sont omises. Angular intègre le profil Schema.org de type `Person` et les métadonnées en français au HTML pendant le pré-rendu. Ce code reste hors du JavaScript envoyé au navigateur.

Pour simuler le déploiement dans un sous-répertoire, utiliser une adresse de test.

```bash
SITE_URL=https://example.org/portfolio/ npm run build
npm run e2e
```

Après cette simulation, relancer `npm run build` sans variable pour servir le site à la racine. Seul le contenu de `dist/portfolio/browser/` doit être publié.

## Déployer sur GitHub Pages

1. Créer ou choisir un dépôt GitHub compatible avec Pages. Placer les fichiers du projet à sa racine, y compris le dossier `.github/`.
2. Dans **Settings → Pages → Build and deployment**, sélectionner **GitHub Actions** comme source.
3. Pour un domaine personnalisé, renseigner l’URL publique HTTPS complète dans **Settings → Secrets and variables → Actions → Variables → SITE_URL**. Pour une adresse GitHub Pages standard, le workflow calcule cette URL à partir du propriétaire et du nom du dépôt.
4. Pousser sur la branche `main`. Suivre **Portfolio** dans l’onglet **Actions** puis ouvrir le lien de l’environnement `github-pages`.

Le [workflow Portfolio](.github/workflows/ci.yml) exécute le job `verify` sur les demandes de fusion et les envois vers `main`. Il installe les versions verrouillées, vérifie le formatage et le typage, lance les tests unitaires, construit la page et exécute Cypress dans Chrome.

Sur un envoi vers `main`, le job `deploy` publie l’artefact vérifié. Lui seul dispose des permissions `pages: write` et `id-token: write`. Les rapports de couverture et les éventuelles captures d’échec de Cypress sont conservés sept jours dans les artefacts GitHub Actions.

## Crédits et contact

Les captures de Monde de Dev proviennent de l’application lancée localement avec le [jeu de données des tests E2E](https://github.com/Thierno-224/Monde-de-dev/blob/main/back/src/main/resources/sql/data-e2e.sql). La [capture de Coworking](public/images/projets/coworking.webp) provient de l’application Angular reliée à l’API avec une salle de démonstration. Le [schéma de Coworking](public/images/projets/creneaux.svg) illustre la règle de réservation de l’API. Les [captures de MicroCRM](https://github.com/Thierno-224/fullstack-devops-pipeline/tree/main/misc/screenshots) montrent l’application utilisée pour le travail d’industrialisation.

Les pictogrammes proviennent de [Lucide](https://lucide.dev/) ([licences ISC et MIT](docs/lucide-LICENSE.txt)) et les logos Java, Angular et GitHub de [Devicon](https://devicon.dev/) ([licence MIT](docs/devicon-LICENSE.txt)). Le build regroupe les mentions des bibliothèques et des polices dans `licenses.txt`.

**Thierno Mawiatou Bah** · Lyon, France · [E-mail](mailto:thiernomawiatoubah99@gmail.com) · [GitHub](https://github.com/Thierno-224)

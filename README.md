# Artisans Comores

Démonstration d’un annuaire de métiers du bâtiment. Les profils et travaux sont fictifs. Aucun contact téléphonique ni envoi de demande n’est proposé. Le formulaire crée un récapitulatif local et télécharge un brouillon texte.

[Essayer la maquette](https://duperopope.github.io/artisans-comores/) · [Télécharger la version 0.1.3](https://github.com/Duperopope/artisans-comores/releases/tag/v0.1.3)

## Lancer et vérifier

Utiliser Node 24 et les dépendances verrouillées.

```sh
npm ci
npm run dev
npm run typecheck
npm run lint
NEXT_PUBLIC_BASE_PATH=/artisans-comores npm run build
npx playwright install chromium
npm run test:browser
```

Le test lance son propre serveur sur un port libre, vérifie l’export sous le préfixe GitHub Pages et bloque toute requête externe. Il couvre les fiches, les filtres et la recherche, les résultats vides, le clavier mobile, le téléchargement et la conservation du brouillon, ainsi que l’absence de formulaire sans JavaScript. Les données utilisées sont fictives.

L’export autonome est dans `out/`. Le déploiement GitHub Pages utilise la branche `master`. La démonstration lit ses exemples localement. Elle ne contient ni accès à une base de données ni écran de connexion. Consultez le [guide de distribution](DISTRIBUTION.md) pour la version autonome.

La typographie Manrope est incluse dans le dépôt sous licence SIL Open Font License, jointe dans `src/app/fonts/manrope-OFL.txt`. La construction ne télécharge aucune police et le site sert ces fichiers depuis son propre hébergement.

Les instructions de lancement local, d’hébergement statique et de préparation GitHub Pages figurent dans [DISTRIBUTION.md](DISTRIBUTION.md). La version distribuée est 0.1.3.

## Essai guidé

Le lien [Essai guidé](https://duperopope.github.io/artisans-comores/#demo) ouvre un exemple prérempli : choisissez un type de travaux, puis préparez le brouillon. Le résultat et son téléchargement utilisent le même formulaire que la saisie libre. Aucun compte, connexion ou envoi.

Quittez avec le bouton ou Échap depuis le formulaire. Votre saisie et votre brouillon personnels sont restaurés ; rejouer ne réinitialise que les données fictives. Les données restent en mémoire et disparaissent à la fermeture de la page. Le lien fonctionne aussi sous `/contact/#demo`.

Les tests de l’essai couvrent 320, 390 et 1440 pixels, le clavier, la conservation de la saisie, le téléchargement, les contrôles axe WCAG AA et le blocage de toute requête externe ou écriture réseau.

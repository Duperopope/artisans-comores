# Artisans Comores

Démonstration d’un annuaire de métiers du bâtiment. Les profils et travaux sont fictifs. Aucun contact téléphonique ni envoi de demande n’est proposé. Le formulaire crée un récapitulatif local et télécharge un brouillon texte.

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

L’export autonome est dans `out/`. Le déploiement GitHub Pages utilise la branche `master`. Aucune configuration Supabase n’est nécessaire à la démonstration. Les fonctionnalités d’administration existantes dépendent d’une configuration séparée et ne sont pas couvertes par cette recette publique.

La typographie Manrope est incluse dans le dépôt sous licence SIL Open Font License, jointe dans `src/app/fonts/manrope-OFL.txt`. La construction ne télécharge aucune police et le site sert ces fichiers depuis son propre hébergement.

Les instructions de lancement local, d’hébergement statique et de préparation GitHub Pages figurent dans [DISTRIBUTION.md](DISTRIBUTION.md). La version distribuée est 0.1.1.

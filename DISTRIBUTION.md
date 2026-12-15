# Distribution 0.1.3

Artisans Comores est une maquette interactive. Les profils et exemples sont fictifs. Le brouillon de travaux reste dans le navigateur et peut être téléchargé en texte. Aucun message n’est envoyé.

## Archive statique

Extraire le ZIP puis servir son dossier avec un serveur HTTP. L’ouverture directe de index.html en fichier local ne permet pas de vérifier les routes et les scripts.

Avec Python 3, depuis le dossier extrait contenant index.html, lancer la commande suivante.

```sh
python -m http.server 8080 --bind 127.0.0.1
```

Ouvrir http://127.0.0.1:8080/ et arrêter le serveur avec Ctrl+C.

Pour héberger la démonstration, copier le contenu du dossier extrait à la racine d’un hébergement statique. Le serveur doit servir index.html dans chaque dossier. Aucune base de données, clé d’API ou installation Node n’est nécessaire pour servir ces fichiers.

## Construire depuis les sources

Node 24 est recommandé.

```sh
npm ci
npm run build
npm start
```

Le serveur local écoute sur http://127.0.0.1:3000/. Utiliser `npm start -- --port 8080` pour changer le port. Cette commande sert l’export déjà construit et n’exécute aucun serveur applicatif Next.js.

## GitHub Pages

Le build pour le dépôt GitHub Pages utilise un préfixe distinct. Il ne faut pas installer cet export à la racine d’un autre domaine.

```sh
NEXT_PUBLIC_BASE_PATH=/artisans-comores npm run build
npm run test:browser
NEXT_PUBLIC_BASE_PATH=/artisans-comores npm start
```

Pour tester l’export à la racine après une construction sans préfixe, lancer `TEST_BASE_PATH="" npm run test:browser`.

Les deux constructions produisent le dossier out. Conserver chaque archive avant la construction suivante. La police Manrope et sa licence sont distribuées avec la version statique. Le fichier SHA256SUMS permet de vérifier les archives reçues.

## Limites

La démonstration ne propose pas de réservation, de devis chiffré, de messagerie ou d’annuaire de vrais professionnels. Les données sont intégrées à la construction. Le site ne propose aucune connexion ni administration. Pour publier à une autre adresse, définissez SITE_URL avant de compiler afin de personnaliser le plan du site.

## Essai guidé

Le lien [Essai guidé](https://duperopope.github.io/artisans-comores/#demo) ouvre un exemple prérempli : choisissez un type de travaux, puis préparez le brouillon. Le résultat et son téléchargement utilisent le même formulaire que la saisie libre. Aucun compte, connexion ou envoi.

Quittez avec le bouton ou Échap depuis le formulaire. Votre saisie et votre brouillon personnels sont restaurés ; rejouer ne réinitialise que les données fictives. Les données restent en mémoire et disparaissent à la fermeture de la page. Le lien fonctionne aussi sous `/contact/#demo`.

Les tests de l’essai couvrent 320, 390 et 1440 pixels, le clavier, la conservation de la saisie, le téléchargement, les contrôles axe WCAG AA et le blocage de toute requête externe ou écriture réseau.

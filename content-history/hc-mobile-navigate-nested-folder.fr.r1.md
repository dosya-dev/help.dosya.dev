---
{
  "articleId": "hc-mobile-navigate-nested-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Atteindre un dossier profondément imbriqué sur mobile",
  "summary": "Accédez aux dossiers imbriqués via l’en-tête d’espace, le titre du dossier et la pile de navigation arrière, en tenant compte de la recherche sur tout l’espace.",
  "category": "files",
  "articleSlug": "mobile-navigate-nested-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/mobile/app/(tabs)/(files)/index.tsx, apps/mobile/app/(tabs)/(files)/folder/[id].tsx, apps/mobile/src/files/FileBrowser.tsx, apps/mobile/src/files/FolderRow.tsx, apps/mobile/app/search.tsx. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "parcourir les dossiers imbriqués sur mobile",
    "navigation et recherche mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ccb30b4b7a0faad110bb2f3a3b833585e125e695eee962521cc89de2537e30a4"
}
---
La navigation mobile empile les écrans. Chaque dossier ouvre une route dont l’en-tête natif porte son nom. Le navigateur Fichiers publié n’affiche pas de fil d’Ariane complet.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" alt="Processus des dossiers imbriqués : confirmer l’espace, ouvrir les dossiers en séquence, lire le titre natif, revenir en arrière et vérifier la liste finale de fichiers." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus des dossiers imbriqués : confirmez l’espace, ouvrez chaque dossier dans l’ordre, vérifiez titre et nombre d’éléments, revenez en arrière après une erreur et vérifiez la liste finale. <a class="workflow-map-full" href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Chaque ligne de dossier montre nom, nombre d’éléments, verrou, masquage éventuel et chevron. La recherche de l’écran porte sur tout l’espace de travail actif, pas seulement le dossier courant.

## Étapes

1. Confirmez l’espace actif dans l’en-tête Fichiers avant de parcourir le chemin.
2. Ouvrez le premier dossier et vérifiez que son nom devient le titre.
3. Avancez dossier par dossier en comparant nom et nombre d’éléments au chemin voulu.
4. Utilisez aussitôt la flèche arrière native après une erreur ; aucun sélecteur de segment de fil d’Ariane n’est disponible.
5. Au dernier niveau, vérifiez titre, fichiers attendus, filtre, tri et mode liste ou grille.
6. Ouvrez le fichier cible et confirmez nom et aperçu avant enregistrement, partage, déplacement ou suppression.

### Recherche depuis un dossier

La loupe ouvre **Rechercher**, mais la requête API porte sur l’espace actif. Les résultats peuvent venir d’autres dossiers et n’affichent pas leur chemin : distinguez les homonymes par taille, date d’ajout, aperçu et détails.

### États de chargement et d’accès

**Impossible de charger les fichiers.** propose **Réessayer** : ce n’est pas un dossier vide. **Ce dossier est vide.** signifie une liste chargée sans ligne visible. Le cadenas signale des restrictions ; un membre dont le rôle est restreint à un dossier peut ne pas pouvoir remonter au-dessus de sa racine ni en sortir.

Tirer pour actualiser recharge le dossier courant. La pagination charge la suite à l’approche de la fin ; attendez la fin du chargement en pied de liste avant de considérer que tout le contenu d’un grand dossier est affiché.

## Résultat attendu

L’en-tête natif nomme le dossier à chaque niveau ; la flèche arrière remonte d’un écran. La liste finale de fichiers appartient à l’espace et à la route de dossier choisis. La recherche reste étendue à tout l’espace.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Changer de compte mobile](/account/mobile-switch-account)

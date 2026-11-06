---
{
  "articleId": "hc-mobile-return-preview-folder",
  "locale": "fr",
  "revision": 1,
  "title": "Revenir au même dossier depuis un aperçu mobile",
  "summary": "Quittez l’aperçu avec la commande arrière native, vérifiez le titre du dossier ou Recherche et retrouvez votre chemin si aucun dossier ne figure dans l’historique.",
  "category": "files",
  "articleSlug": "mobile-return-preview-folder",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/mobile/src/viewer/ViewerChrome.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/FileBrowser.tsx, apps/mobile/app/search.tsx. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "revenir au dossier après aperçu mobile",
    "navigation et recherche mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "3a16da1c53949830eb75299cf5657db5f439709e727254076aebb292981c0c8b"
}
---
La commande **Retour** en haut à gauche utilise l’historique. Elle revient au dossier seulement si le fichier a été ouvert depuis celui-ci ; après une ouverture depuis **Recherche**, elle revient à Recherche.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" alt="Processus pour quitter l’aperçu : noter dossier ou Recherche, ouvrir le fichier, revenir via la commande native et vérifier route et espace restaurés." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le processus utilise titre du dossier et historique arrière natif, car la liste Fichiers mobile n’affiche pas de fil d’Ariane. <a class="workflow-map-full" href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Les commandes peuvent s’effacer pendant l’affichage d’un média immersif. Touchez une fois l’aperçu pour les révéler, puis utilisez le chevron **Retour**. Balayer les fichiers change l’aperçu actif sans ajouter une entrée d’historique par fichier.

## Étapes

1. Avant ouverture, notez espace actif et titre du dossier, ou confirmez que **Recherche** est visible.
2. Ouvrez le fichier de cette liste et balayez au besoin vers le voisin à examiner.
3. Si les commandes du haut sont cachées, touchez l’aperçu une fois, puis le chevron **Retour** en haut à gauche.
4. Confirmez que l’aperçu ouvert depuis un dossier y revient, et que celui ouvert depuis la recherche revient aux résultats.
5. Vérifiez le nom d’espace après l’aperçu avant toute modification : la commande arrière ne change pas délibérément d’espace.
6. Si la destination est erronée, rouvrez **Fichiers**, choisissez l’espace voulu et reparcourez les dossiers depuis la racine actuelle de Fichiers.

La commande système arrière d’Android suit le même historique du routeur. La visionneuse ne garantit pas la position de défilement après rechargement de la liste ; un lien profond peut n’avoir aucun dossier derrière lui. FileBrowser reçoit en interne des données de fil d’Ariane pour d’autres fonctions sans les afficher : repérez-vous avec titre visible et pile arrière native.

## Résultat attendu

La commande arrière ferme la visionneuse et révèle sa route d’origine. Le titre du dossier ou Recherche confirme la destination ; un lien profond suit son historique natif réel sans inventer une route de dossier.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Changer de compte mobile](/account/mobile-switch-account)

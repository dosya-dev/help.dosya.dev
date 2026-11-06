---
{
  "articleId": "hc-mobile-open-same-name-result",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir le bon résultat mobile parmi des fichiers homonymes",
  "summary": "Distinguez les résultats homonymes par espace, taille, date, aperçu et détails, en tenant compte de l’absence de chemin de dossier.",
  "category": "files",
  "articleSlug": "mobile-open-same-name-result",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/mobile/app/search.tsx, apps/mobile/src/files/search-view.ts, apps/mobile/src/files/FileRow.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/viewerModel.ts. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "ouvrir le bon homonyme sur mobile",
    "navigation et recherche mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f5e9699c6c3619e1373b0df48a7db897b15114ae4dd5c22ce60343ff2f2399ed"
}
---
La recherche mobile porte sur l’espace actif. Chaque ligne de fichier montre nom, taille, date d’ajout et indicateurs de verrou/partage, mais pas le chemin du dossier parent.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" alt="Processus des homonymes : confirmer l’espace, filtrer Fichiers et trier, comparer taille et date, examiner aperçus et détails développés." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus des homonymes : confirmez l’espace, filtrez par **Fichiers**, triez les candidats, comparez taille et date, examinez aperçus et détails, puis vérifiez avant d’agir. <a class="workflow-map-full" href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Le tri s’applique dans l’application à la page de résultats reçue : **Nom A-Z**, **Nom Z-A**, **Plus récent d’abord** ou **Plus ancien d’abord**. Les dossiers précèdent les fichiers sous **Tout**.

## Étapes

1. Confirmez l’espace dans l’en-tête avant **Recherche**.
2. Saisissez une partie suffisamment précise du nom pour réduire les résultats, puis choisissez **Fichiers**.
3. Utilisez **Plus récent d’abord** ou **Plus ancien d’abord** si la date d’ajout distingue le mieux les fichiers.
4. Comparez taille, date, cadenas et icône de lien actif de chaque homonyme.
5. Ouvrez un candidat, examinez l’aperçu et développez **Détails du fichier** : type, horodatages, personne ayant importé, région, version, liens et extension, si disponibles.
6. Revenez à Recherche et répétez jusqu’à correspondance du contenu ; ensuite seulement, enregistrez, partagez, renommez, déplacez ou mettez à la corbeille.

### Informations absentes du résultat mobile

Ni les lignes ni les détails développés du fichier ne donnent le chemin du dossier parent. **Stocké dans** désigne la ville de stockage, pas un répertoire. Si l’emplacement est décisif, partez de l’arborescence connue ou utilisez un client dosya donnant ce contexte.

Ouvrir directement un résultat ne fournit pas non plus la liste des voisins du dossier : balayer les fichiers voisins n’est donc pas une comparaison fiable ici.

### Erreurs et indices périmés

L’icône de lien actif n’identifie pas le contenu : elle signale seulement un ou plusieurs liens. Le numéro de version n’apparaît qu’au-delà de 1 ; Modifié, seulement si différent d’Ajouté. Si un aperçu échoue, **Réessayer** est proposé ; ce n’est pas une preuve que l’homonyme est le mauvais fichier.

## Résultat attendu

Le fichier visé correspond au contenu voulu et aux métadonnées disponibles dans l’espace confirmé. Si l’absence de chemins empêche de distinguer les candidats, arrêtez et vérifiez depuis l’arborescence des dossiers.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Changer de compte mobile](/account/mobile-switch-account)

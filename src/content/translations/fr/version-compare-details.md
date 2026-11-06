---
{
  "articleId": "hc-version-compare-details",
  "locale": "fr",
  "revision": 1,
  "title": "Comparer les entrées de l’historique d’un fichier",
  "summary": "Comparez le numéro, l’état Dernière, l’horodatage exact, la taille, l’auteur de l’importation et les octets prévisualisés avant restauration ; identifiez les champs absents de l’historique.",
  "category": "files",
  "articleSlug": "version-compare-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification dans apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts et apps/api/src/pages/api/files/[id]/versions/restore.ts le 14/10/2026. Comportement en production non interrogé ; révision en attente de publication. Vérification ciblée du code source le 23/10/2026 : contrôle du verrou des dossiers ancêtres et absence de contrôle distinct des métadonnées par le verrou propre au fichier dans apps/api/src/pages/api/files/[id]/versions.ts et versions.folder-lock.unit.test.ts ; distinction entre métadonnées d’historique et accès aux octets. Date de revue complète initiale conservée ; aucune action en production.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "comparaison des détails de versions",
    "opérations d’historique des versions",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "9c94e90000fbdae2d96afa2999e6823a3cb4ce2f8cf0df75191c72a656b270d7"
}
---
**Versions** liste les versions de la plus récente à la plus ancienne. Chaque ligne donne son numéro, sa taille en octets, la date et l’heure locales et, si connu, l’auteur de l’importation. Seule la première ligne courante porte **Dernière**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" alt="Carte en quatre étapes adaptée au thème : ouvrir Versions, comparer les lignes numérotées, prévisualiser une ancienne révision et revenir à Dernière sans restauration." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ce processus de comparaison utilise les métadonnées et les commandes d’aperçu du panneau d’informations actuel. <a class="workflow-map-full" href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-compare-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-compare-details-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez l’aperçu du fichier et affichez le panneau d’informations. Sur un écran aussi étroit qu’un téléphone, ouvrez la feuille d’informations du bas.
2. Choisissez **Versions**. Le total inclut la première version implicite, même si un fichier intact n’a aucune ligne d’historique en base.
3. Comparez `vN`, la taille, la date, l’heure et l’auteur de l’importation. Le panneau ne montre ni résumé des modifications, ni somme de contrôle, ni nom par révision, ni comparaison côte à côte.
4. Choisissez une ancienne ligne pour prévisualiser ses octets. Utilisez ↑ et ↓ s’il y a plusieurs versions ; la ligne choisie prend le style actif.
5. Comparez le contenu aperçu à celui de **Dernière**. Des commentaires peuvent être liés à une version, sans être résumés dans sa ligne.
6. Revenez à la ligne **Dernière** du haut si vous vouliez seulement comparer. Choisissez **Restaurer** uniquement pour créer une nouvelle version courante avec les anciens octets.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Panneau Versions de meeting-notes.txt : v3 Dernière, v2 et v1, tailles, horodatages, auteur de l’importation et boutons Restaurer." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>La capture du panneau d’informations montre tous les champs permettant de choisir entre trois révisions. <a href="/screenshots/file-versions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Règles d’accès.** L’historique exige d’être membre de l’espace de travail et de respecter les règles d’accès à Fichiers, de périmètre de dossiers et de visibilité. Le verrouillage complet d’un dossier ancêtre le bloque jusqu’au déverrouillage de ce dossier pour le demandeur. La route de liste ne soumet pas séparément les métadonnées au verrouillage complet propre au fichier ; l’aperçu et le téléchargement restent soumis aux règles d’accès aux octets.

## Résultat attendu

Identifiez la révision voulue par son numéro, son horodatage, sa taille, l’auteur de l’importation et le contenu réellement aperçu, sans changer Dernière avant une restauration délibérée.

## Guides associés

- [Suivre le processus complet de l’historique des versions](/files/version-history)
- [Examiner les métadonnées actuelles du fichier](/files/file-details)

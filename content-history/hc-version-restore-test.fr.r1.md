---
{
  "articleId": "hc-version-restore-test",
  "locale": "fr",
  "revision": 1,
  "title": "Restaurer une ancienne version avec un contrôle de sécurité",
  "summary": "Restaurez les anciens octets en ajoutant une version, vérifiez les droits, les verrous et Dernière, et préservez le travail nécessaire dans les limites de conservation.",
  "category": "files",
  "articleSlug": "version-restore-test",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification dans apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts et apps/api/src/pages/api/files/[id]/versions/restore.ts le 14/10/2026. Comportement en production non interrogé ; révision en attente de publication. Vérification ciblée du code source le 23/10/2026 : restauration par ajout seul dans apps/api/src/pages/api/files/[id]/versions/restore.ts, suppression régulière selon âge et nombre dans apps/api/src/pages/api/internal/files/trim-versions.ts ; promesses de récupération limitées à la conservation réelle. Date de revue complète initiale conservée ; aucune action en production.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "test de restauration de version",
    "opérations d’historique des versions",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "285e9e48b1edcfc594b203ea0cd86019fa808fa6348cfaa45e41323398126ef9"
}
---
Restaurer ne rembobine ni n’efface l’historique. dosya vérifie que l’ancien objet existe encore, puis crée une version pointant vers ses octets et marque cette nouvelle ligne Dernière.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" alt="Carte en quatre étapes adaptée au thème : prévisualiser une ancienne ligne, choisir Restaurer, attendre la notification et vérifier la nouvelle version Dernière." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La carte montre la restauration par ajout, sans rétablissement destructif de l’historique. <a class="workflow-map-full" href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Versions** et prévisualisez la révision envisagée. Notez le numéro, la taille, l’heure et le contenu avant de la rendre courante.
2. Préservez le travail nécessaire de la version Dernière actuelle. Une restauration réussie change le contenu courant ; les anciens octets ne restent récupérables que dans la durée de conservation du forfait et le plafond de versions de l’espace de travail.
3. Vérifiez les conditions : il faut `upload_files` ; le fichier ne doit avoir aucun verrou propre, ni être masqué pour vous, ni se trouver hors de votre périmètre de dossiers ou dans une sauvegarde WordPress verrouillée.
4. Choisissez **Restaurer** sur l’ancienne ligne. Le bouton est désactivé pendant la requête et l’interface affiche **Restauration terminée — Version vN restaurée.** en cas de réussite.
5. Attendez le rechargement de Versions. Les octets restaurés apparaissent dans une nouvelle ligne numérotée en tête, marquée **Dernière**. Vérifiez que les anciennes lignes nécessaires restent disponibles ; la conservation et le plafond de versions s’appliquent toujours.
6. Rouvrez ou actualisez l’aperçu et testez le fichier. Comparez la taille et le contenu à ceux de la révision source, puis conservez le résultat ou restaurez à nouveau une version ultérieure si la validation échoue.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Panneau Versions : commandes Restaurer sur v2 et v1 sous la ligne v3 Dernière." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Restaurer sur une ancienne ligne crée une nouvelle version en tête ; cela ne marque pas l’ancienne ligne Dernière sur place. <a href="/screenshots/file-versions-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Erreurs exactes.** L’API peut répondre `Cannot restore versions on a locked file`, `You don't have permission to modify files`, `Version not found` ou `Version data no longer exists in storage`. Une restauration change aussi la taille courante et les métadonnées de modification, et émet une activité/notification de version restaurée.

## Résultat attendu

Une nouvelle version au numéro le plus élevé devient Dernière et fournit les anciens octets choisis. Restaurer ajoute une ligne sans rembobiner l’historique ; retrouver une version antérieure reste possible uniquement tant qu’elle est conservée.

## Guides associés

- [Comprendre le panneau Versions](/files/version-history)
- [Vérifier les détails du fichier après restauration](/files/file-details)

---
{
  "articleId": "hc-mobile-file-confirm-workspace",
  "locale": "fr",
  "revision": 1,
  "title": "Confirmer l’espace de travail actif sur mobile",
  "summary": "Vérifiez espace de travail actif, rôle, dossiers autorisés, stockage et destination de sauvegarde avant ouverture, partage, déplacement ou importation.",
  "category": "files",
  "articleSlug": "mobile-file-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Code source examiné localement le 2026-10-14 dans apps/mobile/src/files/WorkspaceHeader.tsx, apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/WorkspaceGate.tsx, apps/mobile/src/files/workspaceStore.ts. Comportement en production non testé ; révision en attente de publication.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "confirmer l’espace des fichiers sur mobile",
    "gestion des fichiers mobiles",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b4463e36d1d219fd8c301b314f7c989d3561441d2505d4b424227d88ffd8f40"
}
---
Le sélecteur d’espace de travail affiche nom et rôle en haut de **Fichiers**, **Sauvegarde** et **Paramètres**. Il détermine l’espace utilisé par la plupart des listes et actions mobiles.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" alt="Processus de confirmation : commande d’en-tête, détails du sélecteur d’espace, coche active, écran de deux secondes et vérification dans Fichiers." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de confirmation : ouvrez le sélecteur d’en-tête, comparez rôle, dossiers autorisés, stockage et badges de sauvegarde, choisissez l’espace, attendez le changement puis vérifiez Fichiers. <a class="workflow-map-full" href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

La sélection active est conservée sur l’appareil et restaurée à la relance. Si l’espace sauvegardé n’existe plus, dosya choisit le premier disponible après chargement du store.

## Étapes

1. Lisez le nom d’espace dans l’en-tête avant d’ouvrir un fichier ou de lancer une action destructive.
2. Lisez le rôle sur la seconde ligne ; un membre restreint voit aussi le nom du dossier autorisé.
3. Touchez le nom pour ouvrir **Espaces de travail**.
4. Comparez nom, stockage libre, bouclier de sauvegarde et mention **Sauvegarde…**, si elle apparaît.
5. Choisissez l’espace voulu et attendez les deux secondes de transition pendant l’actualisation des requêtes.
6. Revenez à **Fichiers** et vérifiez dossiers racine attendus ou état vide avant importation, déplacement, partage ou suppression.

### Signification des indicateurs

La coche indique l’espace affiché. Le bouclier indique une destination de sauvegarde configurée, pas la destination de chaque action actuelle. **Sauvegarde…** désigne l’espace utilisé par la sauvegarde en cours.

Le rôle peut être Propriétaire, Admin ou un autre rôle configuré. Si l’accès est restreint à un dossier racine, dosya ajoute son nom. L’absence de fichiers hors périmètre est normale ; changer de dossier dans l’application ne permet pas de les atteindre.

### Actions portant leur propre contexte

Un fichier ouvert depuis la recherche ou un lien profond peut appartenir à un autre espace que celui affiché. Le gestionnaire de téléchargements conserve son ID d’espace si disponible pour garder le bon libellé pendant un transfert après changement. Pour une nouvelle navigation, la recherche, les importations, la sauvegarde Contacts, les repères de carte et l’examen des doublons, l’espace de l’en-tête fait foi.

Créer un espace depuis ce sélecteur l’active immédiatement. La création rapide ne propose pas de choix de région de stockage : le serveur choisit la plus proche.

## Résultat attendu

L’en-tête affiche espace et rôle voulus ; la liste correspond après la transition. Les actions suivantes propres à l’espace utilisent cette sélection, sauf si la route d’un fichier porte déjà son ID d’espace.

## Guides associés

- [Parcourir les fichiers sur mobile](/files/mobile-browse-files)
- [Télécharger un fichier sur mobile](/files/mobile-download-file)

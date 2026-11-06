---
{
  "articleId": "hc-file-details",
  "locale": "fr",
  "revision": 1,
  "title": "Consulter les détails d’un fichier",
  "summary": "Dans les détails dosya, vérifiez la taille, le type MIME, la région, l’auteur de l’importation, les dates, l’origine, le partage, les versions et les actions autorisées sur le fichier.",
  "category": "files",
  "articleSlug": "file-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale avec apps/web/src/components/file-detail-panel.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions/restore.ts, apps/api/src/pages/api/files/[id]/download.ts et apps/api/src/pages/api/files/[id]/editor-config.ts. Le comportement en production n’a pas été testé à nouveau. Contrôle ciblé du code le 2026-10-23 : restauration validée avant la réponse dans apps/api/src/pages/api/files/[id]/versions/restore.ts, gestion des échecs client dans apps/web/src/components/file-detail-panel.tsx ; distinction entre refus et réponse incertaine. Nettoyage automatique de la corbeille confirmé dans apps/api/src/pages/api/internal/files/purge-trash.ts. Date de revue de l’article complet conservée ; aucune action en production.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "détails du fichier",
    "détails et copie de fichiers",
    "aide dosya",
    "stockage cloud",
    "gestion des fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "bbe4c7471b1df8a592b08170f33a13a89bb8b541c6d8ff476a112a04cab85f75"
}
---
Les détails identifient le fichier cloud sélectionné et regroupent ses actions principales, ses commandes de version et l’accès à l’éditeur propre au format. Vérifiez son identité avant tout téléchargement, partage, copie, restauration, modification ou suppression. Le serveur contrôle à nouveau l’accès après sélection d’une commande visible.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-details-workflow-map-2026-10-14.webp" alt="Processus Détails du fichier : identité, partages, versions, quatre actions principales selon le rôle et commandes de version vérifiées par le serveur." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vérifiez plusieurs champs d’identité avant d’utiliser une action principale, une commande de version antérieure ou l’accès à l’éditeur Office. <a class="workflow-map-full" href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-details-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Où trouver les détails

Dans la liste du navigateur, sélectionner un fichier ouvre **Détails du fichier** sur le côté des grands écrans et en bas des petits écrans. La visionneuse propose un second panneau : sélectionnez **Afficher ou masquer le panneau d’informations** ou son raccourci `i`, puis **Détails**, **Versions** ou **Commentaires**. Ce panneau est ouvert par défaut aux largeurs d’écran d’ordinateur et fermé sur petit écran, sauf si un onglet lié l’exige.

Les deux panneaux se recoupent sans être identiques. Celui de la liste propose aussi des boutons d’action et les cartes de liens de partage actifs. Celui de la visionneuse ajoute **Modifié**, les nombres de partages actifs et de commentaires, les informations du composant Live Photo associé s’il existe et un badge **Origine**.

## Étapes

1. Ouvrez **Fichiers** dans l’espace voulu et sélectionnez un fichier. Vérifiez son nom complet en haut de **Détails du fichier**.
2. Comparez le résumé : taille, type MIME et date de création relative. Un badge affiche `vN` si la version actuelle dépasse un.
3. Examinez **Propriétés** : **Importé par**, **Région** de stockage, **Créé** et **Extension**. Les fichiers synchronisés ajoutent **Synchronisé — Oui** ; un contenu importé peut ajouter **Client** et **Compte**.
4. Si plusieurs versions existent, examinez **Versions**. Chaque ligne affiche le numéro, la taille, l’auteur de l’importation, une date relative et un lien de téléchargement. Toute version non actuelle affiche **Restaurer**, mais son utilisation exige toujours `upload_files` dans l’API.
5. Sous **Liens de partage**, examinez chaque URL active, le nombre de vues, l’expiration et le badge **Mot de passe**. Utilisez **Copier** uniquement pour diffuser ce lien précis.
6. Vérifiez les actions principales présentes. La page Fichiers fournit **Télécharger**, **Copier le fichier**, **Partager** et **Supprimer le fichier** uniquement si le rôle a le droit correspondant ; **Voir le fichier** est toujours présent. Les liens de téléchargement historique, **Restaurer** des versions non actuelles et **Ouvrir dans l’éditeur** pour un nom Office s’affichent indépendamment de ces quatre actions. Le serveur peut donc encore refuser la requête ou limiter l’écriture dans l’éditeur.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Image de campagne ouverte avec le panneau d’informations du navigateur : taille, type, région, auteur de l’importation et dates du fichier sélectionné." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’onglet **Détails** associe l’aperçu sélectionné à ses métadonnées pour vérifier que les informations concernent le même fichier. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Verrous, partages et versions

Un verrouillage complet remplace le panneau par **Ce fichier est verrouillé**, un champ **Saisir le mot de passe** et **Déverrouiller**. Un mot de passe refusé affiche le message serveur ou **Mot de passe incorrect** et vide le champ. Après déverrouillage, le panneau peut charger les versions pour cette session. Un fichier en lecture seule reste visible avec un badge **Lecture seule**. Les quatre actions principales dépendent toujours de la page Fichiers ; les commandes de version et Office restent visibles et laissent la décision finale à leurs API.

**Révoquer le lien** désactive définitivement cette URL de partage : après réussite, elle disparaît de la liste active et devient inutilisable pour les destinataires. Un échec affiche **Révocation impossible — Impossible de révoquer le lien de partage.** Copier l’URL ne change que le presse-papiers.

Restaurer une version non actuelle envoie une requête distincte exigeant `upload_files` et affiche **Version vN restaurée.** si elle est acceptée. Cela change le contenu actuel : prévisualisez la version visée avant **Restaurer**. Un refus affiche **Restauration impossible** sans changer la version actuelle par cette requête. Si la réponse est perdue ou incertaine, la restauration peut déjà avoir réussi : actualisez Versions et examinez le contenu actuel avant de réessayer. Les liens de téléchargement de version demandent la version historique choisie sans la restaurer ; leur présence ne garantit pas que l’API de téléchargement en fournira les octets.

Supprimer depuis les détails suit la confirmation habituelle et place d’abord le fichier dans la corbeille, où il utilise toujours du stockage. La suppression définitive peut survenir ensuite par purge explicite ou nettoyage automatique selon le forfait ; elle est irréversible. Consulter les métadonnées, fermer le panneau ou changer d’onglet ne modifie aucune donnée du fichier.

## Si des informations manquent

**Inconnu** pour l’auteur de l’importation indique que son nom n’a pas été résolu ; cela ne prouve pas l’absence de créateur. Les cartes de partage et les versions se chargent séparément. Une erreur temporaire peut masquer ces sections tout en laissant les propriétés de base visibles : actualisez Fichiers avant de conclure qu’aucun historique ou lien actif n’existe. Si l’une des quatre actions principales manque, la page Fichiers l’a généralement omise pour le rôle actuel ; les commandes visibles de version et d’édition doivent encore passer les contrôles serveur.

## Résultat attendu

Le nom affiché et au moins deux champs indépendants, comme taille, type MIME, auteur de l’importation, région ou date, correspondent au fichier voulu. Les consulter ne crée aucune version, aucun lien de partage ni aucune copie et ne lance aucun téléchargement ni aucune suppression.

## Guides associés

- [Prévisualiser les fichiers](/files/preview-files)
- [Organiser les fichiers](/files/organize-files)

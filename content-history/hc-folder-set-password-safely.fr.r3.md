---
{
  "articleId": "hc-folder-set-password-safely",
  "locale": "fr",
  "revision": 3,
  "title": "Définir un mot de passe de dossier sans risque",
  "summary": "Définissez pour un dossier un mot de passe d’au moins huit caractères, découvrez comment fonctionne l’accès personnel d’une heure et testez les éléments descendants, les partages, la synchronisation et les nouvelles tentatives.",
  "category": "files",
  "articleSlug": "folder-set-password-safely",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification du code local le 2026-10-14 avec apps/web/src/components/lock-modal.tsx, apps/api/src/pages/api/folders/[id]/lock.ts, apps/api/src/pages/api/folders/[id]/unlock.ts et apps/api/src/lib/folder-lock-gate.unit.test.ts. Le comportement en production n’a pas été testé ; révision en attente de publication. Contrôle ciblé le 2026-10-23 : autorisations de dossier actif propres au lecteur dans filesBlockedByFolderLock/folderBlocksNewContent de apps/api/src/lib/download-guard.ts et apps/api/src/lib/workspace-do/repo/gates.ts, dont folder-lock-write-gate.unit.test.ts. Test d’écriture après déverrouillage précisé : l’autorisation satisfait le contrôle de ce parent, mais les autres verrous et droits s’appliquent ; partages publics et synchronisation n’héritent pas de cette autorisation personnelle. Date de revue de l’article complet conservée ; aucun verrou de production modifié.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "définir un mot de passe de dossier sans risque",
    "détails de protection et d’accès des dossiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "ae18c83a81e124f78067bf663d6c21457fe1a508dcc5a997b6d0466c29ed1ca2"
}
---
Un mot de passe verrouille le dossier et ses descendants jusqu’à saisie du secret par un lecteur autorisé. Traitez-le comme un identifiant d’accès partagé et transmettez-le hors de dosya.

<figure class="help-screenshot"><a href="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp"><img src="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp" alt="Processus pour un dossier en quatre étapes : ouvrir les paramètres, choisir un mot de passe fort, le tester et actualiser." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>L’image montre la séquence visible : choisir un mot de passe approuvé, l’enregistrer, tester avec un autre compte et rouvrir le dossier. <a href="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Règles à connaître**

Le droit **Verrouiller des fichiers et dossiers** de l’espace est nécessaire pour définir ou remplacer le mot de passe d’un dossier. Il faut au moins huit caractères hors espaces de début et de fin ; les espaces internes comptent. Le formulaire indique **Utilisez au moins 8 caractères.** et l’API peut renvoyer **Password must be at least 8 characters**.

## Étapes

1. Ouvrez le dossier voulu et vérifiez son chemin complet. Vérifiez qu’aucune importation, aucun déplacement, aucune diffusion de lien de partage ni aucune synchronisation ne dépend actuellement de l’arborescence.
2. Ouvrez le dialogue de verrouillage, choisissez **Mot de passe** et saisissez un mot de passe unique d’au moins huit caractères hors espaces aux extrémités. Conservez-le dans le gestionnaire approuvé, pas dans un commentaire, un nom de fichier, une capture ou un message de partage.
3. Appliquez le verrou. Un nouveau verrou affiche **Verrouillé par mot de passe** ; remplacer un secret affiche **Mot de passe modifié**. Le nouveau secret régit immédiatement les futures tentatives.
4. Actualisez et ouvrez le dossier comme membre ordinaire. Saisissez le nouveau secret et vérifiez l’ouverture. Ce déverrouillage est lié à l’utilisateur pour 3 600 secondes.
5. Testez un fichier descendant et une écriture autorisée après déverrouillage. Votre autorisation personnelle peut satisfaire les contrôles de navigation et d’ajout de ce parent ; le verrou propre de l’élément, les autres parents et les droits de l’action s’appliquent encore. Sans autorisation valide, un membre ne peut ni parcourir l’arborescence ni y écrire. Testez les partages et la synchronisation séparément : les liens existants n’héritent pas de l’autorisation personnelle et les arborescences verrouillées restent exclues de la synchronisation.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Verrou du fichier Launch review.pdf dans dosya : Mot de passe près de Déverrouillé et Lecture seule." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le dialogue de fichier illustré distingue Mot de passe des autres modes ; celui du dossier utilise le même choix pour protéger toute sa sous-arborescence. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Limites des tentatives avec un mot de passe incorrect**

Cinq mauvais mots de passe bloquent les essais pendant 15 minutes via un compteur persistant. Le cinquième renvoie encore **Mot de passe incorrect** ; les suivants renvoient **Too many attempts, try again later.** Une limite distincte par instance de traitement isolée autorise cinq requêtes pour le même dossier et la même IP sur 900 secondes, puis renvoie **Too many requests** avec l’en-tête `Retry-After`. Attendez le délai indiqué au lieu de tester en boucle.

Changer le mot de passe ne supprime aucun fichier, mais peut interrompre toutes les voies d’accès à l’arborescence. Veillez à ce qu’un propriétaire reste disponible pour la récupération. Un gestionnaire autorisé peut choisir **Déverrouillé** sans connaître l’ancien secret : l’attribution des rôles fait donc partie de la limite de sécurité.

## Résultat attendu

Le dossier et ses descendants exigent le nouveau mot de passe. La saisie du bon mot de passe donne une heure d’accès web à ce lecteur ; les partages, les écritures, les téléchargements et les parcours de synchronisation non autorisés restent bloqués.

## Guides associés

- [Verrouiller un dossier](/files/lock-folder)
- [Comprendre les restrictions héritées des dossiers](/files/folder-restriction-inheritance)

---
{
  "articleId": "hc-file-move-restricted-destination",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier l’accès avant de déplacer vers un dossier restreint",
  "summary": "Débloquez un déplacement de fichier : vérifiez le droit d’importer, le confinement, la visibilité de la destination, les verrous, la protection des sauvegardes et les conflits de nom.",
  "category": "files",
  "articleSlug": "file-move-restricted-destination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification de apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/lib/repo/file-move.ts et apps/web/src/pages/files.tsx le 2026-10-14. Les autorisations de production n’ont pas été modifiées.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "déplacer un fichier vers une destination restreinte",
    "précautions de déplacement et de copie de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "56034ee2efadb9c7022f6e1dd04940a1a72279f369b6927edb2deb7743e7fbcc"
}
---
Une destination peut figurer dans le sélecteur de dossier sans passer les contrôles d’autorisation finaux du serveur. Identifiez la règle exacte avant de demander un accès plus large à l’espace de travail.

<figure class="help-screenshot"><a href="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : ouvrir le sélecteur, vérifier le rôle et les règles d’accès, essayer une destination autorisée et actualiser la liste." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schéma montre la vérification des droits avant un déplacement vers une destination restreinte. <a href="/screenshots/file-move-restricted-destination-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Droit requis.** Déplacer un fichier exige `upload_files`. Le web masque normalement **Déplacer vers…** sans ce droit, tandis qu’une requête directe peut renvoyer `You don't have permission to move files`.

## Étapes

1. Vérifiez que la source est visible et déverrouillée. Un verrou du fichier renvoie `This file is locked and cannot be moved` ; un ancêtre verrouillé renvoie `This file is inside a locked folder. Unlock the folder to move it.`
2. Ouvrez **Déplacer vers…** et choisissez une destination du même espace de travail. Sa présence dans le sélecteur ne vaut pas autorisation finale.
3. Pour un membre limité à un dossier, vérifiez que source et destination sont dans l’arborescence d’ancrage autorisée. L’API peut renvoyer `This file is outside the folder you're confined to` ou `You cannot move a file outside the folder you're confined to`.
4. Vérifiez que la destination existe encore, est visible et déverrouillée. Les réponses API exactes incluent `Target folder not found` et `Target folder is locked`.
5. Cherchez un fichier de même nom déjà présent. Un conflit renvoie `A file with this name already exists in the target folder`. dosya ne l’écrasera pas.
6. Réessayez avec une destination autorisée, puis vérifiez que le même identifiant de fichier y apparaît et disparaît du dossier source.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Sélecteur de dossier de destination : racine, Projects, Brand assets et Client contracts, avec annulation et déplacement." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La capture montre les dossiers de destination possibles. L’API applique encore les règles de confinement, de visibilité et de verrouillage après la sélection. <a href="/screenshots/move-file-picker-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Dossiers de sauvegarde protégés.** Une sauvegarde WordPress active ne peut être ni source ni destination d’un déplacement tant que sa protection s’applique. Choisissez un dossier ordinaire de l’espace de travail ou suivez le cycle de vie prévu de la sauvegarde au lieu de contourner la protection.

**Effets d’un refus.** Un déplacement refusé ne change ni la référence du dossier, ni les octets, ni les versions, ni le stockage utilisé. La notification web est **Déplacement impossible — Impossible de déplacer le fichier.** Vérifiez donc le rôle, le confinement, les verrous, la destination et les conflits, même sans affichage du détail API.

**Aide.** Fournissez l’identifiant du fichier, ceux du dossier source et de la destination prévue, l’espace de travail actif et, si disponible, la réponse API exacte. Ne partagez ni identifiants de verrouillage ni secrets de récupération.

## Résultat attendu

Une destination autorisée accepte l’identifiant de fichier existant. L’ancien dossier ne le liste plus. Une requête refusée ne crée aucune copie partielle et laisse le fichier à son chemin d’origine.

## Guides associés

- [Vérifier les droits de déplacement et les emplacements des fichiers](/files/move-and-rename)
- [Utiliser Copier pour créer un second objet](/files/copy-file)

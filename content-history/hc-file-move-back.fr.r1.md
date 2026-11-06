---
{
  "articleId": "hc-file-move-back",
  "locale": "fr",
  "revision": 1,
  "title": "Récupérer un fichier déplacé dans le mauvais dossier",
  "summary": "Remettez un fichier dans son dossier d’origine si cette destination existe encore, reste accessible et n’a pas de conflit de nom. Vérifiez ensuite la présence d’un seul élément.",
  "category": "files",
  "articleSlug": "file-move-back",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification de apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx et apps/api/src/pages/api/files/[id]/move.ts le 2026-10-14. Aucun déplacement en production n’a été effectué.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "remettre un fichier dans son dossier",
    "précautions de déplacement et de copie de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "c70099ddaf7687a826631d6e416f8fa4be03e6d8829a9430f3449e801693ddf9"
}
---
dosya ne propose ni annulation automatique ni historique des déplacements. Remettez un fichier dans son ancien dossier seulement si vous le connaissez et s’il reste une destination valide.

<figure class="help-screenshot"><a href="/screenshots/file-move-back-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-back-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : repérer le fichier, choisir le déplacement, sélectionner le dossier d’origine et vérifier qu’il y figure sans copie supplémentaire." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schéma présente la procédure manuelle pour remettre un fichier à son ancien emplacement. <a href="/screenshots/file-move-back-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Ce que préserve le déplacement inverse.** Le fichier garde son identifiant, ses octets, ses versions et son stockage utilisé. Sa référence de dossier change à nouveau. Les commentaires et les liens fondés sur son identifiant continuent à désigner le même élément.

## Étapes

1. Retrouvez le dossier d’origine dans une trace fiable ou auprès d’un collègue. **Voir les détails**, les fils d’Ariane et les détails actuels montrent l’emplacement présent, pas un ancien chemin.
2. Dans **Fichiers**, ouvrez le menu contextuel du fichier déplacé et choisissez **Déplacer vers…**.
3. Dans **Déplacer vers un dossier**, utilisez **Rechercher des dossiers…**, l’arborescence dépliable ou **Racine** pour sélectionner l’ancien dossier. La recherche attend environ 250 ms après la saisie.
4. Vérifiez le nom du dossier et son chemin parent, puis choisissez **Déplacer**. La notification de réussite est **Déplacé — Le fichier a été déplacé.**
5. Ouvrez le dossier d’origine et vérifiez qu’un seul fichier avec le nom et l’identifiant attendus apparaît. Revenez au dossier intermédiaire et vérifiez son absence.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Sélecteur de déplacement : racine, arborescence, recherche de dossiers, nouveau dossier dans Projects, annulation et déplacement." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La capture montre les commandes de sélection de l’ancien dossier pour un déplacement inverse manuel. <a href="/screenshots/move-file-picker-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Le déplacement inverse est refusé.** La destination doit encore exister dans le même espace de travail, être visible et déverrouillée. Il faut `upload_files`. Pour un membre limité à un dossier, source et destination doivent rester dans l’arborescence d’ancrage autorisée. Un fichier de même nom renvoie `A file with this name already exists in the target folder`, et choisir le dossier actuel renvoie `File is already in this folder`. Le web résume ces refus par **Déplacement impossible — Impossible de déplacer le fichier.**

**Contenu protégé.** Une source ou un dossier parent verrouillé bloque l’action. Une sauvegarde WordPress active protégée ne peut être ni source ni destination tant que sa protection s’applique. Ne remplacez pas discrètement le déplacement par une copie, sauf si un second fichier et du stockage supplémentaire conviennent.

## Résultat attendu

Le fichier garde son identifiant, ses octets, ses versions, ses commentaires et son stockage utilisé. Il apparaît une seule fois dans le dossier d’origine et disparaît du dossier intermédiaire.

## Guides associés

- [Utiliser les commandes de déplacement et de renommage](/files/move-and-rename)
- [Copier pour obtenir deux éléments indépendants](/files/copy-file)

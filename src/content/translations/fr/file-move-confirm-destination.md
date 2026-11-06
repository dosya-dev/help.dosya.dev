---
{
  "articleId": "hc-file-move-confirm-destination",
  "locale": "fr",
  "revision": 1,
  "title": "Confirmer la destination avant de déplacer un fichier",
  "summary": "Vérifiez l’espace de travail, l’arborescence de dossiers, le résultat de recherche et la liste finale pour confirmer la destination d’un fichier déplacé, sans annulation automatique.",
  "category": "files",
  "articleSlug": "file-move-confirm-destination",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification de apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/pages/files.tsx et apps/api/src/pages/api/files/[id]/move.ts le 2026-10-14. Les dossiers de production n’ont pas été modifiés.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "confirmer la destination de déplacement d’un fichier",
    "précautions de déplacement et de copie de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7465816dfcd36aeb50f4c839f894de1adaa7314185836f19c73ab0634c094032"
}
---
Le sélecteur affiche les dossiers de l’espace de travail actif. Vérifiez toute l’arborescence avant de confirmer : des dossiers de même nom peuvent exister sous des parents différents et l’application web ne propose pas d’annulation automatique.

<figure class="help-screenshot"><a href="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : ouvrir le sélecteur, déplier le chemin, choisir le dossier final, déplacer un exemple et vérifier la destination." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schéma souligne les vérifications de l’espace de travail et du chemin parent avant de confirmer un déplacement. <a href="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Commandes du sélecteur.** La boîte **Déplacer vers un dossier** propose **Rechercher des dossiers…**, **Racine**, une arborescence chargée à mesure de son ouverture, **Nouveau dossier dans « … »** ou **Nouveau dossier à la racine**, **Annuler** et **Déplacer**. La recherche attend une pause de saisie de 250 ms.

## Étapes

1. Vérifiez l’espace de travail actif, le nom, le dossier et l’identifiant du fichier source avant d’ouvrir son menu contextuel.
2. Choisissez **Déplacer vers…**. Dépliez l’arborescence depuis un ancêtre connu au lieu de prendre le premier résultat portant le nom du dossier final.
3. Sélectionnez la destination exacte et relisez sa chaîne de parents. Si vous créez un dossier depuis cette boîte, vérifiez si le libellé indique **Nouveau dossier dans « … »** ou **Nouveau dossier à la racine** avant de le nommer.
4. Choisissez **Déplacer** une seule fois. La réussite indique **Déplacé — Le fichier a été déplacé.**
5. Ouvrez la destination et vérifiez que le fichier y apparaît avec le même identifiant et les métadonnées attendues. Vérifiez qu’il n’apparaît plus dans l’ancien dossier.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Sélecteur de dossier de destination affichant la racine et une arborescence avec Projects, Brand assets et Client contracts." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>L’image montre l’arborescence de dossiers et le contexte du parent sélectionné qui permettent de distinguer les destinations de noms semblables. <a href="/screenshots/move-file-picker-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Validation du serveur.** La destination doit être un dossier actif et visible du même espace de travail. Si elle est verrouillée, le serveur renvoie `Target folder is locked` ; absente ou masquée, `Target folder not found`. Choisir le dossier actuel renvoie `File is already in this folder`. Le confinement exige que la source et la destination restent dans l’arborescence autorisée du membre.

**Conflit de nom.** dosya n’écrase jamais un autre fichier. Si la destination contient déjà le même nom, l’API renvoie `A file with this name already exists in the target folder`. Renommez un élément ou choisissez un autre dossier, puis rouvrez le sélecteur. La notification web générique est **Déplacement impossible — Impossible de déplacer le fichier.**

**Déplacement inverse.** Remettre le fichier dans l’ancien dossier exige que celui-ci existe encore, reste accessible et n’ait pas de nom en conflit. Notez l’emplacement source si vous devez pouvoir y revenir plus tard.

## Résultat attendu

Le même enregistrement de fichier apparaît à la destination confirmée et n’apparaît plus dans son ancien dossier. Ses octets, ses versions et son stockage utilisé restent inchangés.

## Guides associés

- [Vérifier les règles de déplacement et de renommage des fichiers](/files/move-and-rename)
- [Choisir Copier si la source doit rester en place](/files/copy-file)

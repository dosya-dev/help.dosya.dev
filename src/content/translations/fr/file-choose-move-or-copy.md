---
{
  "articleId": "hc-file-choose-move-or-copy",
  "locale": "fr",
  "revision": 1,
  "title": "Choisir entre déplacer et copier un fichier",
  "summary": "Choisissez Déplacer pour changer un fichier de dossier, ou Copier pour créer un élément stocké séparément. Vérifiez les droits, le quota et l’identité des fichiers.",
  "category": "files",
  "articleSlug": "file-choose-move-or-copy",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification de apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/move.ts, apps/api/src/pages/api/files/[id]/copy.ts et apps/api/src/lib/repo/file-copy.ts le 2026-10-14. Aucune mutation en production n’a été exécutée.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "choisir déplacer ou copier un fichier",
    "précautions de déplacement et de copie de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "64857593ac1bc76630062cb380f9a95619549760ee1efbe361103c906c636b16"
}
---
Choisissez **Déplacer vers…** pour placer le même fichier dans un autre dossier. Choisissez **Copier** pour obtenir un second élément indépendant si vous avez assez de stockage pour un autre objet entier.

<figure class="help-screenshot"><a href="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp"><img src="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : déplacer pour changer de dossier ou copier pour créer un second élément distinct, puis vérifier le nombre de résultats." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schéma souligne la différence d’identité et de nombre d’éléments entre déplacement et copie. <a href="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Déplacement.** Le fichier garde son identifiant, ses octets, ses versions et son stockage utilisé. Seule sa référence de dossier change. L’ancien chemin ne le liste plus. Sur le web, l’action ouvre **Déplacer vers un dossier** pour rechercher des dossiers, déplier l’arborescence, choisir **Racine**, créer un dossier, **Annuler** ou **Déplacer**.

**Copie.** Sur le web, **Copier** agit immédiatement dans le dossier actuel et nomme le résultat `Copy of {filename}`. Un nouvel identifiant de fichier et un objet de stockage sont créés. L’utilisateur et le client actuels sont enregistrés comme auteur de l’importation et origine de la copie. La taille entière en octets est réservée. La source reste inchangée.

## Étapes

1. Déterminez si les liens, les commentaires, les versions et l’identité doivent continuer à désigner un seul fichier. Si oui, utilisez **Déplacer vers…**. Pour renommer, déplacer ou supprimer deux éléments indépendamment, utilisez **Copier**.
2. Vérifiez que vous avez `upload_files`. La destination doit être dans le même espace de travail, visible, déverrouillée et dans le périmètre de confinement applicable.
3. Pour déplacer, ouvrez le menu contextuel, choisissez **Déplacer vers…**, sélectionnez le dossier dans **Déplacer vers un dossier**, puis **Déplacer**. La réussite indique **Déplacé — Le fichier a été déplacé.**
4. Pour copier, restez dans le dossier source voulu et choisissez **Copier**. La réussite indique **Copié — Une copie a été ajoutée à ce dossier.**
5. Vérifiez qu’un déplacement laisse un élément de même identifiant au nouveau chemin, ou qu’une copie laisse deux éléments d’identifiants distincts et augmente le stockage utilisé.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Sélecteur de déplacement sur la page Fichiers : recherche de dossiers, racine, Projects, Brand assets, Client contracts, annulation et déplacement." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La capture montre le sélecteur de destination du déplacement. Sur le web, l’action de copie n’ouvre pas cette boîte de dialogue. <a href="/screenshots/move-file-picker-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Restrictions.** Les fichiers et ancêtres verrouillés bloquent les deux opérations. Déplacer vers une destination verrouillée indique `Target folder is locked`. Une copie peut sortir d’une sauvegarde WordPress protégée, mais pas y être créée. Un déplacement est refusé vers et depuis une sauvegarde active protégée. Aucune des opérations n’écrase une destination de même nom.

**Live Photos.** Sur le web, la copie traite séparément l’image et la vidéo associée. Si la copie de l’image réussit, mais pas celle de la vidéo, le message est **Copié — Photo copiée, mais impossible de copier la vidéo associée**. Vérifiez les deux composants avant de considérer la paire comme complète.

## Résultat attendu

Déplacer laisse un seul fichier avec son identité existante dans un autre dossier, sans stockage supplémentaire. Copier laisse la source et un nouvel élément indépendant qui consomme l’équivalent du stockage d’un autre fichier.

## Guides associés

- [Déplacer ou renommer un élément existant](/files/move-and-rename)
- [Créer une copie de fichier indépendante](/files/copy-file)

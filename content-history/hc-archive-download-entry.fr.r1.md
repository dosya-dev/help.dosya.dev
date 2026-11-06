---
{
  "articleId": "hc-archive-download-entry",
  "locale": "fr",
  "revision": 1,
  "title": "Télécharger une entrée d’archive",
  "summary": "Téléchargez un fichier admissible d’une archive ZIP, ISO ou IMG en gardant l’archive stockée intacte et en respectant les contrôles d’accès en lecture seule.",
  "category": "files",
  "articleSlug": "archive-download-entry",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérifié localement dans apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/lib/files/download-gate.ts et apps/api/src/lib/container/refusals.ts. Le comportement en production n’a pas été testé à nouveau.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "archive télécharger entrée",
    "outils archives",
    "Aide dosya",
    "stockage cloud",
    "gestion de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "2785e5d77e33de1a6b46b05ef77a86d1b975e62bb79e90fe8a0a1f0d3d0d158c"
}
---
Téléchargez un seul élément si vous n’avez pas besoin de tout le ZIP ou de l’image disque. L’opération diffuse l’entrée choisie du répertoire central et laisse intacte l’archive stockée dans dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" alt="Processus de téléchargement d’une entrée : choisir le fichier indexé et vérifier la copie locale enregistrée." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Choisissez la ligne exacte, utilisez son action de téléchargement et vérifiez le fichier local obtenu, sans télécharger le conteneur entier. <a class="workflow-map-full" href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Conditions

- L’entrée doit être un fichier STORE ou DEFLATE. Les dossiers, les éléments chiffrés et ceux utilisant une compression incompatible ne peuvent pas être diffusés.
- L’archive doit rester consultable et autoriser la copie de ses octets. La route ne teste pas séparément le droit `download_files` du rôle. Elle refuse l’archive en lecture seule et tout ancêtre bloquant en lecture seule, verrouillé ou masqué.
- Le navigateur utilise sa destination de téléchargement configurée. L’application de bureau ouvre sa boîte d’enregistrement native et demande l’index choisi, pas toute l’archive.

## Étapes

1. Ouvrez l’archive depuis **Fichiers**, puis dépliez le dossier de l’élément.
2. Choisissez la ligne et comparez le nom affiché et la taille décompressée au fichier attendu.
3. Choisissez **Télécharger** dans l’en-tête de sélection. Sans moteur de rendu intégré pour ce format, utilisez **Télécharger ce fichier** sur la carte de repli.
4. Dans l’application de bureau, choisissez une destination locale dans le dialogue système. Dans le navigateur, attendez la fin du téléchargement.
5. Ouvrez le fichier avec une application locale adaptée. Vérifiez le nom, la taille et le contenu avant de supprimer ou modifier l’archive source.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Image choisie pour vérifier que l’entrée téléchargée correspond au nom listé et au contenu visible." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Pour un fichier visuel, comparez la copie téléchargée à l’aperçu de l’entrée et à sa légende indiquant le nom et la taille dans la visionneuse d’archives. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Refus et dépannage

Pour télécharger, la requête inclut `dl=1`, qui vérifie la copie d’octets après les contrôles d’aperçu. Une archive elle-même en lecture seule renvoie **This file is view-only and cannot be downloaded** avec 403. Un ancêtre bloquant est dissimulé par **File not found** avec 404. Déverrouillez le verrouillage complet concerné ou demandez à un administrateur de changer le verrou, le masquage ou l’accès au dossier. Rouvrir la même URL ne contourne pas cette chaîne.

Les autres réponses serveur précisent l’échec :

- **That entry is a folder, not a file.** indique que l’index choisi désigne un dossier.
- **This entry is password-protected.** indique que dosya ne peut pas déchiffrer l’entrée.
- **This entry uses … compression, which is not supported.** nomme la méthode incompatible.
- **No such entry in this archive.** peut apparaître si la version choisie et l’index ne correspondent plus.
- **Archive not found in storage.** indique que les métadonnées existent mais que les octets de l’archive sont illisibles.

L’usage et les limites de transfert sont décomptés sur la taille décompressée avant la diffusion. Si une limite d’usage, de trafic sortant ou de transferts simultanés refuse l’opération, attendez la fin d’un transfert actif ou résolvez le problème de limite du compte, puis réessayez. Un fichier local partiel n’est pas vérifié : supprimez-le et recommencez le téléchargement.

## Résultat attendu

Un seul fichier local provient de l’index choisi. Son contenu correspond à la liste et à l’aperçu. L’archive cloud, son historique de versions et toutes les autres entrées restent intacts.

## Guides associés

- [Examiner les archives](/files/archive-preview)
- [Prévisualiser les fichiers](/files/preview-files)

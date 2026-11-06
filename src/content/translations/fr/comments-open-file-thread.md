---
{
  "articleId": "hc-comments-open-file-thread",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir le fil de commentaires d’un fichier",
  "summary": "Ouvrez la discussion du fichier voulu depuis l’aperçu ou Fichiers. Vérifiez l’espace de travail et le nom, puis résolvez les problèmes de chargement ou d’accès.",
  "category": "files",
  "articleSlug": "comments-open-file-thread",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/web/src/pages/comments.tsx et apps/api/src/pages/api/comments/index.ts le 14/10/2026. Le routage en production n’a pas été sollicité.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "ouvrir le fil de commentaires d’un fichier",
    "Commentaires et réponses sur les fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "90e6956a0506d1d6b56760b2b35f8695fd8d2706811595b410949d7f7479d153"
}
---
dosya présente la même discussion dans l’inspecteur d’aperçu et sur une page Commentaires distincte. Vérifiez le nom et l’espace de travail pour ne pas répondre dans le fil d’un autre fichier au nom similaire.

<figure class="help-screenshot"><a href="/screenshots/comments-open-file-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-open-file-thread-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : ouvrir l’aperçu, choisir Commentaires, confirmer le fichier sélectionné et revérifier le fil après actualisation." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schéma montre comment ouvrir la discussion et vérifier qu’elle appartient au fichier voulu. <a href="/screenshots/comments-open-file-thread-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Règles d’accès.** Vous devez être membre de l’espace de travail avec `access_files`. Les restrictions de dossier et la visibilité des éléments masqués s’appliquent. Un dossier parent encore en verrouillage complet bloque l’accès. Un verrou sur le fichier lui-même ne masque pas, à lui seul, les commentaires.

## Étapes

1. Dans **Fichiers**, repérez le nom et le dossier parent. Ouvrez l’aperçu, puis l’onglet **Commentaires** de l’inspecteur. Il affiche aussi le nombre actuel de messages.
2. Vous pouvez aussi choisir **Commentaires** dans le menu contextuel du fichier. dosya ouvre `/comments`, avec l’identifiant du fichier, celui de l’espace de travail et le nom d’affichage dans la requête.
3. Sur la page distincte, vérifiez le titre et **Détails du fichier** à droite avant de lire ou de répondre. Les messages suivent l’ordre chronologique, sous **Aujourd’hui**, **Hier** ou une date.
4. Si vous avez reçu une URL directe de commentaire, passez dans l’espace de travail indiqué avant de conclure que le fil est vide.
5. Actualisez et vérifiez que la même discussion revient pour le même identifiant de fichier. Le nom seul n’est pas unique : plusieurs dossiers peuvent contenir des fichiers de même nom.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Page Commentaires de Launch review.pdf, avec messages datés et panneau Détails du fichier à droite." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La capture montre le nom, le fil chronologique, Voir le fichier, Télécharger et les propriétés identifiant le fichier de la discussion. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Si le fil ne se charge pas.** Revenez à Fichiers et vérifiez la visibilité de l’élément. L’adhésion, `access_files`, les restrictions de dossier, un fichier masqué ou le verrouillage complet d’un parent peuvent bloquer l’accès. Si vous y êtes autorisé, déverrouillez le dossier parent par la procédure habituelle. Si le fichier a été déplacé, ouvrez-le depuis son nouveau dossier pour retrouver le même fil : les commentaires suivent son identifiant.

**Différences de saisie.** La visionneuse affiche **Rédigez un commentaire… Utilisez @ pour mentionner une personne**, la page distincte **Rédigez un message…**. Les deux rattachent le texte au fichier choisi. Un fil vide ne prouve pas que le fichier au nom similaire est le bon. Vérifiez d’abord ses détails.

## Résultat attendu

La page ou l’inspecteur affiche les messages du bon fichier, du plus ancien au plus récent, avec l’espace de travail et les métadonnées corrects. L’actualisation conserve ce lien.

## Guides associés

- [Utiliser les commandes d’une discussion de fichier](/files/comments-and-replies)
- [Inspecter le fichier sélectionné avant de commenter](/files/preview-files)

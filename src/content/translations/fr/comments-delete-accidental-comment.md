---
{
  "articleId": "hc-comments-delete-accidental-comment",
  "locale": "fr",
  "revision": 1,
  "title": "Supprimer un commentaire publié par erreur",
  "summary": "Retirez un commentaire accidentel après vérification du fichier, de l’auteur et des réponses. Comprenez la suppression immédiate en cascade et l’absence de récupération.",
  "category": "files",
  "articleSlug": "comments-delete-accidental-comment",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans apps/web/src/components/comments/comments-panel.tsx et apps/api/src/pages/api/comments/[id].ts le 14/10/2026. Le processus de suppression n’a pas été retesté en production.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "supprimer un commentaire accidentel",
    "Détails de collaboration par commentaires de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9e5aa6f898107a95b3cc9ef63424c63763453a58b87412703b20a6a4276ea3cc"
}
---
Ne supprimez un message accidentel qu’après avoir vérifié le fichier et le message. La commande web actuelle supprime aussitôt, sans dialogue de confirmation ni corbeille de commentaires.

**Comprenez d’abord l’effet.** Supprimer un commentaire de premier niveau retire aussi toutes ses réponses. C’est irréversible dans l’interface et l’API dosya. Le fichier, ses versions et les commentaires sans lien restent.

## Étapes

1. Ouvrez le fichier nommé dans le message accidentel et **Commentaires**. Vérifiez le texte, l’identité de l’auteur, l’horodatage et l’ancrage éventuel de page ou de lecture.
2. Vérifiez les réponses sous le message. Copiez le contexte encore utile à l’équipe dans un nouveau commentaire avant la suppression : retirer la racine retire aussi la chaîne de réponses.
3. Dans le menu de votre commentaire, choisissez **Supprimer** une fois. N’attendez pas de confirmation supplémentaire.
4. Attendez que le message quitte le fil. Actualisez et vérifiez qu’il reste absent, tandis que la discussion voisine et le fichier sont présents.
5. Si le clic semble échouer, actualisez avant de réessayer. Une suppression retardée suivie d’un second clic peut rendre le message ciblé plus difficile à identifier.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Fil de Launch review.pdf avec horodatages et détails du fichier pour vérifier un message accidentel avant suppression." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Cette vue fournit le nom du fichier, la discussion chronologique et l’auteur pour distinguer le commentaire accidentel. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Droits.** L’application web propose la suppression sur vos messages. L’API permet aussi au propriétaire ou à un administrateur de l’espace de travail de retirer un commentaire d’autrui. Le menu actuel ne propose pas cette action administrative. Un auteur qui n’est plus membre ne peut pas supprimer l’ancien message par ce processus.

**Si la suppression échoue.** La page distincte affiche **Suppression impossible — Impossible de supprimer votre commentaire.**. La visionneuse peut afficher **Suppression impossible**. Revérifiez l’espace de travail actif, la visibilité du fichier et l’auteur. Aucun bouton ne rétablit un commentaire supprimé avec succès. Pour recréer le message, il faut le republier : il reçoit une nouvelle heure et une nouvelle identité.

## Résultat attendu

Seul le commentaire choisi disparaît, sauf s’il était une racine avec réponses : toute cette branche disparaît alors. Les octets du fichier, ses versions et les autres branches restent inchangés.

## Guides associés

- [Vérifier la structure des réponses avant de supprimer](/files/comments-and-replies)
- [Retrouver le fil du fichier à nettoyer](/files/comments-open-file-thread)

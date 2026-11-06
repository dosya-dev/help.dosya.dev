---
{
  "articleId": "hc-comments-reply-correct-thread",
  "locale": "fr",
  "revision": 1,
  "title": "Répondre au bon commentaire de fichier",
  "summary": "Répondez sous le bon parent, vérifiez le fichier et le contexte de discussion, puis comprenez les ancrages, droits et notifications des réponses.",
  "category": "files",
  "articleSlug": "comments-reply-correct-thread",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans apps/web/src/components/comments/comments-panel.tsx, apps/web/src/pages/comments.tsx, apps/api/src/pages/api/comments/index.ts et apps/api/src/lib/notifications/comments.ts le 14/10/2026. Aucune notification envoyée en production.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "répondre dans le bon fil de commentaires",
    "Détails de collaboration par commentaires de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ae171c57e64b72bfec08c052ea5320c83791b79d16e79d0761fda6eb4aca28a9"
}
---
Une réponse doit rester sous le message auquel elle répond. Vérifiez le parent et le fichier avant d’écrire, surtout si plusieurs fichiers ont des discussions de révision similaires.

<figure class="help-screenshot"><a href="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : ouvrir le bon fil de fichier, choisir Répondre, rédiger une réponse ciblée et vérifier qu’elle apparaît sous le bon parent." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schéma montre comment vérifier le parent choisi et l’emplacement d’une réponse à un commentaire de fichier. <a href="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de répondre.** Vous devez être membre de l’espace de travail, avoir `access_files`, voir la cible et respecter ses restrictions de dossier. Le parent doit appartenir au même fichier. L’API refuse un parent absent ou incorrect avec `Parent comment not found`.

## Étapes

1. Ouvrez le fichier et **Commentaires**. Identifiez le parent par son auteur, son horodatage, son texte et son contexte éventuel `vN`, page PDF ou temps de lecture.
2. Choisissez **Répondre** sur ce message. Dans l’aperçu, vérifiez **Réponse à {name}** au-dessus de la saisie du bas. Sur la page Commentaires distincte, vérifiez que la barre **Réponse à**, au-dessus de sa seule saisie du bas, nomme et cite le parent voulu.
3. Rédigez une réponse ciblée. Le texte nettoyé doit être non vide et limité à 5 000 caractères. Vous pouvez mentionner jusqu’à 20 personnes admissibles.
4. Choisissez **Envoyer** ou appuyez sur Entrée. Maj+Entrée ajoute une ligne.
5. Vérifiez que l’aperçu imbrique la réponse sous le bon parent ou que la page distincte cite ce parent dans le nouveau message. Actualisez et revérifiez le lien.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Discussion chronologique de Launch review.pdf avec détails du fichier, pour choisir le bon parent de réponse." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le fil montre comment l’auteur, l’heure, les messages voisins et le panneau de fichier identifient le bon endroit pour répondre. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Ancrages des réponses.** Le contexte vient du parent. Une réponse ne peut porter son propre ancrage de page, de lecture ou de version. L’API renvoie `Replies cannot carry an anchor` si un client tente d’en joindre un. Pour une autre page, un autre temps ou une autre version, créez un commentaire de premier niveau depuis cet endroit.

**Personnes averties.** Chaque mention admissible reçoit un avis. Le propriétaire du fichier peut en recevoir un si un autre utilisateur répond. Les participants du fil peuvent être avertis, sauf s’ils le sont déjà en tant que propriétaire ou personne mentionnée. Un participant privé d’accès n’est pas révélé dans le sélecteur de mentions.

**Si la réponse est mal placée.** Supprimez votre réponse et republiez-la sous le bon parent. La suppression est immédiate et sans annulation. Si elle a reçu des descendants, sa suppression retire aussi cette branche. `Comment body is required`, `Comment too long (max 5000 characters)` et `Too many mentions (max 20)` indiquent directement la correction à effectuer.

## Résultat attendu

Le message apparaît une fois avec le parent choisi : imbriqué dans l’aperçu ou portant sa citation sur la page distincte. Il n’a pas d’ancrage de contenu indépendant. Seuls les destinataires admissibles peuvent recevoir ses notifications.

## Guides associés

- [Comparer commentaires de premier niveau et réponses](/files/comments-and-replies)
- [Vérifier le fil du fichier avant de répondre](/files/comments-open-file-thread)

---
{
  "articleId": "hc-comments-reply-correct-thread",
  "locale": "fr",
  "revision": 2,
  "title": "Répondre au bon commentaire de fichier",
  "summary": "Répondez sous le bon commentaire, vérifiez le fichier et le contexte de discussion, puis découvrez comment fonctionnent les ancrages, les droits et les notifications des réponses.",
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
Une réponse doit rester sous le message auquel elle répond. Vérifiez le commentaire parent et le fichier avant d’écrire, surtout si plusieurs fichiers ont des discussions de révision similaires.

<figure class="help-screenshot"><a href="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : ouvrir le bon fil de discussion du fichier, choisir Répondre, rédiger une réponse ciblée et vérifier qu’elle apparaît sous le bon commentaire parent." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schéma montre comment vérifier le commentaire parent choisi et l’emplacement d’une réponse à un commentaire de fichier. <a href="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de répondre.** Vous devez être membre de l’espace de travail, avoir `access_files`, voir la cible et respecter ses restrictions de dossier. Le commentaire parent doit appartenir au même fichier. L’API refuse un parent absent ou incorrect avec `Parent comment not found`.

## Étapes

1. Ouvrez le fichier et **Commentaires**. Identifiez le commentaire parent par son auteur, son horodatage, son texte et son éventuel contexte : `vN`, page PDF ou position de lecture.
2. Choisissez **Répondre** sur ce message. Dans l’aperçu, vérifiez **Réponse à {name}** au-dessus du champ de saisie en bas. Sur la page Commentaires distincte, vérifiez que la barre **Réponse à**, au-dessus de l’unique champ de saisie en bas, nomme et cite le commentaire parent voulu.
3. Rédigez une réponse ciblée. Après nettoyage, le texte ne doit pas être vide ni dépasser 5 000 caractères. Vous pouvez mentionner jusqu’à 20 personnes admissibles.
4. Choisissez **Envoyer** ou appuyez sur Entrée. Maj+Entrée ajoute une ligne.
5. Vérifiez que la réponse apparaît sous le bon commentaire parent dans l’aperçu ou que la page distincte cite ce commentaire parent dans le nouveau message. Actualisez et revérifiez le lien.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Discussion chronologique de Launch review.pdf avec détails du fichier, pour choisir le bon commentaire parent auquel répondre." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le fil montre comment l’auteur, l’heure, les messages voisins et le panneau du fichier permettent de trouver le bon endroit pour répondre. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Ancrages des réponses.** Le contexte vient du commentaire parent. Une réponse ne peut pas avoir son propre ancrage de page, de lecture ou de version. L’API renvoie `Replies cannot carry an anchor` si un client tente d’en joindre un. Pour une autre page, une autre position de lecture ou une autre version, créez un commentaire de premier niveau depuis cet endroit.

**Personnes averties.** Chaque mention admissible reçoit un avis. Le propriétaire du fichier peut en recevoir un si un autre utilisateur répond. Les participants du fil peuvent être avertis, sauf s’ils le sont déjà en tant que propriétaire ou personne mentionnée. Un participant privé d’accès n’est pas révélé dans le sélecteur de mentions.

**Si la réponse est mal placée.** Supprimez votre réponse et republiez-la sous le bon commentaire parent. La suppression est immédiate et sans annulation. Si elle a reçu des réponses, sa suppression retire aussi cette branche. `Comment body is required`, `Comment too long (max 5000 characters)` et `Too many mentions (max 20)` indiquent directement la correction à effectuer.

## Résultat attendu

Le message apparaît une seule fois, rattaché au commentaire parent choisi : sous ce commentaire dans l’aperçu ou accompagné de sa citation sur la page distincte. Il n’a pas d’ancrage de contenu indépendant. Seuls les destinataires admissibles peuvent recevoir ses notifications.

## Guides associés

- [Comparer commentaires de premier niveau et réponses](/files/comments-and-replies)
- [Vérifier le fil du fichier avant de répondre](/files/comments-open-file-thread)

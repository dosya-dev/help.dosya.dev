---
{
  "articleId": "hc-comments-correct-own-comment",
  "locale": "fr",
  "revision": 1,
  "title": "Corriger votre commentaire de fichier",
  "summary": "Modifiez votre commentaire, gardez son ancrage de fichier initial, ajustez les mentions avec précaution et vérifiez le texte corrigé sans dupliquer le fil.",
  "category": "files",
  "articleSlug": "comments-correct-own-comment",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans apps/web/src/components/comments/comments-panel.tsx, apps/api/src/pages/api/comments/[id].ts et apps/api/src/lib/notifications/comments.ts le 14/10/2026. Le comportement en production n’a pas été testé.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "corriger son commentaire",
    "Détails de collaboration par commentaires de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "cda1066da731cf6d4039d3a640236ab2e57c060c79e0d94668e9dd98b853c2fc"
}
---
Modifiez un message existant pour corriger légèrement son sens. La modification le garde à sa place et conserve la page, la position de lecture et l’ancrage de version du fichier capturés lors de sa publication.

<figure class="help-screenshot"><a href="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp" alt="Correction en quatre étapes : ouvrir le fil du fichier, corriger une petite erreur, enregistrer et relire le commentaire après actualisation." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schéma indique les commandes et vérifications pour corriger un commentaire sans créer de message de remplacement. <a href="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Qui peut modifier.** L’interface web actuelle n’affiche **Modifier** que sur vos commentaires. Vous devez encore être membre avec accès au fichier cible. L’API refuse la modification du message d’un autre auteur avec `You can only edit your own comments`.

## Étapes

1. Ouvrez le fichier concerné et **Commentaires**. Repérez votre message par son texte, son auteur et son heure. Sur la page Commentaires distincte, les messages modifiés portent `(modifié)`.
2. Ouvrez le menu du commentaire et choisissez **Modifier**. La saisie passe à **Enregistrer** et propose **Annuler**.
3. Corrigez uniquement la partie nécessaire. Après nettoyage des espaces de bord, le texte enregistré doit être non vide et ne pas dépasser 5 000 caractères.
4. Vérifiez les `@mentions`. Jusqu’à 20 membres admissibles peuvent rester. Une personne doit toujours voir le fichier pour être acceptée comme mention.
5. Choisissez **Enregistrer**. Vérifiez que le message change sans second commentaire de premier niveau.
6. Rouvrez l’ancrage de page ou de média. La modification ne peut pas le déplacer vers une autre page PDF, un autre temps ou une autre version. Publiez un nouveau commentaire si le contexte a changé.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Discussion de Launch review.pdf avec messages chronologiques et détails du fichier pour identifier le commentaire à modifier." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La capture montre le fil rattaché au fichier, où l’auteur peut identifier le bon message avant de le modifier. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Notifications.** Corriger seulement le texte ne répète pas les avis habituels au propriétaire et aux participants. Les personnes nouvellement mentionnées et admissibles sont averties, notamment si la correction désigne un nouveau relecteur.

**Si l’enregistrement échoue.** `Comment body is required` indique un texte vide. `Comment too long (max 5000 characters)` exige de le raccourcir, `Too many mentions (max 20)` de réduire les destinataires. Si l’accès ou l’adhésion a changé, rouvrez le bon espace de travail et vérifiez la visibilité du fichier avant de réessayer. Choisissez **Annuler** si vous ne pouvez pas confirmer la modification voulue. Le commentaire stocké reste inchangé.

## Résultat attendu

Votre message existant affiche le texte corrigé et conserve sa place et son ancrage de contexte. Seules les nouvelles mentions valides peuvent déclencher de nouveaux avis de mention.

## Guides associés

- [Comprendre l’auteur et les réponses des commentaires de fichier](/files/comments-and-replies)
- [Trouver la discussion exacte avant de modifier](/files/comments-open-file-thread)

---
{
  "articleId": "hc-comments-start-clear-review-thread",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir un fil clair pour réviser un fichier",
  "summary": "Lancez une révision de fichier utile avec une demande précise, une page ou un temps, des mentions admissibles puis vérifiez que les réponses restent dans le même fil.",
  "category": "files",
  "articleSlug": "comments-start-clear-review-thread",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans apps/web/src/components/comments/mention-composer.tsx, apps/web/src/components/comments/comments-panel.tsx et apps/api/src/pages/api/comments/mentionable.ts le 14/10/2026. L’envoi en production n’a pas été testé.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "ouvrir un fil clair de révision de fichier",
    "Détails de collaboration par commentaires de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "45f6a301e57680d3feb208ab65b48b74247de0b002000170baca8270b7209366"
}
---
Commencez par un commentaire de premier niveau concret. Une demande précise donne aux réponses un parent stable et rattache la décision au fichier, au lieu de l’éparpiller entre plusieurs messages.

<figure class="help-screenshot"><a href="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : choisir le bon fichier, préciser la section ou le temps, indiquer le changement demandé et vérifier que les relecteurs peuvent répondre." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schéma présente les informations à établir dans un premier commentaire de révision clair. <a href="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Préparez le contexte.** Ouvrez le fichier exact et sa version actuelle. Pour un PDF, affichez la page voulue. Pour l’audio ou la vidéo, placez-vous au bon moment. N’incluez aucun mot de passe, code de récupération, détail de paiement ou autre secret dans un commentaire ou une capture.

## Étapes

1. Dans l’aperçu, choisissez **Commentaires** et vérifiez le nom du fichier et l’espace de travail. Utilisez la saisie générale, sans **Répondre**, pour créer un fil de premier niveau.
2. Précisez l’endroit, le problème, le changement demandé et le critère de validation. Exemple : « Page 4, tableau des prix : alignez le total annuel sur la colonne mensuelle. Répondez après remplacement de l’export PDF. »
3. Ajoutez `@mentions` seulement pour les personnes devant agir. Après une pause de 150 ms, la recherche examine au plus 50 candidats admissibles de l’espace de travail et affiche au plus 10 correspondances. La requête est limitée à 64 caractères.
4. Limitez le texte complet à 5 000 caractères, avec au plus 20 mentions. Choisissez **Envoyer** une fois.
5. Vérifiez votre identité, l’horodatage et l’ancrage éventuel de page ou de lecture. Demandez aux relecteurs d’utiliser **Répondre** sous ce message pour regrouper la discussion.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Page Commentaires de Launch review.pdf, avec discussion chronologique et panneau Détails du fichier." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La capture montre le contexte du fichier partagé, les messages datés et la saisie servant à ouvrir un fil de révision ciblé. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Visibilité et envoi.** Seuls les membres ayant accès à la cible peuvent être mentionnés. Les candidats sans accès sont omis sans indication. Les personnes mentionnées, le propriétaire du fichier s’il n’est pas l’auteur et les participants admissibles peuvent recevoir des avis, sans doublon d’envoi si leurs rôles se recoupent.

**Si le fil ne démarre pas.** Un texte vide produit `Comment body is required`, un texte trop long `Comment too long (max 5000 characters)`, trop de destinataires `Too many mentions (max 20)`. Une cible masquée ou restreinte à un dossier, l’absence de `access_files` ou un parent verrouillé peut bloquer l’accès avant la saisie. Résolvez ce problème d’accès au lieu de déplacer la discussion vers un autre fichier.

## Résultat attendu

Un commentaire de premier niveau identifie le fichier, l’endroit à réviser, le résultat demandé et les responsables. Les réponses peuvent rester dessous. Les versions suivantes conservent le contexte de version du message initial.

## Guides associés

- [Structurer une discussion complète de révision de fichier](/files/comments-and-replies)
- [Ouvrir le bon fil avant d’inviter les relecteurs](/files/comments-open-file-thread)

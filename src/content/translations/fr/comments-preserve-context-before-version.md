---
{
  "articleId": "hc-comments-preserve-context-before-version",
  "locale": "fr",
  "revision": 1,
  "title": "Préserver le contexte avant de remplacer un fichier",
  "summary": "Consignez la révision avant d’importer une nouvelle version du fichier. Gardez les ancrages de page ou de lecture et distinguez ensuite les commentaires des versions antérieures.",
  "category": "files",
  "articleSlug": "comments-preserve-context-before-version",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/file-viewer.tsx et apps/api/src/lib/comments/anchor.ts le 14/10/2026. Les importations de versions en production n’ont pas été testées.",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "préserver le contexte des commentaires avant une version",
    "Détails de collaboration par commentaires de fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "79d67a8af01c4ebdb65d3cfcd08a99655eb70e243c738af30f9dffd719ff3f91"
}
---
Les commentaires survivent à une nouvelle importation de version. Un commentaire ancré décrit toujours la version actuelle lors de la création de l’ancrage. Consignez la décision avant de remplacer le contenu pour distinguer les anciens avis du nouveau fichier.

<figure class="help-screenshot"><a href="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : résumer la révision, noter sa version, importer le remplacement et distinguer les anciens commentaires du fichier actuel." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schéma montre le passage d’une discussion liée à une version à une importation ultérieure. <a href="/screenshots/comments-preserve-context-before-version-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Ce que stocke l’ancrage.** Un commentaire PDF de premier niveau peut garder un numéro de page à partir de 1. Un commentaire audio ou vidéo peut garder une position entière en millisecondes à partir de 0. dosya y joint le numéro de version actuel. Les réponses n’ont pas d’ancrage propre.

## Étapes

1. Ouvrez la version actuelle et **Commentaires**. Allez à la page ou au temps voulu avant de donner le focus à la saisie. Pour un média, cela met la lecture en pause en capturant la position.
2. Résumez les points approuvés, ceux en suspens et les changements attendus du remplacement. Mentionnez un relecteur admissible si la transition demande son attention.
3. Envoyez le commentaire et vérifiez l’endroit par sa commande de page ou de temps. Restez sous 5 000 caractères et limitez les mentions à 20.
4. Importez le remplacement par le processus de versions du fichier seulement une fois le contexte visible dans le fil.
5. Rouvrez **Commentaires** sur la nouvelle version. Un commentaire ancré sur une révision antérieure porte `vN`. Le sélectionner affiche **Commentaire laissé sur la version vN**, sans présenter l’ancienne position comme celle des octets actuels.
6. Ajoutez un commentaire pour la version actuelle si le nouveau document ou média exige un nouvel ancrage. Modifier l’ancien message ne déplace pas son ancrage de version initial.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Fil de Launch review.pdf près de Détails du fichier, pour préserver les décisions avant l’importation d’une version de remplacement." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La capture montre où les relecteurs peuvent consigner un contexte durable tout en vérifiant l’identité et les propriétés du fichier. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Ce qui reste et ce qui change.** Importer une version ne supprime pas la discussion. Le texte, l’auteur, l’heure et l’ancrage de version des anciens commentaires restent. Les pages et les positions peuvent ne plus correspondre au même contenu visuel dans le remplacement. Fiez-vous donc à l’indication `vN`, sans supposer leur équivalence.

**Si le contexte manque.** Avant l’importation, vérifiez que vous avez publié sur le bon identifiant de fichier. Un commentaire supprimé de l’ancienne version ne peut pas être restauré via l’historique. Écrivez un nouveau message identifiant explicitement l’ancienne version et la source des informations récupérées.

## Résultat attendu

Le remplacement devient la version actuelle du fichier. La révision précédente reste lisible et visiblement liée à son contexte `vN` initial. Les nouveaux avis peuvent utiliser un ancrage de version actuelle.

## Guides associés

- [Comprendre les ancrages des discussions de fichier](/files/comments-and-replies)
- [Rouvrir le même fil après une nouvelle version](/files/comments-open-file-thread)

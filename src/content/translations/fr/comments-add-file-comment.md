---
{
  "articleId": "hc-comments-add-file-comment",
  "locale": "fr",
  "revision": 1,
  "title": "Ajouter un commentaire à un fichier dosya",
  "summary": "Ajoutez un commentaire de fichier avec une page ou une position de lecture, des mentions et un contexte clair. Vérifiez ensuite l’auteur, l’horodatage et l’état d’envoi aux destinataires.",
  "category": "files",
  "articleSlug": "comments-add-file-comment",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/comments/mention-composer.tsx et apps/api/src/pages/api/comments/index.ts le 14/10/2026. Ces instructions reposent sur le code source, pas sur un test en production.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "ajouter un commentaire de fichier",
    "Commentaires et réponses sur les fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "520ac4ee0721d3e944da22e97d4c74c1c2be0e61ec02b4098be1c5c2682864d0"
}
---
Les commentaires gardent les décisions de révision près du fichier concerné. Dans la visionneuse web, un commentaire peut aussi retenir la page PDF ou la position de lecture active lorsque vous donnez le focus à la saisie.

<figure class="help-screenshot"><a href="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : ouvrir Commentaires du fichier, écrire un commentaire de test concis, confirmer l’auteur et l’horodatage, puis actualiser le fil." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schéma montre comment publier un commentaire de fichier et vérifier qu’il reste dans le fil. <a href="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de commencer.** Connectez-vous à l’espace de travail du fichier. Vous devez en être membre, accéder au fichier et disposer de `access_files`. Déverrouillez d’abord tout dossier en verrouillage complet. Le verrou de téléchargement du fichier lui-même ne bloque pas la discussion.

## Étapes

1. Ouvrez **Fichiers**, sélectionnez le fichier, ouvrez son aperçu, puis choisissez **Commentaires** dans l’inspecteur. Le nombre près de l’onglet indique les messages déjà rattachés au fichier.
2. Pour un PDF, affichez la page voulue avant de donner le focus à la saisie. Pour l’audio ou la vidéo, placez-vous d’abord au bon moment. dosya enregistre une page PDF à partir de 1 ou une position entière en millisecondes à partir de 0.
3. Dans **Rédigez un commentaire… Utilisez @ pour mentionner une personne**, indiquez la décision, le changement demandé et assez de détails pour retrouver l’endroit. Le texte est nettoyé des espaces de début et de fin et ne doit pas être vide. Maximum : 5 000 caractères. Le compteur apparaît après 4 500.
4. Saisissez `@` pour choisir un collègue ayant accès au fichier. Le sélecteur attend 150 ms après la saisie, cherche parmi au plus 50 membres admissibles et propose jusqu’à 10 choix. Un commentaire peut mentionner au plus 20 personnes.
5. Choisissez **Envoyer** ou appuyez sur Entrée. Maj+Entrée ajoute une ligne. Entrée pendant une composition par méthode de saisie n’envoie rien.
6. Vérifiez votre nom et l’horodatage du message. Si vous avez joint une page ou une position, utilisez son ancrage pour retrouver le contexte.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Page Commentaires de Launch review.pdf, avec messages datés, détails du fichier sur le côté et zone de saisie." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’image montre la discussion de Launch review.pdf, les propriétés du fichier, Voir le fichier, Télécharger et la zone de saisie. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Ce que reçoivent les autres.** Chaque membre mentionné admissible reçoit un avis. Si vous n’êtes pas propriétaire du fichier, le propriétaire est aussi averti. Les autres participants peuvent recevoir un avis s’ils ne l’ont pas déjà reçu en tant que propriétaire ou personne mentionnée. Les notifications de commentaires de dossier sont distinctes et ne servent pas à ce processus de fichier.

**Si la publication échoue.** `Comment body is required` indique qu’aucun texte ne reste après nettoyage. Raccourcissez le texte en cas de `Comment too long (max 5000 characters)`. Retirez des destinataires pour `Too many mentions (max 20)`. Sinon, la visionneuse affiche **Impossible de publier le commentaire** et la page distincte **Impossible de publier le commentaire. — Impossible de publier votre commentaire.**. Actualisez avant de réessayer pour ne pas créer un doublon après un envoi réussi tardivement.

## Résultat attendu

Le commentaire apparaît une seule fois dans l’ordre chronologique, avec votre identité et l’heure. La page, la position de lecture et l’association de version éventuelles restent rattachées au message. Les candidats sans accès sont omis sans être révélés.

## Guides associés

- [Consulter le processus complet des commentaires de fichiers](/files/comments-and-replies)
- [Ouvrir un fichier dans la visionneuse](/files/preview-files)

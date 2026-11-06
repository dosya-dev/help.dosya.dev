---
{
  "articleId": "hc-comments-delete-own-comment",
  "locale": "fr",
  "revision": 1,
  "title": "Supprimer votre commentaire de fichier",
  "summary": "Supprimez votre commentaire après vérification de l’auteur et des réponses concernées. Confirmez que le fichier et les autres discussions restent intacts.",
  "category": "files",
  "articleSlug": "comments-delete-own-comment",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié dans apps/web/src/components/comments/comments-panel.tsx, apps/web/src/pages/comments.tsx et apps/api/src/pages/api/comments/[id].ts le 14/10/2026. Aucune suppression effectuée en production.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "supprimer son commentaire",
    "Commentaires et réponses sur les fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "576d30a4423d122d36d6d78d96b4d71376e8f237379c1ab183c023655b1a6edd"
}
---
Vous pouvez retirer votre commentaire tant qu’il reste accessible dans l’espace de travail. L’action touche l’enregistrement de discussion, pas le fichier lui-même.

<figure class="help-screenshot"><a href="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : Commentaires, commandes de l’auteur, Supprimer, puis vérification que le fichier reste après retrait du commentaire." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schéma distingue la vérification de l’auteur et les effets sur le commentaire et son fichier. <a href="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Avant de supprimer.** Connectez-vous au compte auteur du message. L’interface masque **Supprimer** sur les commentaires d’autrui. L’adhésion actuelle, `access_files`, les restrictions de dossier et le déverrouillage d’un parent en verrouillage complet régissent toujours l’accès au fil.

## Étapes

1. Dans l’aperçu, choisissez **Commentaires**, ou ouvrez la page Commentaires distincte par l’action **Commentaires** du menu de Fichiers.
2. Repérez votre message par son auteur et son horodatage. Lisez ses réponses avant de continuer : supprimer une racine les supprime aussi.
3. Ouvrez le menu du message et choisissez **Supprimer**. L’application web publiée ne demande pas de confirmation.
4. Vérifiez que le message disparaît. Rouvrez l’aperçu : le fichier doit encore se charger et les autres messages rester.
5. Actualisez une fois. Si le texte supprimé revient, la requête n’a pas abouti. Ne supprimez pas les messages voisins à répétition.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Page Commentaires de Launch review.pdf, avec discussion datée, propriétés, Voir le fichier et Télécharger." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’image montre le fil rattaché au fichier, où l’auteur connecté peut distinguer son commentaire des messages voisins. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

**Échec et reprise.** La visionneuse affiche **Suppression impossible** si la requête échoue, la page distincte **Suppression impossible — Impossible de supprimer votre commentaire.**. Perdre l’adhésion ou la visibilité du fichier peut faire échouer l’opération, même pour l’auteur. Une suppression réussie ne s’annule pas. Republier le texte crée un autre commentaire avec un nouvel horodatage, sans restaurer les réponses supprimées.

**Droits administratifs.** L’API de suppression accepte les propriétaires et administrateurs pour les commentaires d’autrui. L’interface web actuelle ne propose pas cette action sur ces messages. Ce guide décrit la commande visible de l’auteur.

## Résultat attendu

Votre commentaire choisi reste absent après rechargement, ainsi que ses réponses descendantes s’il était une racine. Le fichier, ses versions, ses partages et les autres branches restent disponibles.

## Guides associés

- [Comprendre quels commentaires de fichier supprimer](/files/comments-and-replies)
- [Vérifier le fichier lui-même dans l’aperçu](/files/preview-files)

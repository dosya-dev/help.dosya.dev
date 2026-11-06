---
{
  "articleId": "hc-comments-edit-own-comment",
  "locale": "fr",
  "revision": 1,
  "title": "Modifier votre commentaire de fichier",
  "summary": "Modifiez votre commentaire, conservez ou changez ses mentions et vérifiez les limites, les contrôles d’accès, les effets d’un échec et l’absence d’annulation.",
  "category": "files",
  "articleSlug": "comments-edit-own-comment",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement le 14/10/2026 dans apps/web/src/components/comments/comments-panel.tsx, mention-composer.tsx, apps/web/src/pages/comments.tsx, apps/mobile/app/comments.tsx, apps/mobile/src/comments/thread.ts, apps/api/src/pages/api/comments/[id].ts, apps/api/src/lib/comments/gate.ts et les tests unitaires des routes. Aucun commentaire modifié en production.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "modifier son commentaire",
    "Commentaires et réponses sur les fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8f208fadc683beadb101606ab6361e9db4cc3808e09a1521c621734a7881b977"
}
---
La modification remplace le texte stocké d’un commentaire dont vous êtes l’auteur. Elle ne crée pas d’historique visible, ne change pas son parent et ne déplace pas son ancrage de temps ou de page PDF. L’éditeur dépend de l’endroit où vous avez ouvert la conversation.

<figure class="help-screenshot"><a href="/screenshots/comments-edit-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-edit-own-comment-help-workflow-2026-10-14.webp" alt="Modification de son commentaire : commande Modifier, saisie préremplie, bouton Enregistrer et texte corrigé après actualisation." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ouvrez uniquement votre commentaire, corrigez le texte prérempli et vérifiez le fil actualisé après la réussite de l’action Enregistrer. <a href="/screenshots/comments-edit-own-comment-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ouvrez la bonne conversation de fichier et repérez un commentaire du compte connecté.
- Seul l’auteur voit **Modifier**. Les propriétaires et admins de l’espace de travail peuvent supprimer un commentaire d’autrui, pas le modifier. L’auteur doit aussi rester membre de cet espace.
- Copiez d’abord ailleurs toute formulation importante. Le produit stocke le texte de remplacement sans visionneuse de révisions des commentaires.

## Étapes

1. Utilisez l’éditeur de l’interface affichant déjà la conversation :
   - Sur la page **Commentaires** du navigateur, survolez votre bulle et choisissez **Modifier**. La zone de texte ne modifie que le corps. Utilisez **Enregistrer** ou **Annuler**.
   - Dans le panneau de commentaires de l’aperçu web, choisissez **Modifier** sous votre commentaire. L’éditeur de mentions reprend le texte et les identités actuellement mentionnées.
   - Sur mobile, choisissez **Modifier** sous votre bulle. Le champ de remplacement, **Annuler** et **Enregistrer** restent dans la bulle.
2. Corrigez le texte prérempli. Après nettoyage des espaces de bord, il doit contenir de 1 à 5 000 caractères partout.
3. Dans l’aperçu seulement, vérifiez les @mentions. Le compteur apparaît au-delà de 4 500 caractères. Échap annule si le sélecteur de mentions est fermé. Enregistrer envoie la liste active : au plus 20 destinataires distincts, les nouveaux devant voir la cible.
4. Sur la page Commentaires ou sur mobile, enregistrez la modification du texte seul. Ces clients omettent `mention_user_ids` : l’API garde les mentions stockées sans les effacer ni les revalider.
5. Attendez le rechargement et comparez le texte à la correction voulue. Sur la page distincte et sur mobile, l’indication est **(modifié)** sur le web ou **Modifié** sur mobile. Le panneau d’aperçu actualise le texte sans cette indication.

L’API renvoie “You can only edit your own comments” pour un non-auteur, “Comment not found” pour un identifiant absent, “Comment body is required” pour un texte vide et “Comment too long (max 5000 characters)” au-delà du plafond. Toute modification doit être faite par l’auteur, qui doit toujours être membre de l’espace de travail. Seule la requête de mentions de l’aperçu revérifie aussi l’accès à Fichiers, les restrictions de dossier, le masquage et les verrous des dossiers parents.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Fil de commentaires de fichier servant à comparer le texte corrigé, son auteur et les réponses voisines après rechargement." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le rechargement garde le commentaire à sa place dans la discussion et affiche le nouveau texte stocké. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le même identifiant de commentaire, à la même place, affiche le texte de remplacement nettoyé. La date de création, le parent et l’ancrage restent intacts. La date de mise à jour et l’état modifié changent.

Aucune annulation en un clic n’existe. Pour retrouver un ancien texte, modifiez à nouveau et collez la formulation gardée ailleurs.

## Dépannage

**Modifier manque.** Vérifiez que votre compte actuel est l’auteur. Les administrateurs n’ont aucun droit spécial pour réécrire les mots d’autrui.

**L’enregistrement échoue après un changement d’accès.** Vérifiez que vous êtes encore membre de l’espace de travail. Une modification avec mentions dans l’aperçu du fichier doit aussi passer les contrôles de visibilité. Rétablissez l’accès légitime ou retirez le changement de mentions avant de réessayer dans un éditeur de texte seul.

**La correction reste dans le champ.** La requête n’a pas abouti. Le navigateur garde le mode de modification et le mobile conserve le texte en cas d’échec. Résolvez l’erreur affichée avant de réessayer.

## Guides associés

- [Commenter un fichier](/files/comments-and-replies)
- [Afficher l’aperçu des fichiers](/files/preview-files)

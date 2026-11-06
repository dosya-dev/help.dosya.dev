---
{
  "articleId": "hc-comments-reply-to-thread",
  "locale": "fr",
  "revision": 1,
  "title": "Répondre à un commentaire de fichier",
  "summary": "Répondez sous un commentaire de fichier de premier niveau, respectez les limites de mentions et reprenez sans doublon si l’accès change ou si la publication échoue.",
  "category": "files",
  "articleSlug": "comments-reply-to-thread",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérifié localement dans le code source le 14/10/2026 avec apps/web/src/components/comments/comments-panel.tsx, mention-composer.tsx, api.ts, apps/mobile/app/comments.tsx, apps/mobile/src/comments/api.ts, apps/api/src/pages/api/comments/index.ts, apps/api/src/lib/comments/gate.ts et les tests des routes de commentaires. Aucun commentaire publié en production. Revérification ciblée de la confirmation de suppression le 22/10/2026 : apps/mobile/app/comments.tsx affiche ConfirmDialog et avertit de la suppression des réponses, tandis que apps/web/src/components/comments/comments-panel.tsx et apps/web/src/pages/comments.tsx suppriment directement sans confirmation. La date lastReviewed de l’article entier reste inchangée.",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "répondre dans un fil de commentaires",
    "Commentaires et réponses sur les fichiers",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "ab721659967687e79abd9257358f2f94fc0aabca33885553bfd167c006a910a5"
}
---
Une réponse appartient au même fil de fichier que son parent. Le navigateur imbrique les réponses sous un commentaire de premier niveau. Le mobile garde une conversation à plat avec une citation du parent.

Vous devez toujours être membre de l’espace de travail, accéder à Fichiers et voir le fichier. Les restrictions de dossier, le masquage et un parent en verrouillage complet non déverrouillé peuvent bloquer le fil.

<figure class="help-screenshot"><a href="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp" alt="Réponse à un commentaire de fichier : commande Répondre, bandeau Réponse à, puis résultat imbriqué dans le navigateur." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Rattachez le brouillon au bon parent, envoyez-le une fois et vérifiez son contexte imbriqué ou cité. <a href="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Ouvrez l’aperçu du fichier et choisissez **Commentaires**, ou **Commentaires** dans son menu d’actions sur mobile.
- Vérifiez le nom du fichier et l’auteur du parent avant de rédiger.
- Le texte est limité à 5 000 caractères. Le compteur apparaît après 4 500. L’envoi est désactivé si le texte est vide ou trop long.

## Étapes

1. Dans le navigateur, choisissez **Répondre** sous le commentaire de premier niveau. Les réponses n’y proposent pas d’autre bouton Répondre.
2. Sur mobile, utilisez l’action de réponse sur la bulle voulue. Tout commentaire visible peut y être choisi comme parent.
3. Vérifiez **Réponse à NAME** dans la saisie. Si la personne est incorrecte, utilisez **Annuler** dans le navigateur ou **Annuler la réponse** sur mobile.
4. Rédigez la réponse. Dans le navigateur, @ cherche les personnes admissibles après 150 ms sans frappe. Vous pouvez mentionner au plus 20 autres utilisateurs distincts.
5. Dans le navigateur, choisissez **Envoyer** ou appuyez sur Entrée. Maj+Entrée ajoute une ligne. Sur mobile, touchez **Envoyer**.
6. Attendez la réussite avant de quitter le fichier. Le navigateur ajoute le commentaire renvoyé au fil. Le mobile n’efface la saisie et ne recharge qu’après acceptation du serveur.

Les réponses ne peuvent porter d’ancrage temporel ou de page PDF. Le serveur retire les espaces autour du texte et vérifie que le parent existe sur le même fichier. S’il a été supprimé ou concerne un autre fichier, il renvoie “Parent comment not found” avec 404. Les destinataires de mentions sans accès sont omis sans indication pour ne pas révéler les membres restreints.

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Panneau Commentaires du fichier, avec réponse en retrait sous le parent de premier niveau choisi." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le retrait identifie le parent dans le navigateur. Sur mobile, un extrait cité apparaît dans la bulle de réponse. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

La réponse acceptée apparaît une fois avec l’auteur connecté et son lien au parent. Dans le navigateur, elle figure sous le commentaire racine. Sur mobile, elle cite l’auteur et un extrait du parent.

Vous pouvez annuler la publication en supprimant votre réponse. Attention au parent de premier niveau : la confirmation mobile avertit que ses réponses sont aussi supprimées. Les commandes web ne demandent aucune confirmation. Le serveur supprime cette branche.

## Dépannage

**La conversation ne se charge pas.** Le navigateur affiche « Impossible de charger les commentaires », le mobile « Impossible de charger cette conversation. ». Vérifiez l’espace de travail, l’accès à Fichiers, la visibilité et le déverrouillage des dossiers, puis réessayez.

**L’envoi reste désactivé.** Retirez le texte composé uniquement d’espaces ou ramenez la réponse nettoyée à 5 000 caractères.

**La publication a échoué.** Les deux clients gardent le texte saisi et le parent choisi. Lisez l’erreur, corrigez l’accès ou la connexion et envoyez une fois, sans dupliquer le brouillon.

## Guides associés

- [Commenter un fichier](/files/comments-and-replies)
- [Afficher l’aperçu des fichiers](/files/preview-files)

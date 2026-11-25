---
{
  "articleId": "hc-file-comments",
  "locale": "fr",
  "revision": 2,
  "title": "Commenter un fichier et gérer les réponses",
  "summary": "Ouvrez la conversation d’un fichier, publiez des avis, répondez et vérifiez qui peut lire, modifier ou supprimer chaque commentaire.",
  "category": "files",
  "articleSlug": "comments-and-replies",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Page de conversation de fichier anglaise actuelle, code source web/API et tests ciblés vérifiés le 12/10/2026, puis touches d’envoi, commandes de réponse et droits sur les commentaires revérifiés le 10/11/2026 avec apps/web/src/pages/comments.tsx, apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/comments/mention-composer.tsx et apps/api/src/pages/api/comments/[id].ts. Les captures utilisent un espace de travail propriétaire local isolé, des données contrôlées de l’API actuelle et des personnes et commentaires fictifs. Vérification : ordre chronologique, réponses, limite de 5 000 caractères, modification par l’auteur seul, suppression par auteur/admin/propriétaire via l’API, indication de modification, visibilité de la cible, verrous de dossier pour la lecture et la publication, et rendu en texte simple. Les notifications et délais entre utilisateurs en production n’ont pas été testés.",
  "related": [
    "hc-lock-hide",
    "hc-version-history",
    "hc-organize-files",
    "hc-contact-support"
  ],
  "keywords": [
    "commentaires de fichiers",
    "répondre à un commentaire",
    "modifier un commentaire",
    "supprimer un commentaire",
    "avis sur un fichier",
    "fil de commentaires",
    "qui peut voir les commentaires"
  ],
  "sourceRevision": 2,
  "sourceHash": "ee110f95f26661984d264fd392665998cfb3c236117940d6edd339220ae3f012"
}
---
Ouvrez l’action **Commentaires** d’un fichier pour lancer une conversation dans l’espace de travail. Les commentaires suivent l’ordre chronologique, les réponses citent leur parent et vos messages proposent des options de modification et de suppression.

Les commentaires de fichiers sont visibles aux membres de l’espace de travail ayant accès à l’élément. Ils sont distincts des questions et réponses des articles publics du centre d’aide.

## Avant de commencer

- Sélectionnez l’espace de travail du fichier et vérifiez que votre rôle donne accès à **Fichiers**.
- Le fichier doit être visible dans votre arborescence autorisée. Les règles d’éléments masqués et de dossiers verrouillés protègent aussi sa conversation.
- Utilisez les commentaires pour vos avis sur le fichier. Ne collez pas de mot de passe, d’URL privée de partage, de clé API ou d’autre secret.
- Un commentaire peut contenir au plus 5 000 caractères. Un compteur apparaît près de cette limite.

## Ouvrez la conversation du fichier

1. Ouvrez **Fichiers** et trouvez le fichier voulu.
2. Dans son menu, choisissez **Commentaires**. S’il contient déjà des messages, le badge de compteur peut aussi ouvrir la conversation.
3. Vérifiez le nom du fichier en haut. Sur grand écran, le panneau droit affiche aussi ses détails et les actions d’aperçu ou de téléchargement.
4. Lisez le fil avant d’ajouter un avis. Les messages sont regroupés par date et auteur, du plus ancien au plus récent.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Conversation dosya du PDF fictif Launch review, avec quatre commentaires, réponses citées et panneau de détails du fichier." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La conversation reste rattachée au fichier. Les citations conservent le lien entre une réponse et son commentaire parent. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Publiez un commentaire ou une réponse

1. Saisissez une note courte et concrète dans **Rédigez un message…**.
2. Sélectionnez le bouton d’envoi ou appuyez sur **Entrée**. Appuyez sur **Maj+Entrée** pour aller à la ligne. Pendant la composition d’un texte avec une méthode de saisie, ou lorsque la liste des mentions est ouverte, **Entrée** confirme ce choix au lieu d’envoyer le message.
3. Pour répondre à un commentaire précis, survolez-le et choisissez **Répondre**. Dans le panneau de commentaires de l’aperçu du fichier, **Répondre** n’apparaît que sur les commentaires de premier niveau.
4. Vérifiez la barre **Réponse à** au-dessus du champ de saisie. Sur la page des commentaires, elle indique l’auteur et un aperçu du commentaire choisi. Le panneau d’aperçu n’indique que le nom de l’auteur.
5. Rédigez et envoyez la réponse. Fermez la barre de réponse, ou choisissez **Annuler** dans le panneau d’aperçu, pour revenir à un commentaire ordinaire de premier niveau.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-reply-2026-10-12.webp"><img src="/screenshots/file-comment-reply-2026-10-12.webp" alt="Conversation de commentaires dosya avec une barre Réponse à Maya Chen au-dessus de la saisie." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Avant l’envoi, vérifiez que la barre de réponse nomme la bonne personne. La réponse publiée contient une courte citation du commentaire parent. <a href="/screenshots/file-comment-reply-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Modifiez ou supprimez un commentaire

1. Survolez l’une de vos bulles de message.
2. Choisissez **Modifier**, modifiez le texte, puis **Enregistrer**. Le fil marque le message **(modifié)**.
3. Choisissez **Supprimer** pour retirer votre commentaire.
4. La page des commentaires et le panneau d’aperçu n’affichent **Modifier** et **Supprimer** que sur vos propres commentaires. Les propriétaires et admins de l’espace de travail peuvent aussi supprimer un commentaire d’autrui par une requête API directe `DELETE /api/comments/{id}`, mais aucun de ces écrans ne propose de commande pour cela. Les autres membres ne peuvent ni modifier ni supprimer les commentaires d’autrui.
5. Vérifiez les réponses avant de supprimer un parent. La suppression retire aussi les réponses qui lui sont rattachées.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-author-controls-2026-10-12.webp"><img src="/screenshots/file-comment-author-controls-2026-10-12.webp" alt="Conversation de fichier dosya avec Répondre, Modifier et Supprimer près du commentaire fictif de l’utilisateur connecté." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Sur la page des commentaires, tout commentaire visible peut recevoir une réponse. Modifier et Supprimer n’apparaissent que sur vos propres messages. <a href="/screenshots/file-comment-author-controls-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Visibilité et droits

La lecture et la publication des commentaires dépendent de l’accès au fichier ou au dossier dans l’espace de travail. Le membre doit toujours appartenir à cet espace, accéder à Fichiers, respecter les restrictions de dossier et passer les contrôles de masquage et de verrouillage des parents.

La modification d’un commentaire déjà écrit obéit à sa propre règle : vous devez en être l’auteur et toujours faire partie de l’espace de travail. Un membre soumis ensuite à une restriction de dossier ou à un verrou peut encore corriger ou supprimer ses propres propos, mais l’ajout d’une nouvelle mention déclenche à nouveau tous les contrôles d’accès. Un propriétaire ou un admin qui supprime le commentaire d’autrui n’a besoin que de ce rôle dans l’espace de travail.

Le mot de passe d’un fichier ne rend pas ses commentaires publics. Ils restent une fonction de l’espace de travail soumise à authentification. Les destinataires d’un partage public ne reçoivent pas cette conversation par le lien.

Les commentaires s’affichent en texte simple avec sauts de ligne. Une URL saisie ne confère aucun privilège de partage et ne change pas l’accès à sa destination.

## Résultat attendu

Le nouveau message apparaît dans la conversation du fichier choisi. Les réponses indiquent le commentaire d’origine, les messages modifiés portent la mention **(modifié)**, et **Modifier** et **Supprimer** n’apparaissent que sur vos propres messages. Les autres membres autorisés voient le même fil après actualisation.

## Dépannage

**Commentaires manque.** Vérifiez la vue Fichiers active et l’accès de votre rôle à Fichiers. Ouvrez le menu du fichier ou son badge de compteur.

**Le fil indique un fichier introuvable.** Il a peut-être été déplacé hors de votre arborescence de dossiers autorisée, masqué ou supprimé. Demandez au propriétaire de confirmer son emplacement et sa visibilité.

**Le fil signale un dossier verrouillé.** Déverrouillez le parent protégé, puis rouvrez la conversation. Le fil peut révéler des détails du fichier : le contrôle du dossier parent s’y applique aussi.

**Modifier ou Supprimer manque.** Ces deux commandes n’apparaissent que sur vos propres commentaires. Supprimer le message d’autrui exige l’autorité de propriétaire ou d’admin et une requête API directe.

**Un long commentaire ne part pas.** Réduisez-le à 5 000 caractères maximum. Placez le travail détaillé dans le fichier et expliquez l’action demandée dans le commentaire.

**Un message n’apparaît pas.** Vérifiez la connexion et rechargez le fil. Évitez de renvoyer le même texte tant que vous ignorez si la première requête a abouti.

## Questions fréquentes

### Puis-je modifier ou supprimer mon commentaire ?

Oui. Survolez votre message pour afficher **Modifier** et **Supprimer**. Une modification est signalée. Supprimer un parent retire ses réponses.

### Qui peut voir un commentaire de fichier ?

Les membres de l’espace de travail ayant accès à l’élément peuvent lire son fil. Le masquage, les restrictions de dossier et les parents verrouillés peuvent retirer l’accès.

### Les questions du centre d’aide font-elles partie de ce fil ?

Non. Les commentaires de fichiers servent à collaborer dans l’espace de travail. Les questions du centre d’aide sont une assistance distincte et modérée.

## Guides associés

- [Verrouiller ou masquer un fichier et comprendre l’accès](/files/lock-and-hide)
- [Consulter l’historique et restaurer une version antérieure](/files/version-history)
- [Organiser les fichiers avec dossiers, favoris et groupes](/files/organize-files)
- [Contacter l’assistance avec des informations utiles](/troubleshooting/contact-support)

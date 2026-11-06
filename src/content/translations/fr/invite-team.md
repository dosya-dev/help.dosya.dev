---
{
  "articleId": "hc-invite-team",
  "locale": "fr",
  "revision": 1,
  "title": "Inviter des personnes dans un espace de travail",
  "summary": "Ouvrez Équipe, choisissez une invitation par e-mail ou un lien d’invitation, attribuez un rôle et vérifiez l’acceptation.",
  "category": "workspaces",
  "articleSlug": "invite-team",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Boîte d’invitation Équipe actuelle et invitation en attente vérifiées le 10/10/2026 dans l’application et l’API locales isolées. Captures réelles examinées. Invitation créée via l’API locale avec un adaptateur e-mail de test. Réception, acceptation, adhésion par lien et production non vérifiées dans le navigateur.",
  "related": [
    "hc-create-link"
  ],
  "keywords": [
    "équipe",
    "espace de travail",
    "inviter",
    "membres",
    "rôles",
    "e-mail"
  ],
  "sourceRevision": 1,
  "sourceHash": "3224f23eb498449c179fdfe0deb61e1084da17e8d4077a430efb643f0b58c5cf"
}
---
Sélectionnez l’espace de travail à partager, ouvrez **Équipe**, puis **Inviter à l’espace de travail**. Utilisez **Invitation par e-mail** pour une invitation liée à une adresse e-mail précise, ou **Lien d’invitation** pour permettre de rejoindre l’espace avec le rôle et les limites choisis.

Une invitation ajoute une personne à l’espace de travail après son acceptation. Elle diffère de l’envoi d’un lien vers un fichier.

## Avant de commencer

- Connectez-vous et choisissez le bon espace dans le sélecteur d’espace de travail. Confirmez son nom sur **Équipe** avant tout envoi.
- Vous devez avoir le droit d’inviter des membres. Si **Inviter à l’espace de travail** est indisponible, demandez au propriétaire de l’espace de travail de vérifier votre rôle.
- Choisissez les accès nécessaires au destinataire. Le sélecteur ne propose que les rôles autorisés : vous ne pouvez dépasser vos propres droits ni inviter comme **Propriétaire**.
- Les limites de membres et les domaines e-mail autorisés peuvent restreindre invitations ou adhésions. Lisez tout refus avant de réessayer.

## Étapes : invitez des adresses e-mail précises

1. **Ouvrez la page Équipe de l’espace de travail.** Choisissez **Équipe** dans la navigation, ou ouvrez [Équipe](https://app.dosya.dev/teams) après avoir choisi l’espace. Confirmez son nom dans le badge.
2. **Ouvrez la boîte d’invitation.** Choisissez **Inviter à l’espace de travail** près du titre. Si vous êtes le seul membre, l’état vide propose aussi **Inviter une personne**. Les deux ouvrent la même boîte.
3. **Choisissez Invitation par e-mail.** Dans **Inviter à l’espace de travail**, sélectionnez **Invitation par e-mail**.
4. **Ajoutez les destinataires.** Saisissez une adresse dans **Adresses e-mail** et appuyez sur Entrée. Répétez pour chaque personne. Vérifiez les puces d’adresses et retirez toute erreur avec leur petite commande de suppression. Chaque personne reçoit une invitation distincte liée à son adresse e-mail.
5. **Choisissez Rôle.** Sélectionnez le rôle à attribuer à chaque personne de ce lot. Séparez les lots si les rôles diffèrent. Le **Guide des rôles** décrit les rôles intégrés ; des rôles personnalisés peuvent aussi être proposés.
6. **Envoyez les invitations.** Choisissez **Envoyer l’invitation**. Les requêtes réussies affichent **Invitations envoyées**. L’invitation par e-mail expire après sept jours. Si seules certaines adresses échouent, la boîte les conserve pour correction ou nouvel essai.
7. **Vérifiez Invitations en attente.** Revenez dans **Équipe**, trouvez les destinataires sous **Invitations en attente**, puis vérifiez rôles et expiration. Envoyer l’invitation ne rend pas immédiatement la personne membre.
8. **Demandez à chaque destinataire d’accepter l’invitation.** La personne ouvre l’invitation, vérifie l’espace et le rôle, se connecte ou crée un compte avec l’adresse invitée, puis choisit **Accepter l’invitation**. Après acceptation, rechargez **Équipe** et confirmez son entrée sous **Membres**.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-invite-2026-10-10.webp">
    <img src="/screenshots/workspace-invite-2026-10-10.webp" alt="Boîte Inviter à l’espace de travail avec une adresse e-mail d’exemple. Repères : 1 Invitation par e-mail, 2 Rôle, 3 Envoyer l’invitation." width="454" height="426" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Choisissez Invitation par e-mail. <strong>2.</strong> Vérifiez Rôle pour ces destinataires. <strong>3.</strong> Choisissez Envoyer l’invitation. <a href="/screenshots/workspace-invite-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : créez un lien d’invitation

1. **Ouvrez la même boîte.** Sur **Équipe**, choisissez **Inviter à l’espace de travail**, puis **Lien d’invitation**.
2. **Réglez le rôle.** Choisissez **Rôle des nouveaux membres**. Chaque personne rejoignant l’espace via ce lien reçoit ce rôle.
3. **Réglez les limites du lien.** Choisissez **Nombre maximal d’utilisations** et **Expire**. L’expiration est initialement à **7 jours**. Vous pouvez choisir une autre durée proposée. L’option **Illimité** pour les utilisations et l’option **Jamais** pour l’expiration sont possibles : vérifiez bien les deux champs.
4. **Créez et copiez le lien.** Choisissez **Créer un lien d’invitation**. Sous **Partager ce lien**, utilisez le bouton de copie près de l’URL générée. Envoyez-la en privé aux destinataires voulus.
5. **Vérifiez les adhésions et utilisations restantes.** **Liens d’invitation** liste le lien, son rôle et son compteur d’utilisations. Chaque destinataire doit encore se connecter et accepter. Les politiques de domaines e-mail et de membres de l’espace de travail peuvent empêcher l’adhésion même si le lien existe.

Un lien d’invitation n’est pas lié à une seule adresse e-mail. Son destinataire peut le transmettre. Choisissez le rôle, l’expiration et le nombre maximal d’utilisations en tenant compte de cette possibilité.

## Résultat attendu

Pour une invitation par e-mail, **Invitations en attente** l’affiche jusqu’à son acceptation ou son indisponibilité. Après acceptation réussie, **Membres** affiche la personne et le rôle attribué.

Un lien d’invitation apparaît sous **Liens d’invitation** et son compteur augmente lorsque des personnes admissibles rejoignent l’espace. Le rôle du membre régit ses droits dans l’espace de travail.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-pending-2026-10-10.webp">
    <img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Page Équipe avec invitation par e-mail en attente. Repère 1 : collaborator@example.com. Repère 2 : commande Révoquer de l’invitation." width="1440" height="820" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Vérifiez le destinataire sous Invitations en attente. <strong>2.</strong> Révoquer empêche l’acceptation de cette invitation. Une ligne en attente ne confirme ni réception de l’e-mail ni acceptation. <a href="/screenshots/workspace-pending-2026-10-10.webp">Ouvrir la capture en taille réelle</a>.</figcaption>
</figure>

## Gérez les invitations en attente

Dans **Invitations en attente**, utilisez **Copier l’URL** pour transmettre vous-même l’invitation liée à l’adresse e-mail, **Renvoyer** pour demander un nouvel e-mail, ou **Révoquer** pour l’invalider. Révoquer une invitation par e-mail ouvre **Révoquer l’invitation**. Vérifiez le destinataire et confirmez avec **Révoquer**.

Dans **Liens d’invitation**, **Révoquer** empêche les futures adhésions par ce lien. Cette action démarre directement, sans la boîte de confirmation des invitations par e-mail. Révoquer l’invitation ne retire pas une personne déjà devenue membre.

## Limites

- Une requête d’invitation réussie ne prouve pas la réception de l’e-mail. Vérifiez la ligne en attente et utilisez la copie ou le renvoi en cas de problème de réception.
- Seule l’adresse invitée peut accepter une invitation par e-mail. Un lien d’invitation suit un autre processus d’adhésion.
- Les commandes d’invitation ne transfèrent pas la propriété de l’espace de travail. **Propriétaire** n’est pas un rôle d’invitation.
- La boîte permet de choisir un rôle, pas une restriction de dossier. Les membres ayant le droit distinct de gérer les rôles peuvent régler ensuite l’accès aux dossiers. Ne supposez pas qu’une invitation est limitée à un dossier.
- Les forfaits et politiques de l’espace de travail peuvent limiter les membres. Un lien d’invitation ne contourne pas ces restrictions.

## Dépannage

Si **An invite is already pending for this email** apparaît, trouvez la ligne d’invitation par e-mail existante et utilisez **Copier l’URL** ou **Renvoyer**. Si la personne est déjà membre, examinez sa fiche au lieu de l’inviter à répétition.

Si l’invitation par e-mail a expiré ou été révoquée, créez-en une nouvelle après vérification du destinataire et du rôle. Si **Renvoyer** impose un délai, attendez comme indiqué. Si la fréquence d’envoi est limitée, réessayez plus tard au lieu de renvoyer les invitations aux mêmes adresses en boucle.

Si la personne ne peut accepter, vérifiez sa connexion avec l’adresse invitée, la validité du lien et les politiques de membres et de domaines e-mail de l’espace de travail. Si le problème persiste, contactez l’[assistance privée](https://app.dosya.dev/support). Indiquez le nom de l’espace de travail et l’erreur. Ne publiez pas d’URL d’invitation active dans des commentaires publics.

## Questions fréquentes

### Puis-je inviter une personne sans compte dosya ?

Oui. Elle peut créer un compte avant d’accepter. Pour une invitation par e-mail, l’adresse du compte doit correspondre à celle de l’invitation.

### Pourquoi un rôle manque-t-il dans le sélecteur d’invitation ?

Vous ne pouvez accorder que des rôles compris dans vos propres droits. Le propriétaire de l’espace de travail peut examiner le rôle ou envoyer l’invitation. La propriété se transfère par un processus distinct.

### Révoquer un lien retire-t-il les personnes l’ayant utilisé ?

Non. La révocation empêche les acceptations ou adhésions suivantes. Une personne ayant déjà rejoint l’espace est membre de l’espace de travail. Examinez ses accès séparément.

## Guides associés

- [Créer un lien de partage pour un fichier](/sharing/create-link)
- [Voir le tutoriel existant sur les invitations d’équipe](https://dosya.dev/tutorials/invite-your-team/)
- [Voir le tutoriel existant sur les rôles et autorisations](https://dosya.dev/tutorials/set-roles-and-permissions/)
- [Voir le tutoriel existant sur les politiques d’espace de travail](https://dosya.dev/tutorials/set-workspace-limits-and-policies/)

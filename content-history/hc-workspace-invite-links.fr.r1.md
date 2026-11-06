---
{
  "articleId": "hc-workspace-invite-links",
  "locale": "fr",
  "revision": 1,
  "title": "Utiliser les liens d’invitation d’espace de travail en sécurité",
  "summary": "Créez un lien d’invitation d’espace de travail réutilisable avec un rôle, une échéance et un plafond d’usages, puis suivez-le ou révoquez-le dans Équipe.",
  "category": "workspaces",
  "articleSlug": "invite-links",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Création et gestion des liens d’invitation dans Équipe examinées dans l’application web et l’API locales actuelles le 12/10/2026. Captures avec des données représentatives d’espace de travail isolées. Acceptation, restriction de domaine e-mail et envoi en production vérifiés dans les sources actuelles et les tests automatisés, sans invitation de production.",
  "related": [
    "hc-invite-team",
    "hc-workspace-roles",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "lien d’invitation d’espace de travail",
    "invitation d’équipe",
    "nombre maximal d’utilisations",
    "expiration",
    "révoquer une invitation",
    "rejoindre un espace de travail"
  ],
  "sourceRevision": 1,
  "sourceHash": "8ec76a7fb2298c40eebaa56696ef41a47c04d2c34fae8a855da581243a711dfa"
}
---
Utilisez un lien d’invitation d’espace de travail pour permettre à plusieurs personnes de rejoindre l’espace avec le même rôle sans lier chaque invitation à une adresse e-mail. Toute personne ayant l’URL peut tenter de l’utiliser. Fixez donc une courte validité et un nombre d’utilisations réaliste avant de le partager.

Pour une personne nommée, l’invitation par e-mail est souvent plus facile à contrôler. Lisez [Inviter des personnes dans un espace de travail](/workspaces/invite-team) pour ce processus lié à l’adresse e-mail.

## Avant de commencer

- Sélectionnez l’espace de travail voulu et ouvrez **Équipe**. Vérifiez son nom sous le titre de la page.
- Vous devez disposer de **Inviter des membres**. Si **Inviter à l’espace de travail** manque, sollicitez un propriétaire ou un membre dont le rôle détient ce droit.
- Décidez du rôle attribué à chaque personne qui utilise le lien. **Propriétaire** est toujours indisponible : la propriété se transfère par une action distincte.
- Estimez le nombre d’adhésions réussies et la durée utile du lien.
- Traitez l’URL comme un identifiant d’accès. Envoyez-la par un canal privé, sans la publier dans des demandes d’assistance, documents publics ou captures.

## Étapes : créer un lien d’invitation

1. Dans l’application web, sélectionnez **Équipe** dans la navigation de l’espace de travail.
2. Sélectionnez **Inviter à l’espace de travail** en haut à droite.
3. Sélectionnez l’onglet **Lien d’invitation**.
4. Sous **Rôle des nouveaux membres**, choisissez le rôle intégré ou personnalisé des nouveaux membres. Le sélecteur ne montre que les rôles que vous pouvez accorder.
5. Sous **Nombre maximal d’utilisations**, choisissez le plus petit nombre couvrant les destinataires prévus. **Illimité** supprime cette protection.
6. Sous **Expire**, choisissez la durée de validité de l’URL. Le choix initial est sept jours. **Jamais** crée un lien sans limite de temps.
7. Sélectionnez **Créer un lien d’invitation**.
8. Copiez l’URL générée dans **Partager ce lien** et envoyez-la uniquement aux personnes prévues.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-invite-link-controls-2026-10-12.webp">
    <img src="/screenshots/workspace-invite-link-controls-2026-10-12.webp" alt="Boîte Inviter à l’espace de travail de dosya, onglet Lien d’invitation : rôle, maximum d’utilisations et expiration." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Choisissez le rôle, fixez le maximum d’utilisations et l’expiration, puis sélectionnez Créer un lien d’invitation. <a href="/screenshots/workspace-invite-link-controls-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption>
</figure>

## Étapes : suivre ou révoquer un lien

1. Revenez dans **Équipe** et faites défiler jusqu’à **Liens d’invitation**.
2. Vérifiez le rôle, le nombre d’utilisations et l’expiration sous l’URL.
3. Utilisez la commande de copie pour renvoyer la même URL. Créer un autre lien donne une URL distincte, avec ses propres limites.
4. Sélectionnez **Révoquer** si le lien a été envoyé au mauvais endroit, si assez de personnes ont rejoint l’espace ou si le rôle ne convient plus.
5. Examinez **Membres** après l’adhésion de chaque destinataire attendu. La ligne du membre indique le rôle reçu.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-team-overview-2026-10-12.webp">
    <img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Page Équipe de dosya : membres, invitation par e-mail en attente et lien d’invitation actif avec rôle, utilisations, expiration, copie et révocation." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>La ligne Liens d’invitation indique qui peut rejoindre l’espace, le nombre d’usages du lien et son expiration. Révoquez-le dès qu’il ne doit plus permettre d’adhésion. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption>
</figure>

## Résultat attendu

La nouvelle URL apparaît sous **Liens d’invitation** avec son rôle, son nombre d’usages et son expiration. Une personne admissible qui l’ouvre, se connecte et accepte devient membre de l’espace de travail avec le rôle choisi. Le compteur augmente après une adhésion réussie.

Révoquer le lien bloque les futures adhésions via cette URL, sans retirer les personnes ayant déjà rejoint l’espace.

## Limites et règles de sécurité

- Le lien n’est pas lié à l’adresse e-mail d’un destinataire et peut être transmis.
- Le formulaire web actuel propose des nombres d’usages et durées prédéfinis. L’API rejette les limites nulles, négatives, fractionnaires ou excessives.
- Les plafonds de membres et politiques de domaines e-mail autorisés s’appliquent encore à l’adhésion.
- Le créateur ne peut utiliser son propre lien pour obtenir une seconde adhésion.
- Un membre existant de l’espace de travail n’obtient pas une autre place via ce lien.
- Vous ne pouvez créer une invitation avec un rôle accordant des droits que vous ne détenez pas.
- La révocation touche le lien, pas les membres existants. Modifiez leur rôle ou retirez-les séparément.

## Dépannage

**Inviter à l’espace de travail manque.** Votre rôle n’a pas **Inviter des membres**, ou l’accès à Équipe est indisponible. Demandez au propriétaire de l’espace de travail d’examiner votre rôle.

**Le rôle voulu n’est pas proposé.** Vous ne pouvez accorder **Propriétaire** ni un rôle dépassant vos droits. Un propriétaire peut créer ou examiner un rôle personnalisé adapté.

**Le destinataire voit un lien expiré, révoqué ou épuisé.** Examinez la ligne sous **Liens d’invitation**. S’il doit encore rejoindre l’espace, créez un lien avec des limites réfléchies. Ne contournez pas le problème en accordant un rôle plus puissant.

**Le destinataire est admissible mais ne peut pas rejoindre l’espace.** Vérifiez le plafond de membres, la politique de domaines e-mail autorisés et s’il est déjà membre. Demandez-lui de copier l’erreur exacte sans transmettre l’URL d’invitation active.

**Le lien a été publié.** Révoquez-le immédiatement. Examinez **Membres** et le journal d’activité de l’espace de travail pour repérer les adhésions inattendues, puis retirez tout compte qui ne devrait pas avoir accès ou ajustez ses droits.

## Questions fréquentes

### Peut-on modifier un lien d’invitation après sa création ?

Aucune commande de modification n’apparaît. Révoquez l’ancien lien et créez-en un avec le rôle et les limites requis.

### Modifier le rôle change-t-il celui des personnes ayant déjà rejoint l’espace ?

Non. Le rôle du lien s’applique à l’adhésion. Changez celui d’un membre existant depuis sa ligne sur **Équipe**.

### Choisir Jamais et Illimité pour un lien d’équipe permanent ?

Seulement avec un processus délibéré de protection et de contrôle de cette URL. Une courte validité et un nombre d’usages limité réduisent les conséquences d’une transmission accidentelle.

## Guides connexes

- [Inviter des personnes dans un espace de travail](/workspaces/invite-team)
- [Choisir des rôles intégrés ou personnalisés d’espace de travail](/workspaces/roles)
- [Retirer un membre, quitter ou supprimer un espace de travail](/workspaces/member-removal)

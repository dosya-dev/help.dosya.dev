---
{
  "articleId": "hc-account-workspaces",
  "locale": "fr",
  "revision": 1,
  "title": "Passez en revue tous les espaces de travail de votre compte",
  "summary": "Consultez la liste Mes espaces et vos rôles, puis utilisez le sélecteur d’espace de travail pour examiner les fichiers ou les paramètres des espaces dont vous êtes membre.",
  "category": "account",
  "articleSlug": "manage-workspaces",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification à partir de apps/web/src/pages/profile/workspaces.tsx, apps/web/src/lib/workspace-dashboard.ts, apps/api/src/pages/api/workspaces/index.ts et apps/api/src/lib/workspace/member-workspaces.ts. Elle est restée locale, sans requête vers la production, une base de données ou un fournisseur.",
  "related": [
    "hc-switch-workspaces",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "espaces de travail du compte",
    "appartenance à un espace de travail",
    "rôle dans un espace de travail",
    "espaces de travail de stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "701035c0ebbbf68e69629588d3b3eb51795c377aa8d97a296ae2ee692039fed6"
}
---
La page **Mes espaces** du profil répertorie les espaces de travail du compte. Elle affiche tous ceux auxquels vous avez accès, sauf ceux en cours de suppression, même s’ils appartiennent à quelqu’un d’autre. Elle ne change pas l’espace actif et ne permet pas d’ouvrir les espaces depuis la liste.

Chaque entrée affiche le nom et l’icône de l’espace, votre date d’arrivée sous forme relative et un badge de rôle. Les badges prédéfinis sont **Propriétaire**, **Admin**, **Membre** et **Lecteur**. Un rôle personnalisé défini dans l’espace apparaît sous **Rôle sur mesure**, car la liste ne reçoit pas son nom.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" alt="Espaces de travail du compte avec noms et badges de rôle, avant de passer à un espace pour l’examiner." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Examinez d’abord la ligne de l’espace concerné, puis utilisez le sélecteur d’espace de travail pour consulter ses fichiers ou ses paramètres. <a class="workflow-map-full" href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-workspaces-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-workspaces-workflow-map-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Profil** et sélectionnez **Mes espaces**. Sur le Web, si l’affichage est adapté aux téléphones, ouvrez d’abord **Profil**, puis la ligne **Mes espaces**.
2. Vérifiez le nom et l’icône de l’espace attendu. Le tri suit la date de création des espaces, pas leur utilisation récente.
3. Lisez le badge de rôle. Le rôle **Propriétaire** permet de gérer la propriété de l’espace. **Admin**, **Membre** et **Lecteur** ont des permissions différentes. Pour **Rôle sur mesure**, vérifiez le nom exact dans les paramètres d’équipe de l’espace.
4. Notez la date **Arrivée** si vous ne vous souvenez pas avoir rejoint cet espace.
5. Pour examiner le contenu, sélectionnez le même espace dans le sélecteur principal d’espace de travail. Revérifiez son nom avant de modifier des fichiers, des membres, des règles de stockage ou des paramètres de partage.
6. Pour quitter ou supprimer un espace, utilisez l’action permettant de quitter l’espace ou celle permettant de le supprimer. La liste du profil est en lecture seule.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Profil dosya donnant accès à la liste des espaces de travail auxquels le compte appartient." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La navigation du profil mène à <strong>Mes espaces</strong>, qui répertorie les espaces de travail du compte sans changer l’espace actif. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Contenu de la liste

Le serveur exclut les espaces dont le contenu est déjà à l’état **deleting**. Les sessions Web et mobiles ordinaires reçoivent toutes les appartenances de l’utilisateur connecté. Une clé API liée à un espace ne reçoit que cet espace. L’accès par clé API n’est toutefois pas le mode d’accès habituel au profil.

Les espaces appartenant à d’autres personnes ne comptent pas dans la limite de création du forfait gratuit. Cette limite porte sur les espaces dont le compte est propriétaire : **3** au maximum. Cette page peut donc afficher plus de trois espaces.

## Dépannage

Si la page affiche **Aucun espace**, vérifiez l’adresse e-mail dans l’en-tête du profil, puis actualisez la page. Si un espace est absent, vous n’en êtes peut-être plus membre, ou il est en cours de suppression. Si un badge affiche **Rôle sur mesure**, ouvrez la page d’équipe de cet espace pour consulter le nom du rôle et ses permissions.

Si vous ne reconnaissez pas une appartenance, ne modifiez pas le contenu avant d’avoir identifié le propriétaire et l’invitation. Indiquez la date d’arrivée et le nom de l’espace pour signaler le problème.

## Résultat attendu

Vous savez à quoi correspond chaque espace de la liste et comprenez le rôle affiché. Vous ne passez à l’espace voulu que si un examen plus approfondi est nécessaire.

## Guides associés

- [Changer d’espace de travail](/account/switch-workspaces)
- [Quitter ou supprimer un espace de travail](/workspaces/member-removal)

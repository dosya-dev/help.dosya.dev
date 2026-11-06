---
{
  "articleId": "hc-workspace-invite-link-policy-test",
  "locale": "fr",
  "revision": 1,
  "title": "Tester les règles d’un lien d’invitation d’espace de travail",
  "summary": "Testez un lien d’invitation en navigation privée, vérifiez le rôle, l’expiration et le plafond d’usages, puis révoquez ce lien jetable après validation.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-link-policy-test",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 14/10/2026 à partir des fichiers apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invite-link.ts, apps/api/src/pages/api/join/[token].ts et packages/test-harness/tests/team.int.test.ts. Aucun lien d’invitation de production utilisé.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "tester les règles d’un lien d’invitation d’espace de travail",
    "sécurité des invitations d’espace de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "44da1cd6bd6d1c3aa3835fa8dd5bbb836decad6fc67c14fcfc12a91275c29cc3"
}
---
Un lien d’invitation est un identifiant au porteur. Un non-membre admissible autre que son créateur peut rejoindre l’espace avec le rôle enregistré, sauf blocage dû à l’expiration, à la limite d’usages, à la révocation ou au plafond de membres. Les membres actuels reçoivent `already_member`. L’ancien créateur ne peut utiliser sa propre URL.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" alt="Test des règles d’un lien d’invitation en quatre étapes : rôle et limites enregistrés, contrôle du lien actif, essai par un non-membre admissible, puis retrait du membre et révocation du lien." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Testez avec un non-membre qui n’a pas créé le lien. Les membres actuels et le créateur ne peuvent démontrer le comportement d’acceptation. <a class="workflow-map-full" href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Le testeur doit disposer de **Inviter des membres** et ne peut créer des liens qu’avec des rôles respectant son plafond de droits.
- Choisissez un compte jetable, non membre de l’espace de travail et non créateur du lien.
- Les choix web sont Illimité, 1, 5, 10, 25 ou 100 utilisations et Jamais, 1, 7, 30 ou 90 jours.

## Étapes

1. Ouvrez **Équipe → Inviter à l’espace de travail → Lien d’invitation** dans le bon espace de travail.
2. Choisissez **Rôle des nouveaux membres**, **Nombre maximal d’utilisations** et **Expire**, puis sélectionnez **Créer un lien**.
3. Sous **Liens d’invitation**, vérifiez le rôle, le nombre d’usages et l’expiration avant de copier l’URL.
4. Ouvrez l’URL en navigation privée, connectez-vous avec le compte jetable et vérifiez l’espace de travail et le rôle affichés avant l’adhésion.
5. Acceptez une fois, revenez dans **Équipe** et vérifiez la nouvelle ligne du membre ainsi que le compteur d’usages augmenté.
6. Retirez le membre jetable si nécessaire, puis sélectionnez **Révoquer** sur le lien d’invitation testé. Cette URL ne doit plus être réutilisée.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Illustration du test des règles d’un lien d’invitation d’espace de travail : invitations dosya en attente, destinataires, rôles et commandes." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Illustration du test des règles d’un lien d’invitation d’espace de travail : invitations dosya en attente, destinataires, rôles et commandes. <a href="/screenshots/workspace-pending-2026-10-10.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Limites et règles de sécurité

L’API accepte un entier `max_uses` de 1 à 10 000, ou null pour un usage illimité, et `expires_in_days` de 1 à 3 650, ou null sans expiration. L’interface propose volontairement moins de choix prédéfinis. Le rôle attribué ne peut être Propriétaire ni accorder de droits que le créateur n’a pas.

Retirer un testeur qui a rejoint l’espace ne révoque pas le lien automatiquement. La révocation est irréversible pour cette URL, crée un événement d’activité et ne retire pas les personnes ayant déjà rejoint l’espace.

## Résultat attendu

La session privée affiche l’espace de travail et le rôle voulus. Une acceptation réussie augmente le compteur d’usages. L’URL jetable révoquée ne permet plus à un autre compte de rejoindre l’espace.

## Dépannage

**You don’t have invite permission.** Le rôle actuel n’a pas **Inviter des membres**.

**You don’t have permission to invite this role.** Choisissez un rôle dont tous les droits font partie des vôtres.

**Le lien refuse l’acceptation.** Il peut être expiré, révoqué, épuisé ou bloqué par le plafond de membres de l’espace de travail. Examinez sa ligne active avant d’en créer un autre.

**Le compte connecté ne convient pas au test.** Un membre actuel reçoit `already_member`. Un ancien créateur reçoit **You created this invite link. Ask another member to invite you.** Utilisez un compte distinct non membre.

## Guides connexes

- [Examiner les invitations en attente](/workspaces/workspace-pending-invites)
- [Utiliser les liens d’invitation](/workspaces/invite-links)

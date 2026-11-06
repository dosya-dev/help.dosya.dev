---
{
  "articleId": "hc-workspace-member-verify-removal",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier le retrait d’accès d’un ancien membre",
  "summary": "Vérifiez qu’un ancien membre a perdu l’accès à l’espace de travail, examinez les liens encore actifs et comprenez les effets irréversibles du retrait de l’adhésion et des demandes.",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-removal",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 14/10/2026 à partir de apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, apps/api/src/lib/upload-request/departure.ts et packages/test-harness/tests/team.int.test.ts. Aucun membre de production retiré.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "vérifier le retrait d’un membre d’espace de travail",
    "cycle de vie des membres d’espace de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "64fef70408fb546522ac776dbe382fc7ee55df60a40fc2c8007432bc29658920"
}
---
Retirer un membre supprime son adhésion et invalide son cache, mais ses liens de partage restent actifs. Favoris, groupes et demandes de fichiers ouvertes font l’objet de nettoyages séparés dont la réussite n’est pas garantie.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" alt="Retrait en quatre étapes : cible non propriétaire, examen des liens et demandes restants, confirmation Membre retiré, puis vérification du refus dans sa session et du nettoyage." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le retrait met aussitôt fin à l’adhésion. Vérifiez le nettoyage non garanti des demandes de fichiers et révoquez séparément les URL de partage ou de demande restantes. <a class="workflow-map-full" href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Il faut **Gérer les rôles** pour retirer une autre personne. Un membre peut se retirer lui-même.
- Le propriétaire actuel ne peut être retiré avant le transfert de propriété.
- Notez d’abord les liens de partage et demandes de fichiers essentiels. La suppression de l’adhésion ne s’annule pas par un simple réglage.

## Étapes

1. Ouvrez **Équipe**, identifiez la cible par son nom et son adresse e-mail et vérifiez qu’elle n’est pas propriétaire de l’espace de travail.
2. Examinez ses liens de partage actifs et demandes de fichiers ouvertes avant de choisir le retrait.
3. Sélectionnez le bouton de retrait destructif et relisez le nom dans **Retirer un membre**.
4. Confirmez **Retirer** et attendez **Membre retiré — Cette personne n’a plus accès à cet espace de travail.**
5. Rechargez Équipe. Vérifiez son absence de **Membres** et la réception de l’activité ou de l’avis de retrait par les administrateurs concernés.
6. Dans sa session, vérifiez que l’espace est indisponible. Vérifiez ensuite la révocation de ses demandes de fichiers et révoquez manuellement toute URL de demande ou de partage restante.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Illustration de la vérification du retrait d’accès d’un ancien membre : vue Équipe de l’espace de travail dosya, membres, rôles et états des invitations." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Illustration de la vérification du retrait d’accès d’un ancien membre : vue Équipe de l’espace de travail dosya, membres, rôles et états des invitations. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Effets définitifs et éléments conservés

L’adhésion est supprimée immédiatement et ne peut être restaurée. Revenir exige une nouvelle invitation ou l’acceptation d’un lien. Le nettoyage des favoris, groupes de dossiers et demandes de fichiers du créateur suit la suppression. Ses erreurs sont ignorées, car le retrait d’accès est déjà définitif. Un administrateur doit donc vérifier qu’aucune demande ne reste ouverte.

Les fichiers existants restent dans l’espace de travail. Les liens de partage de la personne restent actifs et leur nombre figure dans l’avis aux administrateurs. Retirer le membre ne suffit donc pas à révoquer les liens.

## Résultat attendu

L’ancien membre n’apparaît plus dans Équipe et ne peut rouvrir l’espace de travail. Chaque demande de fichiers restante est vérifiée et révoquée. Les liens de partage volontairement conservés sont documentés.

## Dépannage

**Cannot remove the workspace owner. Transfer ownership first.** Terminez le transfert de propriété avant de réessayer.

**You don’t have permission to remove members.** Sollicitez une personne détenant **Gérer les rôles**.

**Une URL publique s’ouvre encore.** Le retrait d’un membre conserve délibérément les liens de partage. Révoquez le lien dans Partagé si cet accès n’est plus voulu.

**Une demande de fichiers de l’ancien membre accepte encore des importations.** Le nettoyage après retrait n’est pas garanti. Ouvrez **Demandes de fichiers**, repérez les entrées créées par ce compte et révoquez chaque URL restante.

## Guides connexes

- [Inviter un membre dans l’équipe](/workspaces/invite-team)
- [Retirer un membre](/workspaces/member-removal)

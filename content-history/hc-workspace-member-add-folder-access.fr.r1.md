---
{
  "articleId": "hc-workspace-member-add-folder-access",
  "locale": "fr",
  "revision": 1,
  "title": "Définir l’accès aux dossiers d’un membre de l’espace de travail",
  "summary": "Limitez un autre membre de l’espace de travail à un dossier actif, comprenez la portée sur chaque interface et vérifiez la limite après actualisation des caches distribués.",
  "category": "workspaces",
  "articleSlug": "workspace-member-add-folder-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 14/10/2026 à partir de apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/members/[id].ts, packages/test-harness/tests/member-anchor.int.test.ts et packages/test-harness/tests/roles-enforcement.int.test.ts. Aucune adhésion de production modifiée.",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "définir l’accès aux dossiers d’un membre de l’espace de travail",
    "cycle de vie des membres d’espace de travail",
    "aide dosya",
    "stockage cloud en équipe"
  ],
  "sourceRevision": 5,
  "sourceHash": "38c32e354d7487aa3e77735a0b5b8e891043ba8e48b188a8fc50f172130754bf"
}
---
**Limiter à un dossier** restreint un membre à ce dossier et ses descendants dans l’application web, la synchronisation de bureau, WebDAV et S3. Son rôle détermine toujours les actions permises dans la sous-arborescence.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" alt="Accès aux dossiers en quatre étapes : membre admissible, ancrage de dossier actif, confirmation Accès aux dossiers mis à jour et tests dans et hors de la sous-arborescence." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Limitez le membre non propriétaire à un dossier actif, laissez les caches converger, puis testez de part et d’autre de la limite sur chaque interface cliente utilisée. <a class="workflow-map-full" href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- L’administrateur doit détenir **Accéder à l’équipe**, **Voir les membres de l’équipe** et **Gérer les rôles**.
- La cible ne peut être ni le propriétaire de l’espace de travail ni le compte qui agit.
- Choisissez un dossier existant du même espace de travail, hors de la corbeille. Le déplacer ou le supprimer peut changer ce que le membre peut atteindre.

## Étapes

1. Ouvrez **Équipe**, trouvez le membre par son adresse e-mail et vérifiez son rôle actuel et l’état **Tout l’espace de travail**.
2. Sur sa ligne, sélectionnez le bouton de dossier dont l’infobulle est **Définir l’accès aux dossiers**.
3. Dans **Accès aux dossiers**, sélectionnez **Choisir un dossier…**, parcourez l’espace de travail actuel et choisissez le dossier actif voulu.
4. Lisez **Conséquences pour ce membre**, puis sélectionnez **Enregistrer** et attendez **Accès aux dossiers mis à jour**.
5. Demandez au membre de recharger la page. Les caches distribués d’adhésion peuvent mettre environ 60 secondes à cesser d’utiliser l’ancien ancrage.
6. Dans sa session, ouvrez un élément de la sous-arborescence et tentez d’ouvrir un élément connu hors de celle-ci sur chaque interface utilisée.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Illustration de l’accès aux dossiers d’un membre : vue Équipe de l’espace de travail dosya avec membres, rôles et états des invitations." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Illustration de l’accès aux dossiers d’un membre : vue Équipe de l’espace de travail dosya avec membres, rôles et états des invitations. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Périmètre et rétablissement

Le serveur rejette un dossier absent ou d’un autre espace avec **Folder not found in this workspace**. Il peut aussi renvoyer **The workspace owner cannot be confined to a folder** et **You cannot limit your own folder access**.

Le membre restreint voit des résultats limités dans le tableau de bord, la recherche, le partage, les fichiers, WebDAV, S3 et la synchronisation de bureau. Paramètres de l’espace de travail, Équipe et journal d’activité complet sont indisponibles. Sélectionner **Effacer** puis enregistrer rétablit le périmètre complet. Le membre ne peut lever lui-même sa restriction.

## Résultat attendu

La ligne Équipe nomme le dossier choisi. L’accès à son contenu dépend des droits du rôle du membre. Les ressources connues hors de la sous-arborescence sont absentes ou refusées sur chaque interface utilisée.

## Dépannage

**Mise à jour impossible**. Rechargez Équipe et vérifiez que le dossier existe encore, hors de la corbeille.

**Le membre voit encore un élément extérieur.** Attendez environ une minute, rechargez ou reconnectez ce client et répétez le même test.

**Le membre a perdu plus d’accès que prévu.** Vérifiez l’ancrage de dossier et le rôle. La restriction n’accorde jamais de droits de fichier, de page ou de protocole manquants.

## Guides connexes

- [Inviter un membre dans l’équipe](/workspaces/invite-team)
- [Retirer un membre](/workspaces/member-removal)

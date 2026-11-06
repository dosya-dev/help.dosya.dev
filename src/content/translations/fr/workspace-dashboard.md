---
{
  "articleId": "hc-workspace-dashboard",
  "locale": "fr",
  "revision": 1,
  "title": "Comprendre le tableau de bord des espaces de travail",
  "summary": "Lisez le stockage total, ses sources, l’utilisation de vos espaces de travail et vos adhésions aux espaces partagés dans le tableau de bord du compte.",
  "category": "workspaces",
  "articleSlug": "workspace-dashboard",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Examen de apps/web/src/pages/workspace-dashboard.tsx, components/layout/dashboard-sidebar.tsx, lib/workspace-dashboard.ts, apps/api/src/pages/api/workspace-dashboard.ts et lib/workspace-dashboard.ts avec leurs tests de référence et unitaires. Aucun déploiement ni accès aux données de production.",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "tableau de bord des espaces de travail",
    "tableau de bord et membres des espaces de travail",
    "utilisation du stockage cloud par espace de travail",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "75388bc2d7690c702c96aa5021e65cbf027408e3e69f9f0e68050acc2f33b338"
}
---
Le **Tableau de bord de l’espace de travail** du compte indique le stockage que vous possédez dans vos espaces de travail et les espaces que d’autres propriétaires partagent avec vous. Il n’affiche ni activité récente ni nombre de membres.

Il suffit d’être connecté pour accéder à cette page. Les droits propres à chaque espace de travail s’appliquent après ouverture d’une ligne. Un espace partagé peut afficher **Propriétaire**, **Admin**, **Membre**, **Lecteur** ou **Rôle sur mesure**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" alt="Tableau de bord des espaces de travail du compte : stockage total, sources des droits, espaces possédés et espaces partagés par d’autres propriétaires." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lisez **Votre stockage** avec le détail de ses sources, puis distinguez l’usage de vos espaces des simples adhésions sous **Partagés avec vous**. <a class="workflow-map-full" href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-dashboard-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Sections du tableau de bord

| Section | Informations affichées |
| --- | --- |
| **Votre stockage** | Octets utilisés par tous vos espaces de travail, octets libres et plafond effectif du compte. L’espace libre affiché ne descend jamais sous zéro. |
| Barre d’utilisation empilée | Part de chaque espace possédé dans le volume utilisé. Le pourcentage de sa ligne est son usage divisé par le droit total, arrondi à l’entier. |
| **Espaces de travail que vous possédez** | Nom, icône, octets utilisés et pourcentage du plafond du compte. Choisir une ligne active cet espace et ouvre son tableau de bord principal. |
| **Sources de votre stockage** | Forfait de base, options et offres personnalisées admissibles, licences actives et parrainages. La somme de leurs octets donne le total **Votre stockage**. |
| **Partagés avec vous** | Espaces d’autres propriétaires, avec leur nom et votre rôle. Leurs fichiers consomment le stockage de ces propriétaires et sont exclus de votre total. |

La réponse est privée et peut rester en cache 60 secondes. Après une importation, une suppression, un rapprochement du forfait ou un changement de licence, une actualisation après ce délai peut donc être nécessaire pour mettre le tableau de bord à jour.

## Étapes

1. Ouvrez le sélecteur d’espace de travail dans la barre latérale, puis **Tableau de bord de l’espace de travail**.
2. Dans **Votre stockage**, notez les valeurs formatées `used`, `free of`, le total et le pourcentage sous la barre.
3. Additionnez les lignes sous **Sources de votre stockage**. La somme doit égaler le total affiché. Une source facultative de zéro octet est omise.
4. Examinez **Espaces de travail que vous possédez**. Survolez ou lisez les segments colorés pour identifier la contribution des octets de chaque espace possédé à la barre remplie.
5. Examinez séparément **Partagés avec vous**. Le sous-titre indique **Ils utilisent le stockage du propriétaire, pas le vôtre.** Le nom du propriétaire et votre rôle expliquent pourquoi cet espace visible ne consomme pas votre réserve.
6. Vérifiez nom et icône avant de choisir une ligne d’espace possédé ou partagé. Le clic change l’espace actif et ouvre son tableau de bord.
7. Utilisez **Obtenir plus de stockage** si le total du propriétaire est la limite atteinte : cela ouvre Facturation. Si un plafond explicite de l’espace bloque les écritures, utilisez plutôt ses **Paramètres → Plafonds**.

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="Vue Équipe de l’espace de travail actif, utilisée après le tableau de bord du compte pour vérifier l’espace choisi et les rôles des membres." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Le tableau de bord indique les adhésions et propriétaires. Ouvrez Équipe dans l’espace choisi pour consulter les détails de chaque membre. <a href="/screenshots/workspace-team-overview-2026-10-12.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Expliquez les écarts de chiffres

**Un espace partagé manque dans l’utilisation.** C’est normal : il consomme la réserve du propriétaire. Consultez **Partagés avec vous**, où figurent ce propriétaire et votre rôle.

**Le pourcentage d’un espace possédé paraît inférieur à sa part des octets utilisés.** La ligne calcule son pourcentage sur le droit total. Chaque segment coloré occupe, lui, une part de la portion déjà utilisée de la barre.

**Une source a disparu après expiration.** Un compte gratuit ou dont le forfait a expiré exclut les options payantes et offres personnalisées de ses sources effectives. Les octets des licences activées encore valides et le stockage par parrainage admissible sont calculés séparément.

**Les chiffres n’ont pas changé aussitôt.** Attendez la fin des 60 secondes du cache privé, puis rechargez une fois. Si le chiffre reste ancien, ouvrez l’espace de travail et comparez sa vue du stockage avant de retenter un transfert.

**Impossible de charger le tableau de bord de l’espace de travail.** Vérifiez la validité de la session, rechargez la page et ne basez aucune décision de capacité sur une vue partielle ou vide.

## Résultat attendu

La somme des sources de droits égale le plafond total, celle des octets de vos espaces égale le volume utilisé et vos adhésions aux espaces partagés restent exclues du calcul de votre stockage. Ouvrir une ligne active l’espace dont vous avez vérifié le nom et le propriétaire.

## Guides associés

- [Rôles d’espace de travail](/workspaces/roles)
- [Inviter des membres dans l’équipe](/workspaces/invite-team)

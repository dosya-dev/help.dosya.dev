---
{
  "articleId": "hc-activity-filter-member",
  "locale": "fr",
  "revision": 1,
  "title": "Filtrer l’activité par membre de l’espace de travail",
  "summary": "Choisissez des membres actuels de l’espace de travail, combinez-les aux autres filtres et vérifiez que le journal ne montre que les événements qui leur sont attribués.",
  "category": "workspaces",
  "articleSlug": "activity-filter-member",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification le 14/10/2026 des contrôles web d’activité, du filtre API de membres, des droits sur la liste, de la confidentialité des réponses, de la pagination et des tests ciblés dans apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/pages/api/activity.roster-gate.unit.test.ts, apps/api/src/pages/api/activity.gate.unit.test.ts et apps/api/src/pages/api/activity.confined.unit.test.ts. Aucune vérification en production.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-open-log",
    "hc-activity-filter-action"
  ],
  "keywords": [
    "filtrer le journal d’audit par membre",
    "activité des membres de l’espace de travail",
    "filtre des auteurs d’événements d’audit",
    "qui a modifié un fichier de l’espace de travail"
  ],
  "sourceRevision": 5,
  "sourceHash": "3bdec43e24838c2aa6dc9c60756be41cac1b4776f13f9b46aee1970028a6ffbb"
}
---
Le filtre **Membre** réduit le fil d’audit selon l’auteur enregistré. Examinez les opérations d’une personne dans l’espace ou comparez un groupe choisi de membres actuels, sans modifier leurs rôles, fichiers ou sessions.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : choisir des membres de l’espace dans l’activité dosya, vérifier le total filtré et confirmer l’auteur de chaque ligne." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Parcours du filtre de membre : choisissez des membres dans la liste actuelle, puis consultez en première page les seuls événements correspondants des auteurs choisis. <a href="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Droits et disponibilité des membres

La page d’audit exige **Voir le journal d’activité**. Le menu **Membre** exige aussi **Voir les membres de l’équipe**, car il contient la liste des membres de l’espace, avec noms et adresses e-mail. Un membre dont le rôle accorde le premier droit sans le second peut lire les événements autorisés, mais son menu **Membre** affiche **Aucune option**.

Ni le sélecteur de membres ni le journal ne vérifient le forfait. Les deux clés de droits et l’absence de restriction de dossier déterminent la disponibilité de ce processus.

Les choix sont les membres actuels, triés par nom. dosya affiche le nom, ou l’adresse e-mail s’il est vide. Une personne partie ou retirée peut avoir des événements historiques sans figurer dans les choix. Examinez ces lignes à l’aide de leur date, catégorie et action.

Une requête accepte au plus 50 ID de membres choisis. Au-delà de 50 auteurs dans un grand espace, divisez la revue en petits groupes pour transmettre l’ID de chaque personne voulue au serveur.

## Étapes

1. Choisissez l’espace concerné dans l’application web.
2. Ouvrez **Journal d’activité** avec **Tout** sur la carte **Activité** du **Tableau de bord**, ou cherchez `Activity` dans la barre supérieure et ouvrez la page trouvée.
3. Sélectionnez **Membre**. Sans contrainte, le bouton indique **Tous les membres**.
4. Cochez les personnes dont vous suivez les actions. Le menu reste ouvert pour plusieurs choix et son bouton affiche un nom ou `N selected`.
5. Laissez la page s’actualiser. Cocher ou décocher un membre ramène à la **Page 1**, sans étape **Valider**.
6. Sous **Journal d’activité**, vérifiez que chaque ligne nomme un auteur choisi. Si **Catégorie** ou **Action** est actif, vérifiez aussi ces conditions.
7. Lisez le total actualisé sous **Journal d’activité**. **(après filtrage)** indique qu’au moins un des trois menus restreint les résultats.

Dans **Membre**, les personnes cochées sont des alternatives : un événement de l’une d’elles convient. Entre menus, les conditions se cumulent. Deux membres avec **Partage** donnent donc les événements de partage de l’un ou l’autre. Chaque page web contient au plus 30 lignes correspondantes.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Journal d’activité web dosya : sélecteur Membre entre Catégorie et Action, et noms des auteurs sur les événements de l’espace de travail." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le menu **Membre** utilise les identités actuelles. Les événements restent classés du plus récent au plus ancien, avec des détails limités selon les droits. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le total couvre chaque événement attribué à un membre actuel choisi et satisfaisant les contraintes **Catégorie** et **Action** actives. La tranche visible commence en page 1. Les lignes restent triées par horodatage décroissant.

Filtrer l’activité par personne n’élargit pas les informations accessibles sur elle. Propriétaires et administrateurs voient les champs d’investigation disponibles. Les membres ayant les autres rôles autorisés reçoivent les événements des autres membres sans IP source, appareil, lieu, session ni ID de requête. Les noms des fichiers ou dossiers inaccessibles sont aussi masqués.

## Retrouver des membres ou événements absents

**Membre affiche Aucune option.** Vérifiez que le rôle a **Voir les membres de l’équipe** et **Voir le journal d’activité**. Cet état peut être normal même si les lignes d’activité se chargent.

**Un ancien membre manque.** Le sélecteur utilise les appartenances actuelles à l’espace. Effacez les choix dans **Membre**, filtrez par **Action** ou **Catégorie** et repérez l’auteur historique dans les lignes renvoyées.

**La liste indique Aucune activité trouvée.** Choisissez **Réinitialiser**, sélectionnez moins d’auteurs et ajoutez les conditions une par une. Le message de liste vide indique une requête réussie, pas un échec.

**L’écran affiche Impossible de charger le journal d’activité.** Vérifiez la connexion et sélectionnez **Réessayer**. Un compte limité à un dossier reçoit **Not a member** sur cette route globale de l’espace et doit avoir une appartenance sans restriction pour utiliser la page.

## Guides associés

- [Comprendre les métadonnées d’audit visibles](/workspaces/activity)
- [Configurer les droits des rôles de l’espace](/workspaces/roles)
- [Ouvrir le journal complet de l’espace](/workspaces/activity-open-log)
- [Limiter aux opérations exactes](/workspaces/activity-filter-action)

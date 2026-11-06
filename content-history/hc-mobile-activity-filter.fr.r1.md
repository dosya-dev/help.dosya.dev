---
{
  "articleId": "hc-mobile-activity-filter",
  "locale": "fr",
  "revision": 1,
  "title": "Filtrer l’activité de l’espace de travail sur mobile",
  "summary": "Filtrez l’activité de l’espace de travail sur mobile par catégorie, membre et action. Comprenez la limite de 50 membres et rétablissez la liste sans filtre si aucun événement ne s’affiche.",
  "category": "account",
  "articleSlug": "mobile-activity-filter",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 : apps/mobile/app/activity.tsx, apps/mobile/src/activity/ActivityFilterSheet.tsx, apps/mobile/src/activity/api.ts, apps/api/src/pages/api/activity.ts et tests des autorisations d’activité. Aucune donnée d’activité de production n’a été consultée et aucune action n’a été effectuée en production.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "filtre d’activité sur mobile",
    "Activité et notifications sur mobile",
    "Aide dosya",
    "stockage cloud sécurisé"
  ],
  "sourceRevision": 5,
  "sourceHash": "4345e9c84163bc1afb5a524b63630355218100cd9ed2d82a9fe6ff6b352342b2"
}
---
Sur mobile, l’écran **Activité** filtre le journal d’audit de l’espace de travail actif. Le filtrage est en lecture seule : il modifie les lignes demandées, jamais les fichiers, les membres ni les événements enregistrés.

<figure class="help-screenshot"><a href="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp" alt="Filtre d’activité sur mobile avec les choix de catégorie, de membre et d’action avant l’application des filtres à la liste." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Les modifications du panneau de filtrage restent provisoires jusqu’à leur application avec **Voir l’activité**. <a href="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

Un membre doit disposer de l’autorisation `view_activity` dans l’espace de travail. Les accès limités à un dossier sont refusés, car la liste couvre tout l’espace de travail. La liste **Membre** exige aussi `view_team_members`. Sans elle, l’activité peut se charger, mais cette section affiche **Aucun membre à filtrer.**

## Étapes

1. Dans l’application mobile, touchez le nom de l’espace de travail en haut pour choisir celui à examiner. Lors du changement, **Changement d’espace de travail…** s’affiche pendant deux secondes, le temps d’actualiser les requêtes du nouvel espace.
2. Ouvrez **Paramètres**, puis choisissez **Activité** sous **Espace de travail**.
3. Sélectionnez **Filtrer**. Le panneau s’intitule **Filtrer l’activité** et contient les sections **Catégorie**, **Membre** et **Action**.
4. Choisissez une ou plusieurs valeurs. Les actions de la dernière section dépendent des catégories choisies. Retirer une catégorie désélectionne aussi toute action qui n’est plus visible.
5. Choisissez **Voir l’activité**. Les modifications provisoires ne sont envoyées qu’avec ce bouton. Toucher l’arrière-plan ferme le panneau et les abandonne.
6. Consultez le nombre au-dessus de la liste. Un résultat filtré porte par exemple le libellé **12 activities (filtered)**. Le bouton de filtrage indique aussi le nombre de sélections actives.

Le client envoie les listes de catégories et d’actions à l’API et limite la sélection des membres à **50 identifiants utilisateur**. Chaque modification d’un filtre ramène à la page 1. L’API renvoie par défaut **30 lignes par page**.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Disponibilité de dosya sur mobile pour identifier l’application prise en charge avant d’ouvrir les filtres d’activité." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Utilisez la version actuelle de l’application mobile pour que son filtre d’activité corresponde au catalogue du serveur. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Seuls les événements correspondant à tous les filtres appliqués s’affichent. Sinon, l’écran indique **Aucun résultat pour ces filtres.** Utilisez alors **Réinitialiser**, ou rouvrez le panneau et choisissez **Tout effacer**, pour rétablir la liste sans filtre.

## Dépannage

**La page d’activité renvoie une erreur d’autorisation.** Le serveur affiche **You don't have permission to view the activity log**. Demandez à un propriétaire de l’espace de travail de vous accorder `view_activity`. Modifier un filtre local ne contourne pas cette exigence.

**La section des membres est vide.** Les autorisations d’accès à l’activité et à la liste des membres sont distinctes. Un rôle avec `view_activity` mais pas de `view_team_members` n’offre aucun choix de membre. Les filtres de catégorie et d’action fonctionnent toutefois.

**Impossible de charger les lignes plus anciennes.** Les lignes déjà chargées restent affichées avec **Chargement impossible. Réessayez.** Choisissez **Réessayer** après reconnexion. **Charger les anciennes** s’affiche tant qu’il reste une autre page.

## Guides associés

- [Vérifier les autorisations du téléphone pour accéder à l’activité](/account/mobile-permissions)
- [Diagnostiquer les alertes après avoir filtré l’activité](/troubleshooting/notifications)

---
{
  "articleId": "hc-activity-filter-action",
  "locale": "fr",
  "revision": 1,
  "title": "Filtrer l’activité par action",
  "summary": "Choisissez les types d’événement de l’espace, combinez les filtres et vérifiez que seules les actions voulues restent après réinitialisation de la pagination.",
  "category": "workspaces",
  "articleSlug": "activity-filter-action",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification le 14/10/2026 à partir des filtres web locaux, du vocabulaire d’actions généré, des requêtes API, de la pagination et des tests de droits/réponse dans apps/web/src/pages/activity.tsx, apps/web/src/lib/activity-catalog.generated.ts, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts et apps/web/src/pages/activity.test.tsx. Aucune vérification en production.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-category",
    "hc-activity-open-log"
  ],
  "keywords": [
    "filtrer le journal d’audit par action",
    "type d’événement d’espace de travail",
    "événement d’audit de téléchargement de fichier",
    "historique des actions dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "9d1d9046b4c147289045597e2fb8fa7bbb60cde105dd993b2cc46e7b70e6cf68"
}
---
Utilisez **Action** pour isoler une opération exacte : téléchargement, suppression définitive, révocation d’invitation ou réglage d’espace modifié. Le choix est en lecture seule et ne peut annuler l’opération enregistrée.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp" alt="Processus dosya en quatre étapes : choisir les types d’action exacts, revenir en première page et vérifier chaque événement restant." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Filtrage par action : un type d’événement précis réduit le fil d’audit sans modifier ses enregistrements. <a href="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Libellés d’action disponibles

Si **Catégorie** reste sur **Toutes les catégories**, le navigateur propose ces actions :

- Fichiers : **Fichier importé**, **Version importée**, **Fichier téléchargé**, **Fichier supprimé**, **Supprimé définitivement**, **Fichier restauré**, **Fichier renommé**, **Fichier déplacé**, **Fichier copié**, **Fichier verrouillé** et **Fichier masqué**.
- Dossiers : **Dossier créé**, **Dossier renommé**, **Dossier déplacé** et **Dossier supprimé**.
- Partage : **Fichier partagé par lien**, **Fichier partagé (e-mail)**, **Dossier partagé**, **Lien révoqué**, **Demande de fichiers créée**, **Envoi via demande** et **Demande révoquée**.
- Membres : **Membre invité**, **Arrivée d’un membre**, **Membre retiré**, **Départ d’un membre**, **Invitation révoquée**, **Propriété transférée**, **Rôle du membre modifié** et **Droits du dossier modifiés**.
- Espace de travail : **Espace de travail créé**, **Espace de travail mis à jour**, **Paramètres modifiés**, **Rôle mis à jour** et **Rôle supprimé**.
- Commentaires : **Commentaire ajouté** et **Commentaire supprimé**.

Le fil peut afficher d’autres codes d’événement lisibles dans les lignes mais absents des filtres. Le catalogue commun comprend par exemple synchronisation, groupes, profil, forfait, coupons et favoris. Ces lignes restent visibles sous **Toutes les actions**, sans pouvoir être ciblées par ce menu tant que leurs codes ne sont pas proposés comme filtres.

La page web exige **Voir le journal d’activité** et refuse les membres limités à un dossier. Le filtre d’action n’exige pas de forfait payant distinct. L’application de bureau affiche actuellement des pages de 50 lignes sans menus **Catégorie**, **Membre** ni **Action**. Suivez donc ces étapes dans l’application web.

## Étapes

1. Choisissez l’espace voulu, ouvrez la recherche en haut et saisissez `Activity`.
2. Choisissez la page **Activité** et vérifiez que **Journal d’activité** apparaît.
3. Si peu d’actions sont proposées, vérifiez d’abord **Catégorie**. Les catégories choisies restreignent volontairement les noms d’action disponibles.
4. Ouvrez **Action**, initialement intitulé **Toutes les actions**.
5. Dans **Action**, cochez chaque opération à inclure. Le menu reste ouvert pour en choisir plusieurs à la fois.
6. Fermez le menu et vérifiez le total marqué **(après filtrage)**. Modifier **Action** recharge immédiatement le fil et revient à la **Page 1**.
7. Ajoutez au besoin **Catégorie** ou **Membre**. Les actions choisies sont des alternatives ; les autres menus imposent des conditions simultanées.

Modifier **Catégorie** après l’étape 5 décoche les actions. Une action masquée par les nouvelles catégories ne peut ainsi rester une contrainte invisible.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Journal d’activité web : menu Action près de Catégorie et Membre, au-dessus des événements d’audit de l’espace, du plus récent au plus ancien." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Le filtre d’action exacte utilise des cases à cocher, indique le libellé choisi ou le nombre d’actions sélectionnées et actualise automatiquement la page de 30 éléments. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Chaque ligne a un type d’action coché et satisfait les conditions actives de **Catégorie** ou **Membre**. Un choix remplace **Toutes les actions** par son libellé ; plusieurs affichent leur nombre. Plus de 30 résultats créent des pages numérotées. Le total couvre toutes les pages, pas seulement les lignes visibles.

## Dépanner la sélection

**Seules certaines actions apparaissent.** Décochez les choix dans **Catégorie**, puis rouvrez **Action**. Sans catégorie choisie, le menu rétablit tous les types d’action actuellement au catalogue.

**Un événement connu manque.** Choisissez **Réinitialiser**, vérifiez sa présence dans le fil complet, du plus récent au plus ancien, puis sélectionnez son action exacte. Les opérations proches ont des valeurs distinctes, comme **Fichier supprimé** et **Supprimé définitivement**.

**La page indique Aucune activité trouvée.** Aucun événement ne satisfait tous les filtres. Assouplissez le filtre **Membre** ou **Catégorie** avant de conclure qu’un événement d’audit manque.

**L’écran affiche Impossible de charger le journal d’activité.** Utilisez **Réessayer**. Si le détail indique **You don't have permission to view the activity log**, un propriétaire ou administrateur doit modifier le rôle : réessayer ne donne pas accès.

## Guides associés

- [Interpréter les entrées d’audit de l’espace de travail](/workspaces/activity)
- [Examiner les rôles personnalisés et intégrés](/workspaces/roles)
- [Grouper les événements par catégorie](/workspaces/activity-filter-category)
- [Ouvrir et parcourir l’activité](/workspaces/activity-open-log)

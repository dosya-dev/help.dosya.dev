---
{
  "articleId": "hc-activity-open-log",
  "locale": "fr",
  "revision": 1,
  "title": "Ouvrir le journal d’activité de l’espace de travail",
  "summary": "Ouvrez le journal d’activité web, vérifiez l’accès et l’ordre des événements, puis consultez le total, la pagination, les détails et les limites de confidentialité sans risque.",
  "category": "workspaces",
  "articleSlug": "activity-open-log",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification le 14/10/2026 de la navigation web locale, du rendu d’activité, des réponses API, de la pagination, des droits et des tests de visibilité dans apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts et apps/api/src/pages/api/activity.*.unit.test.ts. Aucune vérification en production.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-category",
    "hc-activity-filter-member"
  ],
  "keywords": [
    "ouvrir le journal d’audit de l’espace de travail",
    "historique d’activité dosya",
    "chronologie des événements de l’espace de travail",
    "droits du journal d’audit"
  ],
  "sourceRevision": 5,
  "sourceHash": "c8dc379e5f3039ceb79a56e809c043593bd24ed89b8e2a359a9e443df0d9b7bb"
}
---
Le **Journal d’activité** dans le navigateur est le fil d’audit de tout l’espace de travail. Il indique qui a fait une opération prise en charge, quelle action est enregistrée, quelle ressource accessible est concernée et quand. Ouvrir ou filtrer la page ne modifie ni l’événement ni la ressource.

<figure class="help-screenshot"><a href="/screenshots/activity-open-log-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-open-log-help-workflow-2026-10-14.webp" alt="Schéma en quatre étapes : ouvrir le journal d’activité web dosya, confirmer le total et lire les enregistrements autorisés les plus récents." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Parcours depuis l’espace actif vers un fil vérifié, du plus récent au plus ancien, avec total et position de page. <a href="/screenshots/activity-open-log-help-workflow-2026-10-14.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Règles d’accès et de plateforme

- Le rôle de l’espace choisi doit accorder **Voir le journal d’activité**. Les rôles intégrés de propriétaire et d’administrateur l’ont. Un rôle personnalisé dépend de ses clés configurées.
- Un membre limité à un dossier ne peut utiliser le journal complet : la route ne peut réduire sans risque le journal d’audit de tout l’espace à une sous-arborescence.
- L’activité ne dépend pas du forfait. Appartenance, périmètre de dossiers et droits du rôle déterminent l’accès.
- Le navigateur affiche 30 événements par page. L’écran de bureau en affiche 50, dans une interface différente sans filtres. Le mobile a son propre écran d’activité et panneau de filtres.
- Le droit distinct **Voir les membres de l’équipe** contrôle l’envoi de la liste actuelle des membres au navigateur pour le filtre de membre. Il ne contrôle pas le fil d’événements.

## Étapes

1. Connectez-vous à l’application web et choisissez l’espace de travail à examiner.
2. Sur **Tableau de bord**, trouvez la carte **Activité** et sélectionnez **Tout**. Si elle n’est pas visible, placez le curseur dans **Rechercher des fichiers, paramètres, intégrations ou de l’aide**, saisissez `Activity` et choisissez le résultat **Activité** correspondant.
3. Vérifiez le titre **Journal d’activité**. En dessous, dosya affiche `N activity` pour un événement ou `N activities` pour tout autre total.
4. Attendez que **Chargement…** devienne un total d’activité. La première ligne a l’horodatage le plus récent : le service trie par date d’enregistrement décroissante.
5. Utilisez les flèches au-delà de 30 événements. Le centre indique **Page X sur Y**. La flèche précédente est désactivée en page 1, la suivante sur la dernière page.
6. Sélectionnez une ligne pour développer **Date** et les autres détails disponibles. Si elle a le focus clavier, Entrée ou Espace produit le même basculement.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Journal d’activité web dosya : total d’événements, trois filtres, lignes d’audit et boutons de page précédente ou suivante." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La page d’audit de l’espace de travail chargée indique l’auteur, l’action, la ressource si visible, l’heure relative, les badges d’état et la pagination. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Ce qu’une ligne peut afficher

La ligne repliée contient l’auteur, une description lisible de l’action, le nom de la ressource accessible et l’heure relative. Selon l’événement, les badges ajoutent **failure** ou **denied**, une identité représentée, une source hors web, l’ancien et le nouveau nom, une adresse e-mail, un nombre de fichiers ou une valeur `via`.

Les détails développés peuvent afficher :

- **Date**, avec date/heure locales et temps écoulé ;
- **Lieu**, avec IP source et ville ou pays approximatifs si enregistrés ;
- **Appareil**, déduit de l’agent utilisateur pour en retenir le navigateur et le système ;
- **Client**, **Résultat** et le motif disponible ;
- **Ressource**, avec éventuellement un lien vers une page accessible au lecteur ; et
- **Session**, si l’événement contient un identifiant de session.

La réponse est filtrée pour la confidentialité avant d’arriver à la page. Propriétaires et administrateurs peuvent recevoir les champs d’investigation de chaque ligne visible. Un membre ayant un rôle intégré ou personnalisé non privilégié les reçoit pour ses propres actions, mais IP, appareil, lieu, session et ID de requête des autres membres sont retirés. Les noms des fichiers ou dossiers inaccessibles au lecteur sont aussi retirés ; l’événement reste.

Le panneau web actuel n’affiche pas de champ **Request ID**, même si un client autorisé reçoit cet identifiant. Conservez les champs visibles pour signaler un événement.

Les nouveaux événements n’arrivent pas en direct dans une liste ouverte. Rechargez la page, modifiez un filtre ou changez de page pour redemander le fil avant de conclure qu’une opération récente n’a pas été enregistrée.

## Résultat attendu

Les événements d’audit autorisés de l’espace actuel apparaissent du plus récent au plus ancien. Le total compte toutes les lignes correspondantes et la position indique la tranche de 30 lignes affichée. Développer une ligne n’ajoute que les détails autorisés pour le membre connecté et la ressource.

## Rétablir l’accès à un journal indisponible

**La page indique Vous n’avez pas accès à cette page.** Le client a déjà chargé les droits et n’a pas trouvé le droit **Voir le journal d’activité**. Demandez au propriétaire ou à un administrateur de l’espace de modifier le rôle.

**La carte indique Impossible de charger le journal d’activité.** Lisez le détail, corrigez le problème de connexion ou d’accès et choisissez **Réessayer**. Un refus API peut inclure **You don't have permission to view the activity log** ou **Not a member**.

**La page chargée indique Aucune activité trouvée.** Aucun événement de l’espace ne correspond. Si des filtres sont actifs, elle indique aussi **Essayez de modifier vos filtres**. Sélectionnez **Réinitialiser** avant de conclure que le journal est vide.

**Un nom de ressource ou un champ d’investigation manque.** Cela peut être la limite d’accès prévue, pas une absence de données d’audit. Utilisez l’action et l’horodatage visibles et demandez à un propriétaire ou administrateur autorisé d’examiner le contexte restreint.

## Guides associés

- [Lire les détails d’activité développés](/workspaces/activity)
- [Vérifier le droit Voir le journal d’activité](/workspaces/roles)
- [Choisir les catégories d’activité](/workspaces/activity-filter-category)
- [Relier les actions aux membres de l’espace](/workspaces/activity-filter-member)

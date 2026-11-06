---
{
  "articleId": "hc-share-analytics-export",
  "locale": "fr",
  "revision": 1,
  "title": "Consigner les statistiques de partage en sécurité",
  "summary": "Comprenez l’absence d’export statistique par lien, le contenu des 25 lignes visibles du journal et les preuves à consigner sans risque.",
  "category": "sharing",
  "articleSlug": "export-analytics",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Vérification dans les sources locales de l’interface, de l’API, du contrat du dépôt et de l’export de compte : apps/web/src/pages/share-analytics.tsx ; apps/api/src/pages/api/shares/[id]/analytics.ts ; apps/api/src/lib/repo/repo-d1/shares.ts ; apps/api/src/lib/repo/contract/shares.contract.unit.test.ts ; apps/api/src/lib/account/export/report.ts. Aucun export tenté en production. Vérification ciblée le 2026-10-23 dans apps/web/src/pages/share-analytics.tsx et apps/api/src/pages/api/shares/[id]/analytics.ts : aucune action d’export par lien. Le titre décrit désormais le relevé manuel ou la capture des preuves visibles limitées. Consignes et date de revue complète initiale conservées. Aucun export tenté en production.",
  "related": [
    "hc-share-analytics",
    "hc-workspace-activity"
  ],
  "keywords": [
    "export des statistiques",
    "rapport CSV du partage",
    "rapport d’activité de téléchargement",
    "partage de fichiers"
  ],
  "sourceRevision": 7,
  "sourceHash": "735ea521b635dacef221f675e0146dac2fd65e07720dfe027c7bf51be68b876e"
}
---
dosya ne propose actuellement ni CSV, ni feuille de calcul, ni téléchargement des statistiques d’un lien. La page sert à l’examen, avec seulement les 25 derniers événements. Ne présentez pas une capture ou un tableau copié comme un export complet.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/export-analytics-workflow-map-2026-10-14.webp" alt="Processus de collecte : Partagé, lien choisi, période et filtres, limite de 25 lignes et notes maîtrisées." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Examinez le lien dans le navigateur et ne consignez que les preuves limitées réellement affichées. Aucun contrôle d’export par lien n’existe. <a class="workflow-map-full" href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Dans l’application web, ouvrez **Partagé → Par moi**. Repérez le lien par nom, région, expiration et statut. **Vues** affiche aussi les téléchargements cumulés. Notez ces chiffres si nécessaire : le détail statistique ne reprend aucun des deux compteurs.
2. Vérifiez URL et en-tête avant tout relevé. La page identifie fichier ou dossier, auteur, date de création et statut **Active**, **Expire bientôt**, **Expiré** ou **Révoqué**. Un lot porte le nom de son premier fichier. Gardez l’identifiant du lien si plusieurs lots se ressemblent.
3. Choisissez **7 j**, **30 j** ou **90 j** au-dessus de **Accès au fil du temps**. Seul le graphique quotidien de **Premières ouvertures** et **Téléchargements** change. Audience, visiteurs, liste des destinataires et total du journal ne se limitent pas à la période. Les compteurs cumulés restent sur la ligne **Partagé**.
4. Dans **Journal d’accès**, choisissez **Tout**, **Ouvertures** ou **Téléchargements**. Le navigateur filtre les 25 lignes reçues, récentes en premier, sans demander tous les événements correspondants. **Événements affichés : X sur Y** distingue lignes visibles et total historique.
5. Pour une revue, notez l’identifiant, le statut, la période du graphique, les compteurs de liste relevés avant ouverture, l’indication **Événements affichés : X sur Y**, ainsi que les seuls champs utiles visibles. Une ligne contient **Date**, **Événement**, une valeur **Visiteur** opaque à huit caractères ou `unknown`, un pays à deux lettres ou un repère d’absence et les informations **Appareil** déduites.
6. Qualifiez le relevé d’observation partielle du navigateur si `Y` dépasse 25. Les pays proviennent aussi des lignes chargées. La répartition appareils/navigateurs peut couvrir les 5 000 premiers visiteurs distincts et affiche **Comptage sur les 5 000 premiers visiteurs.** si ce plafond intervient.
7. **Note sur les preuves :** conservez les captures manuelles dans le système privé approuvé de l’organisation et retirez les copies temporaires après la période de revue. Identifiants de visiteurs, adresses e-mail et horodatages sont des données opérationnelles, même si aucune IP brute n’est exposée ici.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Statistiques d’un partage, source de preuves limitée au navigateur et non rapport complet téléchargeable." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La vue permet une revue à un instant donné. Son tableau des 25 derniers accès ne constitue pas un historique complet. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Agrandir la capture</a>.</figcaption></figure>

## L’export du compte est distinct

L’archive de données du compte contient `sharing.csv` pour les liens de partage et demandes de fichiers, et `activity.csv` pour l’audit de l’espace de travail. Elle n’inclut pas les lignes `share_views` du journal d’accès par lien. La générer ne remplace donc pas l’export statistique absent.

Même les liens à destinataires désignés ne donnent pas d’identité pour chaque ouverture ou téléchargement. La liste prouve quelles adresses ont validé un code unique. Le tableau reste anonyme, car la ligne stockée n’a pas de colonne destinataire.

## Si la page est indisponible

**Ce lien de partage est indisponible** peut signifier que l’enregistrement ou sa ressource a disparu, que la cible est masquée, hors de votre périmètre de dossiers ou interdite à votre rôle. Le propriétaire du lien peut utiliser **view_own_shares** ; **view_all_shares** est requis pour celui d’un collègue. Les refus API incluent **You don't have permission to view share links** et **You don't have permission to view this share link**.

## Résultat attendu

Le relecteur dispose d’une observation limitée et clairement désignée du lien, sans faux « export ». La page ne génère aucun fichier, ne contacte aucun destinataire et ne modifie aucun paramètre.

## Guides associés

- [Consulter les statistiques d’un lien de partage](/sharing/analytics)
- [Examiner un événement d’accès](/sharing/share-access-event)
- [Examiner les téléchargements](/sharing/share-review-download-events)
- [Consulter l’activité de l’espace de travail](/workspaces/activity)
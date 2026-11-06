---
{
  "articleId": "hc-api-usage-analytics",
  "locale": "fr",
  "revision": 1,
  "title": "Consulter les statistiques d’utilisation de l’API dosya",
  "summary": "Filtrez les statistiques API du compte par clé et période, consultez les totaux de requêtes et d’erreurs et parcourez les journaux REST et S3 par pages de 50 lignes.",
  "category": "developers",
  "articleSlug": "api-usage-analytics",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Vérification locale le 15/10/2026 à partir de apps/web/src/pages/api-analytics.tsx, apps/api/src/pages/api/me/api-analytics/series.ts, apps/api/src/pages/api/me/api-analytics/logs.ts et apps/api/src/lib/api-analytics.ts. Les statistiques de production n’ont pas été ouvertes.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "statistiques d’utilisation de l’API",
    "opérations développeur",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "339b2dfc32758b730c5c8875a7410c25cfb5a295e33b5d8beeb4e2081eca1898"
}
---
Les statistiques API concernent le compte entier, sans se limiter à l’espace de travail actif. Ouvrez **Statistiques** depuis une carte de clé API dans **Profil**, puis choisissez toutes les clés du compte ou une seule.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" alt="Quatre volets du processus : ouvrir les statistiques API, choisir une clé du compte, sélectionner la période et les totaux, puis parcourir les requêtes récentes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le schéma montre l’ouverture de **Statistiques API**, le choix d’une clé du compte, de la période et des totaux, puis le parcours des requêtes récentes. <a class="workflow-map-full" href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- Connectez-vous dans le navigateur. Cette page utilise la session web, pas une clé API dans la requête.
- Attendez une à deux minutes pour voir l’activité récente.
- Choisissez la période d’enquête : tranches d’une heure sur 24 heures, de six heures sur 7 jours et d’un jour sur 30 jours.

## Étapes

1. Ouvrez **Profil**, trouvez la carte de la clé API concernée et sélectionnez **Statistiques**. L’adresse de la page inclut `?key=` pour une seule clé.
2. Choisissez **Toutes les clés** pour tout le compte ou une seule clé lui appartenant. Changer d’espace de travail ne modifie pas ce filtre, limité aux clés du compte.
3. Choisissez **24 h**, **7 jours** ou **30 jours**, puis lisez **Appels** et **Erreurs**. Le total d’erreurs compte les réponses d’état 400 ou supérieur.
4. Examinez **Évolution du nombre d’appels** avec la taille de tranche de cette période. Comparez un pic à l’heure de déploiement avant de l’attribuer à une route.
5. Consultez **Appels récents**. Les lignes montrent **Heure**, **Clé** facultative, **Action**, **Client** (source), **Statut**, **Adresse IP**, **Pays** et **Client**. Ne copiez pas les détails IP dans des demandes d’assistance publiques.
6. Utilisez **En charger plus** pour charger 50 autres lignes. Conservez la clé, la période, les horodatages, les états et les actions comme relevé d’enquête.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Vue développeur dosya : accès à l’API et aux SDK pour consulter les statistiques d’utilisation de l’API dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vue développeur donne accès à l’API et aux SDK cités dans « Consulter les statistiques d’utilisation de l’API dosya ». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Les totaux, séries temporelles et lignes de requêtes paginées suivent le filtre de clés du compte et la période choisis. Un appel récent peut apparaître après le délai habituel de collecte d’une à deux minutes.

## Dépannage

**La page indique `Analytics temporarily unavailable`.** La requête sous-jacente a renvoyé 502. Réessayez plus tard sans remplacer une clé qui fonctionne.

**Une requête manque.** Attendez deux minutes, confirmez que la clé choisie appartient au compte, élargissez la période et chargez plus de lignes.

**Les chiffres diffèrent de ceux d’un espace de travail.** Le tableau de bord suit les clés du compte dans tous les espaces. Filtrez sur la clé utilisée par cet espace de travail.

## Guides associés

- [Démarrage rapide de l’API REST](/developers/rest-api-quickstart)
- [Examiner les envois de webhooks](/developers/webhook-deliveries)

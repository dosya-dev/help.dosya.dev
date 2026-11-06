---
{
  "articleId": "hc-share-export-analytics-details",
  "locale": "fr",
  "revision": 1,
  "title": "Capturer les statistiques de partage pour examen",
  "summary": "Examinez les statistiques sur 7, 30 ou 90 jours et capturez les 25 événements visibles, en tenant compte de l’absence d’export CSV sur le web.",
  "category": "sharing",
  "articleSlug": "share-export-analytics-details",
  "status": "published",
  "lastReviewed": "2026-11-01",
  "verification": "Comportement vérifié dans les sources locales le 2026-10-14 ; déploiement en production non vérifié. Sources : apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts. Vérification ciblée le 2026-10-23 dans apps/web/src/pages/share-analytics.tsx et apps/api/src/pages/api/shares/[id]/analytics.ts : aucune action d’export par lien. Le titre décrit désormais le relevé manuel ou la capture des preuves visibles limitées. Consignes et date de revue complète initiale conservées. Aucun export tenté en production.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "export des détails statistiques du partage",
    "détails des statistiques de partage",
    "aide dosya",
    "partage de fichiers"
  ],
  "sourceRevision": 6,
  "sourceHash": "a2468fb54251226414d4c38c970ad372681c6d146e0910154cc77a4ff37928b0"
}
---
La page web actuelle n’a aucune commande CSV ou d’export. Consultez la période, les compteurs, les visiteurs, les destinataires et les 25 derniers événements, puis conservez ces preuves visibles.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" alt="Quatre étapes : ouvrir les statistiques du lien exact, filtrer les 25 derniers événements, relever les colonnes et capturer la page sans export CSV." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conservez les statistiques avec la période, la limite de lignes chargées et la signification de la valeur Inconnu pour le pays, car le client web n’a aucune action d’export. <a class="workflow-map-full" href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp">Agrandir la capture</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Partagé** → **Par moi**, sélectionnez le lien et vérifiez son URL exacte et son statut.
2. Choisissez **7 j**, **30 j** ou **90 j**. Le graphique donne premières ouvertures et téléchargements par jour. Une IP hachée déjà vue n’ajoute pas une première ouverture.
3. Utilisez **Tout**, **Ouvertures** ou **Téléchargements** au-dessus du journal. Ce filtre n’agit que sur les lignes chargées. La page demande les 25 derniers événements et affiche **Événements affichés : N sur total**.
4. Relevez les colonnes **Date**, **Événement**, **Visiteur**, **Pays** et **Appareil**. L’identifiant du visiteur est un fragment de huit caractères d’un hachage IP à sens unique. Le pays **Inconnu** couvre les localisations absentes en périphérie et les lignes antérieures à leur collecte.
5. Si un document pour l’examen est nécessaire, utilisez l’impression ou la capture d’écran du navigateur. Le client web actuel n’a aucune action **Export**, CSV ou de téléchargement des statistiques.
6. Ajoutez période, heure de capture, nombre de lignes chargées et total d’événements à vos notes. Ne présentez pas les pays visibles comme couvrant plus que les 25 événements chargés.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Vue d’activité du partage avec ouvertures et téléchargements utilisés pour la capture destinée à l’examen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Capturez la vue d’activité avec la période et la ligne **Événements affichés : N sur total**, car le client web n’a pas de bouton d’export. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Agrandir la capture</a>.</figcaption></figure>

## Résultat attendu

Vous avez une capture au périmètre clair des statistiques réellement affichées par l’application web, avec période et limite de lignes, sans prétendre à un export inexistant.

**La répartition des appareils et navigateurs utilise au plus 5 000 visiteurs distincts et signale la troncature.**
**Les événements d’un lien restreint ne sont pas attribuables à un destinataire précis.**

## Guides associés

- [Consulter les statistiques de partage](/sharing/analytics)
- [Consulter l’activité du lien](/sharing/link-activity)
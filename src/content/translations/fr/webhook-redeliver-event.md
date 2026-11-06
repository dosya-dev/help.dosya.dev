---
{
  "articleId": "hc-webhook-redeliver-event",
  "locale": "fr",
  "revision": 1,
  "title": "Renvoyer un événement de webhook en échec",
  "summary": "Planifiez un nouvel envoi pour un événement de webhook conservé, distinguez le nouvel ID d’envoi de l’ID d’événement inchangé, puis vérifiez le résultat côté récepteur.",
  "category": "developers",
  "articleSlug": "webhook-redeliver-event",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts. Le renvoi d’un événement de webhook en échec n’a pas été exécuté en production. Cette révision attend sa publication.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "renvoyer un événement de webhook",
    "gestion des points de terminaison webhook",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "4928fb85a9322b276ba9f50063f1aae54a3022025aa1d1d060ba745c8d3d96f3"
}
---
Le renvoi manuel crée une nouvelle trace de tentative pour l’événement stocké. Il copie ses données et son ID à l’identique, attribue un nouvel ID d’envoi et démarre un nouveau cycle normal de reprises.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" alt="Quatre panneaux : choix d’un envoi en échec, mise en file avec Renvoyer, distinction entre l’ID d’événement conservé et le nouvel ID d’envoi, puis vérification de la nouvelle ligne." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux : choix d’un envoi en échec, mise en file avec Renvoyer, distinction entre l’ID d’événement conservé et le nouvel ID d’envoi, puis vérification de la nouvelle ligne. <a class="workflow-map-full" href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-redeliver-event-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Réparez le récepteur et vérifiez l’idempotence par ID d’événement avant tout rejeu. Un renvoi manuel peut répéter un effet en aval si la déduplication repose seulement sur l’ID d’envoi.
2. Ouvrez **Intégrations → Webhooks**, choisissez le point de terminaison et dépliez **Envois**. Repérez la ligne **En erreur** voulue par le type d’événement, l’heure de création, la réponse ou l’erreur et le nombre de tentatives.
3. Vérifiez si l’événement a déjà modifié l’état en aval malgré l’échec de son accusé de réception. Si oui, gardez cet état et laissez la trace d’idempotence absorber le rejeu.
4. Sélectionnez **Renvoyer** sur cette ligne. L’interface le propose pour tout état : ne rejouez pas une ligne **Réussite** sauf si un second envoi volontaire est sûr.
5. Interprétez **Renvoi en attente — Une nouvelle tentative d’envoi a été programmée.** comme une confirmation de planification. La route crée un nouvel envoi `whd_…` à zéro tentative, en gardant l’ID `evt_…` et le corps d’origine.
6. Actualisez la page 1 de **Envois récents** et examinez la nouvelle ligne jusqu’au statut **Réussite** ou à une reprise planifiée. Rapprochez son nouvel ID d’envoi des traces du récepteur et vérifiez que l’ID d’événement n’a produit aucun effet en double.

Chaque renvoi manuel peut faire l’objet de six tentatives selon l’espacement standard. dosya limite l’action à 20 requêtes par utilisateur en cinq minutes pour que ce point de terminaison ne soit pas la source d’un flot de requêtes sortantes.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour renvoyer un événement de webhook en échec : présentation de l’API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour renvoyer un événement de webhook en échec : présentation de l’API REST dosya avec les liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Un nouvel enregistrement d’envoi porte l’événement d’origine jusqu’au récepteur réparé. L’ID d’envoi change pour le suivi, l’ID d’événement reste stable pour l’idempotence et le résultat en aval n’existe qu’une fois.

**Impossible de renvoyer l’événement** signifie qu’aucune confirmation fiable de rejeu n’a été renvoyée. Rechargez la liste avant de recliquer pour qu’une requête retardée ne mette pas en file un doublon inutile.

**La nouvelle ligne reste En attente.** Lisez **Prochaine tentative** : après une réponse hors 2xx ou un délai de dix secondes dépassé, l’envoi suit le calendrier habituel, sans réussite immédiate.

## Guides associés

- [Créer un webhook](/developers/webhook-create)
- [Examiner les envois](/developers/webhook-deliveries)

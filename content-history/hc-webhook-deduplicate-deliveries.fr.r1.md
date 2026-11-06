---
{
  "articleId": "hc-webhook-deduplicate-deliveries",
  "locale": "fr",
  "revision": 1,
  "title": "Dédupliquer les envois de webhook",
  "summary": "Utilisez l’ID d’événement dosya comme clé d’idempotence dans une transaction pour que les reprises automatiques et les renvois manuels ne répètent pas les effets en aval.",
  "category": "developers",
  "articleSlug": "webhook-deduplicate-deliveries",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/api/src/lib/webhooks/deliver.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/emit.ts, apps/web/src/pages/integrations/webhooks.tsx. La déduplication des envois de webhook n’a pas été testée en production. Cette révision attend sa publication.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "dédupliquer les envois de webhook",
    "fiabilité du récepteur de webhook",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "e07eb19ec2efe5a15b4d9219b916e9bce21bd3d9961b8c042ccda8b485a9d1fe"
}
---
Utilisez l’ID d’événement pour l’idempotence métier. Les reprises automatiques réutilisent les deux ID. Le renvoi manuel crée volontairement un nouvel ID d’envoi, en gardant le même ID d’événement et la charge utile exacte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" alt="Quatre panneaux : lecture des ID d’événement et d’envoi, réservation transactionnelle de l’ID d’événement, omission d’un événement répété et suivi séparé de chaque tentative d’envoi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux : lecture des ID d’événement et d’envoi, réservation transactionnelle de l’ID d’événement, omission d’un événement répété et suivi séparé de chaque tentative d’envoi. <a class="workflow-map-full" href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-deduplicate-deliveries-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Vérifiez `X-Dosya-Signature` sur le corps brut, puis lisez `X-Dosya-Event-Id` et vérifiez sa correspondance avec `id` à la racine du corps. Traitez une valeur absente ou contradictoire comme une entrée mal formée.
2. Ouvrez une transaction de base de données et insérez l’ID d’événement dans une table avec contrainte d’unicité. Stockez le type d’événement, le premier ID d’envoi, l’heure de réception et l’état du traitement sans exposer la charge utile dans les journaux ordinaires.
3. Si l’insertion crée un conflit, renvoyez un 2xx après avoir confirmé la validation de l’enregistrement existant. Ne répétez pas la modification en aval au seul motif que `X-Dosya-Delivery-Id` diffère.
4. Si l’insertion réussit, appliquez le changement d’état et validez l’enregistrement d’idempotence dans la même transaction ou le même processus atomique. Cette méthode supprime le risque de doublon dû à un arrêt entre l’effet et sa trace d’exécution.
5. Conservez chaque ID d’envoi dans un journal de tentatives pour le diagnostic. La reprise automatique garde l’ID d’envoi initial. **Renvoyer** crée une nouvelle valeur `whd_…`, mais copie l’ID d’événement `evt_…` initial.
6. Provoquez un échec du récepteur, laissez une reprise se faire, puis utilisez **Renvoyer** sur cette ligne. Vérifiez que chaque requête reste traçable et que la table métier change exactement une fois pour l’ID d’événement commun.

Les ID d’événement dosya sont générés une fois par événement émis. Un événement peut atteindre plusieurs points abonnés. La déduplication par événement protège donc aussi un récepteur inscrit plusieurs fois par erreur.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour dédupliquer les envois de webhook : présentation de l’API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour dédupliquer les envois de webhook : présentation de l’API REST dosya avec les liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le premier événement vérifié valide un effet unique en aval. Les tentatives automatiques et le renvoi mis en attente manuellement reçoivent un accusé de réception 2xx sans répéter cet effet. Les ID d’envoi restent disponibles pour le suivi opérationnel.

**Des doublons persistent.** Vérifiez que la réservation unique de l’ID d’événement et la mutation métier partagent une transaction. Une écriture séparée « traité » effectuée plus tard peut échouer après la mutation.

**Un renvoi manuel a été ignoré de façon inattendue.** C’est normal pour un événement déjà terminé. Créez une nouvelle commande métier si l’opérateur veut réellement un second effet.

## Guides associés

- [Vérifier les signatures webhook](/developers/webhook-signatures)
- [Examiner les envois](/developers/webhook-deliveries)

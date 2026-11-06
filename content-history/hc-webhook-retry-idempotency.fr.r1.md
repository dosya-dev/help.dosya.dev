---
{
  "articleId": "hc-webhook-retry-idempotency",
  "locale": "fr",
  "revision": 1,
  "title": "Relancer les envois de webhook sans risque",
  "summary": "Utilisez l’ID d’événement pour garantir l’idempotence dans une transaction : les six tentatives de dosya ne doivent modifier l’état en aval qu’une seule fois.",
  "category": "developers",
  "articleSlug": "webhook-retry-idempotency",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/health.ts. La relance sans risque des envois de webhook n’a pas été exécutée en production. Cette révision attend sa publication.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "reprise et idempotence webhook",
    "opérations pour développeurs",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "3858bd66015c64ab553cf58ef56cde34bd9bd2e41c841e013b099279e8a3e588"
}
---
Les reprises sont normales : le récepteur doit pouvoir traiter plusieurs fois un événement sans risque. Chez dosya, l’identifiant métier stable est l’ID d’événement. L’ID d’envoi désigne un enregistrement de tentative et peut changer lors d’une relance manuelle.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" alt="Quatre panneaux : réservation transactionnelle de l’ID d’événement, effet unique en aval, accusé de réception après validation et gestion des six tentatives de dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux : réservation transactionnelle de l’ID d’événement, effet unique en aval, accusé de réception après validation et gestion des six tentatives de dosya. <a class="workflow-map-full" href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-retry-idempotency-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Vérifiez `X-Dosya-Signature` sur le corps brut et exigez que `X-Dosya-Event-Id` corresponde au champ `id` du corps avant d’ouvrir la transaction métier.
2. Insérez l’ID d’événement dans une table d’idempotence avec contrainte d’unicité, dans la même transaction que la mutation en aval. Stockez l’état du traitement et une référence sûre au résultat pour la récupération.
3. En cas de conflit de clé unique, lisez le résultat validé et renvoyez 2xx sans répéter la mutation. N’utilisez pas `X-Dosya-Delivery-Id` comme seule clé : **Renvoyer** en attribue une nouvelle.
4. Validez durablement le travail avant d’accuser réception. Un arrêt du récepteur avant validation entraîne une reprise sans risque. Valider séparément l’effet et sa trace d’exécution crée une période où la tentative suivante peut créer un doublon dans l’état.
5. Testez une fois le scénario d’échec. dosya effectue une tentative initiale puis, si l’échec persiste, en prévoit cinq autres après 30 secondes, 2 minutes, 10 minutes, 1 heure et 6 heures. Le traitement effectif peut avoir lieu après chaque échéance.
6. Laissez la reprise réussir et examinez **Envois**. Vérifiez le résultat métier unique, l’ID d’événement commun, le nombre de tentatives et **Réussite** sans prochaine reprise.

Tout 2xx arrête les reprises. Une réponse non-2xx, une erreur réseau, une redirection interdite ou un délai de dix secondes dépassé augmente le compteur d’échecs consécutifs du point. Après 15 échecs de ce type, il est désactivé automatiquement.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour relancer les envois de webhook sans risque : présentation de l’API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour relancer les envois de webhook sans risque : présentation de l’API REST dosya avec les liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Les requêtes répétées pour un même événement créent le seul résultat attendu en aval ou renvoient son résultat validé. Les tentatives d’envoi restent observables sans devenir des actions métier supplémentaires.

**L’effet s’est produit deux fois.** Réunissez la réservation d’idempotence et la mutation dans une opération atomique. Corrigez ensuite les doublons existants avant de relancer l’événement.

**Un événement provoque un échec à chaque reprise.** Placez durablement sa charge utile vérifiée en quarantaine et choisissez une politique d’accusé de réception. Renvoyer un échec consomme les six tentatives prévues et contribue à la désactivation automatique.

## Guides associés

- [Démarrer avec l’API REST](/developers/rest-api-quickstart)
- [Examiner les envois de webhook](/developers/webhook-deliveries)

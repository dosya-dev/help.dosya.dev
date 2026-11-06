---
{
  "articleId": "hc-webhook-acknowledge-promptly",
  "locale": "fr",
  "revision": 1,
  "title": "Accuser rapidement réception d’un envoi de webhook",
  "summary": "Vérifiez la signature du webhook dosya sur le corps brut, stockez durablement l’événement et renvoyez une réponse 2xx avant l’expiration du délai d’envoi de dix secondes.",
  "category": "developers",
  "articleSlug": "webhook-acknowledge-promptly",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/api/src/lib/webhooks/sign.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/deliver.unit.test.ts, apps/api/src/lib/webhooks/retry.ts, apps/cron/src/index.ts, apps/help/src/content/articles/webhook-signature.md, apps/help/src/content/articles/webhook-create.md, apps/web/src/pages/integrations/webhooks.tsx. L’accusé de réception rapide d’un envoi de webhook n’a pas été testé en production. Cette révision attend sa publication.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "accusé de réception rapide webhook",
    "fiabilité du récepteur de webhook",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "01184590b80c5b7b8174fa2243e09f34225ce42089dab600d3a5378beeff2d16"
}
---
dosya considère toute réponse HTTP 2xx comme une réussite. Le récepteur a dix secondes pour vérifier la requête et en accuser réception. L’enregistrement durable doit donc précéder la réponse, et le travail métier lent doit suivre.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" alt="Quatre panneaux : contrôle de l’horodatage à 300 secondes et de la signature du corps brut, validation durable, réponse 2xx en moins de dix secondes et confirmation de Success." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux : contrôle de l’horodatage à 300 secondes et de la signature du corps brut, validation durable, réponse 2xx en moins de dix secondes et confirmation de Success. <a class="workflow-map-full" href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-acknowledge-promptly-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Lisez les octets intacts de la requête et l’en-tête `X-Dosya-Signature` avant d’analyser le JSON. Séparez ses valeurs `t=<unix-seconds>,v1=<hex>` et calculez HMAC-SHA256 sur `${t}.${rawBody}` avec le secret de signature du point de terminaison.
2. Interprétez `t` comme un entier représentable sans perte et rejetez-le si son écart avec l’horloge du récepteur dépasse 300 secondes. Comparez ensuite l’empreinte calculée à `v1` en temps constant. Une signature périmée, mal formée ou incorrecte ne doit pas mettre la charge utile en file d’attente.
3. Relevez `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id` et `X-Dosya-Event-Type`, puis validez dans un stockage durable l’événement brut vérifié et sa trace d’idempotence fondée sur l’ID d’événement.
4. Renvoyez une réponse 2xx vide ou expurgée dès la validation de cette transaction. Terminez les appels API en aval, les traitements de médias, les notifications et les autres effets lents dans une unité d’exécution après l’accusé de réception.
5. Veillez à ce que la requête entière dure moins de dix secondes. Un délai dépassé, une erreur réseau, un 3xx persistant après l’unique redirection autorisée par dosya ou tout statut non-2xx est enregistré comme tentative échouée.
6. Dans **Intégrations → Webhooks**, ouvrez **Envois** et vérifiez **Réussite**, le statut de réponse et une seule tentative. dosya stocke jusqu’à 500 caractères de réponse : ne renvoyez jamais de secret ni de charge utile privée dans le corps de l’accusé de réception.

Après un premier échec, la reprise est prévue au bout de 30 secondes, puis de 2 minutes, 10 minutes, 1 heure et 6 heures. Le traitement des reprises s’exécute toutes les dix minutes : une tentative peut donc survenir après sa première échéance.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour accuser rapidement réception d’un envoi de webhook : présentation de l’API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour accuser rapidement réception d’un envoi de webhook : présentation de l’API REST dosya avec les liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Un envoi valide est accepté durablement une seule fois et reçoit un 2xx avant dix secondes. **Envois récents** affiche **Réussite**, tandis que le traitement lent se poursuit indépendamment sans provoquer de reprises.

**Les requêtes valides dépassent le délai.** Reportez le travail après la mise en file durable et vérifiez les délais du proxy ou de la plateforme. Allonger le travail côté récepteur ne change pas la limite dosya de dix secondes.

**La signature diffère.** Hachez les octets exacts reçus, espaces compris, sans sérialiser à nouveau le JSON. Vérifiez avec le secret actuel du point de terminaison.

## Guides associés

- [Vérifier les signatures webhook](/developers/webhook-signatures)
- [Examiner les envois](/developers/webhook-deliveries)

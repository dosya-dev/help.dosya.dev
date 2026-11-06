---
{
  "articleId": "hc-webhook-reenable-endpoint",
  "locale": "fr",
  "revision": 1,
  "title": "Réactiver un webhook après des échecs répétés",
  "summary": "Réparez et testez le récepteur de webhook désactivé automatiquement avant de le réactiver. Rejouez ensuite seulement les événements en échec encore nécessaires en aval.",
  "category": "developers",
  "articleSlug": "webhook-reenable-endpoint",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/api/src/pages/api/webhooks/[id]/test.ts, apps/web/src/pages/integrations/webhooks.tsx. La réactivation d’un webhook après échecs répétés n’a pas été exécutée en production. Cette révision attend sa publication.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "réactiver un point de terminaison webhook",
    "gestion des points de terminaison webhook",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c11bccfb1a0fa506879587a4c04f329b4c7d84c6844d366e145ad267337c621"
}
---
dosya désactive un webhook après 15 tentatives d’envoi consécutives en échec. Vérifiez d’abord le récepteur : la route de test peut appeler un point désactivé sans rétablir le trafic normal des événements.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" alt="Quatre panneaux : réparation du récepteur désactivé automatiquement, test pendant sa désactivation, confirmation de Réussite, puis choix de Réactiver pour les événements futurs." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux : réparation du récepteur désactivé automatiquement, test pendant sa désactivation, confirmation de Réussite, puis choix de Réactiver pour les événements futurs. <a class="workflow-map-full" href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-reenable-endpoint-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Intégrations → Webhooks** dans l’espace de travail concerné et repérez la carte **Désactivé** portant **Désactivation automatique après des échecs répétés**. Notez le nombre d’échecs et l’heure de désactivation indiqués.
2. Réparez DNS, TLS, routage, vérification des signatures, mise en file durable et réponse. L’URL doit rester publique en HTTPS et le récepteur doit répondre 2xx en dix secondes.
3. Sélectionnez **Envoyer un événement de test** pendant que le point est encore désactivé. dosya crée un exemple signé `file.uploaded` et affiche **Événement de test envoyé — Consultez le journal des envois ci-dessous pour voir le résultat.**
4. Ouvrez **Envois** et attendez le statut **Réussite** de la nouvelle ligne. La notification prouve seulement sa création : **En attente**, **En erreur**, `Error` ou une réponse hors 2xx signifient que le récepteur n’est pas prêt.
5. Sélectionnez **Réactiver**. Le serveur active le point de terminaison, remet `consecutive_failures` à zéro, retire `disabled_at` et affiche **Notification HTTP réactivée**.
6. Déclenchez un événement suivi contrôlé et vérifiez une autre **Réussite**. Examinez séparément les anciennes lignes **En erreur** : l’activation ne les ressuscite ni ne les rejoue.

Les tentatives sont comptées au niveau du point de terminaison. Les échecs de plusieurs événements peuvent donc atteindre le seuil de 15 avant qu’un seul épuise ses six tentatives. Un test réussi efface l’incident d’échec actif, mais ne réactive pas lui-même le point désactivé.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour réactiver un webhook après des échecs répétés : présentation de l’API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour réactiver un webhook après des échecs répétés : présentation de l’API REST dosya avec les liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le récepteur prouve la réussite d’une requête signée avant la reprise du trafic futur. Le point repasse au statut **Actif** et son état d’échec est effacé. Seuls les événements historiques explicitement renvoyés s’exécutent à nouveau.

**Impossible de réactiver** laisse le point désactivé. Rechargez la carte, vérifiez que le rôle possède toujours `manage_settings` et réessayez sans multiplier les tests.

**Le point se désactive à nouveau.** Examinez le dernier code de réponse ou l’erreur de transport. Cessez de le réactiver tant que la cause de l’échec du récepteur n’est pas corrigée.

## Guides associés

- [Créer un webhook](/developers/webhook-create)
- [Examiner les envois](/developers/webhook-deliveries)

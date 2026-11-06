---
{
  "articleId": "hc-webhook-recover-after-downtime",
  "locale": "fr",
  "revision": 1,
  "title": "Rétablir les envois de webhook après une panne du récepteur",
  "summary": "Rétablissez le récepteur de webhook, vérifiez-le par un test contrôlé, réactivez le point de terminaison et renvoyez manuellement les événements en échec nécessaires sans doublons.",
  "category": "developers",
  "articleSlug": "webhook-recover-after-downtime",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/api/src/lib/webhooks/retry.ts, apps/api/src/lib/webhooks/health.ts, apps/api/src/pages/api/internal/webhooks/retry.ts, apps/api/src/pages/api/webhooks/[id]/test.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/web/src/pages/integrations/webhooks.tsx. Le rétablissement des envois de webhook après une panne du récepteur n’a pas été testé en production. Cette révision attend sa publication.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "rétablir les webhooks après une panne",
    "fiabilité du récepteur de webhook",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "46dec69ff106807160ddd4d28a7cfb83bd981d2bcf01c6f8b79138aaa8b2b7ca"
}
---
Rétablir le récepteur comprend deux tâches : rétablir les envois futurs et choisir les anciens événements en échec à renvoyer. Réactiver un point ne traite pas son stock d’envois en échec définitif.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" alt="Quatre panneaux : rétablissement du récepteur, test avec le point désactivé, réactivation des envois et renvoi manuel des seuls événements en échec nécessaires." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux : rétablissement du récepteur, test avec le point désactivé, réactivation des envois et renvoi manuel des seuls événements en échec nécessaires. <a class="workflow-map-full" href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-recover-after-downtime-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Rétablissez le récepteur HTTPS public. Vérifiez qu’il peut contrôler le secret de signature actuel, valider durablement un événement et répondre 2xx en moins de dix secondes, le délai de dosya.
2. Dans **Intégrations → Webhooks**, repérez le point. Un incident prolongé affiche **Désactivation automatique après des échecs répétés**, le nombre de tentatives échouées, l’heure de désactivation et **Réactiver**.
3. Tant que le point reste désactivé, choisissez **Envoyer un événement de test**. La route de test envoie une vraie requête signée même si `active` est faux. Ouvrez **Envois** et attendez que la nouvelle ligne affiche **Réussite**, sans vous fier à l’avis de mise en attente.
4. Sélectionnez **Réactiver** seulement après cette preuve. La mise à jour efface `consecutive_failures` et `disabled_at`, sans modifier les envois déjà marqués **En erreur**.
5. Examinez l’historique du plus récent au plus ancien et choisissez **Renvoyer** uniquement pour les événements métier encore nécessaires au récepteur. Chaque renvoi crée un ID d’envoi, mais garde l’ID d’événement et la charge utile d’origine. La déduplication par ID d’événement doit donc être active.
6. Produisez un événement contrôlé auquel le point est abonné et vérifiez la **Réussite** normale. Confirmez une fois le rétablissement de l’état métier, puis documentez les événements en échec volontairement non renvoyés.

Un envoi reçoit au plus six tentatives : la première, puis après 30 secondes, 2 minutes, 10 minutes, 1 heure et 6 heures. Quinze échecs consécutifs sur un point le désactivent. Un contrôle de santé ultérieur, exécuté toutes les dix minutes, marque ses lignes encore en attente en échec avec `endpoint auto-disabled after sustained delivery failure`. Chaque passage examine au plus 50 points défaillants. Un incident majeur peut donc nécessiter plusieurs passages avant que toutes les files des points désactivés atteignent un état définitif.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour rétablir les envois de webhook après une panne : présentation de l’API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour rétablir les envois de webhook après une panne : présentation de l’API REST dosya avec les liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le récepteur réparé réussit un test contrôlé avant que le point reprenne le trafic futur. La réactivation efface les compteurs d’incident. Les événements historiques choisis manuellement sont récupérés sans doublons dans les modifications en aval.

**Une ligne reste en échec après réactivation.** C’est normal. Utilisez **Renvoyer** pour cet événement précis après vérification de son effet métier.

**Le test réussit, mais les nouveaux événements n’arrivent pas.** Vérifiez que la carte affiche **Actif**, que les badges d’événement voulus sont sélectionnés et que l’action émettrice a eu lieu dans le même espace de travail.

## Guides associés

- [Vérifier les signatures webhook](/developers/webhook-signatures)
- [Examiner les envois](/developers/webhook-deliveries)

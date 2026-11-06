---
{
  "articleId": "hc-webhook-rotate-secret",
  "locale": "fr",
  "revision": 1,
  "title": "Renouveler un secret de signature webhook",
  "summary": "Renouvelez un secret de signature webhook, copiez aussitôt le secret affiché une seule fois, actualisez le récepteur et vérifiez les nouvelles signatures après l’arrêt de l’ancienne clé.",
  "category": "developers",
  "articleSlug": "webhook-rotate-secret",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/webhooks/[id]/roll-secret.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/pages/api/internal/webhooks/retry.ts. Le renouvellement d’un secret de signature webhook n’a pas été exécuté en production. Cette révision attend sa publication.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "renouveler le secret webhook",
    "gestion des points de terminaison webhook",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "557f905a376f769b4e9775c78fbc4dfdfaf0742d410f59556ceb4ddd97fec6bf"
}
---
Le renouvellement du secret webhook prend effet immédiatement. dosya ne garde pas les deux secrets actifs : l’ancien ne permet plus la vérification dès que **Renouveler le secret** réussit. Le nouveau n’est affiché qu’une fois.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" alt="Quatre panneaux : avertissement de bascule immédiate, renouvellement et copie du secret affiché une seule fois, déploiement du nouveau secret et vérification d’un test signé avec celui-ci." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux : avertissement de bascule immédiate, renouvellement et copie du secret affiché une seule fois, déploiement du nouveau secret et vérification d’un test signé avec celui-ci. <a class="workflow-map-full" href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Préparez l’accès au stockage des secrets du récepteur et à son circuit de déploiement avant de modifier dosya. Suspendez les autres modifications du récepteur et choisissez une période de faible trafic : le nouveau secret ne peut pas être connu à l’avance.
2. Ouvrez **Intégrations → Webhooks**, repérez l’URL du point de terminaison et sélectionnez **Renouveler le secret**. Vérifiez que votre rôle dans l’espace de travail inclut `manage_settings`. La portée d’un identifiant API doit être **Accès total**.
3. Dans **Renouveler le secret de signature**, lisez `L’ancien secret cesse de fonctionner immédiatement. Mettez à jour votre service récepteur avant de renouveler le secret.` Ne choisissez **Renouveler le secret** que si vous pouvez effectuer la bascule maintenant.
4. Dans **Secret de signature**, copiez la nouvelle valeur `whsec_…` et conservez-la en lieu sûr. dosya indique `Conservez-le en lieu sûr. Il ne sera plus affiché.` et ne permet pas de la récupérer après fermeture de la boîte de dialogue.
5. Mettez à jour et déployez le récepteur, puis retirez l’ancienne valeur de sa configuration. Les reprises en attente lisent le secret actuel du point à la tentative suivante : elles seront aussi signées avec le nouveau secret.
6. Choisissez **Envoyer un événement de test**, ouvrez **Envois** et exigez **Réussite** ainsi qu’une signature valide avec le nouveau secret côté récepteur. Examinez les requêtes arrivées pendant la brève période de rotation avant de reprendre les opérations normales.

Le renouvellement est limité à dix requêtes par utilisateur et par heure. Le journal d’audit et la notification d’intégration identifient le point et l’auteur, sans jamais stocker les secrets.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour renouveler un secret de signature webhook : présentation de l’API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour renouveler un secret de signature webhook : présentation de l’API REST dosya avec les liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Le récepteur accepte les envois signés avec le nouveau secret affiché une seule fois et rejette ceux signés avec l’ancien. Les nouveaux tests et les reprises ultérieures utilisent le secret actuel. Aucune période avec deux secrets actifs n’est prévue.

**Impossible de renouveler le secret** signifie qu’aucun remplacement confirmé n’a été renvoyé. Gardez la configuration du récepteur, rechargez le point et ne réessayez qu’après avoir vérifié la limite de fréquence des requêtes.

**La boîte de dialogue s’est fermée avant la copie.** La valeur est irrécupérable. Renouvelez-la, copiez le nouveau secret et mettez vite à jour le récepteur : le secret intermédiaire est déjà obsolète.

## Guides associés

- [Créer un webhook](/developers/webhook-create)
- [Examiner les envois](/developers/webhook-deliveries)

---
{
  "articleId": "hc-webhook-log-safe-diagnostics",
  "locale": "fr",
  "revision": 1,
  "title": "Consigner les diagnostics webhook sans secrets",
  "summary": "Consignez les champs d’événement, d’envoi, de type, de temps et de statut webhook, sans éléments de signature, données privées de charge utile ni secrets du récepteur.",
  "category": "developers",
  "articleSlug": "webhook-log-safe-diagnostics",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/sign.ts, apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts. La consignation des diagnostics webhook sans secrets n’a pas été testée en production. Cette révision attend sa publication.",
  "related": [
    "hc-webhook-signature",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "diagnostics webhook sans secrets",
    "fiabilité du récepteur de webhook",
    "aide dosya",
    "API de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ff1575297296b09a451d64121b95caa9676b1e3382882ea4ee16b923e6a7c6d6"
}
---
Les diagnostics webhook doivent expliquer une tentative sans copier ses identifiants d’accès ni ses données privées. C’est essentiel pour `share.accessed`, dont la charge utile actuelle contient le jeton de partage actif.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" alt="Quatre panneaux : choix d’identifiants webhook sans risque, masquage des données de charge utile et de signature, réponse expurgée et suivi de l’envoi dans dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux : choix d’identifiants webhook sans risque, masquage des données de charge utile et de signature, réponse expurgée et suivi de l’envoi dans dosya. <a class="workflow-map-full" href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-log-safe-diagnostics-help-workflow-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Après vérification de la signature, créez une entrée de journal structurée contenant `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id`, `X-Dosya-Event-Type`, l’heure du récepteur, le résultat de vérification et un ID interne de corrélation ou de file d’attente.
2. Excluez le secret de signature du point de terminaison, `X-Dosya-Signature` brut, les éléments d’autorisation et le corps complet de la requête. Les données d’importation et de suppression contiennent des ID et noms de fichiers. Les accès aux partages incluent `share_id` et un jeton au porteur `token`.
3. Si un opérateur a besoin du contexte de la charge utile, définissez par type d’événement une liste de champs non secrets autorisés et masquez les valeurs avant consignation. Évitez un sérialiseur JSON général qui pourrait ajouter automatiquement de futurs champs aux journaux.
4. Renvoyez un accusé de réception 2xx vide ou expurgé après l’enregistrement durable. dosya stocke les 500 premiers caractères de réponse : le corps peut donc exposer des données dans **Envois récents**, même si les journaux de l’application sont propres.
5. En cas d’échec, consignez la classe d’exception locale et l’ID de trace interne, pas la charge utile. dosya enregistre séparément le statut HTTP, un extrait tronqué de réponse ou l’erreur de transport si aucune réponse n’arrive.
6. Ouvrez **Intégrations → Webhooks → Envois** et retrouvez un test contrôlé par type d’événement, date de création, statut, tentatives et prochaine reprise. Vérifiez que ni le journal du récepteur ni l’infobulle de réponse de dosya ne révèlent de secret.

Chaque requête sortante contient aussi `Content-Type: application/json` et `User-Agent: dosya-webhooks/1`. Ces informations de transport sont utiles, mais n’authentifient pas un envoi.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour consigner les diagnostics webhook sans secrets : présentation de l’API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour consigner les diagnostics webhook sans secrets : présentation de l’API REST dosya avec les liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Les opérateurs suivent un webhook de dosya au récepteur grâce aux ID d’événement, d’envoi et de tâche interne. Les journaux et les extraits de réponse stockés omettent les secrets de signature, les jetons de partage, les charges utiles de fichiers et les autres contenus confidentiels.

**Du texte privé apparaît sous Réponse.** Retirez-le du corps de réponse du récepteur, déployez le changement et évitez de copier l’extrait existant dans des demandes d’assistance ou un chat.

**Un échec n’a pas de statut HTTP.** Traitez l’erreur stockée comme un problème DNS, TLS, réseau ou de délai dépassé. Rapprochez-la de l’ID de trace de la plateforme du récepteur.

## Guides associés

- [Vérifier les signatures webhook](/developers/webhook-signatures)
- [Examiner les envois](/developers/webhook-deliveries)

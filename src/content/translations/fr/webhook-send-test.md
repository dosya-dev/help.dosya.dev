---
{
  "articleId": "hc-webhook-send-test",
  "locale": "fr",
  "revision": 1,
  "title": "Envoyer un webhook de test",
  "summary": "Envoyez l’exemple signé file.uploaded de dosya, examinez le récepteur et Envois récents, et distinguez un test en attente d’une réponse réussie.",
  "category": "developers",
  "articleSlug": "webhook-send-test",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées localement le 2026-10-14 dans apps/api/src/pages/api/webhooks/[id]/test.ts, apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/retry.ts. L’envoi d’un webhook de test n’a pas été exécuté en production. Cette révision attend sa publication.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "envoyer un test de webhook",
    "gestion des points de terminaison webhook",
    "aide dosya",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "ea8aed8dfafd656fc1a0a3ba1fb93926526334c35cf85ab6453acbf829c3a695"
}
---
Un test est un vrai envoi de webhook signé. La notification immédiate confirme sa création, pas sa réussite côté récepteur. Utilisez la nouvelle ligne et le journal du récepteur comme preuve de réception.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" alt="Quatre panneaux : sélection d’Envoyer un événement de test pour créer l’exemple signé fixe, confirmation de planification, ouverture d’Envois récents et vérification du résultat côté récepteur." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quatre panneaux : sélection d’Envoyer un événement de test pour créer l’exemple signé fixe, confirmation de planification, ouverture d’Envois récents et vérification du résultat côté récepteur. <a class="workflow-map-full" href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-send-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-send-test-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez **Intégrations → Webhooks**, choisissez l’espace de travail et repérez le point de terminaison par son URL complète. L’action exige un rôle doté de `manage_settings`. La route de test reste disponible si le point est désactivé.
2. Préparez le récepteur à capturer des ID sans risque et à vérifier les signatures avec le secret de signature actuel. Ne journalisez ni le corps complet ni la signature pendant le test.
3. Sélectionnez **Envoyer un événement de test**. dosya crée un événement `file.uploaded` avec `file_id: "test_file"`, `name: "test.txt"`, `size: 12`, `folder_id: null`, `version: 1`, `is_new_version: false` et `test: true`.
4. Lisez **Événement de test envoyé — Consultez le journal des envois ci-dessous pour voir le résultat.** Une ligne `whd_…` a été créée et sa première tentative planifiée. Cela ne confirme pas une réponse 2xx.
5. Ouvrez **Envois récents** et examinez la nouvelle ligne `file.uploaded`. Rapprochez ses `X-Dosya-Event-Id` et `X-Dosya-Delivery-Id` des traces du récepteur, puis exigez **Réussite**, une réponse 2xx et le nombre de tentatives attendu.
6. Si la ligne est **En attente**, utilisez **Prochaine tentative** au lieu de multiplier les tests. Si elle est **En erreur**, corrigez l’erreur de réponse ou de transport enregistrée, puis lancez un seul nouveau test contrôlé et vérifiez-le de bout en bout.

Chaque test peut suivre le calendrier normal de six tentatives et compter dans les échecs du point de terminaison. dosya limite la création de tests à 20 requêtes par utilisateur en cinq minutes.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Référence pour envoyer un webhook de test : présentation de l’API REST dosya avec les liens Get API Key et View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour envoyer un webhook de test : présentation de l’API REST dosya avec les liens Get API Key et View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Un exemple signé est visible côté récepteur et passe au statut **Réussite** dans **Envois récents**. Ses données fixes `test_file` se distinguent clairement d’une vraie importation. Aucun secret n’entre dans les journaux.

**Impossible d’effectuer le test** signifie que dosya n’a pas pu créer la requête de test. Lisez l’erreur renvoyée, vérifiez le droit et la limite de fréquence des requêtes. Une ligne absente ne prouve pas un échec du récepteur.

**La ligne affiche Erreur.** Examinez DNS, TLS, validation HTTPS publique, redirections ou délai du récepteur. Une erreur de transport n’a pas de code HTTP.

## Guides associés

- [Créer un webhook](/developers/webhook-create)
- [Examiner les envois](/developers/webhook-deliveries)

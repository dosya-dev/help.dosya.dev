---
{
  "articleId": "hc-n8n-handle-dosya-node-error",
  "locale": "fr",
  "revision": 1,
  "title": "Gérer un échec du nœud dosya dans n8n",
  "summary": "Interprétez les messages du nœud dosya, les reprises limitées, la sortie Continue On Fail et les refus de forfait ou de droits avant de relancer un élément du processus.",
  "category": "integrations",
  "articleSlug": "n8n-handle-dosya-node-error",
  "status": "published",
  "lastReviewed": "2026-10-29",
  "verification": "Sources examinées localement le 14/10/2026 : apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/transport.test.mts et apps/n8n/test/actions.test.mts. Le comportement en production de « Gérer un échec du nœud dosya dans n8n » n’a pas été testé. Cette révision attend sa publication.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "gérer une erreur du nœud dosya n8n",
    "détails des opérations d’un processus n8n",
    "aide dosya",
    "intégration de stockage cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "c0139bd98e7b3981c7480891bd78f91304a97d46b1d63c20519460333e78abd8"
}
---
Lisez le message d’erreur et la description du nœud avant de relancer un élément. Le transport conserve si possible le refus lisible de dosya, ajoute une piste de résolution et limite les tentatives automatiques aux requêtes répétables sans risque.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" alt="Processus en quatre étapes : consigner l’erreur du nœud, résoudre un refus 403, respecter Retry-After et déterminer si une nouvelle tentative est sans risque." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus en quatre étapes : consigner l’erreur du nœud, résoudre un refus 403, respecter Retry-After et déterminer si une nouvelle tentative est sans risque. <a class="workflow-map-full" href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-handle-dosya-node-error-help-workflow-2026-10-14-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

1. Ouvrez l’exécution en échec et notez le nom du nœud, l’index de l’élément, le code HTTP, le message, la description et l’heure d’exécution. Masquez la clé API et les URL publiques avant de partager le diagnostic.
2. Pour **dosya.dev did not accept the API key** (`401`), remplacez la clé mal saisie, expirée ou révoquée. Relancer avec le même identifiant ne la rétablit pas.
3. Pour `403`, suivez le refus précis : l’accès total est requis pour écrire, une clé avec ancrage de dossier ne peut pas utiliser REST, et les droits du membre ainsi que la restriction à un espace de travail s’appliquent toujours.
4. Pour `404`, vérifiez l’ID fourni et si la cible est dans la corbeille ou masquée à la clé. Pour `413`, comparez le fichier aux limites par fichier du forfait, de l’espace de travail et de la clé.
5. Pour `429`, respectez Retry-After. Le nœud tente au plus trois fois et n’attend que si le délai est de 30 secondes ou moins. Les délais plus longs sont signalés pour un nœud Wait ou une exécution ultérieure.
6. Décidez s’il faut relancer. Les lectures/créations de dossiers idempotentes et les importations avec clé d’idempotence peuvent être retentées après une erreur transitoire de transport ou une réponse 502/503/504, mais pas la création de partage.

Avec **Continue On Fail**, chaque entrée en échec devient un élément de forme `{ "error": "…" }`, associé à son index d’entrée, et le traitement des entrées suivantes continue. Sans cette option, le nœud lève une erreur et s’arrête. Un élément réussi n’est pas annulé si un élément suivant échoue.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Référence pour « Gérer un échec du nœud dosya dans n8n » : présentation de l’intégration n8n de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Référence pour « Gérer un échec du nœud dosya dans n8n » : présentation de l’intégration n8n de dosya. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

L’exécution corrigée se termine ou produit volontairement un élément d’erreur pour chaque entrée en échec. Les tentatives restent limitées, les longues attentes du serveur sont respectées et les actions non idempotentes peut-être terminées sont vérifiées avant une autre requête.

**Could not reach dosya.dev** dans une étape non idempotente avertit qu’un résultat peut déjà exister. Les messages commençant par **You’ve used …** exigent de libérer du stockage du forfait ou de le mettre à niveau. Un message de limite de stockage d’espace de travail exige que son admin relève ce plafond distinct.

## Guides associés

- [Connecter dosya à n8n](/integrations/n8n-connect)
- [Créer un processus n8n](/integrations/n8n-workflow)

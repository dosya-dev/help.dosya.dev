---
{
  "articleId": "hc-webhook-create",
  "locale": "fr",
  "revision": 1,
  "title": "Créer un point de terminaison webhook",
  "summary": "Enregistrez un webhook d’espace de travail via l’application ou REST, vérifiez les événements signés, testez les envois et gérez reprises, plafonds, rotation du secret et suppression.",
  "category": "developers",
  "articleSlug": "webhook-create",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14. Preuves : apps/web/src/pages/integrations/webhooks.tsx, apps/web/src/router.tsx, apps/api/src/pages/api/webhooks/index.ts, apps/api/src/pages/api/webhooks/index.cap.unit.test.ts, apps/api/src/pages/api/webhooks/[id]/index.ts, apps/api/src/pages/api/webhooks/[id]/test.ts, apps/api/src/pages/api/webhooks/[id]/roll-secret.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/index.ts, apps/api/src/pages/api/webhooks/[id]/deliveries/[did]/redeliver.ts, apps/api/src/lib/webhooks/events.ts, apps/api/src/lib/webhooks/events.unit.test.ts, apps/api/src/lib/webhooks/guard.ts, apps/api/src/lib/webhooks/guard.unit.test.ts, apps/api/src/lib/webhooks/emit.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/deliver.unit.test.ts, apps/api/src/lib/webhooks/retry.ts, apps/api/src/lib/webhooks/retry.unit.test.ts, apps/api/src/lib/webhooks/sign.ts, apps/api/src/lib/webhooks/sign.unit.test.ts, apps/api/src/lib/ssrf-guard.ts, apps/api/src/lib/upload/finalize-session.ts, src/pages/developer/api.astro, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/webhooks/emit.unit.test.ts, apps/api/src/lib/webhooks/authz.ts, apps/api/src/lib/webhooks/authz.unit.test.ts. Contrats et tests du dépôt vérifiés localement. Aucune requête de production ni aucun identifiant utilisé.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key"
  ],
  "keywords": [
    "créer un webhook",
    "point de terminaison webhook",
    "secret de webhook",
    "stockage cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d2863ef47edf10e8f68d198dfe07f5908d659eca9b637cdc13b7943d319fb84"
}
---
Configurez un webhook de stockage cloud pour recevoir des notifications JSON signées sur votre récepteur HTTPS public. dosya prend en charge `file.uploaded`, `file.deleted` et `share.accessed`. Créer un point de terminaison l’active aussitôt. Déployez donc le récepteur et son stockage privé des secrets avant de compter sur les événements de production.

## Conditions d’accès et exigences du récepteur

Choisissez l’espace de travail dont votre serveur doit recevoir l’activité. Pour administrer les webhooks, il faut en être membre et disposer de **manage_settings** : rôles intégrés de propriétaire et d’administrateur, ou rôle personnalisé doté de ce droit. Un identifiant REST exige aussi **Accès total**, l’accès au protocole API REST et une restriction à un espace de travail compatible avec le point de terminaison. Une clé en lecture seule ou limitée à l’importation ne peut pas administrer les webhooks.

L’URL du récepteur doit utiliser HTTPS et se résoudre en adresses publiques accessibles. Localhost, destinations de réseau privé et adresses interdites sont refusés, y compris si le DNS change après création. Un tunnel de développement HTTPS public est possible si sa destination passe la validation. L’adresse `http://localhost` ne peut pas être enregistrée.

Le plafond est de **16 points de terminaison par espace de travail**, inactifs compris. Le forfait gratuit permet d’en créer **3 au total sur tous ses espaces de travail**, comptés par créateur. Le plafond de l’espace de travail est vérifié avant celui du forfait gratuit. Avant de supprimer un point inutilisé, décidez si son historique d’envoi vous est utile.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-create-workflow-map-2026-10-14.webp" alt="Processus de création d’un point de terminaison webhook : saisir l’URL et les événements documentés, déclencher un événement sans risque et examiner son envoi." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Processus de création d’un point de terminaison webhook : saisir l’URL et les événements documentés, déclencher un événement sans risque et examiner son envoi. <a class="workflow-map-full" href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-create-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-create-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes : créez-le dans l’application

1. Ouvrez [Intégrations → Webhooks](https://app.dosya.dev/integrations/webhooks) avec l’espace de travail voulu actif.
2. Sélectionnez **Nouveau point d’accès**. Dans **Nouveau point d’accès de notification HTTP**, saisissez l’adresse dans **URL du point d’accès**.
3. Sous **Événements**, choisissez au moins un événement parmi **Fichier importé**, **Fichier supprimé** et **Partage consulté**. Ajoutez une **Description** pour reconnaître ce récepteur plus tard si nécessaire.
4. Sélectionnez **Créer le point d’accès**. Le formulaire refuse une adresse sans HTTPS avec `URL must be a valid https:// address.` et l’absence d’événement avec `Select at least one event type.`
5. Dans **Secret de signature**, sélectionnez **Copier** et enregistrez la valeur `whsec_` dans la configuration secrète du récepteur avant de fermer la boîte de dialogue. Elle ne sera plus affichée.
6. La carte doit indiquer **Actif** et les noms des événements suivis. Sélectionnez **Envoyer un événement de test**, puis examinez **Envois** et les journaux du récepteur.

Le bouton de test envoie un événement synthétique `file.uploaded` avec `data.test: true`, `file_id: "test_file"`, `name: "test.txt"` et `size: 12`. Il ne crée pas de vrai fichier. Il est envoyé même si le point de terminaison suit seulement un autre événement : prévoyez son traitement. La notification **Événement de test envoyé** confirme le déclenchement. Un envoi réussi et la trace vérifiée du récepteur confirment la réception.

## Enregistrez et testez via REST

Définissez en privé `DOSYA_API_KEY` avec une clé autorisée à accès total. Remplacez les exemples d’espace de travail et de récepteur par vos valeurs :

```bash
set -e
umask 077
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/webhooks' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -H 'Content-Type: application/json' \
  --data-binary '{
    "workspace_id": "REPLACE_WITH_WORKSPACE_ID",
    "url": "https://receiver.example.com/dosya",
    "events": ["file.uploaded"],
    "description": "File processing receiver"
  }' -o webhook-created.json
```

`receiver.example.com` est une valeur fictive non fonctionnelle. La réponse **201** contient `ok: true` et `webhook` avec `id`, `workspace_id`, `url`, `events`, `description`, `active: 1`, `source`, `secret` et `created_at`. Copiez `webhook.secret` dans la configuration privée du récepteur, jamais dans le champ de clé API. Le secret de signature du webhook vérifie les événements sortants ; ce n’est pas un jeton d’authentification REST.

Lisez `webhook.id`, puis envoyez le test après avoir conservé le secret :

```bash
DOSYA_WEBHOOK_ID=$(python3 -c 'import json; print(json.load(open("webhook-created.json"))["webhook"]["id"])')
curl --fail-with-body --silent --show-error --request POST \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/test" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/webhooks/$DOSYA_WEBHOOK_ID/deliveries?page=1&per_page=10" \
  -H "Authorization: Bearer $DOSYA_API_KEY"
```

La réponse de test renvoie `delivery_id` ; l’envoi peut encore être en cours à son arrivée. La liste montre son état, les tentatives, le code de réponse et toute erreur enregistrée. Supprimez `webhook-created.json` après avoir conservé le secret affiché une seule fois. `GET /api/webhooks?workspace_id=…` liste les points de terminaison sans révéler leurs secrets.

## Vérifiez chaque requête reçue

Le récepteur reçoit un **POST** HTTP avec `Content-Type: application/json`, `User-Agent: dosya-webhooks/1` et ces en-têtes :

- `X-Dosya-Signature: t=TIMESTAMP,v1=LOWERCASE_HEX_HMAC`
- `X-Dosya-Event-Id` : l’ID stable de l’événement
- `X-Dosya-Event-Type` : le nom de l’événement
- `X-Dosya-Delivery-Id` : l’ID de l’enregistrement d’envoi

L’enveloppe JSON contient `id`, `type`, `created` en secondes Unix, `workspace_id` et `data`. Un événement d’importation fournit `file_id`, `name`, `size` en octets, `folder_id`, `version` et `is_new_version`. Il avertit le récepteur, sans inclure les octets du fichier ni accorder le droit de le télécharger.

Vérifiez HMAC-SHA256 avec le secret de signature sur `timestamp + "." + raw_body`. Conservez les octets d’origine avant d’analyser le JSON : le sérialiser à nouveau peut changer la signature. Comparez en temps constant et rejetez les horodatages distants de plus de **300 secondes** de votre horloge. Cette fonction Node.js utilise uniquement le module crypto intégré :

```javascript
import { createHmac, timingSafeEqual } from 'node:crypto';

// rawBody must be a Buffer of the untouched HTTP request body.
export function verified(rawBody, signature, secret, now = Math.floor(Date.now() / 1000)) {
  const match = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(signature ?? '');
  if (!match || Math.abs(now - Number(match[1])) > 300) return false;
  const expected = createHmac('sha256', secret)
    .update(match[1] + '.').update(rawBody).digest();
  const received = Buffer.from(match[2], 'hex');
  return received.length === expected.length && timingSafeEqual(expected, received);
}
```

N’analysez et ne mettez l’événement en file qu’après vérification réussie. Enregistrez durablement une trace de déduplication indexée par le champ `id` de l’enveloppe avant tout effet métier. Les reprises automatiques gardent l’identité événement/envoi ; un renvoi manuel crée un nouvel ID d’envoi pour le même événement et les mêmes données. Renvoyer 2xx avant acceptation durable risque d’accuser réception d’un travail ensuite perdu.

## Délais d’envoi et reprise

Toute réponse **2xx** marque l’envoi comme réussi. Le récepteur a **10 secondes** pour répondre. Acceptez vite et confiez les traitements longs à une file durable. Réponses hors 2xx, délais dépassés et échecs de validation d’URL comptent comme tentatives en échec. Une seule redirection autorisée peut être suivie ; la seconde échoue. Une URL directe et stable facilite le diagnostic par rapport aux chaînes de redirections.

Il y a **6 tentatives au total**, et non six reprises après la première. La première est immédiate. Après chaque échec, les attentes sont de **30 secondes, 2 minutes, 10 minutes, 1 heure et 6 heures**, à compter de l’échec précédent. Planification et réseau peuvent allonger ces délais : ce ne sont pas des échéances d’envoi garanties.

Un point de terminaison est désactivé après **15 tentatives consécutives en échec, tous événements confondus**. Une réussite remet le compteur à zéro. Corrigez le récepteur, examinez **Envois**, puis choisissez **Réactiver** sur la carte désactivée. La réactivation efface le compteur d’échecs. Ne réactivez pas un récepteur défectueux sans le corriger.

Pour un envoi conservé, utilisez **Renvoyer** dans son journal déplié ou `POST /api/webhooks/{id}/deliveries/{delivery_id}/redeliver`. Un nouvel enregistrement d’envoi est créé, avec l’ID d’événement et les données d’origine. Gardez la déduplication pour qu’un renvoi ne double pas une tâche, une facture ou une action externe. Les points de terminaison de test et de renvoi autorisent chacun **20 appels par utilisateur en 300 secondes**. Respectez `Retry-After` d’une réponse **429**.

## Erreurs de configuration et changements irréversibles

| Échec | Solution |
| --- | --- |
| **400**, `Endpoint URL not allowed: …` | Corrigez HTTPS, DNS ou le problème de validation d’adresse indiqué. L’URL est vérifiée à l’enregistrement et à l’envoi. |
| **400**, `events must be a non-empty array` | Envoyez au moins un nom d’événement pris en charge. |
| **400**, `unknown event type: …` | Utilisez exactement `file.uploaded`, `file.deleted` ou `share.accessed`. |
| **403**, `API key scope 'full' required` | Utilisez un identifiant autorisé à accès total. Changer de rôle ne suffit pas à élargir une clé restreinte. |
| **403**, `You don't have permission to manage webhooks` | Demandez **manage_settings** à l’administrateur de l’espace de travail. |
| **400**, `Webhook endpoint limit reached (16 per workspace). Delete an unused endpoint first.` | Examinez les points de terminaison de l’espace de travail, même désactivés. |
| **403**, `The free plan allows 3 webhook endpoints in total. Delete one or upgrade for more.` | Examinez ceux que vous avez créés dans tous les espaces de travail. |
| **404**, `Webhook not found` ou `Delivery not found` | Vérifiez les ID et le rattachement au point de terminaison avant de réessayer. |

**Renouveler le secret** génère un nouveau secret de signature et invalide immédiatement l’ancien, sans délai de grâce. Préparez le récepteur à accepter vite le remplacement, conservez la valeur révélée et retirez l’ancien secret. L’équivalent REST, `POST /api/webhooks/{id}/roll-secret`, renvoie `secret` une seule fois et autorise **10 rotations par utilisateur et par heure**. Si vous manquez l’affichage, une nouvelle rotation est nécessaire.

**Modifier** permet de changer l’URL, les événements, la description et l’état actif. **Supprimer** demande confirmation et retire définitivement le point de terminaison **et son historique d’envoi**. C’est irréversible. Les futurs envois cessent, mais les événements ou données déjà reçus par un autre serveur ne peuvent pas être rappelés.

Le journal peut conserver **500 caractères** de la réponse du récepteur. Renvoyez un bref accusé de réception neutre, sans identifiants ni données confidentielles. Journalisez les ID d’événement, d’envoi et les erreurs expurgées, plutôt que les secrets, signatures ou données sensibles complètes. Après le test synthétique, envoyez un événement réel suivi, sans risque, et vérifiez son acceptation unique avant d’activer les actions de production en aval.

## Résultat attendu

Le point de terminaison est **Actif** dans l’espace de travail choisi. Le récepteur vérifie la signature et conserve un seul enregistrement d’événement. **Envois** indique la réussite du test synthétique et d’un événement suivi sans risque. Le récepteur conserve le secret en privé ; les listes de points de terminaison ne le révèlent pas.

## Guides associés

- [Configurer l’authentification REST](/developers/rest-api-quickstart)
- [Créer ou révoquer une clé API d’intégration](/developers/api-key)

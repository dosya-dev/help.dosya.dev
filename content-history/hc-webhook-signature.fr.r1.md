---
{
  "articleId": "hc-webhook-signature",
  "locale": "fr",
  "revision": 1,
  "title": "Vérifier les signatures des webhooks dosya",
  "summary": "Validez l’horodatage et le HMAC de X-Dosya-Signature avec le corps brut intact, refusez les requêtes rejouées et renouvelez les secrets exposés sans risque.",
  "category": "developers",
  "articleSlug": "webhook-signatures",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Sources examinées le 2026-10-14. Format de l’en-tête, entrée HMAC, sortie SHA-256, affichage unique du secret, envoi du corps brut et rotation vérifiés dans apps/api/src/lib/webhooks/sign.ts, apps/api/src/lib/webhooks/sign.unit.test.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/lib/webhooks/deliver.unit.test.ts, apps/api/src/pages/api/webhooks/[id]/roll-secret.ts, apps/web/src/pages/integrations/webhooks.tsx, src/pages/developer/api.astro. Preuves du dépôt local uniquement. Aucune requête de production.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries",
    "hc-webhook-rotate-secret"
  ],
  "keywords": [
    "en-tête X-Dosya-Signature",
    "vérifier une signature de webhook",
    "HMAC SHA-256 de webhook",
    "secret de signature de webhook",
    "protection contre le rejeu des webhooks"
  ],
  "sourceRevision": 6,
  "sourceHash": "73f675fbfa64921b430d255d21d6048cfc37a6923c05ceed3a66800914b93c46"
}
---
Vérifiez chaque webhook avant d’analyser son JSON ou de lancer un traitement. dosya signe le corps exact avec le secret `whsec_` du point de terminaison et envoie le résultat dans `X-Dosya-Signature`. Une signature valide prouve la possession du secret. Elle ne remplace pas les contrôles d’autorisation nécessaires à la tâche en aval.

## Règles de signature

L’en-tête a exactement cette forme :

```text
t=UNIX_SECONDS,v1=64_LOWERCASE_HEX_CHARACTERS
```

Calculez `HMAC-SHA256(secret, timestamp + "." + raw_body)` et comparez l’empreinte de 32 octets à `v1` en temps constant. `raw_body` désigne les octets intacts de l’entité HTTP. Analyser puis sérialiser à nouveau le JSON, changer les espaces, normaliser Unicode ou convertir les fins de ligne produit une autre empreinte.

Utilisez `t` contre le rejeu. La référence API de dosya recommande de rejeter toute signature dont l’horodatage s’écarte de plus de **300 secondes** de l’heure actuelle du récepteur. Synchronisez ses horloges et contrôlez l’horodatage avant la mise en file. Ce contrôle des cinq minutes relève du récepteur ; dosya ne sait pas si votre application l’a appliqué.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-signatures-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-signatures-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" alt="Vérification d’un webhook dosya : conserver son corps, contrôler l’horodatage, calculer HMAC-SHA256, puis seulement analyser l’événement." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Capturez d’abord les octets, rejetez les horodatages trop anciens, comparez les empreintes de longueur fixe et n’analysez le JSON qu’après authentification réussie. <a class="workflow-map-full" href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-light-href="/screenshots/webhook-signatures-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/webhook-signatures-workflow-map-2026-10-14-dark.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Étapes

Configurez la route pour fournir un `Buffer` contenant le corps d’origine. Le middleware JSON du framework le consomme ou le transforme souvent. Traitez donc le corps brut sur cette route avant tout analyseur JSON global.

```javascript
import { createHmac, timingSafeEqual } from 'node:crypto';

export function verifyDosya(rawBody, signatureHeader, secret, nowSeconds) {
  const match = /^t=(\d+),v1=([0-9a-f]{64})$/.exec(signatureHeader ?? '');
  if (!match) return { ok: false, reason: 'malformed signature' };

  const timestamp = Number(match[1]);
  const now = nowSeconds ?? Math.floor(Date.now() / 1000);
  if (!Number.isSafeInteger(timestamp) || Math.abs(now - timestamp) > 300) {
    return { ok: false, reason: 'stale timestamp' };
  }

  const expected = createHmac('sha256', secret)
    .update(match[1] + '.')
    .update(rawBody)
    .digest();
  const received = Buffer.from(match[2], 'hex');
  const valid = received.length === expected.length && timingSafeEqual(received, expected);
  return valid ? { ok: true, timestamp } : { ok: false, reason: 'signature mismatch' };
}
```

Passez un `Buffer` comme `rawBody`, pas un objet déjà analysé. Une fois que la fonction renvoie `ok: true`, analysez le JSON, exigez les champs attendus de premier niveau `id`, `type`, `created`, `workspace_id` et `data`, puis enregistrez l’ID d’événement avec une contrainte d’unicité pour la déduplication. Renvoyez 2xx après cette acceptation durable. dosya retente l’envoi en cas de réponse hors 2xx ou de délai dépassé : même un récepteur qui authentifie correctement peut revoir le même événement.

## Testez les cas valides et invalides

1. Ouvrez [Intégrations → Webhooks](https://app.dosya.dev/integrations/webhooks) pour un point de terminaison contrôlé et sélectionnez **Envoyer un événement de test**.
2. Vérifiez que le récepteur accepte la requête signée et enregistre `X-Dosya-Event-Id`, `X-Dosya-Delivery-Id`, le type d’événement et l’horodatage. Ne journalisez ni signature ni secret.
3. Dans un test local, modifiez un octet du corps capturé sans changer l’en-tête. La vérification doit refuser la requête avant de traiter le JSON.
4. Testez un autre secret, un en-tête absent, de l’hexadécimal mal formé et un horodatage situé 301 secondes hors de la fenêtre admise. Aucun cas ne doit mettre du travail en file.
5. Renvoyez l’événement valide et prouvez que la contrainte d’unicité de l’ID empêche de répéter une action en aval.

Le badge **Réussite** dans dosya signifie que le point de terminaison a renvoyé 2xx. Il ne prouve pas la vérification de signature. Gardez un test côté récepteur couvrant les cas valides et invalides comme preuve décisive.

## Diagnostiquez les signatures non concordantes

| Symptôme | Correction |
| --- | --- |
| Tous les envois échouent après déploiement | Vérifiez que la route reçoit les octets avant le middleware JSON ou de formulaire et utilise le secret de ce point de terminaison précis. |
| Seuls les messages non ASCII ou mis en forme échouent | Retirez décodage texte et nouvelle sérialisation de l’entrée HMAC. Hachez les octets reçus. |
| Des requêtes valides sont jugées trop anciennes | Synchronisez l’horloge du récepteur et comparez les secondes Unix, pas les millisecondes. |
| D’anciennes requêtes capturées sont encore acceptées | Ajoutez la fenêtre de 300 secondes et conservez les ID d’événement. |
| Les échecs ont commencé juste après **Renouveler le secret** | Installez le nouveau secret révélé. L’ancien cesse aussitôt de valider les nouveaux envois. |

Le secret n’apparaît dans **Secret de signature** qu’à la création ou au renouvellement. Si vous le perdez, utilisez **Renouveler le secret** : l’ancien cesse de fonctionner sans période de chevauchement. La route de rotation autorise 10 appels par utilisateur et par heure, et renvoie la nouvelle valeur une seule fois. Si le secret apparaît dans un dépôt de code source, des journaux, captures ou un chat, renouvelez-le au lieu de retirer seulement la copie exposée.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Page de configuration dosya pour Zapier, distincte du secret de signature d’un point de terminaison webhook personnalisé." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Le secret du point de terminaison personnalisé se révèle dans **Intégrations → Webhooks**. Une clé API Zapier est un autre identifiant : ne l’utilisez pas pour vérifier le HMAC. <a href="/screenshots/zapier-setup-2026-10-10.webp">Voir la capture en taille réelle</a>.</figcaption></figure>

## Résultat attendu

Une requête récente, intacte et signée avec le secret enregistré du point de terminaison est acceptée. Les requêtes sans en-tête de signature, mal formées, anciennes, altérées ou mal signées sont rejetées avant toute modification d’état. Un événement valide répété est acquitté sans répéter son effet métier.

## Guides associés

- [Créer et tester le point de terminaison](/developers/webhook-create)
- [Examiner l’état des envois et les reprises](/developers/webhook-deliveries)
- [Renouveler un secret de signature](/developers/webhook-rotate-secret)

---
{
  "articleId": "hc-sdk-errors-retries",
  "locale": "fr",
  "revision": 1,
  "title": "Gérer les erreurs et les nouvelles tentatives dans les SDK dosya",
  "summary": "Découvrez quelles requêtes les SDK JavaScript et Java relancent pour vous, quels types d’erreurs ils lèvent et comment reprendre une importation interrompue en cours de route.",
  "category": "developers",
  "articleSlug": "sdk-errors-retries",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après le dépôt dosya-js (README.md, src/http.ts, src/errors.ts, src/types/common.ts, src/resources/{upload,remote-downloads}.ts) et apps/sdk-java/{README.md,CHANGELOG.md}, apps/sdk-java/src/main/java/dev/dosya/sdk/DosyaClientOptions.java et exception/*.java. Les deux exemples ont été vérifiés par typage ou compilés contre dosyadev 0.2.0 et dosya-java 0.3.0. Le rythme des nouvelles tentatives face à de vraies réponses 429 et 5xx de la production n’a pas été testé.",
  "related": [
    "hc-sdk-javascript-get-started",
    "hc-sdk-java-get-started",
    "hc-api-rate-limit-handling",
    "hc-api-errors-pagination",
    "hc-api-upload-idempotency"
  ],
  "keywords": [
    "nouvelles tentatives sdk",
    "DosyaApiError",
    "DosyaApiException",
    "limite de fréquence 429 sdk",
    "reprendre une importation sdk",
    "délai d’attente sdk",
    "gestion des erreurs sdk dosya"
  ],
  "sourceRevision": 1,
  "sourceHash": "5a4c1ae90d7d65d22b1bc7b9c1cf4ae6b59cfbec4761a9e368d596a6df41c391"
}
---
Les deux SDK officiels, `dosyadev` pour JavaScript et `dosya-java`, appliquent les mêmes règles face aux échecs. Ils ne relancent une requête que si la répéter ne peut pas changer le résultat, et vous renvoient une erreur typée dans tous les autres cas. Connaître ces règles vous indique quels échecs votre propre code doit encore gérer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" alt="Quatre volets : régler les nouvelles tentatives, intercepter une erreur d’API, reprendre une importation interrompue et consigner le résultat." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Un POST en échec n’est jamais rejoué automatiquement : une nouvelle tentative ne peut donc pas créer un second lien de partage ou un second webhook. <a class="workflow-map-full" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Ce que les SDK relancent pour vous

- **GET, HEAD, PUT et DELETE** sont retentés après une erreur serveur (5xx), un dépassement de délai ou une connexion coupée. L’attente double à chaque fois, en partant de 500 ms, avec une petite variation aléatoire, et ne dépasse jamais 30 secondes. Par défaut, il y a trois nouvelles tentatives, soit quatre essais au plus.
- **POST et PATCH** ne sont répétés qu’après une réponse 429 accompagnée de `Retry-After`. L’API l’envoie avant d’effectuer le moindre travail : la répétition est donc sans risque.
- **Une réponse 429 sans `Retry-After`** correspond à une limite métier, comme un plafond quotidien, et l’erreur est levée immédiatement.
- **Une attente plus longue que le délai maximal** n’est pas observée. L’erreur est levée avec le délai de nouvelle tentative renseigné, pour que votre planificateur de tâches décide.
- **Certains appels ne sont jamais relancés**, comme la mise à la corbeille, la purge, la restauration et le déplacement, car un second essai pourrait avoir un autre effet.
- **Les importations** demandent au serveur comment s’est terminé un essai non confirmé avant de réessayer, pour qu’un fichier ne soit pas stocké deux fois.

## Types d’erreurs

| JavaScript | Java | Signification |
|---|---|---|
| `DosyaApiError` | `DosyaApiException` | L’API a répondu avec un code d’erreur. |
| `DosyaTimeoutError` | `DosyaTimeoutException` | Un essai a dépassé le délai et il ne restait aucune nouvelle tentative. |
| `DosyaNetworkError` | `DosyaNetworkException` | Aucune réponse n’est arrivée. |
| `DosyaUploadError` | `DosyaUploadException` | Une importation s’est arrêtée ; l’erreur contient l’identifiant de session. |

La reprise fonctionne pour les fichiers de plus de 50 Mio, qui sont envoyés en parties. Elle ignore les parties que le serveur a déjà reçues et refuse un fichier dont la taille diffère de l’original. Un fichier plus petit est envoyé en une seule requête : après un échec, lancez plutôt une nouvelle importation. Tenter de le reprendre lève une nouvelle erreur d’importation.

Le type d’erreur de délai est une sous-classe du type réseau : interceptez-le en premier. En Java, toutes ces exceptions sont non vérifiées et étendent `DosyaException`. Une erreur d’API expose le code HTTP, le message de l’API, un code machine s’il existe (par exemple `version_conflict`, `folder_locked` ou `quota`) et le délai de nouvelle tentative en secondes.

```javascript
try {
  await client.upload.file({ workspaceId, fileName: "report.pdf", body });
} catch (err) {
  if (err instanceof DosyaUploadError) {
    // Only a multipart upload (over 50 MiB) can be resumed.
    await client.upload.resume(err.sessionId, body);
  } else if (err instanceof DosyaApiError) {
    console.error(err.status, err.code, err.errorMessage, err.retryAfter);
  } else if (err instanceof DosyaTimeoutError) {
    console.error("timed out after", err.timeoutMs, "ms");
  } else if (err instanceof DosyaNetworkError) {
    console.error("no response", err.cause);
  } else {
    throw err;
  }
}
```

```java
try {
    client.upload().file(UploadParams.fromPath(workspaceId, path));
} catch (DosyaUploadException e) {
    // Only a multipart upload (over 50 MiB) can be resumed.
    client.upload().resume(e.getSessionId(), UploadSource.ofPath(path));
} catch (DosyaApiException e) {
    System.err.println(e.getStatus() + " " + e.getCode() + " " + e.getRequestId());
} catch (DosyaTimeoutException e) {
    System.err.println("timed out after " + e.getTimeoutMs() + " ms");
} catch (DosyaNetworkException e) {
    System.err.println("no response: " + e.getCause());
}
```

## Étapes

1. Réglez maxRetries, baseDelay et maxDelay sur le client uniquement si le rythme de nouvelles tentatives par défaut ne convient pas à votre tâche.
2. Ajoutez un rappel onRateLimit pour consigner le nombre de requêtes restantes avant la réinitialisation de la limite.
3. Interceptez d’abord l’erreur d’importation et, pour un fichier de plus de 50 Mio, passez son identifiant de session à resume avec le même fichier.
4. Lisez le code HTTP et le code machine d’une erreur d’API pour choisir entre corriger la requête et attendre.
5. Considérez un dépassement de délai ou une erreur réseau sur un déplacement, une mise à la corbeille ou une autre modification comme un résultat inconnu, et vérifiez l’élément avant de répéter l’opération.
6. Consignez le code HTTP, le code machine et, en Java, l’identifiant de requête, mais jamais la clé API.

## Résultat attendu

Les coupures brèves et les limites de fréquence passent sans que votre code s’en aperçoive, une grosse importation interrompue reprend sans renvoyer les parties déjà terminées, et chaque échec restant parvient à votre gestionnaire sous l’un des quatre types d’erreurs, avec assez de détails pour agir.

## Guides associés

- [Premiers pas avec le SDK JavaScript](/developers/sdk-javascript-get-started)
- [Premiers pas avec le SDK Java](/developers/sdk-java-get-started)
- [Gérer les limites de fréquence des requêtes de l’API dosya](/developers/api-rate-limit-handling)
- [Gérer les erreurs et la pagination de l’API REST](/developers/api-errors-pagination)

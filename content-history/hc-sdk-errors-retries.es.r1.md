---
{
  "articleId": "hc-sdk-errors-retries",
  "locale": "es",
  "revision": 1,
  "title": "Gestiona errores y reintentos en los SDK de dosya",
  "summary": "Descubre qué solicitudes reintentan por ti los SDK de JavaScript y Java, qué tipos de error lanzan y cómo reanudar una subida que se detuvo a medias.",
  "category": "developers",
  "articleSlug": "sdk-errors-retries",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a the dosya-js repository (README.md, src/http.ts, src/errors.ts, src/types/common.ts, src/resources/{upload,remote-downloads}.ts) and apps/sdk-java/{README.md,CHANGELOG.md}, apps/sdk-java/src/main/java/dev/dosya/sdk/DosyaClientOptions.java y exception/*.java. Los dos ejemplos se comprobaron o compilaron frente a dosyadev 0.2.0 y dosya-java 0.3.0. No se probó el ritmo de los reintentos con respuestas 429 y 5xx reales de producción.",
  "related": [
    "hc-sdk-javascript-get-started",
    "hc-sdk-java-get-started",
    "hc-api-rate-limit-handling",
    "hc-api-errors-pagination",
    "hc-api-upload-idempotency"
  ],
  "keywords": [
    "reintentos del sdk",
    "DosyaApiError",
    "DosyaApiException",
    "límite de solicitudes 429 en el sdk",
    "reanudar subida con el sdk",
    "tiempo de espera del sdk",
    "gestión de errores del sdk de dosya"
  ],
  "sourceRevision": 1,
  "sourceHash": "5a4c1ae90d7d65d22b1bc7b9c1cf4ae6b59cfbec4761a9e368d596a6df41c391"
}
---
Los dos SDK oficiales, `dosyadev` para JavaScript y `dosya-java`, siguen las mismas reglas ante los fallos. Solo reintentan una solicitud cuando repetirla no puede cambiar el resultado, y para todo lo demás te devuelven un error con tipo. Conocer esas reglas te dice qué fallos tiene que seguir gestionando tu propio código.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" alt="Cuatro paneles: ajustar los reintentos, capturar un error de la API, reanudar una subida detenida y registrar el resultado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Un POST fallido nunca se repite automáticamente, así que un reintento no puede crear un segundo enlace para compartir ni un segundo webhook. <a class="workflow-map-full" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué reintentan los SDK por ti

- **GET, HEAD, PUT y DELETE** se vuelven a intentar tras un error del servidor (5xx), un tiempo de espera agotado o una conexión cortada. La espera se duplica cada vez, empezando en 500 ms, con algo de variación aleatoria, y nunca supera los 30 segundos. De forma predeterminada hay tres reintentos, así que como mucho cuatro intentos en total.
- **POST y PATCH** solo se repiten tras un 429 que incluya `Retry-After`. La API lo envía antes de hacer ningún trabajo, así que repetir es seguro.
- **Un 429 sin `Retry-After`** es un límite del servicio, como un tope diario, y se lanza de inmediato.
- **Una espera mayor que el retraso máximo** no se hace. El SDK lanza el error con el retraso de reintento ya indicado, para que decida tu planificador de tareas.
- **Algunas llamadas nunca se reintentan,** como mover a la papelera, purgar, restaurar y mover, porque un segundo intento podría significar otra cosa.
- **Las subidas** preguntan al servidor cómo terminó un intento sin confirmar antes de volver a intentarlo, para que un archivo no se guarde dos veces.

## Tipos de error

| JavaScript | Java | Significado |
|---|---|---|
| `DosyaApiError` | `DosyaApiException` | La API respondió con un estado de error. |
| `DosyaTimeoutError` | `DosyaTimeoutException` | Un intento agotó su tiempo y no quedaban reintentos. |
| `DosyaNetworkError` | `DosyaNetworkException` | No llegó ninguna respuesta. |
| `DosyaUploadError` | `DosyaUploadException` | Una subida se detuvo. Incluye el id de la sesión. |

Reanudar funciona con archivos de más de 50 MiB, que viajan por partes. Se salta las partes que el servidor ya tiene y rechaza un archivo cuyo tamaño no coincide con el original. Un archivo más pequeño se sube en una sola solicitud, así que tras un fallo empiezas una subida nueva. Si intentas reanudarlo, se lanza un nuevo error de subida.

El tipo de tiempo de espera es una subclase del tipo de red, así que captúralo primero. En Java, todos son no comprobados y extienden `DosyaException`. Un error de la API expone el estado HTTP, el mensaje de la API, un código para máquinas cuando existe (por ejemplo `version_conflict`, `folder_locked` o `quota`) y el retraso de reintento en segundos.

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

## Pasos

1. Configura maxRetries, baseDelay y maxDelay en el cliente solo si el ritmo de reintentos predeterminado no encaja con tu tarea.
2. Añade una función onRateLimit para registrar cuántas solicitudes quedan antes de que se reinicie el límite.
3. Captura primero el error de subida y, en un archivo de más de 50 MiB, pasa su id de sesión a resume con el mismo archivo.
4. Lee el estado y el código de un error de la API para decidir entre corregir la solicitud o esperar.
5. Trata un tiempo de espera agotado o un error de red al mover, mover a la papelera o hacer otro cambio como un resultado desconocido, y comprueba el elemento antes de repetirlo.
6. Registra el estado y el código del error y, en Java, el id de la solicitud, pero nunca la clave de API.

## Resultado esperado

Las caídas breves y los límites de solicitudes pasan sin que tu código lo note, una subida grande interrumpida continúa sin volver a enviar las partes terminadas, y cada fallo restante llega a tu gestor como uno de los cuatro tipos de error, con detalle suficiente para actuar.

## Guías relacionadas

- [Empieza con el SDK de JavaScript](/developers/sdk-javascript-get-started)
- [Empieza con el SDK de Java](/developers/sdk-java-get-started)
- [Gestiona límites de solicitudes de la API de dosya](/developers/api-rate-limit-handling)
- [Gestiona errores y paginación de la API REST](/developers/api-errors-pagination)

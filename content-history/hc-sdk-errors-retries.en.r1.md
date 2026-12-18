---
{
  "articleId": "hc-sdk-errors-retries",
  "locale": "en",
  "revision": 1,
  "title": "Handle errors and retries in the dosya SDKs",
  "summary": "Learn which requests the JavaScript and Java SDKs retry for you, which error types they throw, and how to resume an upload that stopped partway.",
  "category": "developers",
  "articleSlug": "sdk-errors-retries",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against the dosya-js repository (README.md, src/http.ts, src/errors.ts, src/types/common.ts, src/resources/{upload,remote-downloads}.ts) and apps/sdk-java/{README.md,CHANGELOG.md}, apps/sdk-java/src/main/java/dev/dosya/sdk/DosyaClientOptions.java and exception/*.java. Both samples were type-checked or compiled against dosyadev 0.2.0 and dosya-java 0.3.0. Retry timing against real 429 and 5xx responses from production was not tested.",
  "related": [
    "hc-sdk-javascript-get-started",
    "hc-sdk-java-get-started",
    "hc-api-rate-limit-handling",
    "hc-api-errors-pagination",
    "hc-api-upload-idempotency"
  ],
  "keywords": [
    "sdk retry",
    "DosyaApiError",
    "DosyaApiException",
    "sdk rate limit 429",
    "resume upload sdk",
    "sdk timeout",
    "dosya sdk error handling"
  ]
}
---
Both official SDKs, `dosyadev` for JavaScript and `dosya-java`, follow the same rules for failures. They retry a request only when repeating it cannot change the result, and they hand you a typed error for everything else. Knowing those rules tells you which failures your own code still has to handle.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" alt="Four panels show tuning retries, catching an API error, resuming a stopped upload and logging the outcome." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>A failed POST is never replayed automatically, so a retry cannot create a second share link or webhook. <a class="workflow-map-full" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## What the SDKs retry for you

- **GET, HEAD, PUT and DELETE** are tried again after a server error (5xx), a timeout or a dropped connection. The wait doubles each time, starting at 500 ms, with some random jitter, and never exceeds 30 seconds. By default there are three retries, so up to four attempts in total.
- **POST and PATCH** are repeated only after a 429 that carries `Retry-After`. The API sends that before doing any work, so the repeat is safe.
- **A 429 without `Retry-After`** is a business limit, such as a daily cap, and is thrown at once.
- **A wait longer than the maximum delay** is not slept. The error is thrown with the retry delay filled in, so your job scheduler can decide.
- **Some calls are never retried,** such as trashing, purging, restoring and moving, because a second attempt could mean something different.
- **Uploads** ask the server how an unconfirmed attempt ended before trying again, so a file is not stored twice.

## Error types

| JavaScript | Java | Meaning |
|---|---|---|
| `DosyaApiError` | `DosyaApiException` | The API answered with an error status. |
| `DosyaTimeoutError` | `DosyaTimeoutException` | An attempt ran out of time and no retry was left. |
| `DosyaNetworkError` | `DosyaNetworkException` | No response arrived at all. |
| `DosyaUploadError` | `DosyaUploadException` | An upload stopped; it carries the session id. |

Resuming works for files larger than 50 MiB, which travel in parts. It skips the parts the server already has and refuses a file whose size differs from the original. A smaller file goes up in a single request, so after a failure you start a fresh upload instead; resuming it throws a new upload error.

The timeout type is a subclass of the network type, so catch it first. In Java all of these are unchecked and extend `DosyaException`. An API error exposes the HTTP status, the API's message, a machine code when one exists (for example `version_conflict`, `folder_locked` or `quota`) and the retry delay in seconds.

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

## Steps

1. Set maxRetries, baseDelay and maxDelay on the client only if the default retry timing does not suit your job.
2. Add an onRateLimit callback to log how many requests remain before the limit resets.
3. Catch the upload error first and, for a file over 50 MiB, pass its session id to resume with the same file.
4. Read the status and code on an API error to decide between fixing the request and waiting.
5. Treat a timeout or network error on a move, trash or other change as unknown and check the item before repeating it.
6. Log the error status, code and, in Java, the request id, and never the API key.

## Expected result

Short outages and rate limits pass without your code noticing, an interrupted large upload continues without sending finished parts again, and every remaining failure reaches your handler as one of the four error types with enough detail to act on.

## Related guides

- [Get started with the JavaScript SDK](/developers/sdk-javascript-get-started)
- [Get started with the Java SDK](/developers/sdk-java-get-started)
- [Handle Dosya API rate limits](/developers/api-rate-limit-handling)
- [Handle REST API errors and pagination](/developers/api-errors-pagination)

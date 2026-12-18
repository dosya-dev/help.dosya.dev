---
{
  "articleId": "hc-sdk-errors-retries",
  "locale": "de",
  "revision": 1,
  "title": "Fehler und Wiederholungen in den dosya-SDKs behandeln",
  "summary": "Erfahren, welche Anfragen die SDKs für JavaScript und Java selbst wiederholen, welche Fehlertypen sie auslösen und wie Sie einen unterbrochenen Upload fortsetzen.",
  "category": "developers",
  "articleSlug": "sdk-errors-retries",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand des Repositorys dosya-js (README.md, src/http.ts, src/errors.ts, src/types/common.ts, src/resources/{upload,remote-downloads}.ts) sowie apps/sdk-java/{README.md,CHANGELOG.md}, apps/sdk-java/src/main/java/dev/dosya/sdk/DosyaClientOptions.java und exception/*.java quellengeprüft. Beide Beispiele wurden gegen dosyadev 0.2.0 und dosya-java 0.3.0 typgeprüft bzw. kompiliert. Das Wiederholungsverhalten bei echten 429- und 5xx-Antworten aus der Produktion wurde nicht getestet.",
  "related": [
    "hc-sdk-javascript-get-started",
    "hc-sdk-java-get-started",
    "hc-api-rate-limit-handling",
    "hc-api-errors-pagination",
    "hc-api-upload-idempotency"
  ],
  "keywords": [
    "SDK Wiederholung",
    "DosyaApiError",
    "DosyaApiException",
    "SDK Anfragelimit 429",
    "Upload im SDK fortsetzen",
    "SDK Zeitüberschreitung",
    "dosya SDK Fehlerbehandlung"
  ],
  "sourceRevision": 1,
  "sourceHash": "5a4c1ae90d7d65d22b1bc7b9c1cf4ae6b59cfbec4761a9e368d596a6df41c391"
}
---
Beide offiziellen SDKs, `dosyadev` für JavaScript und `dosya-java`, folgen bei Fehlern denselben Regeln. Sie wiederholen eine Anfrage nur, wenn die Wiederholung das Ergebnis nicht verändern kann, und geben Ihnen für alles andere einen typisierten Fehler. Wer diese Regeln kennt, weiß, welche Fehler der eigene Code noch behandeln muss.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" alt="Vier Schritte: Wiederholungen einstellen, einen API-Fehler abfangen, einen unterbrochenen Upload fortsetzen und das Ergebnis protokollieren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ein fehlgeschlagener POST wird nie automatisch wiederholt. Eine Wiederholung kann also keinen zweiten Freigabelink und keinen zweiten Webhook erzeugen. <a class="workflow-map-full" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was die SDKs für Sie wiederholen

- **GET, HEAD, PUT und DELETE** werden nach einem Serverfehler (5xx), einer Zeitüberschreitung oder einer abgebrochenen Verbindung erneut versucht. Die Wartezeit verdoppelt sich jedes Mal, beginnend bei 500 ms, mit etwas zufälliger Streuung, und überschreitet nie 30 Sekunden. Standardmäßig gibt es drei Wiederholungen, also bis zu vier Versuche insgesamt.
- **POST und PATCH** werden nur nach einer 429-Antwort mit `Retry-After` wiederholt. Die API sendet diese, bevor sie etwas ausführt. Die Wiederholung ist also sicher.
- **Eine 429-Antwort ohne `Retry-After`** steht für ein fachliches Limit, etwa ein Tageslimit, und wird sofort ausgelöst.
- **Eine Wartezeit über der maximalen Verzögerung** wird nicht abgewartet. Der Fehler wird mit eingetragener Wartezeit ausgelöst, sodass Ihr Job-Scheduler entscheiden kann.
- **Manche Aufrufe werden nie wiederholt,** etwa das Verschieben in den Papierkorb, endgültiges Löschen, Wiederherstellen und Verschieben, weil ein zweiter Versuch etwas anderes bedeuten könnte.
- **Uploads** fragen vor einem neuen Versuch beim Server nach, wie ein unbestätigter Versuch ausgegangen ist. So wird eine Datei nicht doppelt gespeichert.

## Fehlertypen

| JavaScript | Java | Bedeutung |
|---|---|---|
| `DosyaApiError` | `DosyaApiException` | Die API hat mit einem Fehlerstatus geantwortet. |
| `DosyaTimeoutError` | `DosyaTimeoutException` | Ein Versuch hat das Zeitlimit überschritten, und keine Wiederholung war mehr übrig. |
| `DosyaNetworkError` | `DosyaNetworkException` | Es kam überhaupt keine Antwort. |
| `DosyaUploadError` | `DosyaUploadException` | Ein Upload wurde unterbrochen. Der Fehler enthält die Sitzungs-ID. |

Fortsetzen funktioniert bei Dateien über 50 MiB, die in Teilen übertragen werden. Es überspringt die Teile, die der Server bereits hat, und lehnt eine Datei ab, deren Größe vom Original abweicht. Eine kleinere Datei wird in einer einzigen Anfrage hochgeladen. Nach einem Fehler starten Sie dann einen neuen Upload. Ein Fortsetzungsversuch löst einen neuen Upload-Fehler aus.

Der Typ für Zeitüberschreitungen ist eine Unterklasse des Netzwerktyps. Fangen Sie ihn deshalb zuerst ab. In Java sind alle diese Typen ungeprüft und erweitern `DosyaException`. Ein API-Fehler liefert den HTTP-Status, die Meldung der API, einen maschinenlesbaren Code, sofern vorhanden (etwa `version_conflict`, `folder_locked` oder `quota`), und die Wartezeit in Sekunden.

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

## Schritte

1. Setzen Sie maxRetries, baseDelay und maxDelay am Client nur, wenn das Standardverhalten für Wiederholungen nicht zu Ihrem Job passt.
2. Ergänzen Sie einen onRateLimit-Callback, um zu protokollieren, wie viele Anfragen bis zum Zurücksetzen des Limits verbleiben.
3. Fangen Sie zuerst den Upload-Fehler ab und übergeben Sie bei einer Datei über 50 MiB seine Sitzungs-ID zusammen mit derselben Datei an die Fortsetzung.
4. Lesen Sie bei einem API-Fehler Status und Code, um zu entscheiden, ob Sie die Anfrage korrigieren oder warten.
5. Behandeln Sie eine Zeitüberschreitung oder einen Netzwerkfehler beim Verschieben, beim Verschieben in den Papierkorb oder bei einer anderen Änderung als ungeklärt und prüfen Sie das Element, bevor Sie die Aktion wiederholen.
6. Protokollieren Sie Fehlerstatus, Code und in Java die Anfrage-ID, aber nie den API-Schlüssel.

## Erwartetes Ergebnis

Kurze Ausfälle und Anfragelimits gehen vorbei, ohne dass Ihr Code etwas merkt. Ein unterbrochener großer Upload läuft weiter, ohne fertige Teile erneut zu senden, und jeder verbleibende Fehler erreicht Ihren Handler als einer der vier Fehlertypen, mit genug Angaben, um zu handeln.

## Weitere Anleitungen

- [Erste Schritte mit dem JavaScript-SDK](/developers/sdk-javascript-get-started)
- [Erste Schritte mit dem Java-SDK](/developers/sdk-java-get-started)
- [dosya-API-Anfragelimits behandeln](/developers/api-rate-limit-handling)
- [REST-API-Fehler und Seiten behandeln](/developers/api-errors-pagination)

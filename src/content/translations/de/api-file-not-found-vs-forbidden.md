---
{
  "articleId": "hc-api-file-not-found-vs-forbidden",
  "locale": "de",
  "revision": 1,
  "title": "Nicht verfügbare von verweigerten API-Dateien unterscheiden",
  "summary": "Deuten Sie 404- und 403-Antworten zu Dateien richtig, ohne fremde Kennungen zu testen, verborgene Ressourcen offenzulegen oder fehlende Berechtigungen als Löschung zu verstehen.",
  "category": "developers",
  "articleSlug": "api-file-not-found-vs-forbidden",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/access/files-page.ts, apps/api/src/pages/api/files/[id]/member-anchor.homes.unit.test.ts, apps/api/src/pages/api/files/[id]/index.folder-lock.unit.test.ts geprüft. Die überarbeitete Ausgabe wurde noch nicht gegen 403- und 404-Antworten in Produktion geprüft.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "API Datei fehlt oder Zugriff verweigert",
    "REST API Lesezugriff",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "eab50dc87cb42cb262889c26d57944a7226a13e5a4076d380c027114499e1c3b"
}
---
Eine Dateianfrage kann mit 404 antworten, um eine Ressource nicht offenzulegen. Der Status allein beweist daher keine Löschung. Prüfen Sie nur Kennungen, die Ihre Integration zuvor rechtmäßig erhalten hat.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14.webp" alt="Vier Schritte: vertrauenswürdige Datei-ID verwenden, API-Schlüssel und Workspace prüfen, Status und Fehlertext von 403 oder 404 sichern und die Ursache ohne Erraten von IDs beheben." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: vertrauenswürdige Datei-ID verwenden, API-Schlüssel und Workspace prüfen, Status und Fehlertext von 403 oder 404 sichern und die Ursache ohne Erraten von IDs beheben. <a class="workflow-map-full" href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Mögliche Bedeutung der Antworten

Bei `GET /api/files/:id` deckt 404 `File not found` unbekannte oder nicht auflösbare IDs, für den Anfragenden verborgene Dateien und WordPress-Website-Schlüssel außerhalb ihres Website-Ordners ab. Die gemeinsame Antwort verrät nicht, ob die Datei existiert.

Eine aufgelöste Datei kann bei fehlender Workspace-Mitgliedschaft 403 `Access denied` liefern. Andere 403-Antworten nennen engere Ursachen: `You don't have access to the files page`, `This file is outside the folder you're confined to`, ein strukturiertes `folder_locked`-Ergebnis, eine falsche Workspace-Bindung oder die API-Schlüsselberechtigung beziehungsweise das Protokoll.

## Schritte

1. Beginnen Sie mit einer zuvor an dieselbe Integration gelieferten Datei-ID. Notieren Sie den erwarteten Workspace, Ordner und die Identität des API-Schlüssels.
2. Prüfen Sie, ob die Zugangsdaten vollständig, noch gültig, für REST API erlaubt und ohne Ordneranker sind.
3. Vergleichen Sie die Workspace-Bindung mit dem bekannten Datei-Workspace. Prüfen Sie die aktuelle Mitgliedschaft.
4. Rufen Sie `GET /api/files/:id` auf. Bewahren Sie den genauen Status und bereinigten Fehlerinhalt auf, statt beides als „fehlt“ zusammenzufassen.
5. Beheben Sie bei 403 die genannte Berechtigungs-, Protokoll-, Bindungs-, Rollen-, Ordner- oder Sperrregel. Prüfen Sie bei 404 vertrauenswürdigen App-Zustand und dosya-Oberfläche, statt benachbarte IDs zu testen.
6. Wiederholen Sie die bekannte ID erst nach Korrektur der Ursache. Bleibt die datenschützende 404, gilt die Datei für diesen Anfragenden als nicht verfügbar.

## Sicheres Clientverhalten

Listen Sie keine geratenen `file_…`-Werte auf, um Fälle zu unterscheiden. Eine verborgene Datei verhält sich absichtlich wie eine fehlende. Gewöhnliche API-Schlüssel mit Ordneranker werden vor diesem Handler bei allen REST-Dateianfragen abgelehnt, selbst wenn der Anker die Datei enthält. Nutzen Sie dafür WebDAV oder S3.

Die strukturierte Sperrantwort ist HTTP 403 mit `error:"folder_locked"`, der `folder_id` und `lock_mode:"full_lock"`. Sie liefert Personen mit Zugriffsberechtigung genügend Informationen zum Entsperrverfahren. Eine verborgene Datei bleibt dagegen bei 404.

## Erwartetes Ergebnis

Der Client behandelt 404 datenschützend als nicht verfügbar und zeigt berechtigten Verantwortlichen genaue 403-Ursachen. Er nutzt keine fremden Kennungen, um das Vorhandensein privater Daten abzuleiten.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referenz zu nicht verfügbaren oder verweigerten API-Dateien: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu nicht verfügbaren oder verweigerten API-Dateien: dosya-REST-API-Übersicht mit Links zum Anfordern eines API-Schlüssels und zu SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Weitere Anleitungen

- [Dateien über die API auflisten](/developers/api-list-files)
- [API-Fehler behandeln](/developers/api-errors-pagination)

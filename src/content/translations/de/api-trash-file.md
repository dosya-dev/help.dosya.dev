---
{
  "articleId": "hc-api-trash-file",
  "locale": "de",
  "revision": 1,
  "title": "Eine Datei per API in den Papierkorb verschieben",
  "summary": "Verschieben Sie eine Datei mit trash_only idempotent in den Papierkorb und prüfen Sie die Gelöscht-Liste. Wiederholen Sie keinen bloßen DELETE, der sonst alle Versionen endgültig löscht.",
  "category": "developers",
  "articleSlug": "api-trash-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/lib/files/delete-mode.ts; apps/api/src/pages/api/files/index.ts; apps/api/src/lib/access/rest-scope.ts geprüft. Keine Produktionsdaten gelöscht.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "Datei per API in Papierkorb verschieben",
    "REST-API-Änderungen absichern",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "1ba14ae01cd0765e32799d982d1bdb1708684da9ba013e1bed867c77eafb6ecb"
}
---
Nutzen Sie `DELETE /api/files/:id?trash_only=1` für wiederherstellbares Löschen in Automatisierungen. So lässt sich der Aufruf idempotent wiederholen. Ein bloßer DELETE hängt vom Zustand ab: Er verschiebt eine nicht gelöschte Datei in den Papierkorb, löscht eine bereits dort liegende Datei aber endgültig.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" alt="Vier Schritte: nicht gelöschte Datei lesen, wiederherstellbar löschen, die sichere Antwort prüfen und dieselbe ID im Papierkorb finden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: nicht gelöschte Datei lesen, wiederherstellbar löschen, die sichere Antwort prüfen und dieselbe ID im Papierkorb finden. <a class="workflow-map-full" href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Nutzen Sie einen API-Schlüssel mit Vollzugriff. Die Workspace-Rolle braucht `delete_own_files` für Dateien des Anfragenden oder `delete_any_file` für Dateien anderer Personen.
- Notieren Sie Datei-ID, Name, Versionszahl und aktuellen Elternordner vor dem Löschen.
- Gelöschte Elemente belegen bis zum endgültigen Löschen weiter Speicher. Endgültiges Löschen ist nicht rückgängig zu machen.

## Schritte

1. Lesen Sie die Zielmetadaten und prüfen Sie die ID im gewünschten Workspace. Stoppen Sie bei einer bereits gelöschten Datei, sofern der Auftrag diesen Zustand nicht ausdrücklich behandelt.
2. Senden Sie `DELETE /api/files/file_id?trash_only=1` mit Bearer-Token. Lassen Sie `permanent=1` weg. Beide Flags dürfen nicht kombiniert werden.
3. Akzeptieren Sie beim ersten Papierkorbverschieben `{ "ok": true, "permanent": false }`. Eine sichere Wiederholung kann `{ "ok": true, "already_trashed": true }` liefern.
4. Fragen Sie `GET /api/files?deleted=1` ab und finden Sie dieselbe ID. Das Fehlen in der normalen Liste reicht nicht als Beleg. Filter und Seiten können Elemente ebenfalls verbergen.
5. Speichern Sie die Papierkorbantwort beim Auftrag. Senden Sie keinen zweiten bloßen DELETE als allgemeine Wiederholung. Der Server würde den Papierkorbzustand als Anlass zum endgültigen Löschen werten.
6. Senden Sie `DELETE /api/files/file_id?permanent=1` nur bei ausdrücklich genehmigtem endgültigem Entfernen. Prüfen Sie, ob die Datei aus der Gelöscht-Liste verschwunden ist. Diese Aktion und alle Versionen sind nicht wiederherstellbar.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="dosya-Entwicklerübersicht mit API- und SDK-Einstiegen zum Verschieben einer Datei in den Papierkorb." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Entwicklerübersicht liefert die API- und SDK-Einstiege aus „Eine Datei per API in den Papierkorb verschieben“. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die sichere Anfrage verschiebt eine nicht gelöschte Datei in den Papierkorb. Wiederholung meldet `already_trashed` statt endgültigem Löschen. Die Speichernutzung sinkt erst nach separat angefordertem endgültigem Löschen.

## Fehlerbehebung

**Datei fehlt in der Gelöscht-Liste.** Prüfen Sie Seiten, Workspace und Antwortstatus vor einer Wiederholung.

**Anfrage liefert 403.** Prüfen Sie Vollzugriff, Berechtigung für eigene/fremde Dateien und Sperrregeln.

**Antwort auf bloßen DELETE verloren.** Prüfen Sie die normale und die Gelöscht-Liste, bevor Sie den Aufruf wiederholen. Wiederholen Sie ihn nur mit Absicherung, falls das Element bereits im Papierkorb liegen könnte.

## Weitere Anleitungen

- [Ordneraktionen verwenden](/developers/api-folder-operations)
- [REST-API-Schnellstart](/developers/rest-api-quickstart)

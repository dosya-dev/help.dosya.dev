---
{
  "articleId": "hc-extension-save-confirmation-missing",
  "locale": "de",
  "revision": 1,
  "title": "Speichervorgang ohne Bestätigung in der Erweiterung prüfen",
  "summary": "Prüfen Sie bei fehlender Benachrichtigung Recent saves und den genauen Status. Wiederholen Sie die bestehende Speicherzeile, ohne erneut aufzunehmen.",
  "category": "extension",
  "articleSlug": "extension-save-confirmation-missing",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/lib/upload/one-shot.ts, apps/extension/src/lib/queue/runner.ts, apps/extension/src/lib/background/handlers.ts, apps/extension/src/entrypoints/background.ts geprüft. Produktivverhalten zu „Speichervorgang ohne Bestätigung in der Erweiterung prüfen“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "Speicherbestätigung der Erweiterung fehlt",
    "Fehlerbehebungsdetails der Browser-Erweiterung",
    "Dosya-Hilfe",
    "Datei im Browser hochladen"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebbb33fb36f9995721a42a8a20a3aebc65b8e1add16e0c727d6ddc7b3b14b86d"
}
---
Eine fehlende Systemmeldung bedeutet nicht, dass der Speichervorgang gescheitert ist. Safari hat keine Erweiterungs-Benachrichtigungs-API. Andere Browser können Meldungen unterdrücken, während der Upload-Eintrag unter **Recent saves** bleibt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" alt="Vier Felder: erzeugten Namen finden, Warteschlangenstatus lesen, bestehende Zeile wiederholen und fertige Datei über ihre ID öffnen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nutzen Sie bei fehlender Meldung Recent saves als Beleg und wiederholen Sie den erfassten Upload, statt die Seite neu aufzunehmen. <a class="workflow-map-full" href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Suchen Sie im Popup unter **Recent saves** den erzeugten Namen, keinen selbst eingegebenen. Die Erweiterung hat keine Namenswahl vor dem Speichern.
2. Warten Sie, bis die aktiven Zustände **Waiting for network**, **Rate limited** oder **Finishing an earlier attempt** beendet sind. Das Popup lädt den Status etwa alle zwei Sekunden neu.
3. Bei **Signed out** melden Sie sich neu an und kehren Sie zur Zeile zurück. **Capture is gone** bedeutet fehlende gespeicherte Daten. Der Vorgang kann dann nicht abgeschlossen werden.
4. Wählen Sie bei wiederholbarem Upload-Fehler einmal **Retry now**, damit die Zeile ihre Idempotenzkennung behält. Eine Wiederholung nach Bildberechtigungsfehler erfasst die Quelle neu und ersetzt die Fehlerzeile. Wenn Sie die Seitenaktion selbst erneut ausführen, entsteht immer ein separater Eintrag.
5. Öffnen Sie den Zeileninhalt nach dem Fertig-Häkchen. Er verlinkt direkt auf `app.dosya.dev/files?view=<fileId>`.
6. Prüfen Sie die genaue Datei und das Ziel in Dosya. Ohne Betriebssystemmeldung **Saved to dosya** ist die Popup-Zeile maßgeblich.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Dosya-Autorisierungsseite bei Warteschlangenstatus Signed out mit nötiger neuer Anmeldung." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Kehren Sie nach der Anmeldung zur bestehenden Fehlerzeile zurück. Wählen Sie Retry now, statt neu aufzunehmen. <a href="/screenshots/extension-consent-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die ursprüngliche Zeile öffnet entweder eine fertige Datei oder nennt einen konkreten endgültigen Fehlergrund. Eine unterdrückte Meldung, besonders unter Safari, führt nicht mehr zu einer unnötigen zweiten Aufnahme.

Das Popup zeigt nur die zehn neuesten lokalen Zeilen. Ältere Belege können in Dosya weiterbestehen, auch wenn sie in dieser verkürzten Ansicht nicht mehr erscheinen.

## Verwandte Anleitungen

- [Browser-Erweiterung neu verbinden](/extension/extension-reconnect)
- [Erweiterungsberechtigungen prüfen](/extension/extension-permissions)

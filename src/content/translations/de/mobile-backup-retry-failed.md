---
{
  "articleId": "hc-mobile-backup-retry-failed",
  "locale": "de",
  "revision": 1,
  "title": "Fehlerhafte Elemente der mobilen Sicherung erneut versuchen",
  "summary": "Setzen Sie alle Sicherungsfehler gemeinsam zurück. Beachten Sie die unterschiedlichen Grenzen von fünf Versuchen sowie Größenüberschreitungen und blockierende Pausen.",
  "category": "files",
  "articleSlug": "mobile-backup-retry-failed",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/app/backup-failed.tsx, apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/ledger.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/src/backup/transport/backgroundTransport.ts, apps/mobile/src/backup/ui/ActivityFeed.tsx und apps/mobile/src/backup/ui/CoverageRing.tsx geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "Fehlerhafte mobile Sicherung erneut versuchen",
    "Status und Widgets der mobilen Sicherung",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "cdd73d03f230debc29185cca3a011fc70fc0e5c5d2040da2707571db274dd5f5"
}
---
Die Ansicht **Problemfälle** von dosya zeigt jeden Eintrag im Sicherungsregister mit dem aktuellen Status `error`, schon vor dem fünften Versuch. Für Wiederholungen gelten unterschiedliche Regeln bei Vordergrundverarbeitung, Vorbereitung im Hintergrund und nativer Hintergrundübertragung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" alt="Mobile Sicherungsfehler: Failed items öffnen, alle Fehler prüfen, gemeinsame Ursache beheben, einmal Retry all auslösen, getrennten Paused-Zustand aufheben und aktuelle Ergebnisse prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobile Sicherungsfehler: **Failed items** öffnen, alle Fehler prüfen, gemeinsame Ursache beheben, einmal **Retry all** auslösen, den getrennten **Paused**-Zustand aufheben und aktuelle Ergebnisse prüfen. <a class="workflow-map-full" href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-failed-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Was die Ansicht enthält**

Öffnen Sie über die Fehlerzahl unter Sicherung die Ansicht **Problemfälle**. Sie lädt alle `error`-Einträge des aktiven Workspace, ob nach einem oder fünf erfolglosen Versuchen. Angezeigt werden höchstens 200 aktuelle Fehlereinträge. Bei mehr steht dort **Die 200 neuesten von _N_ werden angezeigt.** Die Zahl auf der Schaltfläche und das Zurücksetzen berücksichtigen weiterhin die Gesamtzahl im Sicherungsregister.

## Schritte

1. Lesen Sie die Dateinamen und genauen Fehlermeldungen. Beheben Sie die gemeinsame Ursache: Fotozugriff, Lesbarkeit des Originals, Entsperrung oder Berechtigungen des Ziels, Verbindung, Workspace-Speicher oder Mitgliedschaft.
2. Wählen Sie bei unerklärlichen Fehlern **Diese Fehler melden**. Der Bericht enthält die Gesamtzahl aller `error`-Einträge, auch über die 200 angezeigten hinaus.
3. Wählen Sie **1 Element erneut versuchen** oder **Alle _N_ erneut versuchen**. Es gibt weder Elementdetails noch eine Wiederholung einzelner Einträge. Die Sammelaktion setzt jeden `error`-Eintrag des aktiven Workspace auf `pending`, die Versuchszahl auf null und löscht den gespeicherten Fehler. Anschließend startet sie einen Sicherungslauf.
4. Achten Sie auf **Erneuter Versuch: 1 Element** oder **Erneuter Versuch: _N_ Elemente**. Gelingt das Zurücksetzen oder der Start des Laufs nicht, meldet dosya **Der erneute Versuch ist nicht gelungen: _reason_**.
5. Prüfen Sie **Dateien** in der Cloud und öffnen Sie erneut **Problemfälle**. Erfolgreiche Einträge verschwinden. Aktuelle Fehler können mit einer neuen Fehlermeldung und Versuchszahl wieder erscheinen.

### Unterschiedliche Grenzen von fünf Versuchen

Im Vordergrund sind für einen `error`-Eintrag mit weniger als fünf Versuchen spätere Wiederholungsversuche möglich. Nach dem fünften Versuch schließt der Scanner ihn aus. Fehler nativer Hintergrundübertragungen setzen ihn dagegen auf `pending` zurück und erhöhen die Versuchszahl um eins. Bei `attempts < 5` kann die Planung einen neuen Versuch starten.

Ist das Ergebnis der nativen Hintergrundvorbereitung unlesbar, bleibt es ebenfalls `pending`, während die Versuchszahl steigt. Ab fünf wird es von der Planung ausgeschlossen, erhält aber nicht den Status `error`. Es erscheint daher nicht unter **Problemfälle** und reagiert nicht auf **Alle erneut versuchen**. Ist das Original inzwischen lesbar, der Eintrag aber weiterhin blockiert, melden Sie den Fall. Die Fehleransicht kann ihn nicht zurücksetzen.

Eine im Hintergrund vorbereitete leere Datei oder eine abgelehnte Direkt-Upload-Initialisierung erhält sofort den Status `error`. Der Eintrag erscheint unter **Problemfälle** und wartet auch unter fünf Versuchen auf die Sammelwiederholung. Ein Stopp wegen des nativen Vorbereitungsbudgets oder Gerätespeichers zählt nicht als Versuch für das Element.

### Übersprungene Dateien und blockierende Pausen

Einträge unter **Durch Ihr Größenlimit übersprungen** werden nicht erneut versucht. Nutzen Sie **Größenlimit ändern**; mit denselben Einstellungen würden sie erneut übersprungen. Auch diese Liste lädt höchstens 200 aktuelle Einträge, behält aber die Gesamtzahl bei.

Ein Fehler, der den Workspace blockiert, kann beim betroffenen Element gespeichert werden und vor weiteren Elementen separat den Status **Pausiert** setzen. Beheben Sie die Ursache, öffnen Sie die Hauptansicht **Sicherung** und tippen Sie auf die Sicherungstaste **Pausiert** mit **Zum Wiederholen tippen**. **Alle erneut versuchen** setzt Fehlereinträge zurück, hebt diese Workspace-Pause allein aber nicht auf.

Ohne Fehlereinträge oder Größenüberschreitungen steht dort **Bei keinem Element ist ein Fehler aufgetreten. Alle Elemente in diesem Workspace sind entweder abgeschlossen oder warten noch.** Das kann einen ausstehenden Eintrag der Hintergrundvorbereitung an der Versuchsgrenze einschließen, da die Ansicht nur `error`- und `skipped_large`-Einträge prüft.

## Erwartetes Ergebnis

Die Sammelaktion setzt jeden angezeigten oder nicht angezeigten `error`-Eintrag des aktiven Workspace zurück und startet nach Behebung der Ursache einen Lauf. Größenüberschreitungen, eine separate Workspace-Pause und bei `pending` gebliebene Hintergrundvorbereitungen an der Versuchsgrenze erfordern eigene Maßnahmen.

## Verwandte Anleitungen

- [Mobile Sicherung überwachen](/files/mobile-backup-progress)
- [Pausierte Hintergrundsicherung beheben](/troubleshooting/mobile-background-backup)

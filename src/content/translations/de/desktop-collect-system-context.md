---
{
  "articleId": "hc-desktop-collect-system-context",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-Version und Systemdaten erfassen",
  "summary": "Erfassen Sie Dosya-Version, Kanal, System, Workspace, Synchronisierungsübersicht, Fehlerreferenz und Ereigniszeit ohne unnötige private Daten.",
  "category": "desktop",
  "articleSlug": "desktop-collect-system-context",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/ipc.ts, apps/desktop/src/main/bug-report.ts und apps/desktop/src/renderer/lib/bug-report.ts geprüft. Es wurde kein Bericht an den Produktions-Supportdienst gesendet.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "Desktop-Systemdaten erfassen",
    "Desktop-Diagnose und Wiederherstellung",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "c34f7859a03a546570f173516996a8b320d2abefa9528d447c8a70e042ec7381"
}
---
Eine nützliche Desktop-Vorfallsnotiz kennzeichnet Build und Rechner, ohne Dateiinhalte zu kopieren. **Über dosya** liefert eine wiederverwendbare Client-Übersicht. Die Diagnosedaten des Fehlerberichts ergänzen Betriebssystemname, Kernel-Version, Workspace-ID, Seite und erfassten Fehler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" alt="Vier Felder: Angaben unter About dosya erfassen, Copy Details nutzen, Diagnostics zum Vorfall prüfen und unnötige Angaben vor der Weitergabe entfernen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kombinieren Sie den festen Informationsblock aus Über dosya mit den Diagnosedaten des Vorfalls. Entfernen Sie dann Kontodaten oder Geheimnisse, die der automatische Pfadersatz nicht zuverlässig entfernt. <a class="workflow-map-full" href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Start**

- Lassen Sie das betroffene Konto angemeldet und den relevanten Workspace ausgewählt.
- Stellen Sie die Störung einmal nach, sofern dabei keine Daten überschrieben werden können. Notieren Sie sofort die lokale Uhrzeit.

## Schritte

1. Öffnen Sie **Über dosya** und notieren Sie `Version`, **Kanal**, **System** und **Engine**. **System** enthält den erkennbaren Betriebssystemnamen, die Kernel-Version und die Architektur.
2. Wählen Sie **Details kopieren**. Warten Sie, bis die Schaltfläche **Kopiert** zeigt. Die Bestätigung bleibt 1,5 Sekunden. Der kopierte Block enthält auch Konto- und Synchronisierungsdaten, soweit verfügbar.
3. Öffnen Sie **Hilfe → Problem melden…** oder drücken Sie `Cmd/Ctrl+Shift+B`. Senden Sie noch nichts. Prüfen Sie zuerst die Karte Diagnosedaten.
4. Notieren Sie die angezeigten Zeilen **App**, **System**, **Workspace**, **Seite**, **Fehlerreferenz**, **Fehler** und **Synchronisierung**. Der Diagnosewert **System** enthält den erkennbaren Betriebssystemnamen und die Kernel-Version.
5. Ergänzen Sie die Ereigniszeit und die genaue Aktion vor dem Fehler. Diagnosedaten speichern `captured_at` in Unix-Sekunden. Die Karte ersetzt aber nicht Ihre zeitliche Beschreibung des Vorfalls.
6. Kopieren Sie nur die nötigen Angaben in die Support-Unterhaltung. Übliche Benutzerordnerpfade werden durch `<path>` ersetzt. Jede Diagnosezeichenfolge ist auf 300 Zeichen begrenzt. Beliebige Geheimnisse werden jedoch nicht garantiert entfernt.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Desktop-Synchronisierungsaktivität zum Notieren von Ereigniszeit und aktuellem Synchronisierungskontext eines gemeldeten Fehlers." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Ordnen Sie die kopierten Über- und Diagnosedaten anhand des sichtbaren Synchronisierungsstatus und der lokalen Ereigniszeit ein. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Notiz trennt Build- von Vorfallsdaten: Die Angaben unter Über dosya kennzeichnen den installierten Client und den Kanal. Diagnosedaten liefern Betriebssystemdetails, aktive Workspace-ID, Route, Synchronisierungsübersicht und erfassten Fehler.

Erfinden Sie keine fehlenden Zeilen. **Workspace** erfordert einen aktiven Workspace. Fehlerfelder erscheinen nur, wenn der Dialog mit passendem Fehlerkontext geöffnet wurde.

## Verwandte Anleitungen

- [Desktop-Synchronisierung: Fehler beheben](/desktop/sync-issues)
- [Desktop-Problembericht erstellen](/desktop/desktop-problem-report)


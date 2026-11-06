---
{
  "articleId": "hc-desktop-prepare-safe-problem-report",
  "locale": "de",
  "revision": 1,
  "title": "Einen sicheren Desktop-Fehlerbericht vorbereiten",
  "summary": "Bereiten Sie ein nützliches Dosya-Desktop-Support-Ticket vor. Prüfen Sie Screenshot, Diagnosedaten, Dateinamen im Protokoll, Textlänge und mögliche Offenlegung vertraulicher Daten.",
  "category": "desktop",
  "articleSlug": "desktop-prepare-safe-problem-report",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/desktop/src/renderer/components/ReportProblemDialog.tsx, apps/desktop/src/renderer/components/ReportProblemDialog.test.tsx, apps/desktop/src/renderer/lib/bug-report.ts, apps/desktop/src/main/bug-report.ts und apps/desktop/src/main/bug-report.test.ts geprüft. Am Produktions-Supportendpunkt ging kein Ticket ein.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "Sicheren Desktop-Fehlerbericht vorbereiten",
    "Desktop-Diagnose und Wiederherstellung",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "f647628b48405173cbc82b3da66fa733510615be015beb6359a4174fda150ef8"
}
---
Das Desktop-Fehlerformular sendet ein authentifiziertes Support-Ticket. Screenshot und Diagnosedaten sind anfangs aktiviert. Das aktuelle Protokoll muss ausdrücklich aktiviert werden, da es Dateinamen synchronisierter Ordner offenlegen kann.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" alt="Vier Felder: Report a bug öffnen, reproduzierbaren Fehler beschreiben, aktivierte Diagnostics prüfen und über das Protokoll mit enthaltenen Dateinamen entscheiden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Beschreiben Sie den reproduzierbaren Fehler. Prüfen Sie jede Belegquelle, bevor Sie das kontogebundene Support-Ticket senden. <a class="workflow-map-full" href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Start**

- Melden Sie sich zuerst an. Andernfalls fordert der Dialog Sie zum Anmelden und erneuten Öffnen von **Hilfe → Problem melden…** auf.
- Ordnen Sie das Fenster vor dem Senden so an, dass seine sichtbaren Inhalte unbedenklich sind. Der Screenshot entsteht beim Senden, ohne Vorschau.

## Schritte

1. Öffnen Sie **Hilfe → Problem melden…** oder drücken Sie `Cmd/Ctrl+Shift+B`. Der Dialog heißt **Fehler melden** und erstellt ein kontogebundenes Support-Ticket.
2. Beschreiben Sie unter **Was ist passiert? Was hatten Sie stattdessen erwartet?** die kleinste reproduzierbare Schrittfolge, erwartetes und tatsächliches Verhalten sowie die ungefähre Uhrzeit. Bei leerem Text bleibt **Senden** deaktiviert.
3. Prüfen Sie das standardmäßig aktivierte **Fensteraufnahme anhängen**. Verbergen Sie vorher fremde Namen oder Inhalte. Die Aufnahme entsteht erst beim Drücken von **Senden**.
4. Prüfen Sie die aktivierten **Diagnosedaten**: **App**, **System**, **Workspace**, **Seite**, **Fehlerreferenz**, **Fehler** und **Synchronisierung** erscheinen bei vorhandenen Werten. Deaktivieren Sie **Anhängen**, wenn diese Angaben unnötig sind.
5. Lassen Sie **Aktuelles Protokoll einbeziehen (letzte 200 Zeilen)** aus, sofern der Support es nicht benötigt. Es werden höchstens 64 KiB vom Protokollende gelesen. Die Zeilen können synchronisierte Dateinamen enthalten.
6. Wählen Sie **Senden**. Text und optionales Protokoll sind auf 9.500 Zeichen begrenzt. Aufnahmen über 4.500.000 Byte oder misslungene Aufnahmen werden ausgelassen. Das Ticket wird trotzdem gesendet.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Desktop-Synchronisierungsaktivität zum Erfassen nur der nötigen Zeit- und Fehlerangaben für einen sicheren Fehlerbericht." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Erfassen Sie vor dem Öffnen des Formulars die kürzeste Schrittfolge zum Nachstellen des Fehlers und relevante Zeitangaben. Vermeiden Sie unnötige Dateidetails. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Bei Erfolg erscheint **Bericht gesendet** mit dem Hinweis auf Antworten an die Konto-E-Mail-Adresse und, falls vorhanden, den ersten acht Zeichen der Ticket-ID. **Aufnahme ausgelassen** erklärt, ob die Aufnahme misslang oder das Bild zu groß war.

Bei **Bericht nicht gesendet** lassen Sie den Dialog offen, prüfen die Fehlerbeschreibung und versuchen es später erneut. Übliche Benutzerordnerpfade werden in Diagnosedaten unkenntlich gemacht. Der Filter garantiert nicht, alle vertraulichen Angaben aus Text, Screenshots oder Protokollen zu entfernen.

## Verwandte Anleitungen

- [Desktop-Synchronisierung: Fehler beheben](/desktop/sync-issues)
- [Desktop-Problembericht erstellen](/desktop/desktop-problem-report)


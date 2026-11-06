---
{
  "articleId": "hc-desktop-problem-report",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-Fehlerbericht senden",
  "summary": "Senden Sie angemeldet einen Fehlerbericht mit optionalen Diagnosedaten, Fensteraufnahme und Protokollauszug. Prüfen Sie genau, welche privaten Daten enthalten sind.",
  "category": "desktop",
  "articleSlug": "desktop-problem-report",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/desktop/src/renderer/components/ReportProblemDialog.tsx, apps/desktop/src/renderer/lib/bug-report.ts, apps/desktop/src/main/bug-report.ts und apps/api/src/pages/api/support/tickets/index.ts geprüft. Produktive Übermittlung nicht getestet und kein Support-Ticket erstellt.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "Desktop-Fehlerbericht",
    "Desktop-App starten und beenden",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 8,
  "sourceHash": "f643c1bf3f343af9fa49324296802ad925a1b81a500f72c2c25e8706bfd42b4c"
}
---
Der Desktop-Fehlerbericht erstellt ein privates Support-Ticket für das angemeldete Konto. Sie wählen drei getrennte Bestandteile aus: Ihre Beschreibung, eine optionale Aufnahme des aktuellen Fensters und optionale Diagnosedaten oder das aktuelle App-Protokoll.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-problem-report-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" alt="Desktop-Dialog Report a bug mit Beschreibung, Screenshot, aktuellem Protokoll, Diagnosedaten und Send report." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie jeden gewählten Anhang und jede Diagnosezeile, bevor Sie das Support-Ticket erstellen. <a class="workflow-map-full" href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Stellen Sie die Störung einmal nach. Notieren Sie das erwartete und tatsächliche Verhalten sowie die kürzeste Schrittfolge, die sie auslöst.
- Melden Sie sich zuerst an. Abgemeldet zeigt der Dialog **Melden Sie sich zuerst an und öffnen Sie dann erneut Hilfe → Problem melden. Der Bericht wird als Support-Ticket für Ihr Konto gesendet.**
- Entfernen Sie Passwörter, Wiederherstellungsschlüssel, API-Token und persönliche Dateiinhalte aus dem sichtbaren Fenster und Ihrer Beschreibung.
- Angemeldete Konten können in jedem Tarif einen Bericht erstellen. Die API erlaubt je Konto 5 neue Tickets pro Stunde und höchstens 10 noch nicht geschlossene Tickets.

## Schritte

1. Öffnen Sie **Hilfe → Problem melden…**. Der Dialog heißt **Fehler melden** und erklärt, dass er ein Support-Ticket erstellt, das Sie im Web verfolgen können.
2. Geben Sie unter **Was ist passiert? Was hatten Sie stattdessen erwartet?** genaue Schritte und den Zeitpunkt der Störung an. Die Desktop-App begrenzt den gesendeten Text auf 9.500 Zeichen und lässt so Spielraum zur Servergrenze von 10.000 Zeichen.
3. Prüfen Sie **Fensteraufnahme anhängen**. Die Option ist standardmäßig aktiv und nimmt das Fenster erst auf, wenn Sie **Bericht senden** wählen. Schalten Sie sie aus, wenn private Inhalte sichtbar sind.
4. Lassen Sie **Aktuelles Protokoll einbeziehen (letzte 200 Zeilen)** deaktiviert, sofern der Support es nicht braucht. Es werden höchstens die letzten 64 KiB des Desktop-Protokolls gelesen und daraus die neuesten 200 Zeilen übernommen. Protokolle können Namen aus synchronisierten Ordnern enthalten.
5. Prüfen Sie **Diagnosedaten** und deaktivieren Sie bei Bedarf **Anhängen**. Enthalten sein können App-Version, Vertriebskanal und CPU-Architektur, Betriebssystemversion, Sprache, Workspace-ID, Seitenpfad, Fehlerreferenz, Fehlermeldung und eine Synchronisierungsübersicht mit ausschließlich Zählerständen.
6. Wählen Sie **Bericht senden**. Lassen Sie den Dialog geöffnet, während er optionale Daten liest und das Ticket übermittelt.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="dosya-Desktop-Workspace zur Kontrolle von aktivem Konto und Workspace vor dem Öffnen von Report a bug." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie zuerst den aktiven Workspace, damit der Bericht dem richtigen Kontext zugeordnet wird. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Datenschutz und Größenbegrenzungen

In den Diagnosedaten werden Datei-URLs und übliche macOS-, Linux- und Windows-Benutzerpfade durch **<path>** ersetzt. Abfrageparameter werden aus dem Seitenpfad entfernt und jeder Diagnosetext auf 300 Zeichen gekürzt. Im Diagnosebereich steht **Inhalte Ihrer Dateien werden nicht mitgesendet.** Das gilt für strukturierte Diagnosedaten. Ein Screenshot kann sichtbare Dateiinhalte und das optionale Protokoll Dateinamen enthalten.

Der Screenshot wird als JPEG namens **window.jpg** gesendet. Gelingt die Aufnahme nicht oder überschreitet sie 4.500.000 Byte, wird der Bericht trotzdem gesendet. dosya zeigt **Aufnahme ausgelassen** mit dem Grund. Der Support-Endpunkt akzeptiert bis zu drei Bilder mit je höchstens 5 MiB (5 × 1024 × 1024 Byte). Dieses Desktop-Formular liefert nur die einzelne Fensteraufnahme.

## Senden und Fehlerbehebung

Bei Erfolg schließt sich der Dialog und die Meldung **Bericht gesendet** erscheint. Sie nennt, sofern vorhanden, die ersten acht Zeichen der Ticket-ID und erklärt, dass der Support an die Konto-E-Mail-Adresse antwortet. Der Bericht wird als offenes Support-Ticket gespeichert. Im Web-Supportbereich können Sie es verfolgen oder schließen.

Bei einem Fehler bleibt der Dialog offen und zeigt **Bericht nicht gesendet** mit dem zurückgegebenen Grund. Kopieren Sie vor einem Neustart Ihre Beschreibung, wenn Sie sie behalten möchten. Nach dem Senden lässt sich der Bericht hier nicht zurücknehmen. Schließen Sie stattdessen das Web-Ticket oder ergänzen Sie dort eine Korrektur.

## Erwartetes Ergebnis

Ein Support-Ticket wird mit Ihrer Beschreibung und nur den weiterhin aktivierten optionalen Daten erstellt. Die aktive Workspace-ID wird nur angehängt, wenn das angemeldete Konto noch Mitglied ist. Sie erhalten eine Referenz als Bestätigung. Weitere Support-Antworten gehen an die Konto-E-Mail-Adresse.

## Weitere Anleitungen

- [Desktop-App installieren](/desktop/install-and-sign-in)
- [Desktop-Synchronisierung untersuchen](/desktop/sync-issues)

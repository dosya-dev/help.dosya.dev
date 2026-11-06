---
{
  "articleId": "hc-extension-save-screenshot",
  "locale": "de",
  "revision": 1,
  "title": "Screenshot des sichtbaren Seitenausschnitts in Dosya speichern",
  "summary": "Speichern Sie den sichtbaren Seitenausschnitt im aktiven Tab als PNG mit Zeitstempel. Verfolgen Sie den Upload unter Recent saves und prüfen Sie die fertige Cloud-Datei.",
  "category": "extension",
  "articleSlug": "extension-save-screenshot",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/extension/src/lib/capture/capture.ts, capture/filename.ts, lib/background/handlers.ts, lib/queue/runner.ts und popup/components/RecentSaves.tsx geprüft: PNG-Aufnahme des sichtbaren Tabs, Dateiname, 50 MiB-Grenze, Warteschlange mit zwei Uploads und Abschlussstatus. Nur lokale Repository-Belege; keine produktive Anfrage.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder",
    "hc-extension-save-confirmation-missing"
  ],
  "keywords": [
    "Browser-Screenshot speichern",
    "Screenshot der sichtbaren Seite",
    "Screenshot in Cloud-Speicher hochladen",
    "Sichtbaren Screenshot speichern",
    "Browser-Screenshot als PNG"
  ],
  "sourceRevision": 6,
  "sourceHash": "e033607ece55aa4b0ccf0853473490eced89672cfe02840e89ef5139278379e1"
}
---
**Save visible screenshot** nimmt den aktuell angezeigten Bereich des aktiven Browser-Tabs auf und lädt ihn als PNG hoch. Die Aktion beginnt sofort. Die Erweiterung bietet weder eine Funktion zum Zuschneiden noch eine Vorschau. Richten Sie die Seite vorher ein.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" alt="Screenshotfolge vom Einrichten des sichtbaren Seitenausschnitts über die Upload-Zeile in Recent saves bis zur fertigen PNG in Dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bereiten Sie den Seitenausschnitt vor und wählen Sie <strong>Save visible screenshot</strong>. Prüfen Sie dann die Warteschlangenzeile und die geöffnete Dosya-Datei als zwei Bestätigungen. <a class="workflow-map-full" href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Seite vorbereiten

1. Öffnen Sie eine normale Website mit dem benötigten sichtbaren Bereich. Interne Browserseiten, Add-on-Stores und manche gesperrten Dokumente können Aufnahmen verweigern.
2. Scrollen Sie zum gewünschten Abschnitt. Für Inhalte außerhalb des aktuellen Seitenausschnitts benötigen Sie bei langen Seiten separate Aufnahmen.
3. Schließen Sie unerwünschte Menüs, Cookieabfragen, Kontofenster oder Meldungen. Die PNG enthält die gerade sichtbaren privaten Angaben.
4. Prüfen Sie unter **Save to dosya** den Workspace und Ordner neben **Saving to**. Ein neu gewähltes Ziel gilt für diese neue Aufnahme.

## Schritte: Seitenausschnitt aufnehmen und hochladen

1. Wählen Sie **Save visible screenshot**. Unter macOS ist auch **Command + Shift + S** möglich, sonst **Ctrl + Shift + S**.
2. Bei markiertem Seitentext speichert der Tastaturkurzbefehl die Auswahl als Textdatei. Entfernen Sie die Markierung oder nutzen Sie für ein Bild die Screenshot-Schaltfläche.
3. Öffnen Sie **Recent saves**. Aufnahmebytes und Warteschlangeneintrag werden vor dem Cloud-Upload im Browser gespeichert. Das Schließen des Popups bricht den Upload nicht ab.
4. Warten Sie auf ein grünes Häkchen. Zwei Uploads sind parallel möglich. Fällige Vorgänge werden minütlich geprüft. Bei vorübergehenden Netzwerkfehlern wächst die automatische Wartezeit von zwei Sekunden bis auf fünf Minuten.
5. Öffnen Sie die fertige Zeile in Dosya und prüfen Sie das Bild vor der Weitergabe.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya mit der dunklen Schaltfläche Save visible screenshot unter der Pfadleiste des gewählten Ziels." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie das direkt darüber angezeigte Ziel. Wählen Sie dann die dunkle Schaltfläche <strong>Save visible screenshot</strong>. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erzeugte Datei erkennen

Der Dateiname enthält Seitentitel, lokales Aufnahmedatum und Uhrzeit, etwa `Studio 2026-10-07 09.05.png`. Unzulässige Dateisystemzeichen werden ersetzt. Der Titelstamm ist auf 200 Zeichen begrenzt. Ohne brauchbare Buchstaben oder Zahlen wird er `untitled`.

Die fertige Zeile unter Recent saves zeigt Namen, Ziel und grünes Häkchen. Ihr Dateilink öffnet `app.dosya.dev` mit genau dieser Datei. **Open dosya** über der Liste öffnet dagegen den allgemeinen Dateibereich.

Jede Aufnahme ist auf 50 MiB (52.428.800 Bytes) begrenzt. Die Oberfläche nennt 50 MB. Workspaces können niedrigere Dateigrenzen, Dateitypregeln, Speicherkontingente oder Mitgliederquoten setzen. Der gespeicherte Name mit `.png` muss dort erlaubt sein.

## Erwartetes Ergebnis

Recent saves enthält eine PNG mit Zeitstempel, gewähltem Ordnernamen und grünem Fertig-Häkchen. Über die Zeile öffnen Sie die Aufnahme mit demselben sichtbaren Seitenbereich wie beim Aufnahmestart.

## Gescheiterten Screenshot korrigieren

**This page cannot be captured.** Wechseln Sie zu einer normalen Webseite und starten Sie erneut. Der Browser gibt gesperrte Tabs nicht an Erweiterungen frei.

**Dem Bild fehlen Inhalte unterhalb des sichtbaren Bereichs.** Die Aktion erfasst einen Seitenausschnitt, ohne das Dokument zu scrollen. Öffnen Sie den fehlenden Abschnitt und erstellen Sie eine weitere PNG.

**Die Zeile meldet Waiting for network oder Upload interrupted.** Lassen Sie den Browser für automatische Wiederholungen laufen oder wählen Sie nach Rückkehr der Verbindung **Retry now**. Bei der Wiederherstellung nach einem Neustart wird der unterbrochene Upload neu eingereiht; Sie müssen dafür keine zweite Aufnahme erstellen.

**Der Eintrag meldet Rate limited.** Lassen Sie die bestehende Zeile stehen. Sie nutzt die Server-Wartezeit, standardmäßig 30 Sekunden ohne Vorgabe.

**Recent saves zeigt Signed out.** Verbinden Sie neu, prüfen Sie E-Mail und Ziel und nutzen Sie **Retry now** an der erhaltenen Aufnahme.

**Der Server lehnt die Datei ab.** Lesen Sie die genaue Meldung. Speicherquote, Workspace-Upload-Berechtigung, Zielverfügbarkeit, `.png`-Regeln und Workspace-Größengrenzen sind getrennte Prüfungen. Beheben Sie die genannte Regel vor einer Wiederholung.

**Der Screenshot enthält private Daten.** Löschen Sie die Datei in Dosya und nehmen Sie nach dem Entfernen der vertraulichen Überlagerung neu auf. Nach dem Erzeugen der PNG bietet die Screenshotfunktion keine Möglichkeit zum Schwärzen.

## Verwandte Anleitungen

- [Bilder, Text und Screenshots aus dem Browser speichern](/extension/save-from-browser)
- [Speicherziel der Browser-Erweiterung wählen](/extension/extension-save-folder)
- [Speichervorgang ohne Bestätigung prüfen](/extension/extension-save-confirmation-missing)

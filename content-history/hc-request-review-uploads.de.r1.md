---
{
  "articleId": "hc-request-review-uploads",
  "locale": "de",
  "revision": 1,
  "title": "Eingereichte Dateien einer Dateianfrage prüfen",
  "summary": "Prüfen Sie Name, Größe, hochladende Person und Zeit im Web oder nativen Client. Behandeln Sie unerwartete Dateien, ohne Belege zu verlieren.",
  "category": "sharing",
  "articleSlug": "request-review-uploads",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/web/src/pages/file-request-detail.tsx, apps/desktop/src/renderer/pages/FileRequestsPage.tsx, apps/mobile/app/file-requests/[id].tsx, apps/api/src/pages/api/file-requests/[id]/uploads.ts und apps/api/src/lib/repo/repo-d1/requests.ts geprüft. Produktionsverhalten nicht erprobt. Begrenzte Ergebniskorrektur am 2026-10-22 anhand von src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts und apps/api/src/pages/api/file-requests/[id]/uploads.ts: Antwortverlust oder Clientabbruch belegt nach serverseitigem Abschluss kein Fehlen. Prüfen Sie Empfangsbeleg und sichtbares Ziel vor neuem Versuch. Ursprüngliches vollständiges Prüfdatum und Geltungsbereich der Aufnahmen beibehalten. Kein Produktionsupload ausgeführt.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "Dateianfrage-Uploads prüfen",
    "Dateianfragen verwalten",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 7,
  "sourceHash": "4ddb419fbce5fe259c7ebf14aa9705942d6e0901760210578c6a6bc0541cf283"
}
---
Die Anfragedetails gleichen angenommene Dateien mit erwarteten Einreichungen ab. Prüfen Sie zuerst Name und Größe. Nutzen Sie Identität und Zeit als Kontext, nicht als Beleg für sichere Dateiinhalte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" alt="Helles und dunkles Prüfschema: Dateinamen, Größen, hochladende Personen, Daten und endgültigen Verbleib vergleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gleichen Sie erwartete Einreichungen mit den Anfragedaten ab, bevor Sie unbekannte Dateien herunterladen, umbenennen, teilen oder verschieben. <a class="workflow-map-full" href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Passenden Client wählen

Die Webdetails bieten die umfassendste Prüfung: **Name**, **Größe**, **Hochlader** und **Hochgeladen**, Suche sowie **Neueste**, **Älteste**, **Name A–Z**, **Name Z–A**, **Größte** oder **Kleinste**. Sie können Vorschau, Download, Umbenennen, Löschen, Mehrfachauswahl und ZIP-Download nutzen.

Desktopdetails zeigen Uploadname und Größe. Die Mobil-App zeigt zusätzlich die hochladende Person, erlaubt hier aber nur die Anzeige. Prüfen Sie Zeiten oder bearbeiten Sie Dateien im Web.

Zum Ansehen brauchen Sie **Alle Freigabelinks ansehen** oder, für eine von Ihnen erstellte Anfrage, **Eigene Freigabelinks ansehen**. Inhaber und Admins sehen meist alle Anfragen, Mitglieder eigene und Betrachter keine. Ordnerbeschränkung und Ausblendungsregeln gelten weiter. API-Schlüssel mit Lesezugriff können erlaubte Datensätze auflisten, erhalten aber kein öffentliches Anfragetoken.

## Schritte

1. Öffnen Sie **Dateianfragen**. Wählen Sie die Anfrage mit erwartetem Titel, Status und Erstellungszeit.
2. Wählen Sie im Web **Uploads (n)** oder öffnen Sie **Uploads (n)** in den Desktop-/Mobildetails.
3. Vergleichen Sie Anzahl und erwartete Lieferung. Der Inhaber-Endpunkt listet nur aktive, im aktuellen Umfang sichtbare Dateien. Gelöschte oder ausgeblendete Dateien können Unterschiede erklären.
4. Suchen Sie im Web nach Dateinamen. Wählen Sie eine Sortierung, die Duplikate, ungewöhnliche Größen oder unerwartete Zeiten erkennen lässt.
5. Lesen Sie **Hochlader**: dosya bevorzugt eingegebenen Namen, dann geprüfte Empfänger-E-Mail, dann **Anonym**. Eine E-Mail wird nur bei erfolgreich aufgelöstem persönlichen Token zugeordnet.
6. Vergleichen Sie **Hochgeladen** unter Berücksichtigung der Uploaddauer mit der Absenderangabe. Der Empfängerstatus behält die erste geprüfte Uploadzeit, nicht die Zeit jeder späteren Datei.
7. Öffnen Sie eine unterstützte unkritische Vorschau oder laden Sie nach dem Prüfverfahren Ihrer Organisation herunter. Vertraute Namen oder Empfängerangaben belegen keinen sicheren Inhalt.
8. Benennen oder ordnen Sie bestätigte Dateien nötigenfalls um. Erfassen Sie vor Löschen unerwünschter Dateien im Web die für Ihr Team benötigten Angaben.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Empfängerstatus zum Vergleich ausstehender Adressen mit Adressen nach erstem geprüftem Upload neben der Dateiprüfung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Empfängerstatus kann die erste authentifizierte Einreichung stützen. Die Dateitabelle bleibt der Nachweis für jede einzelne Datei. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Identität, Aufbewahrung und Löschen

Ein Upload über einen gültigen persönlichen Link kann die geprüfte E-Mail des Empfängers zuordnen. Anonyme Besucher können für die Ordnerordnung Name oder E-Mail eingeben; die Inhaberdaten behandeln diese Eingabe nicht als geprüfte Empfängeridentität. Netzwerkadress-Hashes erscheinen nicht als menschliche Identität.

Löschen im Inhaber-Web nutzt den normalen Workspace-Weg und verschiebt in den Papierkorb. Bis zu dessen Leerung ist Wiederherstellen möglich; erst die Bereinigung entfernt endgültig. Zieht ein Empfänger eigene frühere Uploads auf der öffentlichen Seite zurück, entfernt ein separater Weg Datei, zugehörige Versionen, Freigabelinks und Dateiblöcke endgültig.

Die Liste verknüpft aktive Workspace-Dateien. Eine Datei im Papierkorb verschwindet daraus. Umbenennen ändert die Workspace-Datei selbst. ZIP-Download liest die aktuell ausgewählten Dateien und entfernt keine Originale.

## Erwartetes Ergebnis

Ordnen Sie jeden sichtbaren Upload einer erwarteten Datei zu oder erfassen Sie ihn gesondert zur Klärung. Halten Sie tatsächliche Bytegröße, verfügbare Identität und Annahmezeit fest. Vom Inhaber gelöschte Dateien bleiben bis zur endgültigen Bereinigung im Papierkorb wiederherstellbar.

## Fehlerbehebung

**„Noch keine Dateien hochgeladen“ erscheint.** Prüfen Sie Anfragetitel und Workspace. Vergleichen Sie Empfangsbeleg, Uploadliste und Ziel. Eine Dateiauswahl belegt keinen Abschluss. Prüfen Sie nach Abbruch, Stornierung oder Antwortverlust durch Neuladen und im Ziel, ob die Datei wirklich fehlt: Der Server kann sie schon gespeichert haben.

**„Keine Uploads passen zu Ihrer Suche“ erscheint.** Leeren Sie die Suche und setzen Sie die Sortierung zurück. Die Meldung betrifft nur den aktuellen Filter und belegt keine leere Anfrage.

**Die gesamte Anfrage ist nicht verfügbar.** Das Web meldet **Diese Dateianfrage existiert nicht oder Sie haben keinen Zugriff darauf.** Prüfen Sie eigene/gesamte Freigabeberechtigung, Ordnerumfang und ausgewähltes Konto.

**Hochgeladen, aber zu wenige Dateien sichtbar.** **Hochgeladen** markiert den ersten geprüften Erfolg, keine zugesagte Dateianzahl. Prüfen Sie Papierkorb und Ausblendung. Fragen Sie nach Empfangsbeleg oder Referenz.

**Ein Absender erscheint anonym.** Die Einreichung ließ sich keiner erhaltenen geprüften Empfängeridentität zuordnen. Erfragen Sie die Abschlussreferenz und vergleichen Sie genauen Dateinamen, Größe und Zeit, statt die Zuordnung zu erraten.

## Weitere Anleitungen

- [Dateianfrage erstellen](/sharing/file-request)
- [Dateianfrage verwalten](/sharing/manage-file-request)

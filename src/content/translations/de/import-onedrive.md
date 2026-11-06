---
{
  "articleId": "hc-import-onedrive",
  "locale": "de",
  "revision": 1,
  "title": "Dateien und Ordner aus OneDrive importieren",
  "summary": "Verbinden Sie ein Microsoft-Konto. Wählen Sie OneDrive-Dateien oder -Ordner und prüfen Sie die Kopien im gewählten dosya-Workspace.",
  "category": "integrations",
  "articleSlug": "onedrive",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-11 in Produktion mit einem bereits verbundenen privaten Microsoft-Konto geprüft: Durchsuchen des Stamms, erfolgreiches Wiederholen nach vorübergehendem Listenfehler, Umgang mit nicht unterstütztem Personal Vault, Absenden einer Datei, Übertragung einer PPTX-Datei mit 29 KB in den gewählten Workspace-Stamm und die fertige Zeile unter Dateien mit Importherkunft. Quellcode für Verbindungszustimmung, Abbruch und Trennen geprüft. Die OAuth-Freigabeseite und ein Geschäfts-/Schulkonto wurden nicht erneut geprüft. Produktionsaufnahmen ersetzen Kontoidentitäten und Quellnamen aus Datenschutzgründen. Gestaltung und wiederholte Texte anhand der vorhandenen Aufgabenanweisungen und des Aufnahmemotivs geprüft. Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilddateien unverändert.",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "OneDrive",
    "Microsoft-Konto",
    "Import",
    "Migration",
    "Office-Dateien",
    "OneNote-Notizbücher",
    "Privates Konto",
    "Geschäftskonto",
    "Schulkonto",
    "Workspace"
  ],
  "sourceRevision": 2,
  "sourceHash": "98385ace667d61eed11c7c0d3d64683ab22fe2d4fb61a4b82c8b6c603a353593"
}
---
Öffnen Sie in der Web-App **Integrationen → OneDrive**. Wählen Sie **OneDrive verbinden** und danach über **Aus OneDrive importieren** Dateien oder Ordner aus. Diese Seite importiert in die oberste Ebene des gewählten Workspaces. Prüfen Sie fertige Kopien unter **Dateien**, bevor Sie die Migration als abgeschlossen ansehen.

## Vor dem Start

- Melden Sie sich in [der dosya-App](https://app.dosya.dev) an und wählen Sie den Ziel-Workspace.
- Halten Sie das Microsoft-Konto mit den OneDrive-Inhalten bereit. Die Verbindung ist für private und Geschäfts-/Schulkonten ausgelegt. Anmelde- oder App-Richtlinien einer Organisation können den Abschluss dennoch beeinflussen.
- Ihre Workspace-Rolle muss Uploads erlauben. Verfügbarer Speicher sowie Workspace-Richtlinien zu Dateitypen und Größe gelten auch für Importe.
- Beginnen Sie mit einem kleinen Ordner oder wenigen entbehrlichen Dateien, deren Namen im Ziel noch nicht bestehen.
- Diese Funktion erstellt normale Workspace-Dateien. Sie importiert nicht in den Vault und erfordert keinen dosya-API-Schlüssel.

## Schritte: OneDrive verbinden

1. **Einrichtungsseite öffnen.** Wählen Sie **Integrationen** in der Seitenleiste, dann **OneDrive**, oder öffnen Sie die [OneDrive-Einrichtung](https://app.dosya.dev/integrations/onedrive).
2. **Workspace prüfen.** Bestätigen Sie den gewählten Workspace vor dem Import. Die Seite hat keine Zielordnerauswahl.
3. **OneDrive verbinden wählen.** Melden Sie sich bei Microsoft mit dem gewünschten privaten oder Geschäfts-/Schulkonto an und schließen Sie die Verbindung ab. Prüfen Sie die angezeigte Anfrage und stimmen Sie ihr zu, wenn sie Ihrer Absicht entspricht.
4. **Verbundene Konten nach Rückkehr prüfen.** Konto-E-Mail-Adresse und **Verbunden seit** sollten erscheinen. Die erfolgreiche Verbindung führt hierher zurück, startet aber keinen Import.
5. **Bei Bedarf weiteres Konto verbinden.** Wiederholen Sie **OneDrive verbinden**. Jedes verbundene Microsoft-Konto erscheint separat.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-setup-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-setup-2026-10-11.webp" alt="OneDrive-Einrichtungsseite der dosya-Web-App mit OneDrive verbinden, Verbundene Konten und Aus OneDrive importieren." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Verbinden Sie über <strong>OneDrive verbinden</strong> ein Konto. Wählen Sie danach über <strong>Aus OneDrive importieren</strong> die zu kopierenden Inhalte. Die Aufnahme zeigt die dosya-Einrichtungsseite. <a href="/screenshots/import-onedrive-setup-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: auswählen und importieren

1. **Auswahl öffnen.** Wählen Sie **Aus OneDrive importieren** oder **Importieren** neben einem Konto, um es vorzuwählen.
2. **Quellkonto wählen, falls angeboten.** Bei mehreren Microsoft-Konten zeigt die Auswahl deren E-Mail-Adressen. Ein Wechsel leert die aktuelle Auswahl.
3. **Ab Stammordner durchsuchen.** Öffnen Sie Ordner über ihren Namen. Kehren Sie per Pfadnavigation zu Elternordnern zurück. Nutzen Sie **Mehr laden**, falls eine weitere Seite verfügbar ist.
4. **Dateien oder Ordner markieren.** Ein markierter Ordner umfasst den gesamten Teilbaum einschließlich des Ordners selbst. Markierungen bleiben beim Durchsuchen anderer Ordner erhalten. Bei **Import nicht möglich** ist das Kästchen deaktiviert.
5. **Zielfußzeile prüfen.** Sie nennt die gewählte Anzahl und **Import nach den Workspace-Stamm**. Gemeint ist die oberste Ebene des gewählten Workspaces, nicht der zuletzt besuchte dosya-Ordner.
6. **Importieren wählen.** Nach Auftragsstart schließt die Auswahl. **Import gestartet** nennt das Quellkonto. **Abbrechen** vor dem Start verwirft die Auswahl, ohne einen Auftrag zu erstellen.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-picker-selected-2026-10-11.webp" alt="OneDrive-Importauswahl mit einer gewählten PowerPoint-Datei und dem Workspace-Stammziel." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Markieren Sie Dateien oder Ordner und prüfen Sie das Workspace-Stammziel. Wählen Sie dann <strong>Importieren</strong>. Die deaktivierte Zeile zeigt ein nicht unterstütztes OneDrive-Element. Quellnamen wurden in dieser Produktionsaufnahme ersetzt. <a href="/screenshots/import-onedrive-picker-selected-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Ergebnis bestätigen

1. **Fortschritt prüfen.** Die Einrichtungsseite zeigt aktive OneDrive-Importe. **Dateien** zeigt aktive Cloud-Importe aller Dienste. Die während der Vorbereitung angezeigten Zahlen können beim Ermitteln der Ordnerstruktur wachsen. Die Übertragung kann Dateianzahl, Bytes und nach genügend Messpunkten Geschwindigkeit und geschätzte Restzeit zeigen.
2. **Bei Bedarf zurückkehren.** Ein gestarteter Cloud-Import läuft im Hintergrund und kann nach Schließen des Tabs weiterlaufen. Öffnen Sie die OneDrive-Seite oder **Dateien** erneut, um den Stand zu prüfen.
3. **Abschlussmeldung prüfen.** **Abgeschlossener Import** kann gescheiterte oder übersprungene Anzahlen enthalten. Prüfen Sie diese, bevor Sie alle gewählten Elemente als erfolgreich ansehen.
4. **Dateien im Ziel-Workspace öffnen.** Prüfen Sie oberste Ebene, gewählte Ordner und Verschachtelung. Öffnen Sie einige Kopien zur Prüfung, darunter eine Office-Datei, falls ausgewählt.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-import-result-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-import-result-2026-10-11.webp" alt="dosya-Ansicht Dateien mit fertigem OneDrive-PowerPoint-Testimport, Größe und Importherkunft." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Die fertige PowerPoint-Testkopie erscheint unter <strong>Dateien</strong> mit ihrer Größe und der Herkunft <strong>Import</strong>. Ihr Quellname wurde in dieser Produktionsaufnahme ersetzt. <a href="/screenshots/import-onedrive-import-result-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Gewählte Dateien erscheinen auf der obersten Ebene des Workspaces. Gewählte Ordner erscheinen dort mit ihrer verschachtelten Struktur. Originale bleiben in OneDrive. Die importierten Kopien übernehmen spätere OneDrive-Änderungen nicht automatisch.

Normale Word-, Excel- und PowerPoint-Dateien behalten ihre bisherigen Formate. Dieser Import stellt weder Microsoft-Freigabeeinstellungen noch Versionsverlauf oder die zugehörige Zusammenarbeit wieder her. Behalten Sie Originalkopien bis zur Prüfung des Ergebnisses.

## Einschränkungen

Die Auswahl durchsucht derzeit das eigene OneDrive des verbundenen Kontos. Sie bietet keine Auswahl für SharePoint-Websites, Teams-Bibliotheken oder geteilte Laufwerke. Erwarten Sie nicht, dass alle andernorts in Microsoft 365 sichtbaren Elemente hier erscheinen.

OneNote-Notizbücher und andere Paketobjekte werden nicht unterstützt. Elemente ohne erkannten herunterladbaren Datei- oder Ordnertyp sind ebenfalls mit **Import nicht möglich** markiert. Ein nicht unterstütztes Element im gewählten Ordner kann übersprungen werden, obwohl der Ordner wählbar war. Exportieren oder laden Sie solche Inhalte, soweit verfügbar, in passendem Format über Microsoft herunter. [Laden Sie diese Datei dann in dosya hoch](/uploading/files-and-folders).

Ein bestehender, nicht gelöschter Zielordner gleichen Namens wird wiederverwendet. Zwei gleichnamige Quellordner am selben Ziel können daher in diesem Ordner verschmelzen. Eine Datei mit bereits belegtem Zieldateinamen kann scheitern. Der Import bietet weder Überschreiben noch automatisches Umbenennen an. Prüfen Sie vorhandene Kopien, bevor Sie dieselbe Auswahl erneut zum Import absenden.

Pro Anfrage sind bis zu **500 Dateien oder Ordner** wählbar. Ein gewählter Ordner darf mehr Elemente enthalten. Die Grenze zählt gewählte Startelemente, nicht jede verschachtelte Datei. Speicher, Workspace-Dateirichtlinien, Microsoft-Beschränkungen und vorübergehende Drosselung können einzelne Übertragungen verhindern.

## Abbrechen, wiederholen oder trennen

Stoppen Sie den aktiven Auftrag mit **Abbrechen** an seiner Fortschrittskarte. Fertige Dateien und erstellte Ordner bleiben in dosya. Ein Abbruch macht diese Kopien nicht rückgängig.

Bei vorübergehender Drosselung wird automatisch gewartet und wiederholt. Die Auswahl zeigt bei gedrosselten Listen einen Wiederholungshinweis, bei normalen Listenfehlern **Wiederholen**. Gewöhnliche vorübergehende Übertragungsfehler werden bis zu drei Versuche lang automatisch wiederholt. Gescheiterte oder abgebrochene Aufträge haben hier keine manuelle Schaltfläche **Resume** oder **Retry**. Beheben Sie die Ursache, prüfen Sie fertige Dateien und wählen Sie fehlende neu aus.

Trennen Sie die gespeicherte Verbindung über **Verbindung trennen** neben dem Konto auf dieser Seite oder unter **Profil → Integrationen**. Brechen Sie aktive Importe vorher ab. Beim Trennen werden die Verbindung und der Importverlauf entfernt. Fertige Dateien bleiben. Microsofts App-Freigaben werden separat verwaltet. Diese Schaltfläche belegt daher nicht deren Widerruf.

## Fehlerbehebung

**Die Auswahl meldet Noch kein Konto verbunden.** Wählen Sie **Konto verbinden**, schließen Sie die Microsoft-Verbindung ab und prüfen Sie **Verbundene Konten** vor erneutem Versuch.

<figure class="help-screenshot">
  <a href="/screenshots/import-onedrive-connect-2026-10-11.webp">
    <img src="/screenshots/import-onedrive-connect-2026-10-11.webp" alt="Dialog „Import aus OneDrive“ mit Noch kein Konto verbunden. und Konto verbinden." width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Noch kein Konto verbunden.</strong> bedeutet, dass die Auswahl erst eine OneDrive-Verbindung benötigt. Wählen Sie <strong>Konto verbinden</strong>. Die Aufnahme zeigt weder die Anmeldung bei Microsoft noch eine abgeschlossene Übertragung. <a href="/screenshots/import-onedrive-connect-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

**Microsoft lehnt Anmeldung oder Verbindung ab.** Prüfen Sie das gewählte Konto. Geschäfts-/Schulorganisationen können eigene App-Richtlinien haben. Fragen Sie deren Admin nach dem angezeigten Microsoft-Fehler. Beginnen Sie nach ungültigem Anmeldeversuch erneut mit **OneDrive verbinden**. Melden Sie anhaltende Einrichtungsfehler mit Zeit und Meldung dem [privaten Support](https://app.dosya.dev/support).

**Das Konto muss erneut verbunden werden.** Wählen Sie **Erneut verbinden**, falls angeboten. Ein wegen abgelaufener Verbindung gescheiterter Auftrag läuft danach nicht automatisch weiter. Prüfen Sie fertige Dateien vor neuer Auswahl.

**Der Import ist nicht verfügbar oder startet nicht.** Wählen Sie mindestens ein unterstütztes Element und einen Workspace. Prüfen Sie Upload-Berechtigung und Kontoverbindung. Bei einem Startfehler bleibt die Auswahl mit der Fehlermeldung offen. Ihre Markierungen bleiben erhalten.

**Ein OneNote-Notizbuch oder eine geteilte Microsoft-Dokumentbibliothek fehlt.** Prüfen Sie die genannten Grenzen. Erneutes Markieren des Elternordners macht nicht unterstützte Inhalte nicht importierbar. Prüfen Sie bei einer fehlenden normalen Datei Konto, Quellordner und Microsoft-Downloadbeschränkungen.

**Das Ergebnis ist unvollständig.** Prüfen Sie gescheiterte und übersprungene Anzahlen, Speicher und Workspace-Richtlinien. Vorhandene Dateinamen und nicht verfügbare Quellen können Übertragungen verhindern. Prüfen Sie vorhandene Dateien vor einem neuen Auftrag.

## Häufige Fragen

### Kann ich ein privates Microsoft-Konto verwenden?

Die Verbindung ist für private und Geschäfts-/Schulkonten ausgelegt. Verbinden Sie das Konto mit den OneDrive-Dateien. Prüfen Sie seine E-Mail-Adresse unter **Verbundene Konten**.

### Müssen Office-Dateien konvertiert werden?

Normale Word-, Excel- und PowerPoint-Dateien werden im bisherigen Format importiert. OneNote-Notizbücher sind ein eigener, nicht unterstützter Pakettyp.

### Kann ich den Tab schließen oder einen abgebrochenen Import fortsetzen?

Ein gestarteter Import kann nach Schließen des Tabs weiterlaufen. Ein Abbruch stoppt dagegen diesen Auftrag. Es gibt keine **Resume**-Schaltfläche. Prüfen Sie fertige Kopien und wählen Sie fehlende Elemente bei Bedarf neu aus.

### Kann ich einen Zielordner wählen oder Microsoft-Freigaben erhalten?

Diese Seite importiert in den gewählten Workspace-Stamm und hat keine Zielordnerauswahl. Sie erstellt Dateikopien, ohne Microsoft-Freigabeeinstellungen wiederherzustellen. Ordnen oder teilen Sie fertige Kopien separat in dosya.

## Weitere Anleitungen

- [Dateien und Ordner hochladen](/uploading/files-and-folders), für separat heruntergeladene oder exportierte Dateien.
- [API-Schlüssel verwalten](/developers/api-key), für eigene Protokoll- oder Werkzeugintegrationen. Der integrierte OneDrive-Import braucht keinen.

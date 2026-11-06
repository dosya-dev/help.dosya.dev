---
{
  "articleId": "hc-import-dropbox",
  "locale": "de",
  "revision": 1,
  "title": "Dateien und Ordner aus Dropbox importieren",
  "summary": "Verbinden Sie ein Dropbox-Konto. Wählen Sie Dateien oder Ordner und prüfen Sie die Kopien im gewählten dosya-Workspace.",
  "category": "integrations",
  "articleSlug": "dropbox",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-11 in Produktion mit einem bereits verbundenen Dropbox-Konto geprüft: Durchsuchen des Stamms, Absenden einer Datei, Übertragung einer SVG-Datei mit 9 KB in den gewählten Workspace-Stamm und die fertige Zeile unter Dateien mit Importherkunft. Quellcode für Verbindungszustimmung, nicht unterstützte Typen, Zeitstempel der Quelle, Abbruch und Trennen geprüft. Die OAuth-Freigabeseite und das Verhalten von Dropbox-Teambereichen wurden nicht erneut geprüft. Produktionsaufnahmen ersetzen Kontoidentitäten und Quellnamen aus Datenschutzgründen. Gestaltung und wiederholte Texte anhand der vorhandenen Aufgabenanweisungen und des Aufnahmemotivs geprüft. Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilddateien unverändert.",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "Dropbox",
    "Import",
    "Migration",
    "Dropbox Paper",
    "Ordnerstruktur",
    "Verbundenes Konto",
    "Workspace",
    "Verbindung trennen"
  ],
  "sourceRevision": 2,
  "sourceHash": "5e902fe581aa1bdd3b4bfa48beb55a6da9fdea288ba551d917aa1aed8fdb5d76"
}
---
Öffnen Sie in der Web-App **Integrationen → Dropbox**. Wählen Sie **Dropbox verbinden** und danach über **Aus Dropbox importieren** Dateien oder Ordner aus. Diese Seite importiert in die oberste Ebene des gewählten Workspaces. Prüfen Sie fertige Kopien unter **Dateien**, bevor Sie die Migration als abgeschlossen ansehen.

## Vor dem Start

- Melden Sie sich in [der dosya-App](https://app.dosya.dev) an und wählen Sie den Ziel-Workspace.
- Halten Sie das Dropbox-Konto mit den zu kopierenden Dateien bereit.
- Ihre Workspace-Rolle muss Uploads erlauben. Verfügbarer Speicher sowie Workspace-Richtlinien zu Dateitypen und Größe gelten auch für Importe.
- Beginnen Sie mit einem kleinen Ordner oder wenigen entbehrlichen Dateien, deren Namen im Ziel noch nicht bestehen.
- Diese Funktion erstellt normale Workspace-Dateien. Sie importiert nicht in den Vault und erfordert keinen dosya-API-Schlüssel.

## Schritte: Dropbox verbinden

1. **Einrichtungsseite öffnen.** Wählen Sie **Integrationen** in der Seitenleiste, dann **Dropbox**, oder öffnen Sie die [Dropbox-Einrichtung](https://app.dosya.dev/integrations/dropbox).
2. **Workspace prüfen.** Bestätigen Sie den gewählten Workspace vor dem Import. Die Seite hat keine Zielordnerauswahl.
3. **Dropbox verbinden wählen.** Melden Sie sich bei Dropbox mit dem gewünschten Konto an und schließen Sie die Verbindung ab. Prüfen Sie die Anfrage und stimmen Sie zu, wenn sie Ihrer Absicht entspricht.
4. **Verbundene Konten nach Rückkehr prüfen.** E-Mail-Adresse und **Verbunden seit** sollten erscheinen. Die erfolgreiche Verbindung führt hierher zurück, startet aber keinen Import.
5. **Bei Bedarf weiteres Konto verbinden.** Wiederholen Sie **Dropbox verbinden**. Jedes verbundene Konto erscheint separat.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-setup-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-setup-2026-10-11.webp" alt="Dropbox-Einrichtungsseite der dosya-Web-App mit Dropbox verbinden, Verbundene Konten und Aus Dropbox importieren." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Verbinden Sie über <strong>Dropbox verbinden</strong> ein Konto. Wählen Sie danach über <strong>Aus Dropbox importieren</strong> die zu kopierenden Inhalte. Die Aufnahme zeigt die dosya-Einrichtungsseite. <a href="/screenshots/import-dropbox-setup-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: auswählen und importieren

1. **Auswahl öffnen.** Wählen Sie **Aus Dropbox importieren** oder **Importieren** neben einem Konto, um es vorzuwählen.
2. **Quellkonto wählen, falls angeboten.** Bei mehreren Dropbox-Konten zeigt die Auswahl deren E-Mail-Adressen. Ein Wechsel leert die aktuelle Auswahl.
3. **Ab Stammordner durchsuchen.** Öffnen Sie Ordner über ihren Namen. Kehren Sie per Pfadnavigation zu Elternordnern zurück. Nutzen Sie **Mehr laden**, falls eine weitere Seite verfügbar ist.
4. **Dateien oder Ordner markieren.** Ein markierter Ordner umfasst seinen gesamten Teilbaum einschließlich des Ordners selbst. Markierungen bleiben beim Durchsuchen anderer Ordner erhalten. Bei **Import nicht möglich** ist das Kästchen deaktiviert.
5. **Zielfußzeile prüfen.** Sie nennt die gewählte Anzahl und **Import nach den Workspace-Stamm**. Gemeint ist die oberste Ebene des gewählten Workspaces, nicht der zuletzt besuchte dosya-Ordner.
6. **Importieren wählen.** Nach Auftragsstart schließt die Auswahl. **Import gestartet** nennt das Quellkonto. **Abbrechen** vor diesem Schritt verwirft die Auswahl, ohne einen Auftrag zu erstellen.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-picker-selected-2026-10-11.webp" alt="Dropbox-Importauswahl mit einer gewählten SVG-Datei und dem Workspace-Stammziel." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Markieren Sie Dateien oder Ordner und prüfen Sie das Workspace-Stammziel. Wählen Sie dann <strong>Importieren</strong>. Quellnamen wurden in dieser Produktionsaufnahme ersetzt. <a href="/screenshots/import-dropbox-picker-selected-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Ergebnis bestätigen

1. **Fortschritt prüfen.** Die Einrichtungsseite zeigt aktive Dropbox-Importe. **Dateien** zeigt aktive Cloud-Importe aller Dienste. Während die Ordnerstruktur ermittelt wird, können die angezeigten Vorbereitungszahlen steigen. Die Übertragung kann Dateianzahl, Bytes und nach genügend Messpunkten Geschwindigkeit und geschätzte Restzeit zeigen.
2. **Bei Bedarf zurückkehren.** Ein gestarteter Cloud-Import läuft im Hintergrund und kann nach Schließen des Tabs weiterlaufen. Öffnen Sie die Dropbox-Seite oder **Dateien** erneut, um den Stand zu prüfen.
3. **Abschlussmeldung prüfen.** **Abgeschlossener Import** kann gescheiterte oder übersprungene Anzahlen enthalten. Prüfen Sie diese, bevor Sie alle gewählten Elemente als erfolgreich ansehen.
4. **Dateien im Ziel-Workspace öffnen.** Prüfen Sie oberste Ebene, gewählte Ordner, Verschachtelung und Dateinamen. Öffnen Sie einige Kopien zur Prüfung, bevor Sie eine größere Migration fortsetzen.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-import-result-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-import-result-2026-10-11.webp" alt="dosya-Ansicht Dateien mit fertigem Dropbox-SVG-Testimport, Größe und Importherkunft." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Die fertige SVG-Testkopie erscheint unter <strong>Dateien</strong> mit ihrer Größe und der Herkunft <strong>Import</strong>. Ihr Quellname wurde in dieser Produktionsaufnahme ersetzt. <a href="/screenshots/import-dropbox-import-result-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Gewählte Dateien erscheinen auf der obersten Ebene des Workspaces. Gewählte Ordner erscheinen dort mit ihrer verschachtelten Struktur. Originale bleiben in Dropbox. Die importierten Kopien übernehmen spätere Dropbox-Änderungen nicht automatisch.

Der Import erstellt neue Dateien. Er stellt weder Dropbox-Freigabeeinstellungen noch Versionsverlauf oder die zugehörige Zusammenarbeit wieder her. Behalten Sie Originalkopien bis zur Prüfung des Ergebnisses.

## Einschränkungen

Unterstützt werden nur herunterladbare Dropbox-Dateien und -Ordner. Paper und andere nicht herunterladbare Cloud-Dokumente sind mit **Import nicht möglich** markiert. Solche Elemente in gewählten Ordnern können übersprungen werden, obwohl der Elternordner wählbar war. Exportieren oder laden Sie, soweit verfügbar, eine passende Datei über Dropbox herunter. [Laden Sie sie dann in dosya hoch](/uploading/files-and-folders).

Die Auswahl durchsucht Stamm und Ordner des verbundenen Kontos. Sie hat keine separate Auswahl für Dropbox-Teambereiche oder Namensräume. Prüfen Sie, ob benötigte Team-Ordner erscheinen und wählbar sind. Erwarten Sie nicht, dass die Verbindung eines Team-Kontos alle in Dropbox sichtbaren Inhalte umfasst.

Ein bestehender, nicht gelöschter Zielordner gleichen Namens wird wiederverwendet. Zwei gleichnamige Quellordner am selben Ziel können daher in diesem Ordner verschmelzen. Eine Datei mit bereits belegtem Zieldateinamen kann scheitern. Der Import bietet weder Überschreiben noch automatisches Umbenennen an. Prüfen Sie vorhandene Kopien, bevor Sie dieselbe Auswahl erneut zum Import absenden.

Dateien aus gewählten Ordnern übernehmen, sofern vorhanden, das von Dropbox gemeldete ursprüngliche Änderungsdatum. Andernfalls gilt das serverseitige Änderungsdatum. Direkt gewählte Dateien übermitteln diese Zeitstempel nicht über die Auswahl. Dropbox liefert hier weder ursprüngliche Erstellungsdaten noch Ordnerzeitstempel. Fehlen diese ursprünglichen Erstellungs- oder Ordnerzeitstempel, kann die Importzeit erscheinen. Gleiche Datumsangaben allein belegen keine erfolgreiche Migration.

Pro Anfrage sind bis zu **500 Dateien oder Ordner** wählbar. Ein gewählter Ordner darf mehr Elemente enthalten. Die Grenze zählt gewählte Startelemente, nicht jede verschachtelte Datei. Speicher, Workspace-Dateirichtlinien, Dropbox-Beschränkungen und vorübergehende Drosselung können einzelne Übertragungen verhindern.

## Abbrechen, wiederholen oder trennen

Stoppen Sie den aktiven Auftrag mit **Abbrechen** an seiner Fortschrittskarte. Fertige Dateien und erstellte Ordner bleiben in dosya. Ein Abbruch macht diese Kopien nicht rückgängig.

Bei vorübergehender Drosselung wird automatisch gewartet und wiederholt. Die Auswahl zeigt bei gedrosselten Listen einen Wiederholungshinweis, bei normalen Listenfehlern **Wiederholen**. Gewöhnliche vorübergehende Übertragungsfehler werden bis zu drei Versuche lang automatisch wiederholt. Gescheiterte oder abgebrochene Aufträge haben hier keine manuelle Schaltfläche **Resume** oder **Retry**. Beheben Sie die Ursache, prüfen Sie fertige Dateien und wählen Sie fehlende neu aus.

Trennen Sie die gespeicherte Verbindung über **Verbindung trennen** neben dem Konto auf dieser Seite oder unter **Profil → Integrationen**. Brechen Sie aktive Importe vorher ab. Beim Trennen werden die Verbindung und der Importverlauf entfernt. Fertige Dateien bleiben. Dropbox-App-Freigaben werden separat verwaltet. Diese Schaltfläche belegt daher nicht deren Widerruf.

## Fehlerbehebung

**Die Auswahl meldet Noch kein Konto verbunden.** Wählen Sie **Konto verbinden**, schließen Sie die Dropbox-Verbindung ab und prüfen Sie **Verbundene Konten** vor erneutem Versuch.

<figure class="help-screenshot">
  <a href="/screenshots/import-dropbox-connect-2026-10-11.webp">
    <img src="/screenshots/import-dropbox-connect-2026-10-11.webp" alt="Dialog „Import aus Dropbox“ mit Noch kein Konto verbunden. und Konto verbinden." width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Noch kein Konto verbunden.</strong> bedeutet, dass die Auswahl erst eine Dropbox-Verbindung benötigt. Wählen Sie <strong>Konto verbinden</strong>. Die Aufnahme zeigt weder die Anmeldung bei Dropbox noch eine abgeschlossene Übertragung. <a href="/screenshots/import-dropbox-connect-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

**Die Verbindung meldet einen Fehler.** Prüfen Sie das verwendete Dropbox-Konto. Beginnen Sie nach einem ungültigen Anmeldeversuch erneut mit **Dropbox verbinden**. Versuchen Sie es nach einer abgelehnten Verbindung nur erneut, wenn Sie sie abschließen möchten. Melden Sie wiederholte Fehler beim Dienst oder beim Speichern mit Zeit und Meldung dem [privaten Support](https://app.dosya.dev/support).

**Das Konto muss erneut verbunden werden.** Wählen Sie **Erneut verbinden**, falls angeboten. Ein wegen abgelaufener Verbindung gescheiterter Auftrag läuft danach nicht automatisch weiter. Prüfen Sie fertige Dateien vor neuer Auswahl.

**Der Import ist nicht verfügbar oder startet nicht.** Wählen Sie mindestens ein unterstütztes Element und einen Workspace. Prüfen Sie Upload-Berechtigung und Kontoverbindung. Bei einem Startfehler bleibt die Auswahl mit der Fehlermeldung offen. Ihre Markierungen bleiben erhalten.

**Paper oder ein Team-Ordner fehlt.** Prüfen Sie die genannten Grenzen. Wenn Sie den Elternordner erneut markieren, werden nicht herunterladbare Inhalte dadurch nicht importierbar. Prüfen Sie das Dropbox-Quellkonto und die tatsächlich angezeigten Ordner.

**Das Ergebnis ist unvollständig.** Prüfen Sie gescheiterte und übersprungene Anzahlen, Speicher und Workspace-Richtlinien. Während des Auftrags verschobene oder entfernte Quellen können scheitern, ebenso bereits belegte Zieldateinamen. Prüfen Sie importierte Dateien vor einem neuen Auftrag.

## Häufige Fragen

### Ist dies eine laufende Dropbox-Synchronisierung?

Nein. Es werden Kopien der gewählten Elemente erstellt. Spätere Dropbox-Änderungen ändern diese Kopien nicht automatisch.

### Kann ich Dropbox Paper importieren?

Paper und andere Elemente, die Dropbox als nicht herunterladbar kennzeichnet, werden nicht unterstützt. Bietet Dropbox einen Export an, exportieren Sie eine passende Datei und laden Sie sie separat hoch.

### Kann ich einen Zielordner wählen oder den Tab schließen?

Diese Seite importiert in den gewählten Workspace-Stamm und hat keine Zielordnerauswahl. Nach **Import gestartet** kann der Auftrag bei geschlossenem Tab weiterlaufen. Prüfen Sie das Ergebnis durch Rückkehr zur Seite oder zu **Dateien**.

### Löscht das Trennen meine Kopien?

Nein. Fertige Kopien bleiben in dosya. Brechen Sie einen aktiven Import zuerst ab. Beim Trennen werden danach die gespeicherte Kontoverbindung und der Importverlauf entfernt.

## Weitere Anleitungen

- [Dateien und Ordner hochladen](/uploading/files-and-folders), für separat heruntergeladene oder exportierte Dateien.
- [API-Schlüssel verwalten](/developers/api-key), für eigene Protokoll- oder Werkzeugintegrationen. Der integrierte Dropbox-Import braucht keinen.

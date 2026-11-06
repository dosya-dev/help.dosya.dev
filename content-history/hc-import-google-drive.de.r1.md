---
{
  "articleId": "hc-import-google-drive",
  "locale": "de",
  "revision": 1,
  "title": "Dateien und Ordner aus Google Drive importieren",
  "summary": "Importieren Sie Google Drive-Kopien in den gewählten Workspace. Beachten Sie Dokumentkonvertierungen und genaue Übertragungsgrenzen. Holen Sie fehlende Dateien nach, ohne fertige Dateien erneut abzusenden.",
  "category": "integrations",
  "articleSlug": "google-drive",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-11 in Produktion mit einem bereits verbundenen Google-Konto geprüft: Kontoauswahl, Durchsuchen des Stamms, Kennzeichnung nicht unterstützter Elemente, Absenden einer Datei, Übertragung einer ODT-Datei mit 1,3 MB in den gewählten Workspace-Stamm und die fertige Zeile unter Dateien mit Importherkunft. Quellcode für Verbindungszustimmung, Google-Exportzuordnung, Abbruch, Trennen, Verknüpfungen und Grenzen geprüft. Googles OAuth-Freigabeseite und der Export Google-eigener Dokumente wurden nicht erneut durchlaufen. Produktionsaufnahmen ersetzen Kontoidentitäten und Quellnamen aus Datenschutzgründen. Gestaltung und wiederholte Texte anhand der vorhandenen Aufgabenanweisungen und des Aufnahmemotivs geprüft. Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilddateien unverändert. Ergänzende Quellprüfung am 2026-10-14: src/pages/integration/google-drive.astro, apps/web/src/pages/integrations/google.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/components/cloud-import/import-progress-card.tsx, apps/api/src/lib/cloud-import/adapters/google.ts, apps/api/src/lib/cloud-import/adapters/google.unit.test.ts, apps/api/src/lib/cloud-import/constants.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/lib/cloud-import/durable-object.ts, apps/api/src/lib/cloud-import/tick.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/pages/api/cloud/connect/[provider].ts, apps/api/src/pages/api/cloud/callback/[provider].ts, apps/api/src/pages/api/cloud/accounts/[id].ts, apps/api/src/lib/upload/extension-policy.ts, apps/api/src/lib/quota.ts, apps/api/src/lib/oauth-state.ts. Vier Produktionsaufnahmen und ursprünglichen engen Prüfumfang beibehalten. Neue Einzelheiten im Quellcode geprüft, keine neue Produktionsänderung. Offizielle Referenzen: https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export; https://support.google.com/drive/answer/9700156?hl=en; https://developers.google.com/identity/protocols/oauth2/scopes#drive. Gezielte Quellprüfung am 2026-10-23: apps/api/src/lib/cloud-import/transfer.ts prüft den endgültigen Dateinamen gegen Endungsrichtlinien, deklarierte Größen bzw. Dienstgrößen gegen Obergrenzen je Datei, tatsächliche Stream-Bytes bei der erneuten Streamgrößenprüfung und gemessene Bytes gegen das Speicherkontingent. Nur diese Unterscheidung korrigiert. Keine Produktionsanfrage ausgeführt.",
  "related": [
    "hc-upload-files",
    "hc-api-key"
  ],
  "keywords": [
    "Google Drive",
    "Import",
    "Migration",
    "Google Docs importieren",
    "Google Sheets importieren",
    "PDF",
    "XLSX-Import",
    "Geteilte Ablage",
    "Verknüpfung",
    "Workspace"
  ],
  "sourceRevision": 4,
  "sourceHash": "281f492df1fe9834bf138027ca8f40382bffaf6dabd64176a3f41c7368392f8b"
}
---
Öffnen Sie in der Web-App **Integrationen → Google Drive**. Wählen Sie **Google Drive verbinden** und dann über **Aus Google Drive importieren** Dateien oder Ordner aus. Diese Einrichtungsseite importiert in die oberste Ebene des gewählten Workspaces. Prüfen Sie fertige Kopien unter **Dateien**, bevor Sie die Migration als abgeschlossen ansehen.

## Vor dem Start

- Melden Sie sich in [der dosya-App](https://app.dosya.dev) an und wählen Sie den Ziel-Workspace.
- Halten Sie das Google-Konto mit den zu kopierenden Inhalten bereit. Die Drive-Verbindung ist ein eigener Schritt, getrennt von der Google-Anmeldung bei dosya.
- Ihre Workspace-Rolle muss Uploads erlauben. Verfügbarer Speicher sowie Workspace-Richtlinien zu Dateitypen und Größe gelten auch für Importe.
- Beginnen Sie mit einem kleinen Ordner oder wenigen entbehrlichen Dateien, deren Namen im Ziel noch nicht bestehen.
- Diese Funktion erstellt normale Workspace-Dateien. Sie importiert nicht in den Vault und erfordert keinen dosya-API-Schlüssel.

## Schritte: Google Drive verbinden

1. **Einrichtungsseite öffnen.** Wählen Sie **Integrationen** in der Seitenleiste, dann **Google Drive**, oder öffnen Sie die [Google Drive-Einrichtung](https://app.dosya.dev/integrations/google).
2. **Workspace prüfen.** Bestätigen Sie den gewählten Workspace vor dem Import. Die Seite hat keine Zielordnerauswahl.
3. **Google Drive verbinden wählen.** Die Drive-Berechtigung erlaubt nur Lesezugriff. Die Verbindung erhält zusätzlich Zugriff auf E-Mail- und Profilinformationen. Offline-Zugriff ermöglicht die Erneuerung der Zugangsdaten bei Hintergrundimporten. Durchlaufen Sie Googles Anmeldung und Verbindung mit dem gewünschten Konto. Prüfen Sie die Anfrage und stimmen Sie nur zu, wenn sie Ihrer Absicht entspricht.
4. **Verbundene Konten nach Rückkehr prüfen.** E-Mail-Adresse und **Verbunden seit** sollten erscheinen. Eine erfolgreiche Verbindung führt hierher zurück, startet aber keinen Import.
5. **Bei Bedarf weiteres Konto verbinden.** Wiederholen Sie **Google Drive verbinden** für ein anderes Konto. Jedes erscheint separat. Verbindungen gehören zu Ihrem dosya-Konto. Ein Workspace-Wechsel erstellt keine weitere Google-Verbindung. Wählen Sie das Ziel für jeden Import separat.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-setup-2026-10-11.webp">
    <img src="/screenshots/import-google-setup-2026-10-11.webp" alt="Google Drive-Einrichtungsseite der dosya-Web-App mit Google Drive verbinden, Verbundene Konten und Aus Google Drive importieren." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Verbinden Sie über <strong>Google Drive verbinden</strong> ein Konto. Wählen Sie danach über <strong>Aus Google Drive importieren</strong> die zu kopierenden Inhalte. Die Aufnahme zeigt die dosya-Einrichtungsseite. <a href="/screenshots/import-google-setup-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: auswählen und importieren

1. **Auswahl öffnen.** Wählen Sie **Aus Google Drive importieren** oder **Importieren** neben einem Konto, um es vorzuwählen.
2. **Quellkonto wählen, falls angeboten.** Bei mehreren Google-Konten zeigt die Auswahl deren E-Mail-Adressen. Ein Wechsel leert die aktuelle Auswahl.
3. **Ab Stammordner durchsuchen.** Öffnen Sie Ordner über ihren Namen. Kehren Sie per Pfadnavigation zu Elternordnern zurück. Nutzen Sie **Mehr laden**, falls eine weitere Seite verfügbar ist. Pro Seite werden bis zu 100 Einträge angefragt. Eine leere oder kurze Seite ist keine vollständige Ordnerliste, solange weitere Seiten angeboten werden.
4. **Elemente markieren.** Ein markierter Ordner umfasst den gesamten Teilbaum einschließlich des Ordners selbst. Markierungen bleiben beim Durchsuchen anderer Ordner erhalten. Bei **Import nicht möglich** ist das Kästchen deaktiviert.
5. **Google-Konvertierungen prüfen.** Unterstützte Dokumente zeigen bei **Import als** eine Endung. Prüfen Sie vor der Auswahl die Formattabelle unten.
6. **Fußzeile prüfen.** Sie nennt die gewählte Anzahl und **Import nach den Workspace-Stamm**. Gemeint ist die oberste Ebene des gewählten Workspaces, nicht der zuletzt besuchte dosya-Ordner.
7. **Importieren wählen.** Nach Auftragsstart schließt die Auswahl. **Import gestartet** nennt das Quellkonto. **Abbrechen** vor diesem Schritt verwirft die Auswahl, ohne einen Auftrag zu starten.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">
    <img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Google Drive-Importauswahl mit einem gewählten Element und dem Workspace-Stammziel in der Fußzeile." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Markieren Sie Dateien oder Ordner und prüfen Sie das Workspace-Stammziel. Wählen Sie dann <strong>Importieren</strong>. Kontoidentität und Quellnamen wurden in dieser Produktionsaufnahme aus Datenschutzgründen ersetzt. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Ergebnis bestätigen

1. **Fortschritt prüfen.** Die Einrichtungsseite zeigt aktive Importe dieses Dienstes. **Dateien** zeigt aktive Cloud-Importe aller Dienste. Während der Ordnersuche können Vorbereitungszahlen wachsen. Die Übertragung kann Dateianzahl, Bytes und nach genügend Messpunkten Geschwindigkeit und geschätzte Restzeit zeigen.
2. **Bei Bedarf zurückkehren.** Ein gestarteter Cloud-Import läuft im Hintergrund und kann nach Schließen des Tabs weiterlaufen. Öffnen Sie die Dienstseite oder **Dateien** erneut, um den Stand zu prüfen.
3. **Abschlussmeldung prüfen.** **Abgeschlossener Import** kann gescheiterte oder übersprungene Anzahlen enthalten. Dann belegt die Meldung nicht, dass jedes gewählte Element erfolgreich war.
4. **Dateien im Ziel-Workspace öffnen.** Prüfen Sie oberste Ebene, Ordnerstruktur, Dateinamen und konvertierte Dokumentformate. Öffnen Sie einige Kopien und prüfen Sie das gewünschte Ergebnis.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-import-result-2026-10-11.webp">
    <img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="dosya-Ansicht Dateien mit fertigem Google Drive-Testimport, Größe und Importherkunft." width="1429" height="799" loading="lazy" decoding="async" />
  </a>
  <figcaption>Die fertige Testkopie erscheint unter <strong>Dateien</strong> im Workspace-Stamm mit ihrer Größe und der Herkunft <strong>Import</strong>. Ihr Quellname wurde in dieser Produktionsaufnahme ersetzt. Größe und Importherkunft blieben unverändert. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Gewählte Dateien erscheinen auf der obersten Ebene des Workspaces. Gewählte Ordner erscheinen dort mit ihrer verschachtelten Struktur. Originale bleiben in Google Drive. Die importierten Kopien übernehmen spätere Drive-Änderungen nicht automatisch.

Der Import erstellt neue Dateien. Er stellt weder Google-Freigaben noch Dokumentversionsverlauf oder die zugehörige Zusammenarbeit wieder her. Behalten Sie Ihre Originalkopien bis zur Prüfung des Ergebnisses.

## Google-Dokumente, Verknüpfungen und Grenzen

Der Import wählt diese Exportformate derzeit automatisch:

<div class="help-table" role="region" aria-label="Google document import formats; scroll horizontally on narrow screens" tabindex="0">
<table>
<thead><tr><th scope="col">Google-Element</th><th scope="col">Importformat</th></tr></thead>
<tbody>
<tr><th scope="row">Google Docs</th><td>PDF (.pdf)</td></tr>
<tr><th scope="row">Google Sheets</th><td>Excel-Arbeitsmappe (.xlsx)</td></tr>
<tr><th scope="row">Google Slides</th><td>PDF (.pdf)</td></tr>
<tr><th scope="row">Google Drawings</th><td>PDF (.pdf)</td></tr>
</tbody>
</table>
</div>

Der Importdialog hat keine Exportformatauswahl. Andere Google-eigene Dateitypen, etwa Google Forms, werden nicht unterstützt. Normal hochgeladene Dateien behalten ihr bisheriges Format.

Die Drive-Verbindung fordert nur Lesezugriff an. Dieser Import kann Ihre Google-Originale daher weder löschen noch bearbeiten. Google begrenzt das Ergebnis seines Dokumentexport-Endpunkts auf **10 MB**. Das gilt für Dokumentexporte, nicht allgemein für normale Drive-Dateien. Laden Sie bei einem gescheiterten Dokumentexport ein passendes Format über Google herunter und [laden Sie es in dosya hoch](/uploading/files-and-folders). Siehe [Googles Export-Endpunktdokumentation](https://developers.google.com/workspace/drive/api/reference/rest/v3/files/export).

Die Auswahl beginnt im Drive-Stamm. Sie bietet keine separate Auswahl für **Shared with me** oder **Shared drives**. Ein erreichbares Verknüpfungsziel wird unterstützt, auch ein Ordner. Das Originalziel muss für das verbundene Google-Konto weiterhin verfügbar sein. Eine Verknüpfung in „Meine Ablage“ kann geteilte Inhalte erreichbar machen. Sie ändert deren Google-Berechtigungen nicht. Folgen Sie [Googles Verknüpfungshinweisen](https://support.google.com/drive/answer/9700156?hl=en). Prüfen Sie vor dem Import, ob das Element erscheint. Eine defekte Verknüpfung kann fehlen oder beim Import scheitern.

Ein bestehender, nicht gelöschter Zielordner gleichen Namens wird wiederverwendet. Zwei gleichnamige Quellordner am selben Ziel können daher in diesem Ordner verschmelzen. Eine Datei mit bereits belegtem Zieldateinamen kann scheitern. Der Import bietet weder Überschreiben noch automatisches Umbenennen an. Nutzen Sie ein eindeutiges Ziel. Prüfen Sie die Ergebnisse, bevor Sie dieselbe Auswahl erneut zum Import absenden.

Pro Anfrage sind bis zu **500 Dateien oder Ordner** wählbar. Ein gewählter Ordner darf mehr Elemente enthalten. Die Grenze zählt gewählte Startelemente, nicht jede verschachtelte Datei. Speicher, Dateirichtlinien, Google-Beschränkungen und vorübergehende Drosselung können einzelne Übertragungen verhindern. Der endgültige Exportdateiname wird gegen die Workspace-Endungsrichtlinie geprüft. Größenobergrenzen je Datei richten sich nach deklarierten Größen bzw. Dienstgrößen. Bei Datenströmen werden die tatsächlichen Bytes erneut geprüft. Übertragene Bytes werden gegen verfügbaren Speicher geprüft. Für normale Dateien bekannter Größe kommt ab 10 MiB die Bereichsübertragung zum Einsatz. Für gestreamte Exporte oder Inhalte ohne Größenangabe gilt zusätzlich zu Googles Exportgrenze eine Sicherheitsgrenze von 32 MiB. Das sind Übertragungsweggrenzen, keine allgemeine 32-MiB-Grenze für Drive-Dateien.

## Abbrechen, wiederholen oder trennen

Stoppen Sie den aktiven Auftrag mit **Abbrechen** an seiner Fortschrittskarte. Fertige Dateien und erstellte Ordner bleiben in dosya. Der Abbruch macht die Kopien nicht rückgängig. Prüfen Sie **Dateien** vor einem neuen Auftrag.

Bei vorübergehender Drosselung wird automatisch gewartet und wiederholt. Google 429 nutzt Retry-After oder ohne Angabe 30 Sekunden. Erkannte kontingentbedingte Google-403-Antworten warten ebenfalls 30 Sekunden. Das verbraucht keinen der drei gewöhnlichen Elementversuche. Die Auswahl zeigt bei gedrosselten Listen einen Wiederholungshinweis, bei normalen Listenfehlern **Wiederholen**. Gewöhnliche vorübergehende Übertragungsfehler werden bis zu drei Versuche lang automatisch wiederholt. Dateityp-/Größenablehnungen und Sicherungssperren lassen das Element sofort scheitern. Verlorene Workspace-Mitgliedschaft stoppt den Auftrag. Fortschritt und Abschluss haben keine feste Zeitgarantie. Ordnersuche, Dienstwartezeiten, Bytes und Zielprüfungen bestimmen die Dauer. Gescheiterte oder abgebrochene Aufträge haben hier keine manuelle Schaltfläche **Resume** oder **Retry**. Beheben Sie die Ursache, prüfen Sie fertige Dateien und wählen Sie fehlende neu aus.

Trennen Sie über **Verbindung trennen** neben dem Konto auf dieser Seite oder unter **Profil → Integrationen**. Brechen Sie aktive Importe vorher ab. Trennen entfernt die gespeicherte Verbindung und ihren Importverlauf. Fertige Dateien bleiben. Löschen Sie Kopien danach über die normalen dosya-Datei-/Papierkorbaktionen. Das entfernt keine Drive-Originale. Endgültiges Löschen einer dosya-Kopie ist nicht rückgängig zu machen. Verwalten Sie Googles App-Freigabe separat. Diese Schaltfläche belegt nicht deren Widerruf.

## Fehlerbehebung

**Die Auswahl meldet Noch kein Konto verbunden.** Wählen Sie **Konto verbinden**, schließen Sie die Google-Verbindung ab und prüfen Sie **Verbundene Konten** vor erneutem Versuch. Eine Google-Anmeldung bei dosya allein verbindet Drive nicht.

<figure class="help-screenshot">
  <a href="/screenshots/import-google-connect-2026-10-11.webp">
    <img src="/screenshots/import-google-connect-2026-10-11.webp" alt="Dialog „Import aus Google Drive“ mit Noch kein Konto verbunden. und Konto verbinden." width="384" height="258" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Noch kein Konto verbunden.</strong> bedeutet, dass die Auswahl erst eine Google Drive-Verbindung benötigt. Wählen Sie <strong>Konto verbinden</strong>. Die Aufnahme zeigt weder die Anmeldung bei Google noch eine abgeschlossene Übertragung. <a href="/screenshots/import-google-connect-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

**Die Verbindung meldet einen Fehler.** Beginnen Sie nach einem ungültigen Anmeldeversuch erneut mit **Google Drive verbinden**. Versuchen Sie es nach einer abgelehnten Verbindung nur erneut, wenn Sie den Vorgang abschließen möchten. Notieren Sie bei wiederholten Dienstfehlern oder Fehlern beim Speichern der Verbindung die Meldung und den Zeitpunkt für den [privaten Support](https://app.dosya.dev/support).

**Das Konto muss erneut verbunden werden.** Eine Meldung wie **Google Drive access was revoked or is insufficient for download. Please reconnect.** weist darauf hin, dass die Dienstanmeldung geprüft werden muss. Wählen Sie **Erneut verbinden**, falls angeboten. Ein wegen abgelaufener Verbindung gescheiterter Import läuft danach nicht automatisch weiter. Prüfen Sie fertige Dateien vor neuer Auswahl.

**Der Import ist nicht verfügbar oder startet nicht.** **Select at least one file or folder**, **Select at most 500 items at once**, **No upload permission**, **Not a member of this workspace** kennzeichnen Auswahl- oder Zugriffsablehnungen. Wählen Sie mindestens ein unterstütztes Element und einen Workspace. Prüfen Sie Upload-Berechtigung, Kontoverbindung und Fehlermeldung. Bei Startfehler bleibt die Auswahl offen, damit Sie die Ursache ohne Verlust Ihrer Markierungen beheben können.

**Ein Element fehlt oder wird übersprungen.** Prüfen Sie Quellkonto, Ordner und Google-Verknüpfungsziel. Beachten Sie Typentabelle und Google-Download-/Exportbeschränkungen. Elemente in gewählten Ordnern können übersprungen werden, obwohl der Elternordner wählbar war.

**Das Ergebnis ist unvollständig.** Prüfen Sie gescheiterte und übersprungene Anzahlen, Speicher und Workspace-Richtlinien. Vorhandene Dateinamen und gescheiterte Google-Exporte sind mögliche Ursachen. Senden Sie den Import eines ganzen großen Ordners nicht erneut ab, ohne vorhandene Kopien zu prüfen.

## Häufige Fragen

### Kann ich direkt in einen dosya-Ordner importieren?

Die aktuelle Google-Einrichtungsseite importiert in den gewählten Workspace-Stamm. Sie hat keine Zielordnerauswahl. Ordnen Sie fertige Kopien danach unter **Dateien**, soweit Ihre Rolle dies erlaubt.

### Kann ich den Tab während des Imports schließen?

Ja, nach **Import gestartet**. Der Hintergrundauftrag läuft unabhängig vom Tab weiter. Prüfen Sie Abschluss und Fehler durch Rückkehr zur Einrichtungsseite oder zu **Dateien**.

### Bleiben Google Docs als Google Docs bearbeitbar?

Der Import erstellt derzeit PDFs für Docs, Slides und Drawings sowie XLSX-Arbeitsmappen für Sheets. Er eröffnet keine Google-eigene Bearbeitungssitzung in dosya. Die Auswahl bietet keine anderen Exportformate.

### Entfernt Abbrechen oder Trennen fertige Kopien?

Nein. Fertige Dateien bleiben. Abbrechen stoppt einen aktiven Auftrag. Trennen entfernt die gespeicherte Kontoverbindung und den Importverlauf. Prüfen Sie das Ziel separat, wenn Sie Kopien ordnen oder entfernen möchten.

## Weitere Anleitungen

- [Dateien und Ordner hochladen](/uploading/files-and-folders), für separat heruntergeladene oder exportierte Dateien.
- [API-Schlüssel verwalten](/developers/api-key), für eigene Protokoll- oder Werkzeugintegrationen. Der integrierte Drive-Import braucht keinen.

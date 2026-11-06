---
{
  "articleId": "hc-share-download-control",
  "locale": "de",
  "revision": 1,
  "title": "Download-Zugriff für einen Freigabelink wählen",
  "summary": "Wählen Sie beim Erstellen eines dosya-Freigabelinks normalen Download, reine Ansicht oder eine Download-Obergrenze. Testen Sie danach das Ergebnis als Empfänger.",
  "category": "sharing",
  "articleSlug": "share-download-control",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuellen Web-Teilen-Dialog, reine Ansicht, Download-Obergrenze, Freigabeliste, Analysedetails, Empfänger-Durchsetzung und Erstellungs-API am 2026-10-14 anhand lokaler Quellen und Tests geprüft. Bestehende Weblinks haben keinen Editor; Regeländerungen brauchen Widerruf und Ersatz. Aufnahme mit isolierter Beispieldatei. Begrenzte Korrektur am 2026-10-23 anhand von apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts, src/components/share/ShareShell.astro: aktuelle Bündelfelder und ZIP-Verhalten abgeglichen. Allgemeine Download-Regeln präzisiert, ohne ignorierte Bündelfelder oder allgemeine Bildvarianten zu versprechen. Vollständiges Prüfdatum und Aufnahmeumfang beibehalten. Keine Freigabeaktion in Produktion ausgeführt.",
  "related": [
    "hc-create-link",
    "hc-share-disable-downloads",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "Download-Regeln für Dateifreigabe",
    "Freigabelink nur ansehen",
    "Dateidownloads begrenzen",
    "Dateien ohne Download freigeben",
    "sichere Cloud-Dateifreigabe"
  ],
  "sourceRevision": 3,
  "sourceHash": "e33aa68d870f36455ba4ccd67b1e16b88b925364e9b3fb610c52a4a04288ece4"
}
---
dosya lässt Sie festlegen, wie Empfänger eine Datei oder einen Ordner erhalten. Setzen Sie die Download-Regel vor Linkerstellung und testen Sie die fertige Empfängerseite. Im aktuellen Web lässt sie sich nicht am aktiven Link ändern. Änderungen brauchen daher eine neue URL.

## Vor dem Start

- Prüfen Sie den aktiven Workspace und die gewünschte Datei oder den gewünschten Ordner. Diese Erstellungsregeln gelten nicht für Bündel: Der Endpunkt für Bündel ignoriert die Einstellungen für reine Ansicht und Downloadanzahl. Nutzen Sie Links zu Dateien oder Ordnern oder bearbeiten Sie ein erstelltes Bündel später mobil. Prüfen Sie die gespeicherten Regeln vor dem Versand.
- Entscheiden Sie, ob Empfänger die Originaldatei, eine Vorschau oder begrenzte Downloads benötigen.
- Testen Sie neue Zustellregeln mit nicht vertraulichen Inhalten.
- Nehmen Sie Linkpasswörter und unveröffentlichte Freigabe-URLs nicht in Screenshots oder Supportnachrichten auf.

## Passende Regel wählen

| Einstellung | Verhalten für Empfänger | Geeignet, wenn |
| --- | --- | --- |
| Normaler Link | Empfänger können angebotene Download-Aktionen nutzen. | Eine lokale Originalkopie nötig ist. |
| **Nur ansehen** | Unterstützte Inhalte lassen sich ohne Download-Schaltfläche öffnen. Das Bildverhalten hängt vom Typ ab: Unterstützte Decoder erzeugen verkleinerte Vorschauen; manche Typen liefern die Originalbytes direkt inline. | Die Ansicht ausreicht und dosya das Original nicht als Download anbieten soll. |
| **Download-Obergrenze (optional)** | Downloads sind bis zur festgelegten ganzzahligen Obergrenze möglich. | Die Zustellung nach einer bestimmten Anzahl logischer Datensitzungen enden soll. Auch zulässige Vorschauen können einen Platz verbrauchen. |

Eine Download-Obergrenze lässt sich mit anderen Erstellungsregeln kombinieren. Erwarten Sie bei **Nur ansehen** keinen Download des Originals durch Empfänger.

## Schritte: Downloads bei neuem Link festlegen

1. Prüfen Sie unter **Dateien** den aktiven Workspace und wählen Sie die genaue Datei oder den Ordner.
2. Wählen Sie **Teilen** und **Per Link** oder **Per E-Mail**.
3. Setzen Sie Gültigkeit und nötige benannte Empfänger.
4. Öffnen Sie **Weitere Einstellungen**.
5. Aktivieren Sie für reine Vorschau **Nur ansehen**. Der Erklärungstext sollte fehlende Download-Schaltfläche und weiter mögliche Bildschirmaufnahmen nennen.
6. Lassen Sie für begrenzte Downloads **Nur ansehen** aus. Geben Sie unter **Download-Obergrenze (optional)** eine ganze Zahl ab 1 ein. Leer bedeutet keine konfigurierte Anzahlgrenze.
7. Prüfen Sie Passwort, Metadaten, Titel und Nachricht. Erstellen oder senden Sie den Link.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp"><img src="/screenshots/share-password-2026-10-10.webp" alt="dosya-Teilen-Dialog mit offenen weiteren Einstellungen: Passwort und Nur-ansehen-Kontrollkästchen vor Linkerstellung." width="454" height="748" loading="lazy" decoding="async" /></a>
  <figcaption>Öffnen Sie <strong>Weitere Einstellungen</strong> vor Linkerstellung. Wählen Sie <strong>Nur ansehen</strong>, wenn dosya die Download-Aktion für Empfänger weglassen soll. <a href="/screenshots/share-password-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Als Empfänger testen

1. Öffnen Sie den fertigen Link ohne Anmeldung in einem privaten Fenster. Auch ein Test durch Sie als Inhaber kann Downloadplätze verbrauchen.
2. Bestätigen Sie konfigurierte Passwort- oder Empfängerprüfungen.
3. Prüfen Sie bei **Nur ansehen**, ob sich der Inhalt ohne Download-Schaltfläche öffnen lässt.
4. Testen Sie eine Download-Obergrenze nur mit unkritischen Inhalten und wenn ein verbrauchter Platz vertretbar ist. Prüfen Sie den vollständigen Download und die Linkanalyse.
5. Öffnen Sie unter **Freigabe** den genauen Link und rechts **Link-Einstellungen**. Dort sollte passend **Downloads: Nur ansehen** oder **Downloads: Erlaubt** stehen.

## Erwartetes Ergebnis

Der fertige Link wendet für die vorgesehenen Empfänger die bei der Erstellung festgelegte Regel an. Bei reiner Ansicht gibt es keine Download-Schaltfläche. Ein Link mit erlaubten Downloads liefert diese bis zur konfigurierten Download-Obergrenze. Die Details zeigen den passenden Download-Status.

## Bestehenden Link ändern

Das Web speichert die Download-Regel bei Erstellung. So ändern Sie einen aktiven Link:

1. Öffnen Sie **Freigabe → Von mir**. Ermitteln Sie den Link anhand des Inhalts, des Erstellzeitpunkts und der URL.
2. Notieren Sie die Einstellungen, die Sie beibehalten möchten: Empfänger, Passwort, Gültigkeit, Metadatenentfernung, Download-Obergrenze und Titel.
3. Widerrufen Sie den alten Link.
4. Erstellen Sie anhand des Originals einen Ersatz mit der neuen Download-Regel und den benötigten Einstellungen.
5. Testen Sie beide URLs. Die alte URL sollte nicht mehr verfügbar sein oder eine Widerrufsmeldung anzeigen. Der Ersatz muss das gewünschte Verhalten für Empfänger zeigen.
6. Senden Sie die neue URL und teilen Sie den Empfängern mit, dass der vorige Link zurückgenommen wurde.

## Grenzen und weitere Hinweise

- Bei **Nur ansehen** entfernt dosya die unterstützten Downloadmöglichkeiten. Screenshots, Fotos, Bildschirmaufnahmen und manuelles Kopieren sichtbarer Informationen bleiben möglich.
- Die Download-Obergrenze zählt logische Datensitzungen einschließlich zulässiger Vorschauen. Sie belegt nicht, dass eine Datei vollständig lokal gespeichert wurde. Auch Ihr Test als Inhaber kann Plätze verbrauchen.
- Browser-Vorschauen und Dateityp-Unterstützung variieren. Ohne Vorschau ist reine Ansicht womöglich weniger nützlich als erwartet.
- Widerruf und Ersatz erzeugen eine neue URL. Alte Lesezeichen und Nachrichten ändern sich nicht automatisch.
- Workspace-Richtlinien, Dateisperren, Gültigkeit, Empfänger- und Tarifgrenzen können weitere Regeln setzen.

## Fehlerbehebung

**Nur ansehen fehlt.** Erstellen Sie einen neuen Link im aktuellen Web und öffnen Sie **Weitere Einstellungen**. Prüfen Sie bei weiter fehlender Einstellung Rolle und Workspace-Freigaberegeln.

**Der Empfänger sieht weiterhin eine Download-Schaltfläche.** Fragen Sie nach, ob er die Ersatz-URL und nicht eine ältere URL geöffnet hat. Öffnen Sie den Link unter **Freigabe** und prüfen Sie dort den Status unter **Downloads**.

**Downloads enden früher als erwartet.** Prüfen Sie die Obergrenze und die Analyse. Tests durch den Inhaber oder wiederholte Aktivitäten von Empfängern können bereits Plätze verbraucht haben.

**Die Datei zeigt keine Vorschau.** Erstellen Sie einen harmlosen Testlink für denselben Typ. Wählen Sie bei fehlender Unterstützung einen zum Bedarf des Empfängers passenden Zustellweg, ohne reine Ansicht zu versprechen.

## Weitere Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Downloads eines bestehenden Links deaktivieren](/sharing/share-disable-downloads)
- [Freigabelink im privaten Fenster testen](/sharing/share-preflight-private-window)

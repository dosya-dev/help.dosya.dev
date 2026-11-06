---
{
  "articleId": "hc-file-details",
  "locale": "de",
  "revision": 1,
  "title": "Dateidetails ansehen",
  "summary": "Prüfen Sie Größe, MIME-Typ, Region, hochladende Person, Zeitstempel, Herkunft, Freigaben, Versionen und zulässige Dateiaktionen in den dosya-Dateidetails.",
  "category": "files",
  "articleSlug": "file-details",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/components/file-detail-panel.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions/restore.ts, apps/api/src/pages/api/files/[id]/download.ts und apps/api/src/pages/api/files/[id]/editor-config.ts geprüft. Produktionsverhalten nicht erneut getestet. Begrenzte Quellprüfung am 2026-10-23: Bestätigt, dass die Wiederherstellung in apps/api/src/pages/api/files/[id]/versions/restore.ts vor der Antwort festgeschrieben wird, und Fehlerbehandlung in apps/web/src/components/file-detail-panel.tsx geprüft. Zwischen einer Ablehnung und einer ungewissen Antwort unterschieden. Automatische Papierkorbleerung in apps/api/src/pages/api/internal/files/purge-trash.ts bestätigt. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Aktion im Produktivbetrieb.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "Dateidetails",
    "Dateidetails und Kopieren",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 7,
  "sourceHash": "bbe4c7471b1df8a592b08170f33a13a89bb8b541c6d8ff476a112a04cab85f75"
}
---
Die Dateidetails zeigen, welches Cloud-Objekt ausgewählt ist. Sie vereinen Hauptaktionen, Versionsaktionen und den dateitypabhängigen Editorzugang. Prüfen Sie die Identitätsfelder, bevor Sie etwas herunterladen, teilen, kopieren, wiederherstellen, bearbeiten oder löschen. Auch nach Auswahl einer sichtbaren Aktion prüft der Server den Zugriff erneut.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-details-workflow-map-2026-10-14.webp" alt="Dateidetails mit Identitätsfeldern, Freigabedaten, Versionsverlauf, vier rollenabhängigen Hauptaktionen und serverseitig geprüften Versionsaktionen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie mehrere Identitätsfelder, bevor Sie eine Hauptaktion, eine Aktion für ältere Versionen oder den Office-Editorzugang verwenden. <a class="workflow-map-full" href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-details-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wo die Details erscheinen

Wenn Sie in der Dateiliste im Browser eine Datei auswählen, öffnet sich **Dateidetails** auf großen Bildschirmen seitlich, auf kleinen als Ansicht am unteren Rand. Die Dateivorschau bietet einen eigenen Detailbereich. Wählen Sie **Detailbereich ein-/ausblenden** oder drücken Sie `i`. Wählen Sie dann **Details**, **Versionen** oder **Kommentare**. Bei Desktopbreite ist dieser Bereich anfangs offen, auf kleinen Bildschirmen geschlossen, außer ein verlinkter Tab erfordert ihn.

Listen- und Vorschaubereich enthalten teils dieselben Angaben, sind aber nicht identisch. Die Liste bietet auch Aktionsschaltflächen und Karten aktiver Freigabelinks. In der Vorschau kommen **Geändert**, die Anzahl aktiver Freigaben und Kommentare, vorhandene Begleitdaten zu Live Photos und die Kennzeichnung **Herkunft** hinzu.

## Schritte

1. Öffnen Sie **Dateien** im vorgesehenen Workspace und wählen Sie eine Datei aus. Prüfen Sie den vollständigen Namen oben in **Dateidetails**.
2. Vergleichen Sie die Kurzangaben: Dateigröße, MIME-Typ und relative Erstellungszeit. Ist die aktuelle Versionsnummer größer als eins, erscheint `vN` als Kennzeichnung.
3. Prüfen Sie **Eigenschaften** mit **Hochgeladen von**, Speicherregion **Region**, **Erstellt** und **Dateiendung**. Bei synchronisierten Dateien steht zusätzlich **Synchronisiert — Ja**. Importierte Inhalte können **Quelle** und **Konto** ergänzen.
4. Hat die Datei mehrere Versionen, prüfen Sie **Versionen**. Jede Zeile zeigt Versionsnummer, Größe, hochladende Person, relative Zeit und einen Download-Link. Jede ältere Zeile zeigt **Wiederherstellen**. Dafür verlangt die API weiterhin `upload_files`.
5. Prüfen Sie unter **Freigabelinks** jede aktive URL, die Aufrufzahl, die Gültigkeitsangabe und die Kennzeichnung **Passwort**. Verwenden Sie **Kopieren** nur, wenn Sie genau diesen Link weitergeben möchten.
6. Prüfen Sie die vorhandenen Hauptaktionen. Die Dateiseite stellt **Herunterladen**, **Kopieren**, **Teilen** und **Datei löschen** nur bereit, wenn die Rolle jeweils dazu berechtigt ist. **Datei ansehen** ist immer vorhanden. Download-Links älterer Versionen, deren **Wiederherstellen** und **Im Editor öffnen** für Office-Dateinamen erscheinen unabhängig von diesen vier Aktionen. Der Server kann die Anfrage dennoch ablehnen oder Schreibzugriff im Editor begrenzen.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Kampagnenbild im Detailbereich des Browsers mit Größe, Typ, Region, hochladender Person und Zeitangaben zur ausgewählten Datei." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Tab **Details** der Vorschau verbindet das ausgewählte Vorschaubild mit seinen Metadaten. So lässt sich prüfen, ob die Angaben zur selben Datei gehören. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Sperren, Freigaben und Versionen

Bei vollständiger Sperre zeigt der Bereich statt der Inhalte **Diese Datei ist gesperrt.**, das Feld **Passwort eingeben** und **Entsperren**. Bei abgelehntem Passwort erscheint die Servermeldung oder **Das Passwort ist falsch.** Das Feld wird geleert. Nach erfolgreichem Entsperren kann der Bereich Versionen für diese Sitzung laden. Eine Datei mit reiner Ansichtsfreigabe bleibt sichtbar und erhält die Kennzeichnung **Nur ansehen**. Die vier Hauptaktionen richten sich weiter nach der Dateiseite. Versions- und Office-Aktionen bleiben sichtbar. Ihre Endpunkte entscheiden abschließend über den Zugriff.

**Link widerrufen** beendet den Zugriff über diese Freigabe-URL: Nach Erfolg verschwindet sie aus der aktiven Liste und Empfänger können sie nicht mehr nutzen. Bei einem Fehler erscheint **Widerruf nicht möglich. — Der Freigabelink ließ sich nicht widerrufen.** Das Kopieren der URL ändert nur die Zwischenablage.

Das Wiederherstellen einer älteren Version sendet eine eigene Anfrage, die `upload_files` erfordert. Bei Erfolg erscheint **Auf vN zurückgesetzt.** Dabei ändert sich der aktuelle Inhalt. Prüfen Sie die Zielversion daher in der Vorschau, bevor Sie **Wiederherstellen** wählen. Bei Ablehnung erscheint **Wiederherstellung nicht möglich.** Diese Anfrage ändert dann die aktuelle Version nicht. Geht die Antwort verloren oder bleibt sie ungewiss, kann die Wiederherstellung bereits erfolgt sein. Laden Sie die Versionen neu und prüfen Sie den aktuellen Inhalt vor einem erneuten Versuch. Versions-Download-Links fordern die gewählte ältere Version an, ohne sie wiederherzustellen. Ein sichtbarer Link garantiert aber nicht, dass der Download-Endpunkt die Daten herausgibt.

Beim Löschen aus den Dateidetails folgt die übliche Bestätigung. Die Datei gelangt zunächst in den Papierkorb und belegt weiter Speicher. Später kann sie durch ausdrückliches endgültiges Löschen oder die automatische Papierkorbleerung gemäß Tarif endgültig entfernt werden. Das lässt sich nicht rückgängig machen. Metadaten ansehen, den Bereich schließen oder den Tab wechseln ändert keine Dateidaten.

## Wenn Angaben fehlen

**Unbekannt** bei der hochladenden Person bedeutet, dass ihr Name für diesen Eintrag nicht ermittelt wurde. Es belegt nicht, dass die Datei keinen Ersteller hat. Freigabekarten und Versionszeilen werden getrennt geladen. Bei einem vorübergehenden Anfragefehler können diese Abschnitte fehlen, obwohl die Dateieigenschaften sichtbar bleiben. Laden Sie die Dateiseite neu, bevor Sie Verlauf oder aktive Links als fehlend einstufen. Fehlt eine der vier Hauptaktionen, hat die Dateiseite sie meist für die aktuelle Rolle nicht bereitgestellt. Sichtbare Versions- und Editoraktionen müssen weiterhin die Serverprüfungen bestehen.

## Erwartetes Ergebnis

Der angezeigte Name und mindestens zwei unabhängige Angaben wie Größe, MIME-Typ, hochladende Person, Region oder Zeitstempel passen zur vorgesehenen Datei. Das reine Prüfen erstellt keine Version, keinen Freigabelink und keine Kopie und löst weder Download noch Löschung aus.

## Weitere Anleitungen

- [Dateivorschau](/files/preview-files)
- [Dateien organisieren](/files/organize-files)
---
{
  "articleId": "hc-review-duplicates",
  "locale": "de",
  "revision": 1,
  "title": "Exakte Dateiduplikate vor dem Entfernen prüfen",
  "summary": "Vergleichen Sie Gruppen bytegleicher Dateien und behalten Sie die gewünschte Kopie. Verschieben Sie andere in die Ansicht Gelöscht und löschen Sie sie erst nach Prüfung endgültig.",
  "category": "files",
  "articleSlug": "review-duplicates",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle englische Seite Duplicates, Web-/API-Quellcode und gezielte Tests am 2026-10-12 geprüft. Screenshots nutzen einen isolierten lokalen Inhaber-Workspace mit kontrollierten aktuellen API-Testdaten und erfundenen Gruppen exakter Kopien. Geprüft wurden SHA-256-Gruppierung nach Sichtbarkeitsfilterung, neueste zuerst, Auswahl aller außer der neuesten, manuelle Kontrollkästchen, gewählte Bytes, Warnung bei allen Kopien, gemeinsame Papierkorbverschiebung, Scanfortschritt, 100 angezeigte Gruppen und Hintergrundscan-Grenze 256 MiB. Kein Produktions-Workspace gescannt oder destruktiv bereinigt.",
  "related": [
    "hc-permanent-delete",
    "hc-restore-deleted",
    "hc-organize-files",
    "hc-storage-usage"
  ],
  "keywords": [
    "Dateiduplikate",
    "Exakte Kopien",
    "Duplikate entfernen",
    "Alle außer der neuesten wählen",
    "Speicher freigeben",
    "Duplikatsuche",
    "In Papierkorb legen",
    "Neueste Kopie behalten"
  ],
  "sourceRevision": 1,
  "sourceHash": "e838cbf45efe05d6b3980ae250502da78334582f84558e4393270d781037fd4e"
}
---
Die Seite Duplikate gruppiert Dateien mit demselben kryptografischen Inhaltshash ihrer gespeicherten Bytes. Namen und Ordner dürfen abweichen. Ähnliche Fotos, verkleinerte Exporte oder getrennt bearbeitete Dokumente gelten nur bei exakt gleichen Bytes als Duplikate.

In den Papierkorb verschobene Kopien bleiben wiederherstellbar. Ihre Bytes zählen weiter zum Speicher, bis Sie sie unter **Gelöscht** endgültig löschen. Prüfen Sie vor beiden Aktionen die Kopie, die in jeder Gruppe bleiben soll.

## Vor dem Start

- Prüfen Sie den aktiven Workspace. Die Ergebnisse umfassen keine anderen Workspaces.
- Suchen Sie im Anwendungskopf nach **Duplikate** und wählen Sie **Duplikate**.
- Warten Sie, bis die Anzahl **noch geprüfter Dateien** null ist, bevor Sie Ergebnisse für vollständig halten.
- Berücksichtigen Sie den Nutzen von Namen, Ordnern, Freigabelinks und Kommentaren sowie den bisherigen Einsatz einzelner Kopien. Gleicher Inhalt macht die Datensätze nicht austauschbar.
- Ihre Rolle muss Dateien aufrufen und gewählte Kopien löschen dürfen.
- Nutzen Sie zuerst **In Papierkorb legen**. Löschen Sie erst endgültig, nachdem Sie die behaltene Kopie geprüft haben.

## Schritte: Duplikatgruppen vergleichen

1. Öffnen Sie **Duplikate** im richtigen Workspace.
2. Lesen Sie oben die Anzahl der Duplikatgruppen und die insgesamt freigebbaren Bytes.
3. Prüfen Sie jede Karte. Sie zeigt die Anzahl identischer Kopien, die Größe je Kopie und die Bytes aller Kopien außer einer zu behaltenden.
4. Vergleichen Sie Dateinamen, übergeordneten Ordner und Erstellungszeit.
5. Benötigen Sie mehr Kontext, öffnen Sie über den Pfad neben einer Kopie deren übergeordneten Ordner.
6. Bestimmen Sie die zu behaltende Kopie. Die erste Zeile trägt **neueste**, bezogen auf die Erstellung dieser Kopie in dosya.

<figure class="help-screenshot">
  <a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="dosya-Seite Duplicates mit zwei erfundenen Gruppen exakter Kopien, newest-Markierungen, Ordnerpfaden und freigebbaren Bytes." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Jede Karte enthält bytegleiche Dateien sowie Ordner- und Zeitangaben zur Wahl der zu behaltenden Kopie. Namen und Daten sind erfundene lokale Testdaten. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Kopien sicher auswählen

1. Wählen Sie innerhalb einer Gruppe **Alle außer der neuesten wählen**, wenn die neueste dosya-Kopie bleiben soll.
2. Wählen Sie oben **Alle außer der neuesten wählen**, um dies auf jede sichtbare Gruppe anzuwenden.
3. Ändern Sie einzelne Kontrollkästchen, wenn eine andere Kopie den gewünschten Namen oder das Ziel hat. Lassen Sie in jeder Gruppe mindestens eine bewusst gewählte Kopie unmarkiert.
4. Prüfen Sie Anzahl und hervorgehobene Zeilen vor dem Fortfahren.
5. Sind alle Kopien einer Gruppe markiert, stoppen Sie und entfernen Sie mindestens eine Markierung. Die Bestätigung warnt davor, wählt aber keine zu behaltende Kopie für Sie.

## Schritte: gewählte Kopien in die Ansicht Gelöscht verschieben

1. Wählen Sie **_n_ in den Papierkorb verschieben**.
2. Lesen Sie Anzahl und Schätzung der ausgewählten Bytes in der Bestätigung.
3. Wählen Sie **In Papierkorb legen**.
4. Warten Sie auf die Abschlussmeldung und das Neuladen der Seite Duplikate.
5. Öffnen Sie die behaltene Kopie aus ihrem Ordner und prüfen Sie ihre Funktion.
6. Prüfen Sie unter **Dateien** → **Gelöscht**, ob nur die gewünschten Kopien dorthin verschoben wurden.
7. Stellen Sie falsch gewählte Dateien wieder her. Löschen Sie nach abgeschlossener Prüfung unerwünschte Kopien endgültig, um Workspace-Speicher tatsächlich freizugeben.

<figure class="help-screenshot">
  <a href="/screenshots/duplicate-cleanup-confirmation-2026-10-12.webp"><img src="/screenshots/duplicate-cleanup-confirmation-2026-10-12.webp" alt="dosya-Bestätigung zum Verschieben von drei Duplikaten in den Papierkorb mit Schätzung von 55 MB für ausgewählte Dateien." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Der Dialog bestätigt Kopienanzahl und gewählte Bytes. Dateien bleiben wiederherstellbar und zählen bis zur endgültigen Löschung weiter zum Speicher. <a href="/screenshots/duplicate-cleanup-confirmation-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Gewählte Kopien landen unter **Gelöscht**. Die unmarkierte Kopie bleibt im ursprünglichen Ordner. Die Seite Duplikate wird neu geladen; Gruppen mit weniger als zwei sichtbaren aktiven Kopien werden entfernt.

Workspace-Speicher wird erst nach endgültiger Löschung unerwünschter Kopien aus Gelöscht frei. Bis dahin ermöglicht der Papierkorb Wiederherstellung.

## Grenzen der Duplikatsuche und Berechtigungen

- Gruppen richten sich nach dem gespeicherten Inhaltshash, nicht nach Dateinamen, Dateiendungen, Bildähnlichkeit oder ähnlichen Metadaten.
- Die Duplikatsuche wird je Workspace aktiviert und läuft im Hintergrund. Unfertige Scans können Gruppen vorübergehend auslassen.
- Der aktuelle Hintergrundscan ermittelt für Dateien über 256 MiB keinen Inhaltshash. Ohne fertigen Inhaltshash erscheinen Dateien in keiner Duplikatgruppe. Eine leere Seite beweist daher keinen Vergleich aller möglichen Kopien.
- Die Seite zeigt höchstens die 100 größten Gruppen. Gesamtanzahl und insgesamt freigebbare Bytes berücksichtigen alle Ergebnisse. Nach Bereinigung können weitere Gruppen erscheinen.
- Ausblendung und Ordnerbeschränkung greifen vor der Gruppierung. Sichtbar sind nur Kopien, auf die Ihre Rolle zugreifen darf.
- **neueste** bezeichnet den zuletzt erstellten Kopiedatensatz in dosya. Bei gleichen Bytes ist das eine praktische Standardwahl, kein Urteil über den besten Namen, Ordner oder zugehörige Aktivitäten.
- Die Schätzung gewählter Bytes zählt die volle Größe jeder gewählten Kopie. Das Verschieben in die Ansicht Gelöscht senkt die Speicheranzeige noch nicht.
- Mehrfachlöschung erfolgt in begrenzten Teilen. Bei Fehlern kann ein Teil großer Auswahlen im Papierkorb und ein Teil aktiv bleiben. Prüfen Sie den Rest anhand der neu geladenen Seite.

## Fehlerbehebung

**Duplikate zeigt Ihre Dateien werden geprüft.** Lassen Sie den Workspace-Scan laufen und kehren Sie später zurück. Die Seite lädt neu, solange Kandidaten ausstehen.

**Trotz gleicher Namen erscheinen keine Duplikate.** Gleiche Namen reichen nicht. Mögliche Gründe sind abweichende Bytes, deaktivierte oder noch laufende Scans, Dateien oberhalb der Hintergrundscan-Grenze oder eine durch Sichtbarkeitsregeln ausgeschlossene Kopie.

**Ähnliche Fotos erscheinen getrennt oder gar nicht als Gruppe.** Skalieren, erneutes Komprimieren, Zuschneiden, Metadatenänderung oder erneuter Export ändern Bytes. Die Suche erkennt exakte Kopien, keine optische Ähnlichkeit.

**Ich habe alle Kopien ausgewählt.** Entfernen Sie vor dem Bestätigen mindestens eine Markierung. Stellen Sie nach bereits erfolgtem Verschieben die zu behaltende Kopie aus Gelöscht wieder her, bevor Sie endgültig löschen.

**Die freigebbare Menge hat die Speicheranzeige nicht geändert.** Verschieben in den Papierkorb erhält Dateien und Speichernutzung. Löschen Sie geprüfte unerwünschte Kopien unter Gelöscht endgültig, um Bytes freizugeben.

**Gewählte Kopien bleiben sichtbar.** Prüfen Sie die Abschlussmeldung und laden Sie neu. Klären Sie die Zuordnung zum hochladenden Mitglied, Sperren oder Berechtigungen. Verschieben Sie nur die verbliebenen Kopien erneut.

## Häufige Fragen

### Gelten ähnlich aussehende Fotos als Duplikate?

Nur bei identischen gespeicherten Bytes. Ähnliche Bilder mit verschiedenen Exporten, Metadaten oder Bearbeitungen werden nicht als exakte Kopien gruppiert.

### Welche Kopie bleibt bei Alle außer der neuesten wählen?

Die erste und neueste dosya-Kopie jeder Gruppe bleibt unmarkiert. Ändern Sie die Auswahl, wenn Sie eine Kopie mit anderem Namen oder Ordner behalten möchten.

### Gibt In Papierkorb legen die angezeigten Bytes sofort frei?

Nein. Die Kopien bleiben im Papierkorb wiederherstellbar. Löschen Sie unerwünschte Kopien unter Gelöscht nach Prüfung der behaltenen Kopie endgültig.

## Weitere Anleitungen

- [Dateien endgültig löschen und Speicher freigeben](/files/permanently-delete-files)
- [Gelöschte Datei oder Ordner wiederherstellen](/files/restore-deleted)
- [Mit Ordnern, Favoriten und Gruppen organisieren](/files/organize-files)
- [Speichernutzung und abgewiesene Kontingentprüfungen verstehen](/uploading/storage-usage)

---
{
  "articleId": "hc-cancel-upload",
  "locale": "de",
  "revision": 1,
  "title": "Upload sicher abbrechen",
  "summary": "Stoppen Sie den gewünschten wartenden oder aktiven Upload. Prüfen Sie die anderen Übertragungen und ob unter Dateien bereits eine vollständige Datei vorhanden ist.",
  "category": "uploading",
  "articleSlug": "cancel-upload",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 anhand von apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/stores/uploads.ts, apps/web/src/lib/upload-persistence.ts, apps/api/src/pages/api/upload/[sessionId].ts, apps/api/src/lib/upload/stale-multiparts.ts und gezielten Tests zu Abbruch, Persistenz und veralteten Multipart-Uploads geprüft. Screenshots zeigen fiktive Übertragungen. Produktive Bereinigungszeiten nicht gemessen. Gezielte Korrektur des Inaktivitätsfensters am 2026-10-23 anhand von apps/api/src/lib/upload/stale-multiparts.ts und apps/api/src/lib/repo/repo-d1/sessions.ts geprüft: Die Multipart-Bereinigung richtet sich nach der updated_at-Aktivität der Sitzung einschließlich Teilschreibvorgängen, Ablehnungen und Abschlussansprüchen nach 24 Stunden Inaktivität. Unverändert: 10 Minuten für nie gestartete Sitzungen und 7-tägiger Bucket-Lebenszyklus als letzte Bereinigung. Prüftermin und Aufnahmen des vollständigen Artikels behalten ihren ursprünglichen Geltungsbereich. Keine produktive Bereinigung und keinen Upload ausgeführt.",
  "related": [
    "hc-upload-states",
    "hc-upload-files",
    "hc-large-upload",
    "hc-failed-upload"
  ],
  "keywords": [
    "Upload abbrechen",
    "Upload stoppen",
    "Abgebrochen",
    "Upload-Warteschlange",
    "teilweiser Upload",
    "fertige Datei",
    "Upload-Verlauf leeren"
  ],
  "sourceRevision": 3,
  "sourceHash": "f59e78f4cc36a2ec01bcfecb089d5790d575fde60ea3fb22d84d9e34f09918b7"
}
---
Brechen Sie eine einzelne Zeile mit **Eingereiht** oder **Upload läuft** in der Upload-Liste unten rechts ab. Am X erscheint der Hinweis **Abbrechen**. Ein Rechtsklick auf die Zeile bietet **Upload abbrechen**. Beide Aktionen wirken sofort ohne Bestätigungsdialog. Prüfen Sie daher zuerst den Dateinamen.

Der Abbruch eines Versuchs entfernt keine bereits mit **Erledigt** abgeschlossene Datei und bricht keine anderen Zeilen ab. Prüfen Sie danach unter **Dateien**, was tatsächlich gespeichert ist.

## Bevor Sie beginnen

- Prüfen Sie den aktiven Workspace und das gewünschte Ziel.
- Prüfen Sie den genauen Dateinamen, die Größe und den Status. Ähnliche Namen können eine ältere fertige Kopie und einen neuen Versuch bezeichnen.
- Behalten Sie die Quelldatei für spätere Uploads. Abbrechen verwirft den Browserzugriff auf diese Quelle. Danach ist **Fortsetzen** für die Zeile nicht mehr nutzbar.
- Lassen Sie Uploads noch benötigter Dateien weiterlaufen. Abbrechen gilt nur für die gewählte Zeile. Wählen Sie sorgfältig.

## Schritte: Gewünschten Upload abbrechen

1. Klappen Sie die Upload-Liste unten rechts in der Web-App auf.
2. Suchen Sie die genaue Zeile. Aktive Einträge zeigen Fortschritt und ein X. Wartende lassen sich auch vor dem Start abbrechen.
3. Wählen Sie das X mit **Abbrechen** oder per Rechtsklick auf die Zeile **Upload abbrechen**.
4. Die Aktion wirkt sofort. Die aktuelle Weboberfläche fragt nicht nach Bestätigung.
5. Prüfen Sie den Wechsel der gewählten Zeile zu **Abgebrochen**. Unbeteiligte aktive, wartende und fertige Zeilen müssen ihren eigenen Status behalten.

<figure class="help-screenshot">
  <a href="/screenshots/upload-cancel-control-2026-10-12.webp"><img src="/screenshots/upload-cancel-control-2026-10-12.webp" alt="Dosya-Upload-Liste mit ausgewähltem aktivem Archiv und Kontextmenü mit Cancel upload." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfen Sie vor <strong>Cancel upload</strong> den Dateinamen. Die aktuelle Web-App zeigt keinen Bestätigungsdialog. Archiv und fertiges Bild sind fiktive lokale Testdaten. <a href="/screenshots/upload-cancel-control-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Ergebnis prüfen

1. Prüfen Sie **Abgebrochen** in der gewünschten Zeile. Steht dort noch **Upload läuft**, prüfen Sie, ob Sie die Aktion in der richtigen Zeile genutzt haben.
2. Prüfen Sie andere Übertragungen. Eine fertige Zeile sollte **Erledigt** bleiben. Andere aktive oder wartende Dateien laufen mit ihrem jeweiligen Status weiter.
3. Prüfen Sie das Ziel unter **Dateien**. Der Abbruch stoppt Browseranfragen. Eine kurz zuvor fertig gewordene Datei kann aber bereits als vollständig erfasst sein.
4. Ist der Dateiname bereits vorhanden, vergleichen Sie Größe, Änderungszeit, Versionsangaben oder Inhalte. Es kann eine ältere fertige Kopie statt des gerade abgebrochenen Versuchs sein.
5. Benötigen Sie die abgebrochene Datei weiter und gibt es keine geprüfte vollständige Kopie, starten Sie einen neuen Upload vom unveränderten Original.

<figure class="help-screenshot">
  <a href="/screenshots/upload-canceled-result-2026-10-12.webp"><img src="/screenshots/upload-canceled-result-2026-10-12.webp" alt="Dosya-Upload-Liste nach dem Abbruch: Archiv mit Canceled, separates Bild weiterhin mit Done." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Das gewählte Archiv ist <strong>Canceled</strong>, das separate Bild bleibt <strong>Done</strong>. Der Abbruch gilt pro Übertragung. Prüfen Sie unter Files, welche fertigen Objekte vorliegen. <a href="/screenshots/upload-canceled-result-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Warteschlange erst nach Dateiprüfung leeren

1. Notieren Sie noch benötigte Fehler- oder Statusangaben.
2. Prüfen Sie fertige Dateien über **Datei ansehen**, **Speicherort öffnen** oder **Dateien**.
3. Nutzen Sie **Fertige entfernen** auf der Upload-Seite oder **Zurücksetzen** im Dock nur zum Aufräumen beendeter Zeilen. Entfernt werden fertige, fehlerhafte und abgebrochene Einträge. Wartende, laufende und unterbrochene bleiben sichtbar.
4. Löschen Sie eine unerwünschte fertige Datei unter **Dateien** mit der normalen Dateiaktion. Das Leeren ihrer Upload-Zeile löscht das gespeicherte Objekt nicht.

## Erwartetes Ergebnis

Der gewählte aktive oder wartende Versuch wechselt zu **Abgebrochen**. Andere Übertragungen behalten ihren Status. Unter Dateien finden Sie nur Kopien, deren Upload unabhängig davon abgeschlossen wurde. Benötigen Sie die Datei weiterhin, prüfen Sie auf eine vorhandene vollständige Kopie, bevor Sie sie erneut vom Original hochladen.

## Einschränkungen und Bereinigung

- **Abbrechen** bricht alle aktiven Datenübertragungsanfragen der gewählten Datei ab, auch gleichzeitige Multipart-Teile. Andere Zeilen haben eigene Anfragen und laufen weiter.
- Eine Datei mit **Erledigt** ist fertig. Die Abbrechen-Aktion ihrer Übertragung macht dies nicht rückgängig. Löschen Sie sie bei Bedarf unter Dateien.
- Die Warteschlange ist keine Übersicht der gespeicherten Dateien, unabhängig davon, welche Zeilen sie enthält. Prüfen Sie Dateien, Versionen und bei Bedarf den Papierkorb.
- Unfertige Multipart-Teile sind keine vollständige Cloud-Datei und werden separat bereinigt. Eine Sitzung ohne eingegangenen ersten Teil veraltet nach **10 Minuten**. Eine begonnene Multipart-Upload-Sitzung wird nach **24 Stunden** ohne Aktivität für die App-Bereinigung berücksichtigt. Teile, Ablehnungen und Abschlussansprüche können den Aktivitätszeitpunkt ändern. Der **7-tägige** Bucket-Lebenszyklus bleibt die letzte Bereinigungsstufe. Diese Zeitangaben garantieren keinen sofortigen Rückgang der angezeigten Speichernutzung.
- Das Leeren des Verlaufs ändert nur die lokale Anzeige. Es bricht keine aktive Übertragung ab, löscht keine fertige Datei und belegt nicht, dass der von Teildaten belegte Speicher wieder freigegeben wurde.
- Der Abbruch lässt sich für diesen Versuch nicht rückgängig machen. Benötigen Sie den Inhalt weiter, starten Sie erst einen neuen Upload, nachdem Sie bestätigt haben, dass weder eine vollständige Kopie noch eine unbeabsichtigte neue Version vorhanden ist.

## Fehlerbehebung

**Die falsche Datei wurde abgebrochen.** Behalten Sie das Original und prüfen Sie sofort den Bereich Dateien. War der gewählte Versuch nicht fertig, fügen Sie das Original neu hinzu. Starten Sie keine anderen bereits fertigen Uploads neu.

**Die Datei steht noch unter Dateien.** Sie kann vor dem Abbruch fertig geworden oder eine ältere gleichnamige Kopie sein. Vergleichen Sie Größe, Zeit, Versionen und Inhalt. Wollen Sie eine geprüfte fertige Datei entfernen, nutzen Sie deren Aktion unter Dateien.

**Der verfügbare Speicher ändert sich nicht sofort.** Bereits übertragene Teile und Nutzungszähler können getrennt bereinigt werden. Prüfen Sie zuerst Dateien und **Gelöscht**. Laden Sie nach Ende laufender Übertragungen neu. Bleibt die Speichernutzung nach der genannten Inaktivitätszeit unklar, nennen Sie dem Support Abbruchzeit und ungefähre Größe.

**Abgebrochen verschwand nach Zurücksetzen.** Zurücksetzen entfernt den Übertragungsverlauf aus der Anzeige. Prüfen Sie das tatsächliche Ergebnis unter Dateien. Fehlt eine fertige Kopie und wird die Datei gebraucht, starten Sie einen neuen Upload.

**Die Aktion Abbrechen fehlt.** **Erledigt** kennzeichnet einen vollständigen Upload. Zeilen mit **Fehler**, **Unterbrochen** oder **Abgebrochen** übertragen nichts. Nutzen Sie deren verfügbare Aktion **Wiederholen**, **Fortsetzen** oder **Entfernen**.

**Ein anderer Upload stoppte ebenfalls.** Prüfen Sie dessen Status und Nachricht. Verbindungsverlust oder das Schließen der Seite können mehrere Zeilen unterbrechen, obwohl Abbrechen nur eine Übertragung betrifft.

## Häufige Fragen

### Kann ich einen Upload abbrechen, ohne andere zu stoppen?

Ja. Abbrechen betrifft die gewählte Zeile. Prüfen Sie, ob andere Uploads weiterlaufen oder weiterhin als fertig angezeigt werden.

### Wird nach dem Abbrechen eine unvollständige Datei gespeichert?

Der Status **Abgebrochen** belegt nicht, dass eine nutzbare Cloud-Datei vorhanden ist. Prüfen Sie Dateien: Der Abschluss kann unmittelbar vor dem Klick erfolgt sein. Unfertige Multipart-Teile werden bereinigt und nicht als fertiger Eintrag aufgeführt.

### Kann ich eine Datei nach Erledigt noch abbrechen?

Nein. Erledigt bestätigt den fertigen Upload. Prüfen oder löschen Sie die gespeicherte Datei unter Dateien.

### Kann ich einen abgebrochenen Upload fortsetzen?

Nein. Fortsetzen gilt für unterbrochene Versuche. Benötigen Sie die Datei weiterhin, starten Sie einen neuen Upload vom Original.

## Verwandte Anleitungen

- [Upload-Fortschritt und Übertragungsstatus verstehen](/uploading/progress-and-states)
- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [Große Dateien bei verfügbarem Speicher hochladen](/uploading/large-files)
- [Fehlerbehebung bei einem gescheiterten Upload](/troubleshooting/failed-upload)

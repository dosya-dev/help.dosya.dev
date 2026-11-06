---
{
  "articleId": "hc-upload-recover-after-refresh",
  "locale": "de",
  "revision": 1,
  "title": "Upload nach dem Neuladen des Browsers wiederherstellen",
  "summary": "Wählen Sie dieselbe Quelldatei erneut, um einen unterbrochenen Browser-Upload fortzusetzen. Prüfen Sie die fertige Cloud-Kopie, ohne ein Duplikat zu erstellen.",
  "category": "uploading",
  "articleSlug": "upload-recover-after-refresh",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 anhand von apps/web/src/lib/upload-persistence.ts, apps/web/src/lib/upload-runner.ts, apps/web/src/stores/uploads.ts, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-persistence.test.ts, apps/web/src/lib/upload-runner.test.ts, apps/api/src/pages/api/upload/[sessionId]/status.ts, apps/api/src/pages/api/upload/[sessionId]/complete.ts und gezielten lokalen Tests geprüft. Screenshots behalten isolierte Beispieldateien und entsprechen aktuellen Aktionen für Interrupted und Done. Gezielte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/web/src/lib/upload-types.ts, apps/web/src/lib/upload-runner.ts und apps/web/src/pages/uploads.tsx geprüft. Binäre Multipart-Einheiten korrigiert und soweit zutreffend das ursprüngliche Ziel erhaltener Zeilen von aktuellen Auswahlmöglichkeiten für neue Zeilen unterschieden. Prüftermin und Aufnahmen des vollständigen Artikels behalten ihren ursprünglichen Geltungsbereich. Kein produktiver Upload.",
  "related": [
    "hc-failed-upload",
    "hc-upload-states",
    "hc-cancel-upload"
  ],
  "keywords": [
    "Upload nach Neuladen fortsetzen",
    "unterbrochener Browser-Upload",
    "Upload-Datei erneut wählen",
    "Cloud-Datei-Upload wiederherstellen",
    "Dosya-Upload-Warteschlange"
  ],
  "sourceRevision": 4,
  "sourceHash": "c6cc03e3256353d1da9a713bcd11b111eeb8124482a0594ecf9d2767a2be3fee"
}
---
Beim Neuladen bleiben neuere Warteschlangen-Metadaten im lokalen Speicher erhalten. Die Seite erhält aber nicht automatisch wieder Zugriff auf die Quelle. Zeilen mit **Upload läuft** oder **Eingereiht** werden **Unterbrochen**. Sie müssen die Quelle erneut wählen. Fertige, gescheiterte und abgebrochene Zeilen behalten ihren Endstatus.

Die Wiederherstellung hängt vom Übertragungsweg ab. Dateien über **50 MiB** nutzen Multipart-Uploads. Dosya fragt den Server nach angekommenen **10 MiB**-Teilen und sendet nur die fehlenden Teile. Ein kleinerer Upload mit einer Anfrage beginnt nach erneuter Auswahl bei Byte null.

## Bevor Sie beginnen

- Belassen Sie die Originaldatei am bisherigen Speicherort. Benennen oder bearbeiten Sie sie nicht.
- Öffnen Sie Dosya mit demselben Konto und Workspace wie beim Start.
- Prüfen Sie im Upload-Dock oder unter **Upload-Warteschlange**, ob die Datei bereits **Erledigt** zeigt. Prüfen Sie auch den Zielordner unter **Dateien**. Eine serverseitig fertige Sitzung kann bei der Wiederherstellung erkannt werden, selbst wenn die wiederhergestellte Zeile keine direkte Dateiverknüpfung hat.
- Wurde der Zielordner gelöscht, gesperrt oder nur lesbar gemacht, beheben Sie dies vor dem Fortsetzen.

## Schritte: Unterbrochenen Upload fortsetzen

1. Öffnen Sie Dosya nach dem Neuladen und das Upload-Dock unten rechts.
2. Suchen Sie **Unterbrochen**. Prüfen Sie vor jeder Auswahl Name, Größe und Ziel der Zeile.
3. Wählen Sie dort **Fortsetzen**. Die Browser-Dateiauswahl öffnet sich, weil der neue Tab lokale Dateien nicht automatisch zurückerhält.
4. Wählen Sie das Original mit gleichem Namen und gleicher Bytegröße. Bei Abweichungen lehnt Dosya ab, damit keine andere Datei unbemerkt den Originalupload ersetzt.
5. Lassen Sie die Seite offen, während die Zeile zu **Eingereiht** zurückkehrt und Datenfortschritt zeigt. Bei Multipart-Wiederherstellung bestimmt der Serverstatus fehlende Teilenummern. Die gespeicherte Prozentzahl allein ist nicht maßgeblich.
6. Warten Sie auf **Erledigt**. Nutzen Sie **In Dateien öffnen**, falls verfügbar. Sonst öffnen Sie unter **Dateien** das aufgezeichnete Ziel selbst. Prüfen Sie den erwarteten Namen und die Bytegröße der Cloud-Datei.

<figure class="help-screenshot">
  <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">
    <img src="/screenshots/upload-interrupted-resume-2026-10-11.webp" alt="Dosya-Upload-Dock mit resume-example.txt im Status Interrupted und Aktion Resume." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Öffnen Sie nach dem Neuladen das Upload-Dock und wählen Sie <strong>Resume</strong> an der unterbrochenen Zeile. <a href="/screenshots/upload-interrupted-resume-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/upload-recovered-2026-10-11.webp">
    <img src="/screenshots/upload-recovered-2026-10-11.webp" alt="Dosya-Seite Upload mit beiden fertigen Beispieldateien nach dem Fortsetzen des unterbrochenen Uploads." width="1160" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Die wiederhergestellte Zeile erreicht <strong>Done</strong> und bietet <strong>View file</strong> sowie <strong>Go to location</strong>. <a href="/screenshots/upload-recovered-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Nach erneuter Auswahl der passenden Quelle wird der Upload in der Zeile fortgesetzt und erreicht schließlich **Erledigt**. Genau ein gewünschtes Cloud-Ergebnis erscheint am ursprünglichen Ziel. Seine angezeigte Größe entspricht der lokalen Quelle.

## Einschränkungen und wichtige Details

- Browser erlauben Websites nach dem Neuladen keinen dauerhaften uneingeschränkten Zugriff auf lokale Dateien. Sie müssen die Quelle erneut wählen.
- Dosya behält nur die letzten **50** Übertragungszeilen dieses Browserprofils. Gelöschte Websitedaten, private Sitzungen, andere Browser oder Konten können Wiederherstellungszeilen entfernen oder verbergen.
- **Wiederholen** funktioniert bei Fehlerzeilen nur, solange der Tab die Quelle hält. Nach dem Neuladen bleibt bei **Fehler** Wiederholen deaktiviert. Öffnen Sie **Uploads → Upload-Warteschlange** und setzen Sie die Zeile mit **Fehlgeschlagene wiederholen** auf **Unterbrochen**. Wählen Sie dann über **Fortsetzen** das passende Original neu. Beim Neuladen wartende oder laufende Zeilen sind bereits Unterbrochen und direkt fortsetzbar.
- Bei Abweichung erscheinen **Fortsetzen nicht möglich** und `That file does not match (name or size differs).` Dosya vergleicht vor dem Fortsetzen keine Hashwerte gleichnamiger, gleich großer Dateien. Wählen Sie bewusst das Original.
- Legen Sie die Datei nicht statt **Fortsetzen** im Haupt-Upload-Bereich ab. Das startet separat und kann Namenskonflikte oder weitere Versionen erzeugen.
- Fertige Zeilen bleiben nach dem Neuladen erhalten. Prüfen Sie **Erledigt**, bevor Sie womöglich fertige Übertragungen neu starten.
- Fortsetzen umgeht keine aktuellen Regeln. Speicher, Rollenzugriff, gelöschte Ziele, abgelaufene Ordnerentsperrung oder neu gesperrte Dateitypen können die restliche Übertragung oder den Abschluss weiterhin stoppen.

## Fehlerbehebung

**Fortsetzen meldet eine abweichende Datei.** Wählen Sie die Datei mit dem Originalnamen und der genauen Bytegröße. Haben Sie die Datei umbenannt oder bearbeitet, entfernen Sie die unterbrochene Zeile und starten Sie einen neuen Upload, damit die geänderte Quelle ausdrücklich behandelt wird.

**Die Zeile bleibt nach Auswahl Unterbrochen.** Prüfen Sie, ob Sie eine Datei gewählt und nicht die Auswahl geschlossen haben. Öffnen Sie **Fortsetzen** erneut und achten Sie auf **Fortsetzen nicht möglich**. Es bezeichnet Namens- oder Größenabweichungen.

**Der Upload zeigt wieder Fehler.** Lesen Sie die Meldung unter dem Dateinamen. Prüfen Sie vor einer Wiederholung Workspace-Speicher, Upload-Berechtigung, Zielordner und stabile Verbindung.

**Die Cloud-Datei ist schon vorhanden.** Öffnen Sie in Dateien das Ziel und vergleichen Sie Namen, Größe und aktuelle Version. Ist der gewünschte Upload fertig, entfernen Sie die unterbrochene Zeile. Setzen Sie nicht nur zum Löschen der Warnung fort.

**Die Quelldatei fehlt.** Ohne ihre Daten kann der Browser den Upload nicht abschließen. Entfernen Sie die unterbrochene Zeile und stellen Sie die Quelle vom ursprünglichen Gerät oder einer vertrauenswürdigen Kopie wieder her.

**Fortsetzen beginnt bei null Prozent.** Das ist bei Dateien mit Einzelanfragen oder nicht mehr wiederherstellbaren Multipart-Sitzungen zu erwarten. Lassen Sie das Original unverändert und die neue Übertragung abschließen.

**Nach Anmeldung fehlt die Zeile.** Upload-Metadaten gehören zu dem Browserprofil und Konto, in denen sie gespeichert wurden. Kehren Sie dorthin zurück. Wurde die Zeile gelöscht oder liegt sie außerhalb der letzten 50 Einträge, prüfen Sie Dateien vor einem neuen Versuch.

## Verwandte Anleitungen

- [Upload-Fortschritt und Übertragungsstatus verstehen](/uploading/progress-and-states)
- [Fehlerbehebung bei gescheiterten Uploads](/troubleshooting/failed-upload)
- [Upload sicher abbrechen](/uploading/cancel-upload)

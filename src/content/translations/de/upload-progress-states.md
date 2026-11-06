---
{
  "articleId": "hc-upload-states",
  "locale": "de",
  "revision": 1,
  "title": "Upload-Fortschritt und Übertragungsstatus verstehen",
  "summary": "Verstehen Sie Eingereiht, Upload läuft, Erledigt, Fehler, Unterbrochen und Abgebrochen. Wählen Sie dann die zur aktuellen Übertragung passende Aktion.",
  "category": "uploading",
  "articleSlug": "progress-and-states",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/web/src/lib/upload-types.ts, apps/web/src/stores/uploads.ts, apps/web/src/lib/upload-scheduler.ts, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-persistence.ts, apps/web/src/lib/upload-concurrency.ts, apps/web/src/components/uploads/upload-dock.tsx und apps/web/src/pages/uploads.tsx geprüft. Bestätigt: alle sechs Webstatus, genaue Labels und Zeilenaktionen, nach aktiven Bytes gewichteter Fortschritt, Standard drei Dateien und Benutzergrenze fünf, Begrenzung durch Workspace-Obergrenze, drei Sekunden Parallelitätswartezeit, Verhalten von Clear done und Wiederherstellung nach Neuladen. Beide bestehenden Grafiken geprüft; keine Datei geändert.",
  "related": [
    "hc-upload-files",
    "hc-large-upload",
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "Upload-Fortschritt",
    "Upload-Status",
    "eingereihter Upload",
    "Upload läuft",
    "Erledigt",
    "Fehler",
    "Unterbrochen",
    "Abgebrochen",
    "Fortsetzen",
    "Wiederholen"
  ],
  "sourceRevision": 2,
  "sourceHash": "1c4239a40a93b30e538e4305a4c5319d65bcd7aaacf9310d77f6cd5d0e2dd2c1"
}
---
Entscheiden Sie nach dem aktuellen Upload-Status: **Eingereiht** wartet auf einen Platz, **Upload läuft** überträgt Daten, **Erledigt** ist fertig. Bei **Fehler** ist die Ursache zu beheben, bei **Unterbrochen** die Originalquelle erneut zu wählen. **Abgebrochen** wurde bewusst gestoppt.

Die aktuelle Dosya-Webwarteschlange nutzt **Unterbrochen**, nicht „Paused“, wenn nach dem Neuladen oder ähnlicher Unterbrechung die Browserquelle fehlt. Richten Sie sich nach der Bezeichnung und Aktion in Ihrer App. Desktop- oder Mobiloberflächen können ihre Übertragungsaktionen anders darstellen.

## Bevor Sie beginnen

- Öffnen Sie **Uploads** im aktiven Workspace und bei Bedarf die kleine Upload-Liste unten rechts.
- Prüfen Sie den genauen Dateinamen und das Ziel. Ähnliche Namen können getrennte Versuche bedeuten.
- Halten Sie die Quelle unverändert bereit, bis Sie die mit **Erledigt** abgeschlossene Datei unter **Dateien** geprüft haben.
- Entfernen Sie fehlerhafte, unterbrochene oder abgebrochene Zeilen erst, nachdem Sie die Meldung notiert und das Ziel geprüft haben.

## Schritte: Aktuellen Status lesen

1. Suchen Sie die Datei unter **Upload-Warteschlange** oder unten rechts in der Upload-Liste.
2. Ordnen Sie **Eingereiht**, **Upload läuft**, **Erledigt**, **Fehler**, **Unterbrochen** oder **Abgebrochen** der Tabelle zu.
3. Lesen Sie Name, übertragene Bytes, Prozentzahl und Meldung zusammen. Eine Kopfzeile des Docks wie **Uploading 1/6 · 43%** gewichtet die Prozentzahl nach aktiven Dateibytes. Sie ist kein einfacher Durchschnitt aller Zeilen.
4. Nutzen Sie nur die Aktion dieser Zeile: warten, Abbrechen, Wiederholen, Fortsetzen, Datei ansehen oder Speicherort öffnen.
5. Warten Sie nach der Wiederherstellung auf **Erledigt** und prüfen Sie die gespeicherte Datei.

| Webstatus | Bedeutung | Passende Aktion |
| --- | --- | --- |
| **Eingereiht** | Wartet auf Einplanung, freien Platz oder vorübergehende Parallelitätswartezeit. | Tab offen lassen und aktive Zeilen abschließen lassen. |
| **Upload läuft** | Dosya überträgt die Datei. Prozent, Bytes und Geschwindigkeit können sich ändern. | Tab und Gerät aktiv lassen. Nur bei beabsichtigtem Stopp abbrechen. |
| **Erledigt** | Der Dienst hat den Upload abgeschlossen. | **Datei ansehen** oder **Speicherort öffnen** wählen und Zielkopie prüfen. |
| **Fehler** | Versuch mit genannter Ursache gescheitert. | Ursache lesen und beheben. Bei noch verfügbarer Quelle **Wiederholen** nutzen. |
| **Unterbrochen** | Erhaltene Zeile ohne direkten Zugriff auf ihre Browserquelle, oft nach dem Neuladen. | **Fortsetzen** wählen und unverändertes Original erneut auswählen. |
| **Abgebrochen** | Eine Person stoppte den Versuch. Der Browser verwarf den Quellverweis. | Unter Dateien auf eine fertige Kopie prüfen. Bei weiterem Bedarf eine neue Zeile starten. |

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Dosya-Seite Upload files mit fiktiven Statusbeispielen Uploading, Queued, Done, Error, Interrupted und Canceled." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Die aktuelle Weboberfläche unterscheidet sechs Status. Lesen Sie Dateinamen und Meldung vor Retry, Resume oder Cancel. Alle Beispiele sind kontrollierte lokale Testdaten. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Laufende Gruppe überwachen

1. Lassen Sie **Upload läuft**-Zeilen laufen, solange Bytes oder Prozentzahl steigen.
2. Lassen Sie **Eingereiht**-Zeilen hinter aktiven Übertragungen warten. **Upload-Einstellungen → Gleichzeitige Uploads** steht standardmäßig auf 3, bietet 1 bis 5 und wird automatisch an niedrigere Workspace-Obergrenzen angepasst.
3. Sie können innerhalb Dosyas navigieren. Die Upload-Liste unten rechts bleibt verfügbar. Halten Sie den Tab offen und vermeiden Sie während aktiver Arbeit das Neuladen.
4. Meldet der Server bereits laufende Workspace-Uploads, wartet die Webwarteschlange 3 Sekunden und versucht es bis zu fünfmal, bevor ein Fehler erscheint. Lassen Sie die Zeile während dieser kontrollierten Wartezeit eingereiht.
5. Wechselt eine Zeile zu **Fehler**, lesen Sie deren Meldung. Andere Dateien können weiterlaufen und sollten nicht automatisch neu gestartet werden.
6. Bleibt nach dem Neuladen **Unterbrochen**, wählen Sie **Fortsetzen** und auf dem Gerät eine Datei mit demselben Namen und derselben Größe. Das hilft, die Quelle zu finden, belegt aber keine identischen Inhalte.
7. Warten Sie, bis jede benötigte Zeile **Erledigt** oder eine klar verstandene Ausnahme zeigt.

## Schritte: Abschluss prüfen

1. Wählen Sie **Datei ansehen** neben einer Erledigt-Zeile oder **Speicherort öffnen** für ihren Ordner.
2. Prüfen Sie unter **Dateien** den aktiven Workspace, den Ordner, den Namen und die Größe.
3. Öffnen Sie die **Erledigt**-Datei oder laden Sie sie herunter. Führen Sie nötige Integritätsprüfungen aus.
4. Nutzen Sie **Fertige entfernen** erst nach der Prüfung. Es räumt den Verlauf auf und entfernt keine hochgeladenen Dateien.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Fertige Dosya-Upload-Zeile mit Done und den Prüfaktionen View file und Go to location." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Done</strong> ist das gesuchte Übertragungsergebnis. Prüfen Sie über die Zielaktionen die tatsächlich gespeicherte Datei, bevor Sie die Zeile leeren. <a href="/screenshots/upload-completed-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Sie erkennen wartende, laufende, fertige, gescheiterte, wiederherstellbare oder bewusst gestoppte Uploads. Sie nutzen die Aktion der betroffenen Zeile und prüfen bei Erledigt die Datei am Ziel, statt die gesamte Gruppe neu zu starten.

## Grenzen der Fortschrittsanzeige

- Der Fortschritt beschreibt den aktuellen Versuch, ersetzt aber keine Prüfung der Zieldatei.
- Prozentzahl, Bytes und Geschwindigkeit können unterschiedlich oft aktualisiert werden. Kurz stillstehende Zahlen allein belegen keinen Fehler.
- Der Gruppenkopf fasst mehrere Dateien zusammen. Ein Upload kann aktiv sein, andere Zeilen warten, fertig sein oder scheitern.
- Der Warteschlangenverlauf im Browser behält höchstens die letzten 50 Zeilen. **Fertige entfernen** entfernt fertige, fehlerhafte und abgebrochene Zeilen. Wartende, laufende und unterbrochene bleiben.
- Web-, Desktop- und Mobil-Apps können andere Anordnungen oder Labels nutzen. Diese Anleitung beschreibt die aktuelle englische Web-App.

## Fehlerbehebung

**Eine Datei bleibt Eingereiht, obwohl andere fertig sind.** Prüfen Sie alle aktiven Zeilen und die Parallelitätsgrenze des Workspaces. Eine vorübergehende Ablehnung kann den Eintrag 3 Sekunden außerhalb der ausführbaren Warteschlange halten. Scheitern fünf kontrollierte Wiederholungen, wechselt er zu Fehler.

**Die Prozentzahl bleibt stehen.** Prüfen Sie Bytes, Geschwindigkeit und Verbindung. Geben Sie der aktiven Anfrage Zeit für ihren aktuellen Teil. Wechselt die Zeile zu Fehler, klären Sie die Meldung, statt ein Duplikat hinzuzufügen.

**Die Seite zeigt Fehler.** Beheben Sie die genannte Netzwerk-, Speicher-, Berechtigungs-, Ziel- oder Dateitypursache und wählen Sie Wiederholen. Siehe [Fehlerbehebung bei gescheiterten Uploads](/troubleshooting/failed-upload).

**Die Seite zeigt Unterbrochen.** Öffnen Sie die Upload-Liste unten rechts, wählen Sie Fortsetzen und die unveränderte Originaldatei erneut. [Details zur Netzwerkwiederherstellung](/uploading/upload-resume-after-network) erklären Teilewiederverwendung und Neustart.

**Die Seite zeigt Abgebrochen, aber die Datei wird gebraucht.** Prüfen Sie zuerst Dateien. Fehlt eine fertige Kopie, fügen Sie die Quelle als neuen Upload hinzu. Abgebrochene Versuche haben kein Fortsetzen.

**Erledigt wird angezeigt, aber die Datei fehlt.** Nutzen Sie **Datei ansehen** oder **Speicherort öffnen** der Zeile und prüfen Sie den Workspace. Der Upload behält das beim Hinzufügen gewählte Ziel. Spätere Ordneränderungen gelten für neue Elemente.

## Häufige Fragen

### Kann ich während eines Uploads andere Dosya-Seiten nutzen?

Ja. Die globale Upload-Liste läuft während der Navigation in der Web-App weiter. Halten Sie den Browser-Tab offen und das Gerät wach.

### Warum wartet ein Upload, obwohl eine andere Datei fertig scheint?

Die vorige Anfrage gibt vielleicht noch ihren Platz frei, ein anderes Element ist aktiv oder der Workspace begrenzt die Parallelität stärker. Prüfen Sie jede Zeile und lassen Sie einen kurzen Übergang zu, bevor Sie den Eintrag für blockiert halten.

### Sind Unterbrochen und Abgebrochen dasselbe?

Nein. Unterbrochen kann nach erneuter Auswahl des Originals **Fortsetzen** bieten. Abgebrochen bezeichnet einen bewussten Stopp. Starten Sie einen neuen Upload, falls keine fertige Kopie vorliegt.

## Verwandte Anleitungen

- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [Große Dateien bei verfügbarem Speicher hochladen](/uploading/large-files)
- [Fehlerbehebung bei gescheiterten Uploads](/troubleshooting/failed-upload)
- [Upload sicher abbrechen](/uploading/cancel-upload)

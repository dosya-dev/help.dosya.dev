---
{
  "articleId": "hc-upload-resume-after-network",
  "locale": "de",
  "revision": 1,
  "title": "Upload nach Netzwerkunterbrechung fortsetzen",
  "summary": "Stellen Sie einen unterbrochenen Cloud-Upload durch Wiederholen im selben Tab wieder her. Nach dem Neuladen wählen Sie die ursprüngliche Quelldatei erneut.",
  "category": "uploading",
  "articleSlug": "upload-resume-after-network",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-persistence.ts, apps/web/src/stores/uploads.ts, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.test.ts, apps/web/src/lib/upload-persistence.test.ts, apps/api/src/lib/upload/body-pipeline.ts und apps/api/src/pages/api/upload/[sessionId]/status.ts geprüft. Bestätigt: Behandlung von Network error, Erhalt des Endstatus Error nach Neuladen, Wiederherstellung von wartenden/laufenden Zeilen als Interrupted, Retry all failed ohne erhaltenes File-Objekt, genaue Namens- und Größenprüfung durch Resume, Multipart-Schwelle 50 MiB, Wiederverwendung von 10 MiB-Teilen, Neustart einzelner Anfragen, fertige Sitzungszeilen ohne direkte Dateiverknüpfungen und Behandlung abgebrochener Einträge. Bestehenden Fehlerzeilen-Screenshot geprüft; keine Bilddatei geändert.",
  "related": [
    "hc-failed-upload",
    "hc-upload-recover-after-refresh",
    "hc-cancel-upload"
  ],
  "keywords": [
    "Upload nach Netzwerkunterbrechung fortsetzen",
    "gescheiterten Cloud-Upload wiederholen",
    "Datei-Upload durch Netzwerk unterbrochen",
    "Dosya-Upload-Warteschlange"
  ],
  "sourceRevision": 5,
  "sourceHash": "84323685f19f91a038267a3cb695ce4c6f14f4d94767fda2ff61de9da68c803c"
}
---
Eine gescheiterte Übertragung kann **Netzwerkfehler** unter **Fehler** zeigen. Ist die Quelle im selben Tab noch verfügbar, reiht **Wiederholen** die Zeile neu ein. Neuladen erhält eine gescheiterte **Fehler**-Zeile, entfernt aber ihre Dateidaten. **Fehlgeschlagene wiederholen** setzt sie auf **Unterbrochen**. Mit **Fortsetzen** wählen Sie die Quelle erneut. War die Zeile beim Neuladen noch **Eingereiht** oder **Upload läuft**, wird sie sofort **Unterbrochen**.

## Bevor Sie beginnen

- Behalten Sie Originalnamen und -größe bei. Fortsetzen lehnt Abweichungen mit **Diese Datei stimmt nicht überein. Name oder Größe weichen ab.** ab.
- Prüfen Sie Workspace und Ziel der Zeile. Wiederholen verschiebt sie nicht in den gerade offenen Ordner.
- Stellen Sie vor der Aktion eine stabile Verbindung her. Wiederholte Versuche reparieren kein nicht verfügbares Netzwerk.

## Schritte: Upload nach Netzwerkunterbrechung fortsetzen

1. Öffnen Sie **Uploads** oder die Upload-Liste unten rechts.
2. Identifizieren Sie die Fehlerzeile anhand von Name, Größe, Workspace und Ziel. Notieren Sie vor Änderungen den Fehler.
3. Stellen Sie die Verbindung her und prüfen Sie mit einer normalen Seitenanfrage, ob **Netzwerkfehler** nicht mehr auftritt.
4. Blieb der Tab offen und ist **Wiederholen** an der **Fehler**-Zeile aktiv, wählen Sie diese Aktion. Dosya löscht den alten Fehler und setzt dasselbe Element auf **Eingereiht**.
5. Nach dem Neuladen bleibt eine Fehlerzeile **Fehler** mit deaktiviertem Wiederholen. Prüfen Sie jede Fehlerzeile vor **Fehlgeschlagene wiederholen**. Zeilen ohne erhaltene Quelldateien werden **Unterbrochen** und behalten den alten Fehler als Hinweis.
6. Wählen Sie **Fortsetzen** an der betroffenen **Unterbrochen**-Zeile, das unveränderte Original und bestätigen Sie die Auswahl. Bei Zeilen, die beim Neuladen wartend oder laufend waren, können Sie mit diesem Schritt beginnen, da sie bei der Wiederherstellung bereits als Unterbrochen markiert wurden.
7. Beobachten Sie die Rückkehr zu **Eingereiht** oder **Upload läuft**. Warten Sie auf **Erledigt** und prüfen Sie das gespeicherte Ergebnis mit **Datei ansehen** oder **Speicherort öffnen**.

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="Dosya-Seite Upload files mit recovery-example.txt im Status Error nach Network error und verfügbarem Retry an der Fehlerzeile." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption><strong>Network error</strong> steht unter der betroffenen Datei. Stellen Sie die Verbindung her und wählen Sie an dieser Zeile <strong>Retry</strong>. <a href="/screenshots/upload-error-retry-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Wiederholen Sie zuerst einen betroffenen Eintrag. **Fehlgeschlagene wiederholen** reiht nur Zeilen mit im Tab verfügbaren Dateien neu ein. Neu geladene Zeilen werden **Unterbrochen**, damit Sie deren Quellen erneut wählen können.

## Erwartetes Ergebnis

Die ursprüngliche Zeile erreicht **Erledigt**. Eine Datei erscheint am ursprünglichen Ziel. Dateien über 50 MiB nutzen Multipart-Übertragung mit 10 MiB-Teilen. Vom Server noch als hochgeladen gemeldete Teile sind wiederverwendbar. Bei höchstens 50 MiB startet die einzelne Anfrage nach erneuter Auswahl bei null.

Meldet der Server die fortgesetzte Sitzung als bereits fertig, wechselt die Zeile ohne erneuten Upload zu **Erledigt**. Direkte Aktionen **Datei ansehen** oder **Speicherort öffnen** können fehlen. Öffnen Sie **Dateien** und prüfen Sie das aufgezeichnete Ziel selbst.

## Einschränkungen und wichtige Details

- Wiederholen nutzt denselben Warteschlangeneintrag. Ablegen im Hauptbereich erstellt einen weiteren und kann Duplikate oder Namenskonflikte erzeugen.
- Dateien über 50 MiB nutzen 10 MiB-Multipart-Teile. Vom Server noch gemeldete Teile können wiederverwendet werden. Fortsetzen liest den Serverstatus, statt der gespeicherten Prozentzahl zu vertrauen.
- Dateien bis einschließlich 50 MiB nutzen eine Anfrage ohne wiederverwendbare Teile. Fortsetzen startet diese Anfrage bei null.
- Fortsetzen prüft bei der Auswahl nur Namen und Größe. Lassen Sie die Quelle unverändert, denn andere Dateien können dieselben Werte haben.
- Neuladen erhält höchstens die letzten 50 Einträge dieses Browsers: Metadaten, keine lokalen Dateiinhalte.
- Dosya warnt vor dem Schließen oder Neuladen bei **Eingereiht** oder **Upload läuft**. Das Schließen des Browsers oder Ausschalten des Geräts kann die Übertragung dennoch unterbrechen.
- Eine bewusst **Abgebrochen** markierte Zeile ist nicht fortsetzbar. Prüfen Sie Dateien und starten Sie neu, falls keine fertige Kopie vorliegt.

## Fehlerbehebung

**Wiederholen ist nach Neuladen deaktiviert.** Die Fehlerzeile bleibt korrekt **Fehler**, aber dem Browser fehlen die Quelldaten. Setzen Sie sie mit **Fehlgeschlagene wiederholen** auf **Unterbrochen** und wählen Sie über **Fortsetzen** das Original mit gleichem Namen und gleicher Größe erneut.

**Nach Neuladen ist die Zeile bereits Unterbrochen.** Sie war beim Neuladen wartend oder aktiv. Wählen Sie direkt **Fortsetzen**. **Fehlgeschlagene wiederholen** wird nur für erhaltene Fehlerzeilen benötigt.

**Fortsetzen meldet eine abweichende Datei.** Wählen Sie die Datei mit dem Originalnamen und der ursprünglichen Bytegröße. Wurde die Quelle bearbeitet oder ersetzt, behalten Sie die unterbrochene Zeile als Hinweis und starten Sie bewusst einen neuen Upload.

**Die Zeile scheitert sofort wieder.** Kopieren Sie die neue Meldung. Speicher-, Endungs-, Berechtigungs-, Zielordnersperr- und Workspace-Grenzfehler erfordern ihre jeweilige Lösung vor dem nächsten Netzwerkversuch.

**Zwei Zeilen zeigen dieselbe Datei.** Wiederholen Sie nicht beide ständig. Prüfen Sie, ob eine Kopie unter Dateien vorhanden ist. Brechen Sie den unnötigen aktiven Versuch ab und behalten Sie die Zeile mit dem richtigen Ziel.

## Verwandte Anleitungen

- [Fehlerbehebung bei gescheiterten Uploads](/troubleshooting/failed-upload)
- [Upload nach Browser-Neuladen wiederherstellen](/uploading/upload-recover-after-refresh)
- [Upload abbrechen](/uploading/cancel-upload)

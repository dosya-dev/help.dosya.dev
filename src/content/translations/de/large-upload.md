---
{
  "articleId": "hc-large-upload",
  "locale": "de",
  "revision": 3,
  "title": "Große Dateien hochladen, wenn genug Speicher frei ist",
  "summary": "Prüfen Sie Speicher und Workspace-Grenzen, halten Sie die große Übertragung aktiv und prüfen Sie die fertige Datei, bevor Sie das Original entfernen.",
  "category": "uploading",
  "articleSlug": "large-files",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-10-14 anhand des Quellcodes geprüft: apps/web/src/pages/uploads.tsx, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-limits.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/extension-policy.ts und die zugehörigen Tests. Die kontrollierten Screenshots verwenden fiktive lokale Daten; es wurde keine Datei in der Produktivumgebung übertragen. Gezielte Quellprüfung am 2026-10-23: apps/api/src/lib/upload/body-pipeline.ts definiert MULTIPART_THRESHOLD als 50 × 1024 × 1024 und PART_SIZE als 10 × 1024 × 1024 Byte. Die erklärenden Einheiten wurden auf 50 MiB und 10 MiB korrigiert; der Browser sendet weiterhin vier Teile pro Datei parallel. Es wurde keine Übertragung in der Produktivumgebung durchgeführt. Quellprüfung am 2026-11-22: apps/api/src/lib/upload/part-size.ts bemisst Teile mit 10 MiB bis zu 10.000 Teilen und vergrößert sie danach in ganzen MiB auf höchstens 32 MiB, sodass eine Datei höchstens 10.000 × 32 MiB = 312,5 GiB groß sein kann; apps/api/src/pages/api/upload/init.ts lehnt eine größere Datei mit HTTP 413 ab. Die Obergrenze von 10.000 Teilen ist das dokumentierte Multipart-Limit des Speicher-Backends.",
  "related": [
    "hc-upload-files",
    "hc-upload-states",
    "hc-failed-upload",
    "hc-free-plan"
  ],
  "keywords": [
    "große Datei hochladen",
    "maximale Dateigröße",
    "verbleibender Speicher",
    "Workspace-Upload-Limit",
    "Multipart-Upload",
    "fortsetzbarer Upload",
    "Speicherkontingent"
  ],
  "sourceRevision": 5,
  "sourceHash": "06716753243d837e30f5982f697f95ee087eb34ffdfa873a9dedbe54800d34d9"
}
---
Die maximale Dateigröße hängt bei dosya nicht vom Tarif ab: Mit kostenlosen und bezahlten Konten lassen sich gleich große Dateien hochladen. Eine einzelne Datei darf bis zu **312,5 GiB** (etwa 335 GB) groß sein, wenn Sie die Web-App nutzen. Bei WebDAV ist das anders: Ein einzelner WebDAV-Upload ist auf etwa 100 MB begrenzt, wie die [Anleitung zu WebDAV-Übertragungen](/integrations/webdav-transfer-files) erklärt. Innerhalb dieser Obergrenze gilt die niedrigste der folgenden Grenzen: verbleibender Speicher des Inhaberkontos, restliche Workspace-Zuteilung, **Maximale Upload-Dateigröße**, **Speicher pro Mitglied** oder eine Grenze für bestimmte Zugangsdaten. Dateityp- und Rollenregeln können Dateien auch bei passender Größe ablehnen.

Dateien über **50 MiB** lädt die Web-App in einer fortsetzbaren Multipart-Sitzung mit Teilen zu je **10 MiB** hoch. Der Browser kann **bis zu vier Teile dieser Datei parallel** senden. Kleinere Dateien werden in einer einzigen Anfrage gesendet und beginnen nach einem Neuladen wieder bei null. Halten Sie das Original unverändert bereit, bis die Prüfung abgeschlossen ist.

## Bevor Sie beginnen

- Melden Sie sich in [der dosya-App](https://app.dosya.dev) an, wählen Sie den Ziel-Workspace und prüfen Sie die Upload-Berechtigung Ihrer Rolle.
- Prüfen Sie die Speicheranzeige unten in der Seitenleiste. Sie bezieht sich auf den aktiven Workspace; wechseln Sie ihn, ändert sich die angezeigte Kapazität.
- Fragen Sie den Inhaber oder einen Admin nach maximaler Dateigröße, Speicher pro Mitglied, Gesamtspeicher oder Dateitypbeschränkungen unter **Einstellungen → Obergrenzen**.
- Planen Sie mehr freien Speicher ein, als die angezeigte Quelldateigröße erfordert. Der Hinweis auf Upload-Grenzen wird bis zu **60 Sekunden** zwischengespeichert, und andere Tabs oder Mitglieder können Speicher verbrauchen, bevor der Server misst.
- Lassen Sie Tab und Gerät aktiv und verschieben Sie die Quelldatei nicht, bis **Erledigt** erscheint.

## Schritte: Kapazität und Workspace-Grenzen prüfen

1. **Richtigen Workspace wählen.** Sein Name steht oben in der Seitenleiste.
2. **Verfügbaren Speicher prüfen.** Vergleichen Sie die Anzeige unten in der Seitenleiste mit der vom Betriebssystem angezeigten Quelldateigröße.
3. **Workspace-Regeln prüfen.** Darf Ihre Rolle diese Einstellungen ändern, öffnen Sie **Einstellungen → Obergrenzen**. Prüfen Sie **Maximale Upload-Dateigröße**, **Speicher pro Mitglied**, **Gesamte Workspace-Speicherobergrenze**, **Max. Anzahl gleichzeitiger Uploads**, **Erlaubte Dateitypen** und **Gesperrte Dateitypen**. Andernfalls bitten Sie einen Workspace-Admin, Ihnen die Werte zu nennen.
4. **Engste zutreffende Grenze nutzen.** Freier Speicher im Tarif hebt niedrigere Grenzen des Workspaces für Dateigröße oder Mitgliederspeicher nicht auf. Eine Datei kann in den Tarif passen und trotzdem an der Workspace-Richtlinie scheitern.
5. **Unbedenkliches Beispiel wählen.** Nutzen Sie eine nicht vertrauliche Datei, die groß genug für den Test ist, aber ausreichend Speicherreserve lässt.

<figure class="help-screenshot">
  <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp"><img src="/screenshots/large-upload-hard-limits-2026-10-12.webp" alt="dosya-Workspace Hard limits mit maximaler Dateigröße, Mitgliederspeicher, Gesamtspeicher, parallelen Uploads und Dateitypregeln." width="704" height="529" loading="lazy" decoding="async" /></a>
  <figcaption>Ein Workspace kann Grenzen unterhalb der verfügbaren Tarifkapazität setzen. Prüfen Sie alle zutreffenden Felder, statt sich nur auf die Speicheranzeige zu verlassen. Gezeigt sind fiktive lokale Testwerte. <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Große Datei hochladen und überwachen

1. Öffnen Sie **Uploads** und wählen Sie **Upload-Einstellungen → Ordner**. Prüfen Sie das Ziel, bevor Sie Dateien auswählen.
2. Wählen Sie über **Dateien auswählen** das Original und bestätigen Sie. Die Seite benötigt die Rollenberechtigungen **Upload aufrufen** und **Dateien hochladen**. Erscheint statt des Ablagebereichs ein Hinweis zu Berechtigungen, muss die fehlende Berechtigung in der Rollenverwaltung freigegeben werden.
3. Suchen Sie die Datei unter **Upload-Warteschlange** oder unten rechts in der Upload-Liste. Aktive Übertragungen zeigen Prozent und übertragene Bytes. **Eingereiht** heißt: Die Datei wartet auf einen freien Platz, weil eine andere zuerst läuft. Gescheitert ist sie damit nicht.
4. Lassen Sie Tab und Gerät aktiv. Sie können innerhalb der dosya-Web-App navigieren, während die globale Upload-Liste weiterläuft. Wenn Sie den Tab schließen oder neu laden, kann der Browser den Zugriff auf die Quelldatei verlieren.
5. Senken Sie bei instabiler Internetverbindung **Upload-Einstellungen → Gleichzeitige Uploads**. Der Browser bietet **1–5** und nutzt den kleineren Wert aus Ihrer Wahl und **Max. Anzahl gleichzeitiger Uploads** des Workspaces. Belegt ein zweiter Tab alle Serverplätze, wartet dosya drei Sekunden und wiederholt die betroffene Zeile bis zu fünfmal, bevor die Zeile mit einem Fehler endet.
6. Warten Sie auf **Erledigt**. Knapp 100 % bedeuten noch keinen Abschluss: Der Dienst muss die Datei noch fertigstellen und erfassen.

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="dosya-Seite Upload files mit aktivem großem Archiv und Beispielen mit Queued, Done, Error, Interrupted und Canceled." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Das aktive Archiv zeigt den Fortschritt in Prozent und übertragenen Daten. Queued wartet auf einen Platz. Bei Interrupted lässt sich die Übertragung mit dem Original wiederherstellen. Dateinamen und Status sind kontrollierte lokale Beispiele. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Fertige Datei prüfen

1. Prüfen Sie, ob die betreffende Zeile **Erledigt** zeigt.
2. Wählen Sie dort **Datei ansehen** oder **Speicherort öffnen**.
3. Prüfen Sie unter **Dateien** Workspace, Ordner, Namen und angezeigte Größe. Laden Sie wichtige Dateien herunter oder öffnen Sie sie, und prüfen Sie sie, falls möglich, mit einer eigenen Prüfsumme oder in der zugehörigen Anwendung.
4. Behalten Sie das Original, bis die Prüfung erfolgreich war. Wenn Sie eine fertige Zeile leeren, verschwindet nur der angezeigte Verlauf; die gespeicherte Datei wird dabei weder geprüft noch gelöscht.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="dosya-Upload-Warteschlange mit fertigem Beispiel sowie Done, View file und Go to location." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Done</strong> bestätigt den Abschluss dieser Übertragung. Prüfen Sie mit <strong>View file</strong> oder <strong>Go to location</strong> das gespeicherte Ergebnis, bevor Sie das Original entfernen. <a href="/screenshots/upload-completed-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Der Upload zeigt **Erledigt**. Am Ziel liegt die erwartete Datei mit richtigem Namen und richtiger Größe, und sie lässt sich öffnen oder herunterladen. Ihre unabhängige Integritätsprüfung bestätigt, dass sie mit dem Original übereinstimmt.

Zeigt die Zeile nicht Erledigt an, behalten Sie das Original und prüfen Sie den Status. Verstrichene Zeit, eine scheinbar volle Fortschrittsleiste oder eine verschwundene Zeile belegen keinen Abschluss.

## Einschränkungen und Wiederherstellung

- Eine einzelne Datei darf in jedem Tarif höchstens **312,5 GiB** groß sein. Größere Dateien werden vor Beginn der Übertragung mit `File is too large. The maximum size for a single file is 312.5 GiB.` abgelehnt.
- Innerhalb dieser Obergrenze gilt die niedrigste der folgenden Grenzen: verfügbarer Speicher, Workspace-Dateigröße, Mitgliederspeicher, Workspace-Gesamtspeicher, Dateitypregeln und Upload-Berechtigung.
- Eine Multipart-Sitzung behält die Teile, die der Server bestätigt hat. Beim Fortsetzen wird der Server nach den angekommenen Teilenummern gefragt, danach werden die fehlenden Teile gesendet. Uploads in einer einzigen Anfrage verwenden keine Teildaten wieder.
- Nach einem Neuladen hat der Browser keinen Zugriff mehr auf das ursprüngliche Dateiobjekt. Steht ein Upload auf **Unterbrochen**, müssen Sie die Datei unter Umständen erneut auswählen. dosya prüft Namen und Größe, garantiert damit aber nicht, dass der Inhalt unverändert ist.
- Nur die letzten **50** Übertragungszeilen bleiben in diesem Browser erhalten. Verlässlicher Nachweis für einen abgeschlossenen Upload ist die Datei am Zielort unter **Dateien**, nicht der Verlauf.
- Browserspeicher kann gelöscht werden, Sitzungen können enden und Workspace-Richtlinien sich ändern. Dass ein Upload fortsetzbar ist, garantiert keine unbegrenzte Wiederherstellung.
- Speicher- und Übertragungskontingente im Tarif Kostenlos sind getrennt. Prüfen Sie [Leistungen und Grenzen des kostenlosen Tarifs](/account/free-plan-allowances) und die aktuelle öffentliche Richtlinie, bevor Sie Uploads auf Dauer automatisieren.

## Fehlerbehebung

**Die Datei ist kleiner als der freie Speicher, wird aber abgelehnt.** Prüfen Sie, ob die Zeile `File exceeds the N GB size limit for this workspace`, `You've reached your N GB per-member storage limit` oder `File type .ext is not allowed in this workspace` meldet. Die Seitenleistenanzeige hebt diese Regeln nicht auf.

**Die Datei bleibt lange Eingereiht.** Prüfen Sie andere aktive Zeilen und **Gleichzeitige Uploads**. Endet die Zeile mit `You have N uploads in progress. Wait for them to finish before starting more.`, warten Sie auf den Abschluss einer anderen Sitzung, statt die Quelle ständig neu hinzuzufügen.

**Die Übertragung zeigt Fehler.** Lesen Sie vor einer Wiederholung die genaue Meldung. Beheben Sie das Verbindungsproblem oder den genannten Speicher-, Berechtigungs-, Ziel- oder Dateitypfehler. Ständiges Wiederholen umgeht keine Workspace-Beschränkung.

**Nach Neuladen zeigt die Übertragung Unterbrochen.** Öffnen Sie die Upload-Liste unten rechts. Wählen Sie **Fortsetzen** und die unveränderte Originaldatei. Die vollständige Anleitung finden Sie unter [Fehlerbehebung bei gescheiterten Uploads](/troubleshooting/failed-upload).

**100 % wurden erreicht, aber Erledigt fehlt.** Lassen Sie den Tab geöffnet, während dosya den Upload abschließt. Zeigt die Zeile Fehler oder Unterbrochen, folgen Sie den Hinweisen zu diesem Status. Prüfen Sie Dateien, bevor Sie eine weitere Kopie hochladen.

**Der Workspace ist fast voll.** Prüfen Sie vor dem Entfernen unnötiger Daten Versionen, Papierkorb und Aufbewahrungspflichten oder erweitern Sie die Kapazität. Prüfen Sie den aktiven Workspace vor jeder Löschung.

## Häufige Fragen

### Wie groß darf eine Datei maximal sein?

Eine einzelne Datei darf bis zu **312,5 GiB** (etwa 335 GB) groß sein. Diese Grenze gilt für kostenlose und bezahlte Tarife gleichermaßen. Innerhalb dieser Grenze entscheidet in der Praxis der verfügbare Speicher, sofern der Workspace keine niedrigere Grenze oder andere Regel festlegt.

### Kann ein Workspace-Inhaber eine niedrigere Grenze setzen?

Ja. Inhaber oder Admins können unter Obergrenzen die **Maximale Upload-Dateigröße** festlegen, außerdem Regeln für Mitgliederspeicher, Gesamtspeicher, Parallelität und Dateitypen.

### Kann ich die App während eines großen Uploads nutzen?

Ja. Sie können in der Web-App navigieren, während die globale Upload-Liste läuft. Halten Sie den Tab offen. Wenn Sie ihn schließen oder neu laden, kann der Browser den Zugriff auf die Quelldatei verlieren.

Um die Prüfsumme einer Datei vor und nach dem Upload zu vergleichen, nutzen Sie den kostenlosen Prüfsummenrechner von dosya, aufgeführt in [Kostenlose Browser-Tools von dosya nutzen](/files/free-browser-tools).

## Weitere Anleitungen

- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [Upload-Fortschritt und Übertragungsstatus verstehen](/uploading/progress-and-states)
- [Fehlerbehebung bei gescheiterten Uploads](/troubleshooting/failed-upload)
- [Leistungen und Grenzen des kostenlosen Tarifs verstehen](/account/free-plan-allowances)
- [Warum große Uploads scheitern](https://dosya.dev/blog/why-large-uploads-fail)

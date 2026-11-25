---
{
  "articleId": "hc-large-upload",
  "locale": "de",
  "revision": 2,
  "title": "Große Dateien bei verfügbarem Speicher hochladen",
  "summary": "Prüfen Sie Speicher und Workspace-Grenzen, halten Sie die große Übertragung aktiv und prüfen Sie die fertige Datei, bevor Sie das Original entfernen.",
  "category": "uploading",
  "articleSlug": "large-files",
  "status": "published",
  "lastReviewed": "2026-11-22",
  "verification": "Quelltext am 2026-10-14 anhand von apps/web/src/pages/uploads.tsx, apps/web/src/components/uploads/upload-dock.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/lib/upload-limits.ts, apps/api/src/pages/api/upload/init.ts, apps/api/src/lib/upload/body-pipeline.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/upload/extension-policy.ts und gezielten Tests geprüft. Kontrollierte Screenshots nutzen fiktive lokale Daten; keine produktive Datei übertragen. Gezielte Quellprüfung am 2026-10-23: apps/api/src/lib/upload/body-pipeline.ts definiert MULTIPART_THRESHOLD als 50 × 1024 × 1024 und PART_SIZE als 10 × 1024 × 1024 Bytes. Erklärende Einheiten auf 50 MiB und 10 MiB korrigiert; der Browser überträgt weiterhin höchstens vier Teile einer Datei parallel. Keine produktive Übertragung ausgeführt. Quellprüfung am 2026-11-22: apps/api/src/lib/upload/part-size.ts verwendet 10-MiB-Teile, solange 10.000 Teile ausreichen, und vergrößert die Teile danach in ganzen MiB auf höchstens 32 MiB. Eine Datei kann daher höchstens 10.000 × 32 MiB = 312,5 GiB groß sein; apps/api/src/pages/api/upload/init.ts lehnt größere Dateien mit HTTP 413 ab. Die Grenze von 10.000 Teilen ist die dokumentierte Multipart-Grenze des Speicher-Backends.",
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
    "Workspace-Upload-Grenze",
    "Multipart-Upload",
    "fortsetzbarer Upload",
    "Speicherquote"
  ],
  "sourceRevision": 4,
  "sourceHash": "61cbb72813d71747bd7da2bf7aaa260df5bab58f47d6415d83d16d8087fb2129"
}
---
Die maximale Dateigröße hängt bei dosya nicht vom Tarif ab: Mit kostenlosen und bezahlten Konten lassen sich gleich große Dateien hochladen. Eine einzelne Datei darf bis zu **312,5 GiB** (etwa 335 GB) groß sein. Innerhalb dieser Obergrenze gilt die niedrigste der folgenden Grenzen: verbleibender Speicher des Inhaberkontos, restliche Workspace-Zuteilung, **Maximale Upload-Dateigröße**, **Speicher pro Mitglied** oder zugangsspezifische Grenze. Dateityp- und Rollenregeln können Dateien auch bei passender Größe ablehnen.

Dateien über **50 MiB** nutzen in der Web-App eine fortsetzbare Multipart-Sitzung mit **10 MiB**-Teilen. Der Browser kann **bis zu vier Teile dieser Datei parallel** senden. Kleinere Dateien nutzen eine Anfrage und beginnen nach dem Neuladen bei null. Halten Sie das Original bis zur abgeschlossenen Prüfung unverändert bereit.

## Bevor Sie beginnen

- Melden Sie sich in [der Dosya-App](https://app.dosya.dev) an, wählen Sie den Ziel-Workspace und prüfen Sie die Upload-Berechtigung Ihrer Rolle.
- Prüfen Sie die Speicheranzeige unten in der Seitenleiste. Sie gilt für den aktiven Workspace. Ein Wechsel ändert die angezeigte Kapazität.
- Fragen Sie den Inhaber oder einen Admin nach maximaler Dateigröße, Speicher pro Mitglied, Gesamtspeicher oder Dateitypbeschränkungen unter **Einstellungen → Obergrenzen**.
- Planen Sie mehr freien Speicher ein, als die angezeigte Quelldateigröße erfordert. Der Upload-Grenzhinweis ist bis zu **60 Sekunden** gecacht. Andere Tabs oder Mitglieder können vor der Servermessung Speicher verbrauchen.
- Lassen Sie Tab und Gerät aktiv und die Quelle an ihrem Speicherort, bis **Erledigt** erscheint.

## Schritte: Kapazität und Workspace-Grenzen prüfen

1. **Richtigen Workspace wählen.** Lesen Sie dessen Namen oben in der Seitenleiste.
2. **Verfügbaren Speicher prüfen.** Vergleichen Sie die Anzeige unten in der Seitenleiste mit der vom Betriebssystem angezeigten Quelldateigröße.
3. **Workspace-Regeln prüfen.** Darf Ihre Rolle die relevante Einstellung ändern, öffnen Sie **Einstellungen → Obergrenzen**. Prüfen Sie **Maximale Upload-Dateigröße**, **Speicher pro Mitglied**, **Gesamte Workspace-Speicherobergrenze**, **Max. Anzahl gleichzeitiger Uploads**, **Erlaubte Dateitypen** und **Gesperrte Dateitypen**. Sonst bitten Sie einen Workspace-Admin, Ihnen die Werte zu nennen.
4. **Engste zutreffende Grenze nutzen.** Verbleibender Tarifspeicher hebt niedrigere Workspace-Datei- oder Mitgliedergrenzen nicht auf. Eine Datei kann in den Tarif passen und trotzdem an Workspace-Regeln scheitern.
5. **Unbedenkliches Beispiel wählen.** Nutzen Sie eine nicht vertrauliche Datei, die groß genug für den Test ist, aber ausreichend Speicherreserve lässt.

<figure class="help-screenshot">
  <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp"><img src="/screenshots/large-upload-hard-limits-2026-10-12.webp" alt="Dosya-Workspace Hard limits mit maximaler Dateigröße, Mitgliederspeicher, Gesamtspeicher, parallelen Uploads und Dateitypregeln." width="704" height="529" loading="lazy" decoding="async" /></a>
  <figcaption>Ein Workspace kann Grenzen unterhalb der verfügbaren Tarifkapazität setzen. Prüfen Sie jedes zutreffende Feld, bevor Sie nur die Speicheranzeige zugrunde legen. Gezeigt sind fiktive lokale Testwerte. <a href="/screenshots/large-upload-hard-limits-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Große Datei hochladen und überwachen

1. Öffnen Sie **Uploads** und wählen Sie **Upload-Einstellungen → Ordner**. Prüfen Sie vor der Dateiauswahl das Ziel.
2. Wählen Sie über **Dateien auswählen** das Original und bestätigen Sie. Die Seite benötigt die Rollenberechtigungen **Upload aufrufen** und **Dateien hochladen**. Ersetzt ein Berechtigungshinweis den Ablagebereich, muss die Rollenverwaltung die fehlende Fähigkeit freigeben.
3. Suchen Sie die Datei unter **Upload-Warteschlange** oder unten rechts in der Upload-Liste. Aktive Übertragungen zeigen Prozent und übertragene Bytes. **Eingereiht** wartet auf einen freien Platz und ist nicht gescheitert, nur weil eine andere Datei zuerst läuft.
4. Lassen Sie Tab und Gerät aktiv. Sie können innerhalb der Dosya-Web-App navigieren, während die globale Upload-Liste weiterläuft. Schließen oder Neuladen kann den Browserzugriff auf die Quelldatei unterbrechen.
5. Senken Sie bei instabiler Verbindung **Upload-Einstellungen → Gleichzeitige Uploads**. Der Browser bietet **1–5** und nutzt den kleineren Wert aus Ihrer Wahl und **Max. Anzahl gleichzeitiger Uploads** des Workspaces. Belegt ein zweiter Tab alle Serverplätze, wartet Dosya drei Sekunden und wiederholt die betroffene Zeile bis zu fünfmal, bevor die Zeile mit einem Fehler endet.
6. Warten Sie auf **Erledigt**. Fast 100 % sind kein Abschluss. Der Dienst muss die Datei noch fertigstellen und erfassen.

<figure class="help-screenshot">
  <a href="/screenshots/upload-transfer-states-2026-10-12.webp"><img src="/screenshots/upload-transfer-states-2026-10-12.webp" alt="Dosya-Seite Upload files mit aktivem großem Archiv und Beispielen mit Queued, Done, Error, Interrupted und Canceled." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Das aktive Archiv zeigt Prozent- und Datenfortschritt. Queued wartet auf einen Platz. Interrupted bietet Wiederherstellung mit dem Original. Dateinamen und Status sind kontrollierte lokale Beispiele. <a href="/screenshots/upload-transfer-states-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Fertige Datei prüfen

1. Prüfen Sie **Erledigt** in der betreffenden Zeile.
2. Wählen Sie dort **Datei ansehen** oder **Speicherort öffnen**.
3. Prüfen Sie unter **Dateien** Workspace, Ordner, Namen und angezeigte Größe. Laden Sie wichtige Dateien herunter oder öffnen Sie sie und nutzen Sie, falls verfügbar, eine eigene Prüfsumme oder Anwendungsprüfung.
4. Behalten Sie das Original bis zur erfolgreichen Prüfung. Das Leeren einer fertigen Zeile entfernt nur den angezeigten Verlauf. Es prüft oder löscht die gespeicherte Datei nicht.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Dosya-Upload-Warteschlange mit fertigem Beispiel sowie Done, View file und Go to location." width="1160" height="460" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Done</strong> bestätigt den Abschluss dieser Übertragung. Prüfen Sie mit <strong>View file</strong> oder <strong>Go to location</strong> das gespeicherte Ergebnis, bevor Sie das Original entfernen. <a href="/screenshots/upload-completed-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Der Upload erreicht **Erledigt**. Am Ziel liegt die erwartete Datei mit richtigem Namen und richtiger Größe. Sie lässt sich öffnen oder herunterladen. Ihre unabhängige Integritätsprüfung bestätigt die Übereinstimmung mit dem Original.

Erreicht die Datei Erledigt nicht, behalten Sie das Original und prüfen Sie den Status. Vergangene Zeit, eine scheinbar volle Fortschrittsleiste oder eine verschwundene Zeile belegen keinen Abschluss.

## Einschränkungen und Wiederherstellung

- Eine einzelne Datei darf in jedem Tarif höchstens **312,5 GiB** groß sein. Größere Dateien werden vor Beginn der Übertragung mit `File is too large. The maximum size for a single file is 312.5 GiB.` abgelehnt.
- Innerhalb dieser Obergrenze gilt die niedrigste der folgenden Grenzen: verfügbarer Speicher, Workspace-Dateigröße, Mitgliederspeicher, Workspace-Gesamtspeicher, Dateitypregeln und Upload-Berechtigung.
- Eine Multipart-Sitzung behält serverbestätigte Teile. Fortsetzen fragt den Server nach angekommenen Teilenummern und sendet die fehlenden Teile. Einzelanfragen verwenden keine Teildaten wieder.
- Nach dem Neuladen verfügt der Browser nicht mehr über das Original-Dateiobjekt. **Unterbrochen** kann eine erneute Auswahl verlangen. Dosya prüft Namen und Größe, garantiert damit aber keine Inhaltsintegrität.
- Nur die letzten **50** Übertragungszeilen bleiben in diesem Browser erhalten. Das Ziel unter **Dateien** ist der dauerhafte Abschlussnachweis, nicht der Verlauf.
- Browserspeicher kann gelöscht werden, Sitzungen können ablaufen und Workspace-Richtlinien sich ändern. Fortsetzbarkeit garantiert keine unbegrenzte Wiederherstellung.
- Speicher- und Übertragungskontingente des Free-Tarifs sind getrennt. Prüfen Sie [Free-Tarifkontingente](/account/free-plan-allowances) und die aktuelle öffentliche Richtlinie vor dauerhafter Automatisierung.

## Fehlerbehebung

**Die Datei ist kleiner als der freie Speicher, wird aber abgelehnt.** Vergleichen Sie die Zeile mit `File exceeds the N GB size limit for this workspace`, `You've reached your N GB per-member storage limit` oder `File type .ext is not allowed in this workspace`. Die Seitenleistenanzeige hebt diese Regeln nicht auf.

**Die Datei bleibt lange Eingereiht.** Prüfen Sie andere aktive Zeilen und **Gleichzeitige Uploads**. Endet die Zeile mit `You have N uploads in progress. Wait for them to finish before starting more.`, warten Sie auf den Abschluss einer anderen Sitzung, statt die Quelle ständig neu hinzuzufügen.

**Die Übertragung zeigt Fehler.** Lesen Sie vor einer Wiederholung die genaue Meldung. Beheben Sie das Verbindungsproblem oder den genannten Speicher-, Berechtigungs-, Ziel- oder Dateitypfehler. Ständiges Wiederholen umgeht keine Workspace-Beschränkung.

**Nach Neuladen zeigt die Übertragung Unterbrochen.** Öffnen Sie die Upload-Liste unten rechts. Wählen Sie **Fortsetzen** und die unveränderte Originaldatei. Den vollständigen Weg beschreibt [Fehlerbehebung bei gescheiterten Uploads](/troubleshooting/failed-upload).

**100 % wurden erreicht, aber Erledigt fehlt.** Lassen Sie den Tab laufen, während Dosya abschließt. Folgen Sie bei Fehler oder Unterbrochen den Hinweisen für diesen Status. Prüfen Sie Dateien vor einer weiteren Kopie.

**Der Workspace ist fast voll.** Prüfen Sie vor dem Entfernen unnötiger Daten Versionen, Papierkorb und Aufbewahrungspflichten oder erweitern Sie die Kapazität. Prüfen Sie den aktiven Workspace vor jeder Löschung.

## Häufige Fragen

### Wie groß darf eine Datei maximal sein?

Eine einzelne Datei darf bis zu **312,5 GiB** (etwa 335 GB) groß sein. Diese Grenze gilt für kostenlose und bezahlte Tarife gleichermaßen. Innerhalb dieser Grenze entscheidet in der Praxis der verfügbare Speicher, sofern der Workspace keine niedrigere Grenze oder andere Regel festlegt.
### Kann ein Workspace-Inhaber eine niedrigere Grenze setzen?

Ja. Inhaber oder Admin können **Maximale Upload-Dateigröße** unter **Obergrenzen** neben Mitglieder-, Gesamtspeicher-, Parallelitäts- und Dateitypregeln einstellen.

### Kann ich die App während eines großen Uploads nutzen?

Ja. Sie können in der Web-App navigieren, während die globale Upload-Liste läuft. Halten Sie den Tab offen. Schließen oder Neuladen kann den Browserzugriff auf die Quelldatei unterbrechen.

## Verwandte Anleitungen

- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [Upload-Fortschritt und Übertragungsstatus verstehen](/uploading/progress-and-states)
- [Fehlerbehebung bei gescheiterten Uploads](/troubleshooting/failed-upload)
- [Free-Tarifkontingente](/account/free-plan-allowances)
- [Warum große Uploads scheitern](https://dosya.dev/blog/why-large-uploads-fail)

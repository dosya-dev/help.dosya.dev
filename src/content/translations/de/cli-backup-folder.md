---
{
  "articleId": "hc-cli-backup-folder",
  "locale": "de",
  "revision": 1,
  "title": "Einen Ordner mit der dosya-CLI sichern",
  "summary": "Richten Sie ein Synchronisierungspaar ein, das nur hochlädt, und führen Sie es zeitgesteuert aus. Lesen Sie Exit-Code und JSON-Ergebnis und belegen Sie die Sicherung mit dosya verify.",
  "category": "developers",
  "articleSlug": "cli-backup-folder",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Am 2026-12-11 lokal anhand von apps/cli/src/commands/sync.ts, apps/cli/src/commands/verify.ts, apps/cli/src/sync/outcome.ts, apps/cli/src/sync/engine.ts, apps/cli/src/compare.ts und apps/cli/tests/unit/backup-ready-2026-12-11.test.ts für CLI 1.2.0 geprüft. Keine Produktionsbefehle ausgeführt.",
  "related": [
    "hc-api-key-backup",
    "hc-cli-handle-exit-codes",
    "hc-cli-verify-scheduled-job",
    "hc-cli-upload-directory"
  ],
  "keywords": [
    "dosya-CLI Sicherung",
    "zeitgesteuerte Sicherung",
    "push-safe-Synchronisierung",
    "dosya verify",
    "Cron-Sicherung in den Cloud-Speicher",
    "dosya-Hilfe"
  ],
  "sourceRevision": 1,
  "sourceHash": "5a1e575ad1640a918cd3f26b816d6c9f5dce91b0dc62e5dea0252fd7622dea8e"
}
---
Mit der dosya-CLI halten Sie zeitgesteuert eine externe Kopie eines Ordners aktuell. Die folgende Einrichtung nutzt ein Synchronisierungspaar im Modus **push-safe**. Es lädt neue und geänderte Dateien hoch und löscht auf dosya nie etwas. Anschließend prüft `dosya verify` die Kopie. Dafür brauchen Sie CLI 1.2.0 oder neuer. Ihre Version zeigt `dosya --version`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" alt="Vier Schritte: ein push-safe-Synchronisierungspaar anlegen, dosya sync run zeitlich planen, die Exit-Codes 0, 6 und 1 lesen und die Kopie mit dosya verify belegen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ein push-safe-Paar anlegen, den Lauf zeitlich planen, seinen Exit-Code lesen und die Kopie mit <code>dosya verify</code> belegen. <a class="workflow-map-full" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Melden Sie die CLI auf dem Rechner mit dem Ordner über einen [API-Schlüssel mit Sicherung](/developers/api-key-backup) an. Er kann Dateien hochladen und prüfen, aber weder löschen noch freigeben.
- Legen Sie den Zielordner in dosya fest, etwa `ws_example:Backups/Archive`. Das Paar kopiert den Inhalt des lokalen Ordners dort hinein.
- Entscheiden Sie, wie oft der Job läuft. Für die meisten Ordner genügt ein nächtlicher Lauf. Der erste Lauf dauert am längsten, weil jede Datei neu ist.

## Schritte

1. Legen Sie das Paar mit `dosya sync add ~/Archive ws_example:Backups/Archive --mode push-safe` an. Notieren Sie die Paar-ID, die `dosya sync list` anzeigt.
2. Sehen Sie sich mit `dosya sync run --dry-run` den Plan an. Starten Sie dann `dosya sync run` einmal von Hand und warten Sie, bis der erste Upload abgeschlossen ist.
3. Planen Sie `dosya sync run --json` mit cron, launchd oder der Windows-Aufgabenplanung. Nutzen Sie den absoluten Pfad der `dosya`-Programmdatei und schreiben Sie stdout in eine Protokolldatei.
4. Lassen Sie den Job auf den Exit-Code reagieren: 0 heißt, alles wurde hochgeladen. 6 heißt, ein Teil des Laufs ist gescheitert und sollte wiederholt werden. 1 heißt, nichts konnte erledigt werden.
5. Führen Sie nach dem ersten vollständigen Lauf und danach wöchentlich `dosya verify --pair <pair-id>` aus. Der Befehl vergleicht jede lokale Datei per SHA-256 mit der Kopie auf dosya.
6. Werten Sie Exit 6 von verify als unvollständige Sicherung. Starten Sie `dosya sync run` erneut und prüfen Sie wieder, bis verify mit 0 endet.

## Beispiele für die Zeitsteuerung

Unter Linux oder macOS sieht ein nächtlicher Lauf um 02:30 Uhr mit cron so aus:

```sh
30 2 * * * /usr/local/bin/dosya sync run --json >> "$HOME/dosya-backup.log" 2>> "$HOME/dosya-backup.err"; echo "exit $?" >> "$HOME/dosya-backup.log"
```

Unter macOS kann launchd denselben Befehl aus einem LaunchAgent mit `StartCalendarInterval` starten. Unter Windows kann die Aufgabenplanung `dosya.exe sync run --json` starten. Das dort gespeicherte letzte Ergebnis der Aufgabe ist der Exit-Code.

## Was push-safe tut

Ein push-safe-Paar lädt lokal neue Dateien hoch und überträgt eine geänderte Datei als neue Version der Kopie auf dosya. Auf dosya wird nie etwas gelöscht, umbenannt oder verschoben. Eine lokal gelöschte oder umbenannte Datei bleibt deshalb unter ihrem alten Namen in der Sicherung. Löscht jemand anderes eine Datei auf dosya, wird sie beim nächsten Lauf erneut hochgeladen, sofern ihr Ordner dort noch existiert. Wurde der ganze Ordner entfernt, meldet der Lauf diese Dateien, statt den Ordner neu anzulegen. Sollen lokale Löschungen ebenfalls übernommen werden, ist das der Modus **push**. Er braucht einen API-Schlüssel, der löschen darf.

Schließen Sie Caches und temporäre Dateien beim Anlegen des Paars mit `--exclude '<glob>'` oder über eine `.dosyaignore`-Datei im Ordner aus. Ist der Ordner eine ganze Festplatte, ergänzen Sie `--one-file-system`. Eingehängte Laufwerke und Systemordner werden dann übersprungen.

## Ergebnis lesen

Mit `--json` gibt der Lauf je Paar ein Objekt aus. Sein `status` ist `ok`, `partial` oder `failed`. `failures` nennt jedes Problem mit der Begründung des Servers, und `files` führt jede geplante Aktion mit Pfad und `done` oder `failed` auf. So listen Sie die Dateien auf, die nicht übertragen wurden:

```sh
jq -r '.[].files[] | select(.status=="failed") | .path' run.json
```

`dosya verify` ordnet Dateien ein als identisch, nur gleich groß (dosya hat die Datei noch nicht gehasht), abweichend, auf dosya fehlend oder nur auf dosya vorhanden. Dateien nur auf dosya sind bei push-safe normal, weil lokale Löschungen erhalten bleiben. Ergänzen Sie `--strict`, wenn der Job auch bei reinen Größenübereinstimmungen und zusätzlichen Dateien scheitern soll.

## Erwartetes Ergebnis

Der geplante Lauf endet mit 0 und sein JSON zeigt `"status": "ok"`. `dosya verify --pair <pair-id>` endet ebenfalls mit 0 und meldet jede lokale Datei als identisch.

## Fehlerbehebung

**Der Lauf endet jede Nacht mit 6.** Lesen Sie `failures` im JSON. Eine Datei, die sich während des Lesens ändert, oder eine, die die Uploadregeln des Workspace ablehnen, scheitert bei jedem Lauf, bis die Ursache behoben ist.

**`dosya verify` meldet viele Dateien als nur gleich groß.** Manche Uploads, etwa große Multipart-Dateien, werden nach dem Eintreffen im Hintergrund gehasht. Führen Sie verify später erneut aus. Die Zahl sinkt, sobald das Hashen abgeschlossen ist.

**Der geplante Lauf findet seine Zugangsdaten nicht.** Der Job läuft unter einem anderen Benutzer oder mit einem anderen Basisordner. Melden Sie sich als dieser Benutzer an oder übergeben Sie den API-Schlüssel über die Umgebungsvariable `DOSYA_API_KEY` aus dem Geheimnisspeicher der Zeitsteuerung.

**Eine Datei wurde versehentlich überschrieben.** Öffnen Sie die Datei in dosya und stellen Sie mit Ihrem eigenen Konto die frühere Version aus ihrem Versionsverlauf wieder her.

## Weitere Anleitungen

- [Einen API-Schlüssel für Sicherungen erstellen](/developers/api-key-backup)
- [Exit-Codes der dosya-CLI behandeln](/developers/cli-handle-exit-codes)
- [Einen geplanten CLI-Job prüfen](/developers/cli-verify-scheduled-job)
- [Einen Ordner mit der dosya-CLI hochladen](/developers/cli-upload-directory)

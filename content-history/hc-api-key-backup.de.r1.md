---
{
  "articleId": "hc-api-key-backup",
  "locale": "de",
  "revision": 1,
  "title": "Einen API-Schlüssel für Sicherungen erstellen",
  "summary": "Erstellen Sie einen API-Schlüssel mit Sicherung für unbeaufsichtigte Sicherungen. Er liest, lädt hoch und fügt neue Versionen hinzu. Löschen, Umbenennen, Verschieben und Freigeben werden abgelehnt.",
  "category": "developers",
  "articleSlug": "api-key-backup",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Am 2026-12-11 lokal anhand von apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.backup.unit.test.ts, apps/api/src/pages/webdav/methods/backup-scope.unit.test.ts, apps/api/src/lib/s3/operations/backup-scope.unit.test.ts und apps/api/migrations/0553_api_key_backup_scope.sql quellengeprüft. Produktionsstatus: Die Berechtigung Sicherung ist live. Die Beispiele wurden für diese Fassung nicht gegen den Live-Dienst ausgeführt.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "API-Schlüssel für Sicherungen",
    "Berechtigung Sicherung",
    "Schlüssel ohne Löschrecht",
    "unbeaufsichtigte Sicherung",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 1,
  "sourceHash": "da9b6b7aae729cd49689af492af405bf4247387823aefb90b786c7f3462908fe"
}
---
Ein API-Schlüssel mit **Sicherung** ist für Jobs gedacht, die ohne Aufsicht laufen: ein nächtliches `dosya sync`, eine NAS-Aufgabe oder ein eigenes Skript. Er kann Dateien lesen, hochladen und neue Versionen hinzufügen. So sendet der Job geänderte Dateien und prüft anschließend seine eigene Arbeit. Löschen, Papierkorb, Umbenennen, Verschieben, Kopieren und Freigeben sind ausgeschlossen. Fehlerhafte oder gestohlene Zugangsdaten eines Jobs können gespeicherte Daten deshalb weder vernichten noch nach außen geben.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" alt="Vier Schritte: im Schlüsselformular Sicherung wählen, den API-Schlüssel auf den Sicherungs-Workspace begrenzen, einen Upload und eine Auflistung ausführen und bestätigen, dass Löschen abgelehnt wird." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sicherung wählen und den API-Schlüssel begrenzen. Belegen, dass der Job hochladen und lesen kann, aber nicht löschen. <a class="workflow-map-full" href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-light-href="/screenshots/api-key-backup-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/api-key-backup-help-workflow-2026-12-11-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wann Sicherung passt

Im Schlüsselformular steht auf der Karte **Lesen, hochladen, neue Versionen hinzufügen. Löschen, Umbenennen, Verschieben und Teilen nicht möglich.** Vergleichen Sie sie mit den benachbarten Karten:

- **Nur Upload** fügt neue Dateien hinzu, kann aber nichts auflisten. Einen Upload, der eine aktive Datei ersetzen würde, lehnt es ab. Ein Job damit kann vorhandene Dateien weder überspringen noch sein Ergebnis prüfen.
- **Sicherung** kann auflisten und herunterladen, neue Dateien hochladen, eine geänderte Datei als neue Version erneut hochladen und Ordner anlegen. Die Routen von `dosya sync` und `dosya upload --skip-existing` funktionieren damit.
- **Vollzugriff** kann zusätzlich löschen, umbenennen, verschieben und freigeben. Behalten Sie ihn Personen und Werkzeugen vor, die Dateien verwalten. Für einen geplanten Kopierjob ist er zu weit.

## Schritte

1. Öffnen Sie **Profil → API-Schlüssel**, wählen Sie **API-Schlüssel erstellen** und benennen Sie den API-Schlüssel nach Job und Rechner, etwa `nas-nightly-backup`.
2. Wählen Sie unter **Mögliche Aktionen** die Karte **Sicherung**. Das Formular beginnt mit **Vollzugriff**. Prüfen Sie daher, dass Sicherung markiert ist.
3. Öffnen Sie **Einschränkungen und Gültigkeit**. Binden Sie den Workspace, in den die Sicherung schreibt, erlauben Sie nur die vom Job genutzten Protokolle und ergänzen Sie eine IP-Freigabeliste, wenn der Rechner eine feste Adresse hat.
4. Wählen Sie **Schlüssel erstellen**. Kopieren Sie das Geheimnis, solange es angezeigt wird, und legen Sie es dort ab, wo der Job es liest, etwa über `dosya auth login` auf diesem Rechner oder im Geheimnisspeicher des Jobs.
5. Führen Sie mit dem API-Schlüssel einen echten Upload aus. Listen Sie danach mit demselben API-Schlüssel den Zielordner auf und bestätigen Sie, dass die neue Datei mit der erwarteten Größe erscheint.
6. Versuchen Sie eine harmlose Entfernung, etwa `DELETE /api/files/<test-file-id>` auf eine Testdatei. Erwarten Sie die Ablehnung `This credential's scope is 'backup' and cannot perform DELETE …`. Löschen Sie die Testdatei anschließend mit Ihrem eigenen Konto.

## Erlaubte und abgelehnte Aktionen

Über REST darf ein API-Schlüssel mit Sicherung jede Leseroute aufrufen, jede Route unter `/api/upload/*`, `POST /api/folders` sowie die Synchronisierungsrouten `/api/sync/manifest`, `/api/sync/commit`, `/api/folders/batch` und `/api/sync/chunks/*`. Über WebDAV und S3 darf er Objekte lesen und schreiben. Ein Schreibvorgang auf einen bestehenden Pfad wird zu einer neuen Version. SFTP folgt den REST-Regeln.

Abgelehnt werden Löschen und Papierkorb, das Leeren des Papierkorbs, das Wiederherstellen einer alten Version über die aktuelle, Umbenennen, Verschieben und Kopieren (auch WebDAV MOVE und COPY sowie S3 CopyObject), das Sperren oder Verbergen von Dateien, Freigabelinks, Mitglieder, Rollen, Einladungen, Workspace-Einstellungen, Abrechnung und die Verwaltung von API-Schlüsseln. Eine Route, die dosya später ergänzt, gilt bis zu ihrer Zuordnung als Vollzugriff. Eine neue Funktion erweitert einen API-Schlüssel mit Sicherung also nie unbemerkt.

## Versionsverlauf

Jeder erneute Upload einer geänderten Datei bewahrt die bisherigen Bytes im Versionsverlauf der Datei. Pro Datei hält ein Workspace nur eine begrenzte Anzahl Versionen vor. Lädt ein Job dieselbe Datei sehr oft hoch, fällt irgendwann die älteste Version heraus. Ein API-Schlüssel mit Sicherung kann keine Version wiederherstellen. Stellen Sie sie mit Ihrem eigenen Konto aus dem Verlauf der Datei wieder her.

## Erwartetes Ergebnis

Der Job lädt mit dem neuen API-Schlüssel hoch und listet auf. Das bewusste Löschen wird mit der Berechtigungsmeldung abgelehnt. Über diese Zugangsdaten lässt sich im Workspace nichts entfernen oder freigeben.

## Fehlerbehebung

**`This credential's scope is 'backup' and cannot perform …`.** Der Job hat etwas versucht, das eine Sicherung nicht braucht, etwa lokal gelöschte Dateien auch auf dosya zu entfernen. Nutzen Sie einen Synchronisierungsmodus, der auf dosya nie löscht, etwa `push-safe`. Oder überlassen Sie diesen Schritt einer Person mit einem API-Schlüssel mit Vollzugriff.

**Ein gleichnamiger Upload hat eine neue Version statt einer neuen Datei erzeugt.** Das ist das vorgesehene Verhalten von Sicherung. Soll jeder Upload eine eigene Datei anlegen, nutzen Sie einen API-Schlüssel mit Nur Upload.

## Weitere Anleitungen

- [Einen API-Schlüssel erstellen und verwalten](/developers/api-key)
- [Berechtigung wählen](/developers/api-key-scopes)
- [Einen Ordner mit der dosya-CLI sichern](/developers/cli-backup-folder)

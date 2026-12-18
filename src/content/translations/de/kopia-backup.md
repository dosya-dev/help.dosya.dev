---
{
  "articleId": "hc-kopia-backup",
  "locale": "de",
  "revision": 1,
  "title": "Mit Kopia auf dosya sichern",
  "summary": "Über S3 ein verschlüsseltes Kopia-Repository in einem dosya-Workspace anlegen, Snapshots erstellen, prüfen und Dateien wiederherstellen.",
  "category": "integrations",
  "articleSlug": "kopia-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/bucket-alias.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts, apps/api/src/lib/s3/operations/list-objects.bounded-reads.unit.test.ts, apps/api/wrangler.jsonc, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/i18n/messages/en.json und den bestehenden Anleitungen s3-connect, nas-backup, duplicati und api-key-backup quellengeprüft. Die Kopia-Befehle folgen den S3-Optionen von Kopia und wurden nicht gegen die Produktion ausgeführt. Ob ein API-Schlüssel mit Sicherung einen Kopia-Snapshot abschließen kann, wurde nicht getestet.",
  "related": [
    "hc-restic-backup",
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-trash-retention",
    "hc-s3-fix-signature-time-error"
  ],
  "keywords": [
    "Kopia",
    "Kopia S3",
    "Kopia Sicherung auf dosya",
    "kopia repository create s3",
    "Kopia wiederherstellen",
    "Kopia Wartung",
    "verschlüsselte Sicherung S3-kompatibel"
  ],
  "sourceRevision": 1,
  "sourceHash": "9c13f7e47a6a7fd05130eb7b5ec47640e6be6be4e5478a39f78c6baf2eb33772"
}
---
Kopia erstellt verschlüsselte, deduplizierte Snapshots Ihrer Ordner und läuft auf der Kommandozeile oder in der App KopiaUI. dosya speichert das Repository als gewöhnliche Dateien in einem Workspace, erreichbar über unser S3-Gateway. Das Repository-Passwort und die Snapshot-Richtlinien verwaltet Kopia. Ein Repository mit verlorenem Passwort können wir nicht wiederherstellen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" alt="Vier Schritte: S3-Zugangsdaten erstellen, das Kopia-Repository anlegen, einen Snapshot erstellen und ihn in einen Testordner wiederherstellen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Kopia verbindet sich mit s3.dosya.dev. Der Workspace dient als Bucket, und ein Präfix hält jedes Repository in einem eigenen Ordner. <a class="workflow-map-full" href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/kopia-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/kopia-backup-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vorbereitung

- Öffnen Sie im Ziel-Workspace **Integrationen → S3**. Kopieren Sie unter **Verbindungseinstellungen** den kleingeschriebenen Bucket-Namen, der mit `ws-` beginnt. Er führt zum selben Workspace wie die ID neben **Bucket**.
- Geben Sie Kopia den Host `s3.dosya.dev` als Endpunkt. Kopia erwartet einen reinen Hostnamen, `api.dosya.dev/s3` funktioniert hier also nicht.
- Prüfen Sie, dass die Uhr des Computers genau geht. Signierte Anfragen scheitern, wenn sie abweicht.
- Setzen Sie weder `--retention-mode` noch `--retention-period`. Beide brauchen S3 Object Lock, das unser Gateway nicht anbietet.

## Welche Schlüsselberechtigung Sie brauchen

Kopia löscht im normalen Betrieb Objekte: Seine Wartung, die es nach Snapshots auch selbst startet, entfernt nicht mehr benötigte Index- und Datenblobs. Ein API-Schlüssel mit **Sicherung** lehnt jedes Löschen ab. Nutzen Sie daher **Vollzugriff**, nur für **S3-Gateway** erlaubt und an den Sicherungs-**Workspace** gebunden.

## Schritte

1. Öffnen Sie **Profil → API-Schlüssel → API-Schlüssel erstellen** und wählen Sie **Vollzugriff**. Wählen Sie unter **Einschränkungen und Gültigkeit** **Nur ausgewählte**, **S3-Gateway** und den Workspace. Wählen Sie **Schlüssel erstellen**.
2. Klappen Sie den neuen API-Schlüssel auf, wählen Sie **Aktivieren** neben **S3-Zugangsdaten** und kopieren Sie **Zugriffsschlüssel-ID** und **Geheimer Zugriffsschlüssel**, bevor Sie den Dialog schließen.
3. Legen Sie das Repository an und ersetzen Sie dabei Bucket und Zugangsdaten durch Ihre eigenen:

   ```
   kopia repository create s3 \
     --bucket=ws-yourbucketname \
     --prefix=kopia/laptop/ \
     --endpoint=s3.dosya.dev \
     --region=us-east-1 \
     --access-key=DOSYA... \
     --secret-access-key=your-secret
   ```

4. Wählen Sie auf Nachfrage ein Repository-Passwort und bewahren Sie eine Kopie außerhalb dieses Computers auf.
5. Erstellen Sie mit `kopia snapshot create ~/Documents` einen Snapshot und lesen Sie ihn mit `kopia snapshot verify` zurück.
6. Ermitteln Sie die Snapshot-ID mit `kopia snapshot list ~/Documents`, stellen Sie den Snapshot mit `kopia restore <snapshot-id> ~/kopia-restore-test` wieder her und öffnen Sie einige der Dateien.

Auf einem anderen Computer erreichen Sie das Repository mit `kopia repository connect s3`, denselben Optionen und demselben Passwort.

## Aufbewahrung und Speicher

Kopia wendet seine eigene Aufbewahrungsrichtlinie an, festgelegt mit `kopia policy set`. Entfernt die Wartung Blobs, landen diese im Papierkorb des Workspaces und zählen weiter zum Speicher, bis sie endgültig gelöscht werden: nach sieben Tagen, wenn der Inhaber den Tarif Kostenlos hat, oder nach 30 Tagen bei einem bezahlten Tarif. Einige kleine Kopia-Dateien werden oft neu geschrieben. Jede Neufassung hinterlässt eine ältere Kopie im Versionsverlauf dieser Datei.

Überlassen Sie den Repository-Ordner Kopia. Werden seine Dateien in dosya verschoben, umbenannt oder gelöscht, können Snapshots unlesbar werden. Scheitern Befehle mit `SlowDown` oder HTTP 429, pausieren Sie und lassen Sie weniger Vorgänge gleichzeitig laufen.

## Erwartetes Ergebnis

`kopia snapshot list` zeigt den Snapshot, `kopia snapshot verify` endet ohne Fehler, und die wiederhergestellten Dateien lassen sich öffnen. In Dateien erscheint das Repository im Workspace unter `kopia/laptop`.

## Weitere Anleitungen

- [Mit restic auf dosya sichern](/integrations/restic-backup)
- [Einen S3-kompatiblen Client verbinden](/integrations/s3-connect)
- [Lese-, Upload-, Sicherungs- oder Vollzugriff für API-Schlüssel wählen](/developers/api-key-scopes)
- [Automatische Papierkorbaufbewahrung verstehen](/files/trash-retention)

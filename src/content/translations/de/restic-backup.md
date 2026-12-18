---
{
  "articleId": "hc-restic-backup",
  "locale": "de",
  "revision": 1,
  "title": "Mit restic auf dosya sichern",
  "summary": "Über S3 ein verschlüsseltes restic-Repository in einem dosya-Workspace anlegen, Sicherungen ausführen, das Repository prüfen und Dateien wiederherstellen.",
  "category": "integrations",
  "articleSlug": "restic-backup",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/api/src/lib/s3/host-style.ts, apps/api/src/lib/s3/bucket-alias.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/router.ts, apps/api/src/lib/s3/operations/{subresources,delete-object,delete-objects,list-objects,put-object}.ts, apps/api/wrangler.jsonc, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/web/src/i18n/messages/en.json und den bestehenden Anleitungen s3-connect, nas-backup, duplicati und api-key-backup quellengeprüft. Die restic-Befehle folgen den S3-Optionen von restic und wurden nicht gegen die Produktion ausgeführt. Ob ein API-Schlüssel mit Sicherung eine restic-Sicherung abschließen kann, wurde nicht getestet.",
  "related": [
    "hc-kopia-backup",
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-trash-retention",
    "hc-s3-fix-signature-time-error"
  ],
  "keywords": [
    "restic",
    "restic S3",
    "restic Sicherung auf dosya",
    "restic Repository",
    "restic init S3-Endpunkt",
    "restic wiederherstellen",
    "verschlüsselte Sicherung S3-kompatibel"
  ],
  "sourceRevision": 1,
  "sourceHash": "b4bbbb44e0b0b55fbe686b0ec9295bc92f5b51571761191c728f783fa7fe1529"
}
---
restic ist ein Sicherungsprogramm für die Kommandozeile, das Ihre Daten verschlüsselt, bevor sie den Computer verlassen. dosya speichert das Repository als gewöhnliche Dateien in einem Workspace, erreichbar über unser S3-Gateway. Passwort, Snapshots und Aufbewahrungsregeln verwaltet restic. Bewahren Sie das Passwort sicher auf: Ohne es können wir das Repository nicht öffnen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/restic-backup-help-workflow-2026-12-18.webp" alt="Vier Schritte: S3-Zugangsdaten erstellen, Umgebungsvariablen für restic setzen, eine Sicherung ausführen und einen Testordner wiederherstellen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>restic spricht mit s3.dosya.dev. Der Workspace dient als Bucket, ein Ordner Ihrer Wahl als Repository. <a class="workflow-map-full" href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-light-href="/screenshots/restic-backup-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/restic-backup-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vorbereitung

- Öffnen Sie in dosya im Ziel-Workspace **Integrationen → S3**. Kopieren Sie unter **Verbindungseinstellungen** den kleingeschriebenen Bucket-Namen, der mit `ws-` beginnt. Er öffnet denselben Workspace wie die ID neben **Bucket**.
- Nutzen Sie den Endpunkt `s3.dosya.dev`, nicht `api.dosya.dev/s3`. restic liest den ersten Teil des Pfads als Bucket. Die Form mit `/s3` würde als Bucket namens `s3` verstanden.
- Achten Sie darauf, dass die Uhr des Computers stimmt. Weicht sie um mehrere Minuten ab, scheitert jede signierte Anfrage.

## Welche Schlüsselberechtigung Sie brauchen

restic löscht im normalen Betrieb Dateien. Es entfernt nach jedem Befehl seine eigenen Sperrdateien, und `forget --prune` löscht Daten, die kein Snapshot mehr braucht. Ein API-Schlüssel mit **Sicherung** kann nichts löschen. Wählen Sie daher **Vollzugriff** und schränken Sie ihn stattdessen ein: Erlauben Sie nur **S3-Gateway** und binden Sie ihn an den Ziel-**Workspace**.

## Schritte

1. Öffnen Sie **Profil → API-Schlüssel → API-Schlüssel erstellen** und wählen Sie **Vollzugriff**. Wählen Sie unter **Einschränkungen und Gültigkeit** **Nur ausgewählte**, **S3-Gateway** und Ihren Workspace. Wählen Sie **Schlüssel erstellen**.
2. Klappen Sie die Zeile des API-Schlüssels auf, wählen Sie **Aktivieren** neben **S3-Zugangsdaten** und speichern Sie **Zugriffsschlüssel-ID** und **Geheimer Zugriffsschlüssel**. Der geheime Schlüssel wird nur einmal angezeigt.
3. Setzen Sie in einem Terminal die Verbindungsdaten. Ersetzen Sie Bucket und Ordner durch Ihre eigenen:

   ```
   export AWS_ACCESS_KEY_ID="DOSYA..."
   export AWS_SECRET_ACCESS_KEY="your-secret"
   export AWS_DEFAULT_REGION="us-east-1"
   export RESTIC_REPOSITORY="s3:https://s3.dosya.dev/ws-yourbucketname/restic/laptop"
   ```

4. Legen Sie das Repository mit `restic -o s3.bucket-lookup=path init` an. Wählen Sie auf Nachfrage ein Passwort und bewahren Sie es außerhalb dieses Computers auf.
5. Sichern Sie einen Ordner mit `restic -o s3.bucket-lookup=path backup ~/Documents` und bestätigen Sie dann mit `restic -o s3.bucket-lookup=path check`, dass das Repository lesbar ist.
6. Stellen Sie mit `restic -o s3.bucket-lookup=path restore latest --target ~/restic-restore-test` in einen leeren Ordner wieder her und öffnen Sie einige der wiederhergestellten Dateien.

## Aufbewahrung und Speicher

Um alte Snapshots auszudünnen, führen Sie etwa `restic -o s3.bucket-lookup=path forget --keep-daily 7 --keep-weekly 4 --prune` aus. Dateien, die restic löscht, landen im Papierkorb des Workspaces und zählen weiter zum Speicher, bis sie endgültig entfernt werden: nach sieben Tagen beim Tarif Kostenlos oder nach 30 Tagen bei einem bezahlten Tarif. Planen Sie dafür Platz ein.

Überlassen Sie die Verwaltung des Repositorys restic. Werden Dateien im Repository-Ordner in dosya umbenannt, verschoben oder gelöscht, kann es beschädigt werden. Scheitert ein Lauf mit `SlowDown` oder Status 429, warten Sie und versuchen Sie es mit weniger parallelen Vorgängen erneut.

## Erwartetes Ergebnis

`restic snapshots` listet Ihre Sicherung, `restic check` meldet keine Fehler, und die wiederhergestellten Dateien lassen sich normal öffnen. Der Repository-Ordner erscheint in Dateien im Workspace unter `restic/laptop`.

## Weitere Anleitungen

- [Mit Kopia auf dosya sichern](/integrations/kopia-backup)
- [Einen S3-kompatiblen Client verbinden](/integrations/s3-connect)
- [Lese-, Upload-, Sicherungs- oder Vollzugriff für API-Schlüssel wählen](/developers/api-key-scopes)
- [Automatische Papierkorbaufbewahrung verstehen](/files/trash-retention)

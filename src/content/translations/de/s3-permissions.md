---
{
  "articleId": "hc-s3-permissions",
  "locale": "de",
  "revision": 1,
  "title": "S3-Zugangsdaten beschränken und Zugriff prüfen",
  "summary": "Beschränken Sie S3-Zugangsdaten nach Berechtigung, Protokoll, Workspace, Ordner, Adresse, Zeiten und Nutzung. Prüfen Sie erlaubte und verweigerte Objektaktionen.",
  "category": "developers",
  "articleSlug": "s3-permissions",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft. API-Schlüssel-Steuerelemente, S3-Zugangsdaten-Erstellung, Rollenprüfungen, Anker, Zugriffsumfangsfehler, Endpunkteinstellungen und Anfragelimits anhand von apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/operations/list-objects.ts, apps/api/src/lib/s3/operations/get-object.ts, apps/api/src/lib/s3/operations/put-object.ts, apps/api/src/lib/s3/operations/delete-object.ts, apps/api/src/lib/s3/operations/scope.upload-cannot-read.unit.test.ts geprüft. Nur lokale Repository-Nachweise, keine Produktionsanfrage. Die begrenzte Quellkorrektur wurde am 2026-10-22 anhand von apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/usage/enforce.ts, apps/api/src/pages/s3/[...path].byte-metering.unit.test.ts geprüft: XML-Nutzungsablehnungen von separaten JSON-Anfragedrosselungen unterscheiden, Gateway-Prüfreihenfolge korrigieren und Wiederholungen vom Ablehnungsgrund abhängig machen. Prüfdatum des Gesamtartikels und Aufnahmen behalten ihren ursprünglichen Prüfumfang. Keine entfernte Anfrage ausgeführt.",
  "related": [
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-api-key-folder"
  ],
  "keywords": [
    "S3-Berechtigungen",
    "S3 AccessDenied beheben",
    "S3-API-Schlüssel mit Ordnerbeschränkung",
    "S3-API-Schlüssel mit Lesezugriff",
    "S3-Zugangsdaten mit minimalen Berechtigungen"
  ],
  "sourceRevision": 7,
  "sourceHash": "aad2335dd6f30fedb2647875305c7ecf21f90ebc78760b5369779e0d3e0db641"
}
---
Eine S3-Anfrage muss jede Grenze der Zugangsdaten und des Workspace einhalten. Der API-Zugriffsumfang begrenzt Aktionen. Unter **Protokolle** muss das S3-Gateway erlaubt sein. Workspace- und Ordnereinstellungen begrenzen den Speicherort. Die aktuelle Workspace-Rolle kann weiter einschränken. Erfolgreiche Zugangsdaten-Erstellung übergeht keine spätere Rollen- oder Mitgliedschaftsänderung.

## Schritte

dosya bietet drei API-Zugriffsarten für S3:

| Berechtigung | S3-Nutzung | Bewusst verweigerte Aktionen |
| --- | --- | --- |
| **Nur lesbar** | Buckets und Objekte auflisten, Metadaten prüfen, Objekte herunterladen. | Uploads liefern `API key scope 'read' cannot upload files`. Löschen und Kopieren brauchen ebenfalls **Vollzugriff**. |
| **Nur Upload** | Neue Objekte hinzufügen, ohne gespeicherte Inhalte offenzulegen. | Listen liefern `API key scope 'upload' cannot list files`, Lesezugriffe `API key scope 'upload' cannot download files`. |
| **Vollzugriff** | Lesen, hochladen, kopieren, über unterstützte Clientaktionen verschieben und bei erlaubter Rolle löschen. | Rollenberechtigungen, Sperren, Anker, Nutzungsgrenzen und Workspace-Richtlinien gelten weiter. |

Beim Löschen eines S3-Objekts wird die dosya-Datei in den Papierkorb verschoben und HTTP 204 zurückgegeben. Speicher wird nicht sofort frei. Der API-Schlüssel braucht **Vollzugriff**, und für das Objekt ist die Rollenberechtigung `delete_own_files` oder `delete_any_file` nötig. Behandeln Sie `aws s3 rm` als destruktive Aktion, auch wenn eine Wiederherstellung aus dem Papierkorb noch möglich ist.

## Einen eng begrenzten API-Schlüssel erstellen

1. Melden Sie sich unter [Profil → API-Schlüssel](https://app.dosya.dev/profile/api) an und wählen Sie **API-Schlüssel erstellen**.
2. Geben Sie unter **Verwendungszweck** eine Clientbezeichnung ein. Wählen Sie unter **Mögliche Aktionen** **Nur lesbar**, **Nur Upload** oder **Vollzugriff**.
3. Klappen Sie **Einschränkungen und Gültigkeit** und dann **Worauf darf er zugreifen?** auf.
4. Wählen Sie unter **Protokolle** **Nur ausgewählte** und **S3-Gateway**. Ohne S3-Auswahl zeigt die Aktivierung **Nicht erlaubt**. Das Gateway liefert `This API key is not permitted to use the S3 gateway`.
5. Wählen Sie den genauen **Workspace**. Wählen Sie **Ordner**, wenn der Client nur diesen Ordner samt allen untergeordneten Elementen sehen soll. Bei Ordneranker wird dieser Ordner zum S3-Stamm.
6. Ergänzen Sie bei beständigen Clientanforderungen **Erlaubte IP-Bereiche**, **Nur in einem wöchentlichen Zeitfenster** oder Grenzen unter **Wie viel darf er nutzen?**. Leere Nutzungsfelder bedeuten keine ausdrückliche API-Schlüsselgrenze. Tarif- und Rollengrenzen können weiter gelten.
7. Wählen Sie die Gültigkeit, prüfen Sie den beschreibenden Satz und wählen Sie **Schlüssel erstellen**. Sichern Sie den einmal sichtbaren Wert `dos_`.
8. Klappen Sie den neuen API-Schlüssel auf. Wählen Sie neben **S3-Zugangsdaten** **Aktivieren**. Sichern Sie `access_key_id` und `secret_access_key` aus der Anzeige. Das Geheimnis ist später nicht abrufbar.

S3-Zugangsdaten übernehmen Zugriffsumfang, Zugriffsbereich, Herkunftsbedingungen, Gültigkeit und Nutzungsgrenzen des API-Schlüssels. Gibt es bereits Zugangsdaten, liefert Aktivieren `S3 credentials already exist for this API key. Delete and recreate to regenerate.`. API-Schlüssel sind nach Erstellung nicht bearbeitbar. Nutzen Sie **Einstellungen duplizieren**, erstellen und testen Sie den korrigierten Ersatz und widerrufen Sie dann den alten API-Schlüssel.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" alt="S3 mit minimalen Berechtigungen: API- und Ordnerzugriff wählen, erlaubte Objektaktion und abgewiesene Anfrage außerhalb der Grenze prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie eine nötige S3-Aktion und eine harmlose Anfrage außerhalb der festgelegten Grenze, bevor Sie Produktionsdaten verschieben. <a class="workflow-map-full" href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Beschränkungen für neue dosya-API-Schlüssel: Protokolle, Workspace, Ordnerzugriff und Gültigkeit." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie das S3-Gateway ausdrücklich. Binden Sie die Zugangsdaten an den kleinsten benötigten Workspace oder Ordner. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Den Client einrichten

Nutzen Sie `https://api.dosya.dev/s3`, die Region `us-east-1` und die Workspace-ID als Bucket-Namen. Ein Anzeigename ist keine Bucket-Kennung.

```bash
export AWS_ACCESS_KEY_ID='REPLACE_WITH_DOSYA_ACCESS_KEY_ID'
read -r -s -p 'S3 secret: ' AWS_SECRET_ACCESS_KEY
printf '\n'
export AWS_SECRET_ACCESS_KEY

DOSYA_WORKSPACE_ID='REPLACE_WITH_WORKSPACE_ID'
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 ls "s3://$DOSYA_WORKSPACE_ID/"
```

Bei Ordneranker beginnen Pfade im gewählten Ordner. Stellen Sie seinen Web-App-Pfad nicht voran. Sonst wird ein gleichnamiger Unterordner unter dem Anker gesucht.

## Beide Seiten der Zugriffsgrenze testen

Nutzen Sie eine nicht vertrauliche Datei und Befehle passend zum gewählten Zugriffsumfang:

```bash
printf 'S3 permission check\n' > s3-permission-check.txt

# Upload test: suitable for Upload only or Full access.
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 cp s3-permission-check.txt "s3://$DOSYA_WORKSPACE_ID/tests/s3-permission-check.txt"

# Read test: suitable for Read only or Full access.
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 cp "s3://$DOSYA_WORKSPACE_ID/tests/s3-permission-check.txt" ./received.txt
```

Senden Sie dann eine harmlose Anfrage, die scheitern muss: Auflisten mit reinem Upload-Zugriff, Upload mit Lesezugriff, eine andere Workspace-ID bei Bindung oder einen benachbarten Pfad außerhalb des Ordnerankers. Erwarten Sie einen S3-XML-Fehler mit HTTP 403 und `AccessDenied`. Ein anderer Workspace liefert `This API key is pinned to a different workspace`.

Die Workspace-Rolle braucht **S3-Gateway verwenden**. Zum Auflisten von Objekten ist zusätzlich der Dateiseitenzugriff nötig, für Downloads `download_files`, für Uploads `upload_files` und für die automatische Erstellung fehlender Pfadordner `create_folders`. Mögliche Ablehnungen sind `This role is not permitted to use the S3 gateway`, `This role cannot list files`, `Download not allowed`, `Upload not allowed` und `Creating folders is not allowed`.

Separate Drosselungen erlauben 600 Anfragen/Minute pro Person und 1.200/Minute pro IP. Das Gateway prüft ausdrückliche API-Schlüssel-/Rollen-Anfragenutzung davor. Eine Nutzungsablehnung liefert HTTP `429` mit XML `SlowDown` und `Retry-After`. Die separate Drosselung liefert HTTP `429` mit JSON `{"ok":false,"error":"Too many requests"}` und `Retry-After`. Lesen Sie den Grund und beachten Sie `Retry-After`. Bei Parallelitätsablehnung weniger gleichzeitig übertragen. Warten oder Ersetzen gültiger Zugangsdaten füllt kein erschöpftes Bytekontingent auf.

## Gültigkeit, Anker und Widerruf

Ein abgelaufener API-Schlüssel kann weder authentifizieren noch S3-Zugangsdaten erstellen. Ein gelöschter oder in den Papierkorb verschobener Ankerordner führt zu `This API key's anchor folder is no longer available`. Ein später auf einen anderen Ordner beschränktes Mitglied kann keinen Anker außerhalb seines erlaubten Unterbaums nutzen.

Der API-Schlüsselwiderruf sperrt seinen Bearer-Token und den zugehörigen S3-Zugriffsschlüssel für die Authentifizierung. Er ist nicht rückgängig zu machen. Stellen Sie den Client auf einen getesteten Ersatz um, bevor Sie Sicherungs- oder Automationszugangsdaten entfernen. Bereits hochgeladene Dateien bleiben in dosya. Widerrufen löscht oder holt sie nicht zurück.

## Erwartetes Ergebnis

Die nötige Aktion gelingt im gewählten Bucket und Ordner. Die geplante Anfrage außerhalb oder mit falschem Zugriffsumfang liefert `AccessDenied`. Die API-Schlüsselzeile nennt Berechtigung, S3-Protokoll, Zugriffsbereich, Gültigkeit und letzte Nutzung. So lassen sich die Zugangsdaten separat prüfen und widerrufen.

## Weitere Anleitungen

- [Einen S3-kompatiblen Client verbinden](/integrations/s3-connect)
- [Lese-, Upload- oder Vollzugriff wählen](/developers/api-key-scopes)
- [API-Schlüssel an einen Ordner binden](/developers/api-key-folder-access)

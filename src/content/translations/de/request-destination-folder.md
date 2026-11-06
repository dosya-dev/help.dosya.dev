---
{
  "articleId": "hc-request-destination-folder",
  "locale": "de",
  "revision": 1,
  "title": "Zielordner für angefragte Dateien wählen",
  "summary": "Wählen Sie das Anfrageziel. Verstehen Sie Hauptebene und Personenordner. Prüfen Sie es vor Einladungen an externe hochladende Personen.",
  "category": "sharing",
  "articleSlug": "request-destination-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts und apps/api/src/lib/upload-request/guard.ts geprüft. Produktionsverhalten nicht erprobt.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "Zielordner für Dateianfragen",
    "Dateianfragen verwalten",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "57e48bb384b61edb7dd249eb84de53c966da53df8972fac4aca0c9eab64714ff"
}
---
**Upload-Ziel** bestimmt, wo dosya jede angenommene Einreichung speichert. Legen Sie es vor Linkversand fest. Ein späterer Ordnerwechsel betrifft nur künftige Uploads.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" alt="Helle und dunkle Einrichtungsübersicht: Upload-Ziel wählen, Personenordner festlegen und Testdatei prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Legen Sie Speicherort und Ordnerstruktur vor Versand der Einladungen fest. Prüfen Sie den Weg mit einer kontrollierten Einreichung. <a class="workflow-map-full" href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-destination-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-destination-folder-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor der Auswahl

Bei der Erstellung im Web können Sie einen Ordner auswählen. Desktop und Mobilgerät nutzen ohne diese Auswahl die wirksame Workspace-Hauptebene. Wählen Sie in der Web-App einen bestimmten Empfangsordner.

Erstellen erfordert **Dateien hochladen** im aktiven Workspace. Bei Ordnerbeschränkung gilt der zugewiesene Stamm als Hauptebene. Jede Auswahl muss im Unterbaum bleiben. Ziele müssen aktiv, sichtbar und beschreibbar sein. Vollständige Sperren verhindern Anfragen. Der Endpunkt zur Erstellung hat keine gesonderte Prüfung auf einen bezahlten Tarif.

Im Web ist **Eigener Ordner pro hochladender Person** vorausgewählt. Damit trennt dosya Personen unter dem Anfrageziel. Deaktivieren Sie es nur, wenn alle empfangenen Dateien denselben Ordner nutzen sollen.

## Schritte

1. Öffnen Sie im Web **Dateianfragen** → **Neue Anfrage**.
2. Wählen Sie **Per E-Mail** für Einladungen oder **Per Link** zum Kopieren der öffentlichen URL.
3. Geben Sie **Titel (optional)** und **Nachricht (optional)** ein. Ein klarer Titel macht den Speicherordner erkennbar.
4. Wählen Sie unter **Upload-Ziel** den aktiven Zielordner. Leer erscheint **Hauptebene des Workspaces**. Beschränkte Mitglieder bleiben im Stamm.
5. Prüfen Sie **Eigener Ordner pro hochladender Person**. Aktiviert gruppiert es Dateien je Person unter dem Anfrageziel.
6. Setzen Sie **Gültig bis**, **Passwort (optional)** und **Weitere Einstellungen** wie **Erlaubte Dateiendungen**, **Max. Dateigröße (MB)** oder **Max. Dateien**.
7. Schließen Sie ab. Im E-Mail-Modus ist mindestens eine gültige Adresse erforderlich; verarbeitet werden höchstens die ersten 100 eingereichten Empfängeradressen. Im Linkmodus erhalten Sie eine teilbare Anfrage-URL.
8. Laden Sie vor breiter Verteilung eine unkritische Probe öffentlich hoch. Prüfen Sie deren genauen Workspace-Ordner.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Empfängerbereich einer Dateianfrage zum Prüfen eingeladener Adressen und offener Uploads nach Zieleinrichtung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie nach dem Speicherweg im Empfängerbereich, welche E-Mail-Einladungen zur eingerichteten Anfrage gehören. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wie dosya Ordner anlegt

Wenn Personenordner aktiviert und ein Titel angegeben ist, erstellt dosya zuerst einen Titelordner unter dem Ziel. Dieser wird als Empfangsort gespeichert. Darunter entstehen Personenordner. Ohne Titel liegen sie direkt im gewählten Ziel.

Für den Personenpfad nutzt die Seite eine geprüfte Empfängeridentität, den eingegebenen Namen oder die E-Mail-Adresse, den per Ziehen und Ablegen übergebenen Ordnernamen oder eine generierte Gastkennung. Namen werden vor dem Speichern normalisiert. Die Person sieht Workspace und Anfrage, aber keinen internen Ordnerbrowser des Inhabers.

Empfänger brauchen kein dosya-Konto. Empfangene Dateien werden Workspace-Daten. Berechtigte Mitglieder sehen sie nach Ordnerumfang und Ausblendungsregeln. Sie belegen Workspace-Speicher.

## Erwartetes Ergebnis

Die Probe wird einmal angenommen und liegt unter dem aktiven Ziel, gemeinsam oder je Person wie gewählt. Einladungen nutzen weiter die bei Einrichtung geprüften Regeln.

## Fehlerbehebung

**Erstellen meldet „You don't have upload permission in this workspace.“** Nutzen Sie **Dateien hochladen** oder bitten Sie einen Workspace-Admin um Erstellung.

**„Destination folder not found.“** Wählen Sie erneut. Der Ordner kann gelöscht, ausgeblendet, Workspace-fremd oder außerhalb des Mitgliedsumfangs sein.

**Antwort „folder_locked.“** Vollständige Sperren verhindern neue Dateien oder Ordner unter dem Ziel. Wählen Sie ein anderes oder bitten Sie ein befugtes Mitglied ums Entsperren.

**Der Titelordner ließ sich nicht erstellen.** Die API meldet **Could not create the “Title” folder for this request**. Prüfen Sie Name, Schreibzugriff, Ordnerzustand und Workspace-Kontingent vor erneutem Versuch.

**Die Anfrage öffnet, Uploads scheitern später.** Sperre oder voller Workspace kann nach Erstellung eintreten. Bei späterer Sperre kann **This upload request can no longer accept files.** erscheinen. Wählen Sie ein verfügbares Ziel oder geben Sie vor erneutem Versuch Speicher frei.

## Weitere Anleitungen

- [Dateianfrage erstellen](/sharing/file-request)
- [Dateianfrage verwalten](/sharing/manage-file-request)

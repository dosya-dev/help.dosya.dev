---
{
  "articleId": "hc-zapier-upload-file-action",
  "locale": "de",
  "revision": 1,
  "title": "Eine Datei aus Zapier nach dosya hochladen",
  "summary": "Richten Sie die dosya-Aktion „Upload File“ mit herunterladbarem Dateiverweis, Namen und Ziel ein. Beachten Sie 50-MiB-Grenze, Ausgaben, Wiederholungen und sichere Zap-Veröffentlichung.",
  "category": "integrations",
  "articleSlug": "zapier-upload-file-action",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft. Kein Produktionskonto genutzt und keinen nativen Client installiert. Produktangaben anhand von apps/zapier/package.json, apps/zapier/src/authentication.js, apps/zapier/src/creates/upload-file.js, apps/zapier/src/creates/upload-file-from-url.js, apps/zapier/src/lib/files.js, apps/zapier/src/http.js, apps/zapier/src/lib/samples.js, apps/zapier/test/creates.upload-file.test.js, apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/finalize-session.ts, apps/api/src/lib/access/rest-scope.ts, apps/zapier/test/authentication.test.js, apps/zapier/test/connect-help.test.js, apps/web/src/lib/integrations.ts, src/lib/zapier-integration.ts, apps/help/src/content/articles/zapier-connect.md geprüft. Externes Verfahren mit https://help.zapier.com/hc/en-us/articles/8496288813453-Send-files-in-Zap-workflows und https://docs.zapier.com/integrations/build/troubleshoot-action-timeouts abgeglichen. Helle/dunkle Diagramme zeigen dokumentierte Kontrollen und Ergebnisse, keine aufgenommenen Oberflächen.",
  "related": [
    "hc-zapier-connect",
    "hc-api-key"
  ],
  "keywords": [
    "Zapier Datei in Cloud-Speicher hochladen",
    "Upload File",
    "Zapier Upload-Grenze 50 MB",
    "Zapier-Feld File name",
    "Zapier Zeitüberschreitung"
  ],
  "sourceRevision": 6,
  "sourceHash": "02da0f69b1d55735f1d8762ba59b38eeacdd8c8717821f9b00c84fc86d339fbd"
}
---
Mit der dosya-Aktion **Upload File** übertragen Sie eine Datei aus einem Zap-Auslöser oder einem vorherigen Schritt in den dosya-Cloud-Speicher. **File** erwartet einen Zapier-Dateiverweis oder eine herunterladbare URL, keine n8n-Binärdaten und keinen eingefügten Base64-Text.

## Einladung zur privaten App annehmen und das Konto verbinden

dosya ist derzeit eine private Zapier-App und fehlt in der öffentlichen App-Suche. Melden Sie sich bei dem Zapier-Konto an, in dem der Dateiablauf erstellt werden soll. Öffnen Sie in der dosya-Web-App **Integrationen → Zapier**, wählen Sie **Zapier-Einladung öffnen** und nehmen Sie die Einladung im selben Konto an. Beschränkt Ihre Zapier-Organisation private Apps, lassen Sie dosya vor Erstellung des Zaps vom Admin freigeben. Fehlt dosya in der Schrittauswahl, prüfen Sie über die Einrichtungsseite, ob das aktuell geöffnete Zapier-Konto die Einladung angenommen hat.

Fügen Sie im Zap-Editor **dosya → Upload File** hinzu und stellen Sie über das Feld **dosya API key** eine Verbindung her. Erstellen Sie die Zugangsdaten unter [Profil → API-Schlüssel](https://app.dosya.dev/profile/api) mit **Vollzugriff** und **REST-API**, ohne Ordneranker. Binden Sie sie bei gewünschter Begrenzung an einen Workspace. Nutzen Sie nicht Ihr dosya-Passwort. Die Verbindung verwendet die E-Mail-Adresse des Schlüsselinhabers.

Der Verbindungstest verlangt Vollzugriff, da die Integration auch Datei-Ereignisse abonniert. Die Meldung lautet **This key has “…” scope. dosya needs a key with full scope to subscribe to file events. Create a full-scope key and reconnect.**. Vollzugriff braucht dennoch die Upload-Berechtigung des Mitglieds für das Ziel. Workspace-Bindung, Gültigkeit und ausdrückliche Schlüsselgrenzen gelten weiter. Ordnergebundene WebDAV-/S3-Zugangsdaten eignen sich nicht für diese REST-Integration.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-light-href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-dark-href="/screenshots/zapier-upload-file-action-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-upload-file-action-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" alt="Zapier Upload File: herunterladbare Datei wählen, Workspace und Ordner festlegen, File name angeben und die ausgegebene File ID prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Zapier lädt zuerst die Quelldatei. Ein ausdrücklich gesetzter File name vermeidet den Ersatznamen `upload`. Prüfen Sie das Ziel vor Veröffentlichung. <a class="workflow-map-full" href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-light-href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-dark-href="/screenshots/zapier-upload-file-action-process-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: Upload File einrichten und testen

1. Testen Sie Auslöser oder dateiliefernde Aktion mit einer neuen, nicht vertraulichen Datei. Prüfen Sie das Beispiel auf echten Dateiverweis oder Direktdownload-URL. Vorschau-, Anmelde- oder normale Cloud-Freigabeseiten können HTML statt Dateiinhalten liefern.
2. Fügen Sie **dosya → Upload File** hinzu und wählen Sie das verbundene Konto. Richten Sie die folgenden Felder ein.

| Aktionsfeld | Auswahl |
| --- | --- |
| **Workspace** (Pflicht) | Gewünschter Workspace aus der Liste des Kontos. |
| **Folder** (optional) | Ordner in diesem Workspace; leer bedeutet Stammordner. |
| **File** (Pflicht) | Dateiverweis des vorherigen Schritts oder URL, die Zapier ohne interaktive Anmeldung herunterladen kann. |
| **File name** (optional) | Ausdrücklicher Name mit Endung, etwa `zap-proof-20261014.pdf`. |

3. Nutzen Sie zuerst einen eindeutigen File name. Obwohl der Feldhinweis den ursprünglichen Namen verspricht, verwendet die Aktion bei leerem File name tatsächlich **upload**. Ordnen Sie den ursprünglichen Namen zu oder geben Sie ihn samt Endung und Typ an.
4. Testen Sie die Aktion einmal. Lesen Sie **File ID**, **File name**, **Size in bytes** und **Folder ID**. Prüfen Sie die Datei in dosya, bevor Sie weiter testen.
5. Prüfen Sie Auslöserfilter und Folgeschritte im gesamten Zap. Veröffentlichen und aktivieren Sie ihn erst, nachdem Sie das tatsächliche Ziel und das Wiederholungsverhalten geprüft haben. Ein erfolgreicher Einrichtungstest erstellt bereits eine echte Datei. Durch die Veröffentlichung wird dies nicht rückgängig gemacht.

Zapier wandelt Dateiverweise in URLs um. Die Integration lädt die Quelldatei herunter, ohne Ihren dosya-API-Schlüssel an den externen Host zu senden, und lädt ihre Bytes anschließend zu dosya hoch. Eine öffentliche URL muss direkt Dateiinhalte liefern und beim Durchlauf noch gültig sein. Erneuern Sie alte Beispieldaten bei befristeten Verweisen. Nutzen Sie Datei- oder Download-Ausgaben der Quell-App statt Links mit Browser-Cookies. Auch eine HTTP-200-Anmelde- oder Vorschauseite kann als Datei gespeichert werden. Prüfen Sie den Inhalt statt nur den Erfolgsstatus.

## Ergebnis und Zuordnung der Folgeschritte prüfen

Die Ausgabe enthält `id`, `file_id`, `name`, `size` und `folder_id`; `file_id` entspricht `id`. Wählbar sind File ID, File name, Size in bytes und Folder ID. Im Stammordner ist Folder ID null. Die Aktion liefert weder `version` noch einen `file`-Verweis zum späteren Download durch eine andere App. Ordnen Sie diese Felder daher nicht anhand eines Beispiels zu. Nutzen Sie File ID für dosya-Folgeaktionen auf der gespeicherten Datei.

Öffnen Sie **Dateien** im gewählten dosya-Workspace. Prüfen Sie im Zielordner genauen Namen und Größe. Laden Sie die Probe zur Inhaltsprüfung herunter. Upload File erstellt keinen öffentlichen Freigabelink. Empfänger erhalten nichts, sofern kein weiterer Zap-Schritt gezielt sendet oder teilt.

## Upload-Grenzen und Wiederholungen

Die Aktion erlaubt höchstens **52.428.800 Bytes (50 MiB)**. Die Meldung nennt dies **50 MB**. Vor dem Puffern wird die angegebene Quellgröße geprüft, danach die echte Größe. Ohne Content-Length und nach Dekomprimierung zählen echte Bytes. Nutzen Sie für größere Dateien **Upload File From URL**. Dann importiert dosya selbst, ohne die Datei durch diese Aktion zu führen. Speicher- und Upload-Richtlinien des Tarifs gelten weiter.

Zapier-Aktionen haben **30 Sekunden** Zeit. Auch bei kleineren Dateien kann diese Grenze überschritten werden, wenn Download und Upload langsam sind. Prüfen Sie nach **The app did not respond in-time. It may or may not have completed successfully.** zuerst dosya und den Verlauf. Eine durchlaufbezogene Idempotenzkennung erlaubt die Wiederholung desselben Uploads mit dem gespeicherten Ergebnis. Ein neuer Durchlauf ist eigenständig. Auch bei bewusster Wiederholung dürfen Sie dieselbe ursprüngliche Kennung nicht voraussetzen. Ein gleicher sichtbarer Name im selben Ordner erzeugt eine neue dosya-Version statt einer zweiten Datei dieses Namens. Nutzen Sie stabile Namen für Versionierung und ereignisspezifische Namen für getrennte Dateien.

Widerrufene Zugangsdaten autorisieren keine künftigen Durchläufe. Das Entfernen eines verbundenen Kontos löscht keine Dateien. Ein Upload mit gleichem Namen ändert den aktuellen Dateiinhalt. Testen Sie deshalb im eigenen Ordner, bevor Sie Produktionsdateinamen zuordnen.

## Einen gescheiterten Test korrigieren

| Fehler | Behebung |
| --- | --- |
| **Could not fetch the file: the source at … answered with status …** | Quell-URL/Zugriff korrigieren oder Dateiverweis erneuern. 404/500 wird vor dosya-Upload abgelehnt. |
| Datei enthält Webseite | Vorschau-/Anmelde-URL durch direkte Dateiausgabe ersetzen. Neuen Testnamen prüfen. 200 allein belegt keinen richtigen Inhalt. |
| **This file is larger than 50 MB, which is the limit for the Upload File action.** | Zu Upload File From URL wechseln. Quelle muss für den Importdienst erreichbar sein, Tarif genug Kapazität haben. |
| Authentifizierungs-/Vollzugriffsmeldung | Mit vollständigem gültigem API-Schlüssel mit Vollzugriff ohne Ordneranker neu verbinden. |
| Workspace/Ordner fehlt oder 403 | Konto-E-Mail, Bindung und Mitgliedsberechtigungen prüfen, Feldauswahl neu laden. Keinen ähnlich benannten Ordner eines anderen Workspace wählen. |
| Speicher- oder Dateirichtlinienablehnung | Tatsächliche Konto-/Workspace-/Schlüsselgrenze der Antwort vor Wiederholung korrigieren. |
| Zeitüberschreitung | Auf gespeicherte Datei/Version prüfen. Kleinere/schnellere Quelle oder asynchrone URL-Aktion nutzen. |

## Erwartetes Ergebnis

Die getestete Zap-Aktion liefert eine echte File ID mit zur Quelle passenden Bytes im gewünschten dosya-Ordner. Beobachten Sie nach Veröffentlichung zuerst einen Live-Durchlauf samt Namens-/Versionsverhalten, bevor Sie unbeaufsichtigten Uploads vertrauen.

## Weitere Anleitungen

- [Zapier verbinden](/integrations/zapier)
- [API-Schlüssel verwalten](/developers/api-key)

---
{
  "articleId": "hc-zapier-troubleshoot",
  "locale": "de",
  "revision": 1,
  "title": "Fehler bei einer dosya-Zapier-Automation beheben",
  "summary": "Grenzen Sie Zap-Fehler bei Einladung, Kontoverbindung, Schlüsselbeschränkungen, Auslöser, Beispieldaten, Feldzuordnung, Upload und erneuter Ausführung ein.",
  "category": "troubleshooting",
  "articleSlug": "zapier",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/zapier.tsx, apps/web/src/lib/integrations.ts, apps/zapier/src/authentication.js, apps/zapier/src/middleware.js, apps/zapier/src/lib/hooks.js, apps/zapier/src/lib/file-row.js, apps/zapier/src/triggers/new-file.js, apps/zapier/src/triggers/new-file-in-folder.js, apps/zapier/src/creates/upload-file.js, apps/zapier/src/creates/upload-file-from-url.js, apps/zapier/src/lib/files.js, apps/zapier/src/creates/create-share-link.js quellengeprüft. Keinen echten Zap veröffentlicht oder erneut ausgeführt. Nur lokale Repository-Belege, keine Produktionsanfrage.",
  "related": [
    "hc-zapier-connect",
    "hc-api-key-scopes",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "dosya-Zapier-Automation gescheitert",
    "Zapier-Authentifizierungsfehler",
    "Zapier New File löst nicht aus",
    "Zapier Upload File Zeitgrenze"
  ],
  "sourceRevision": 6,
  "sourceHash": "bff738a742f115f1ed783e85515130708fd3f4a02cd29d1143a1ba893d361dc6"
}
---
Öffnen Sie den fehlgeschlagenen Durchlauf in Zap history. Suchen Sie den ersten dosya-Schritt ohne die erwartete Ausgabe. Notieren Sie Zeit, Kontobezeichnung, Eingaben, Status und die bereinigte Antwort. Ein fehlender Auslöser, eine fehlgeschlagene Aktion und eine erfolgreiche Aktion mit falscher Feldzuordnung erfordern unterschiedliche Korrekturen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-light-href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/zapier-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-workflow-map-2026-10-14.webp" alt="Zapier-Diagnose: Einladung zur privaten App und Kontoverbindung prüfen, erste gescheiterte Aufgabe ansehen, Zugriff oder Feldzuordnung korrigieren, vor Veröffentlichung eine Probe testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie in Zap history, ob dosya nicht auslöste, die Authentifizierung ablehnte, einen falsch zugeordneten Wert erhielt oder vor einer unklaren Zeitüberschreitung bereits fertig war. <a class="workflow-map-full" href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-light-href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/zapier-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

dosya ist derzeit eine private Zapier-App. Melden Sie sich beim Zapier-Konto an, dem der Zap gehört. Öffnen Sie in dosya **Integrationen → Zapier**, wählen Sie **Zapier-Einladung öffnen** und nehmen Sie sie im selben Konto an. Im öffentlichen App-Katalog ist die Integration nicht auffindbar. Ihre Organisation kann für private Apps eine Admin-Freigabe verlangen.

Die Verbindung nutzt einen vollständigen `dos_…`-API-Schlüssel aus **Profil → API-Schlüssel**. Er braucht **Vollzugriff**, muss **REST-API** erlauben und darf keinen Ordneranker haben. Eine Bindung an einen Workspace ist möglich. Die Zapier-Kontobezeichnung ist die E-Mail-Adresse des Schlüsselinhabers. Vergleichen Sie sie vor jedem Ersatz.

Orientieren Sie sich an der zurückgegebenen Meldung:

- 401 fordert Zapier zur erneuten Authentifizierung auf. Ersetzen Sie ungültige, widerrufene oder abgelaufene Zugangsdaten und testen Sie die Verbindung erneut.
- **This key has “…” scope. dosya needs a key with full scope to subscribe to file events. Create a full-scope key and reconnect.** bedeutet: Nur Lesezugriff oder reiner Uploadzugriff erlaubt das Abonnieren des Auslösers nicht.
- **This dosya API key is anchored to a folder, which cannot be used over the REST API. Create a key with no folder anchor and full scope, then reconnect.** weist auf einen WebDAV-/S3-Ordneranker hin, der für REST unzulässig ist.
- Ein anderer 403-Fehler kann Protokoll, Workspace-Bindung, aktive Zeiten, IP-Regel, Mitgliedschaft oder Rolle betreffen. Beheben Sie die genannte Einschränkung, statt die Verbindung wiederholt neu herzustellen.
- 429 erscheint als Zapier-Anfragelimitfehler. Die Wartezeit richtet sich nach `Retry-After` aus der Antwort oder beträgt 60 Sekunden. Warten Sie, statt mehrere Durchläufe erneut zu starten.

Soll der Zap verfügbar bleiben, erstellen Sie eigene Ersatzzugangsdaten vor Widerruf der alten. Eine entfernte Zapier-Verbindung oder widerrufene Zugangsdaten stoppen künftige Anfragen. Bereits erstellte Dateien und Freigabelinks bleiben bestehen.

## Wenn New File nicht auslöst

Beim Aktivieren eines Zaps erstellt dosya einen Webhook-Endpunkt für diesen Zap und dieses Ereignis. Zum Abonnieren sind Vollzugriff und die Workspace-Berechtigung **manage_settings** erforderlich. Eine Endpunkt-Obergrenze oder Rollenverweigerung kann daher erst beim Aktivieren des Auslösers auftreten, obwohl der Verbindungstest erfolgreich war.

Prüfen Sie das Feld **Workspace** des Auslösers. Bei **New File in Folder** prüfen Sie auch **Folder**: Ein leerer Wert steht für den Stammordner des Workspace. Laden Sie anschließend eine neue Datei mit eindeutigem Namen hoch und warten Sie, bis der dosya-Upload abgeschlossen ist.

Bei Überschreiben oder einer neuen Version (`is_new_version: true`) lösen `New File` und `New File in Folder` absichtlich nicht aus. Ein erneuter Upload an einem vorhandenen Pfad ist daher kein gültiger Test des Auslösers. Beispieldaten können vorhandene Dateien enthalten; die Veröffentlichung löst alte Beispiele nicht erneut aus.

Liefert **Test trigger** keinen brauchbaren Datensatz, fügen Sie im gewählten Umfang eine neue harmlose Datei hinzu und laden Sie die Beispiele erneut. Die Workspace-weite Suche liefert höchstens 25 aktuelle Dateien aus dem Stammordner und bis zu 12 Ordnern. Ein älterer Eintrag kann fehlen, obwohl künftige Live-Ereignisse funktionieren.

## Wenn eine Aktion das falsche Element betrifft

Prüfen Sie **Data in** des fehlgeschlagenen Schritts. Ordnen Sie **File ID** (`file_id`/`id`) oder **Folder ID** aus der Ausgabe des Auslösers oder der Suche zu, nicht den Namen. Namen können in mehreren Ordnern vorkommen. null als Folder ID bedeutet Stammordner, nicht fehlende Daten.

Wählen Sie bei **Create Share Link** **Share a → File** oder **Folder** und ordnen Sie die passende ID zu. **Choose a file to share.** oder **Choose a folder to share.** meldet eine leere Pflicht-ID. Beim Aktionstest wird ein echter öffentlicher Link erstellt. Prüfen Sie Ziel und Gültigkeit in dosya und widerrufen Sie unerwünschte Testlinks. Der optionale **Access code** schützt den Zugriff der Empfänger und ist kein dosya-Kontopasswort.

## Wenn Upload File scheitert oder die Zeit überschreitet

**File** muss ein Zapier-Dateiobjekt oder eine direkt herunterladbare URL enthalten. Vorschau- oder Anmeldeseiten können HTTP 200 liefern und als HTML hochgeladen werden. Prüfen Sie die gespeicherten Bytes. Geben Sie **File name** ausdrücklich an. Bei leerem Feld lautet der aktuelle Ersatzname `upload`.

**Upload File** erlaubt höchstens 52.428.800 Bytes (50 MiB) und hat Zapier-seitig 30 Sekunden Zeit. Beachten Sie das genaue Ergebnis:

| Fehler | Behebung |
| --- | --- |
| **Could not fetch the file: the source at … answered with status …** | Ursprünglichen Dateiverweis erneuern oder autorisieren. dosya-Zugangsdaten werden nicht an diesen Dritt-Host gesendet. |
| **This file is larger than 50 MB…** | **Upload File From URL** mit öffentlicher HTTPS-Quelle nutzen. dosya importiert asynchron. |
| **The app did not respond in-time. It may or may not have completed successfully.** | Vor erneutem Start Zielordner und Zap history prüfen. Der erste Upload kann bereits gespeichert sein. |
| Datei als Webseite gespeichert | Vorschau-/Anmelde-URL durch direkt herunterladbare Dateiausgabe ersetzen. Neuen Testnamen nutzen. |
| Speicher-, Endungs- oder Berechtigungsablehnung | Maßgebliche Workspace-/Schlüssel-/Rollenrichtlinie korrigieren. Eine kleine Datei erneut testen. |

Derselbe Zap-Durchlauf nutzt für Upload File eine stabile Idempotenzkennung. Seine Wiederholung kann das gespeicherte Ergebnis wiederverwenden. Ein neuer Durchlauf hat eine neue Kennung. Derselbe sichtbare Name im selben Ordner erzeugt eine dosya-Version. Nutzen Sie ereignisspezifische Namen für getrennte Dateien.

**Upload File From URL** pausiert bis zum dosya-Rückruf an Zapier. Ein gescheiterter Rückruf meldet **dosya could not import that file: …**. Notieren Sie Auftrags-ID und Fehlercode. Beim Laden der Beispielfelder liefert der Test Beispieldaten, ohne einen echten langen Download zu starten. Prüfen Sie daher einen veröffentlichten Live-Durchlauf getrennt.

## Ohne doppelte Nebenwirkungen erneut ausführen

Suchen Sie vor einer erneuten Ausführung in dosya nach der zurückgegebenen Datei-ID, Freigabe-ID, Anfrage-ID oder dem genauen ereignisspezifischen Namen. Existiert die erwartete Ressource, fahren Sie in Zapier möglichst erst ab dem fehlgeschlagenen Folgeschritt fort. Erneutes Erstellen kann eine Dateiversion, einen Link, Ordner oder eine Anfrage hinzufügen.

Testen Sie nach der Korrektur nur den einen dosya-Schritt mit einem nicht vertraulichen Element. Prüfen Sie Ausgabe-IDs und die echte Ressource in dosya. Aktivieren Sie dann den Zap und lösen Sie ein neues Live-Ereignis aus. Lassen Sie ihn während Zuordnungskorrekturen aus, wenn diese Produktionsdateien oder Empfänger betreffen könnten.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosya-Seite Integrationen → Zapier mit API-Schlüsselhinweisen und Einladung zum Wiederherstellen einer fehlenden privaten App-Verbindung." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Fehlt dosya in der Zapier-Auswahl, öffnen Sie die aktuelle Einladung erneut. Prüfen Sie Verbindungs- und Aufgabenfehler nach Hinzufügen der App in Zapier. <a href="/screenshots/zapier-setup-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Senden Sie dem privaten Support bei anhaltenden Fehlern den Zap-Schrittnamen, die Operation, Zeit und Zeitzone, Kontobezeichnung, Workspace-ID, zugeordnete Feldnamen, Status oder Fehler sowie nicht geheime Ressourcen- oder Auftragskennungen. Schwärzen Sie API-Schlüssel, private Freigabe-URLs, Zugangscodes, extern signierte Datei-URLs und Dateiinhalte.

## Erwartetes Ergebnis

Der korrigierte Zap nutzt das gewünschte dosya-Konto und den richtigen Workspace, verarbeitet ein kontrolliertes Testelement und hinterlässt genau ein passendes Ergebnis in Task history und dosya.

## Weitere Anleitungen

- [Zapier verbinden](/integrations/zapier)
- [Schlüsselberechtigung wählen](/developers/api-key-scopes)
- [API-Schlüssel widerrufen](/developers/revoke-api-key)

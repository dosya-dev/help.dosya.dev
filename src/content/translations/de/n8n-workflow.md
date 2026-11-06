---
{
  "articleId": "hc-n8n-workflow",
  "locale": "de",
  "revision": 1,
  "title": "Einen sicheren n8n-Dateiablauf erstellen",
  "summary": "Ordnen Sie eine dosya-Operation mit echten Node-Feldern zu und prüfen Sie ihre Dateiausgabe. Beachten Sie Upload-Versionen, Wiederholungszeiten und doppelte Freigabelinks.",
  "category": "integrations",
  "articleSlug": "n8n-workflow",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/methods.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/actions.test.mts, apps/n8n/test/transport.test.mts, apps/n8n/examples/01-archive-gmail-attachments.json, apps/n8n/examples/02-store-and-share-pdf.json, apps/n8n/examples/03-create-client-folder.json, apps/n8n/README.md quellengeprüft. Node-Verhalten und simulierte HTTP-Tests lokal geprüft. Keinen Dateiablauf aktiviert und keine Produktionsdatei oder Freigabelink erstellt.",
  "related": [
    "hc-n8n-connect",
    "hc-webhook-events",
    "hc-upload-files"
  ],
  "keywords": [
    "n8n-Dateiablauf",
    "Datei-Automation",
    "n8n-Upload",
    "Datei hochladen"
  ],
  "sourceRevision": 6,
  "sourceHash": "54985d53004fb4f869e195055a9099d5ec502b6080774bd1f1d51e7a120b8f31"
}
---
Richten Sie den dosya-Dateiablauf mit einer ausdrücklich gewählten Operation ein. Prüfen Sie vor der Aktivierung einen manuellen Durchlauf. Der Community-Node bietet Aktionen, aber keinen dosya-Auslöser. Beginnen Sie daher mit einem n8n-Auslöser oder einer vorgelagerten App.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" alt="Sicherer n8n-Dateiablauf: Auslösereingabe und dosya-Ziel wählen, manuell ausführen, Ausgabe prüfen und aktivieren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie mit einer entbehrlichen Eingabe die Binärfeldzuordnung, das Ziel und die Nebenwirkung, bevor der Auslöser unbeaufsichtigt läuft. <a class="workflow-map-full" href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Operation bewusst wählen

| Ressource und Operation | Eingabe und Wirkung |
| --- | --- |
| **File → Upload** | Liest das Binärfeld, standardmäßig `data`, und speichert die Datei unter **Workspace**/**Folder**. Bei gleichem Namen im Ordner wird eine neue Version angelegt. |
| **File → Download** | Verwendet die ausgewählte oder zugeordnete Datei-ID und schreibt die Bytes für Folgeschritte in **Output Data Field Name**. |
| **File → Get Many** | Listet Inhalte eines Ordners oder von **Workspace Root** auf. **Return All** ruft alle Seiten ab; andernfalls ist **Limit** standardmäßig `50`. |
| **Folder → Create** | Erstellt einen benannten Ordner unter **Parent Folder** oder gibt den vorhandenen Ordner zurück. Ein optionaler Schrägstrichersatz hält `A/B` in einem Ordner. |
| **Share Link → Create** | Erstellt einen öffentlichen Datei- oder Ordnerlink, optional mit Gültigkeit, Zugangscode ab **8 Zeichen** und **View Only**. Jeder erfolgreiche Aufruf erstellt einen weiteren Link. |

Nutzen Sie **From List** für feste Ziele, **By ID** oder Ausdrücke für IDs aus vorherigen Nodes. Kennungen sind stabiler als angezeigte Namen.

## Schritte

1. Erstellen Sie einen n8n-Dateiablauf mit einem manuellen Auslöser oder einem App-Auslöser. Verwenden Sie ein entbehrliches Testelement, damit JSON- und Binärfelder sichtbar sind.
2. Fügen Sie **dosya.dev** hinzu. Wählen Sie **Resource**, **Operation** und eigene **dosya.dev API**-Zugangsdaten.
3. Wählen Sie **Workspace**/**Folder**. Ein leerer Wert oder **Workspace Root** bedeutet Stammordner. Für Download oder Freigabe reicht eine Ziel-ID. **Workspace** dient nur der Auswahlliste.
4. Prüfen Sie für **Upload** den Vorgänger-Tab **Binary**. Tragen Sie dessen Feldnamen unter **Input Data Field Name** ein, etwa `data` oder Gmail-`attachment_0`. Lassen Sie **File Name** leer, um den ursprünglichen Namen zu verwenden, oder legen Sie bewusst einen Ersatz fest.
5. Führen Sie nur den dosya-Node aus. Prüfen Sie die Ausgabe, bevor Folgeschritte laufen. Ein Upload liefert `id`, `name`, `size`, `mime_type`, `version`, `is_new_version`, `workspace_id`, `folder_id`, `created_at`, `hash_verified`, `deduplicated`, `upload_method`.
6. Ergänzen Sie für Ablehnungen Verzweigungen oder einen Fehlerablauf. Geben Sie in Fehlermeldungen keine Zugangsdaten oder Dateiinhalte aus. Erfassen Sie HTTP-Status, dosya-Meldung und n8n-Durchlauf-ID.
7. Testen Sie dieselbe Eingabe erst erneut, wenn Sie die Regeln für Nebenwirkungen geprüft haben. Bestätigen Sie das Ergebnis im Zielordner und aktivieren Sie den Dateiablauf anschließend.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosya-Zapier-Einrichtung im Vergleich zu den Resource-/Operation-Feldern eines dosya-Nodes in n8n." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Dieses Bild gehört zu Zapier. Erstellen Sie den n8n-Dateiablauf im Editor mit einem **dosya.dev**-Node und prüfen Sie dessen Ausgabe im Durchlaufprotokoll. <a href="/screenshots/zapier-setup-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der manuelle Durchlauf ändert nur das gewählte Ziel und liefert Kennungen für Folgeschritte. Bei einem Upload bestätigt `hash_verified: true`, dass die Datei mit dem gelieferten SHA-256 übereinstimmt. `is_new_version: true` bezeichnet eine Version gleichen Namens; `deduplicated: true` kennzeichnet die Wiederholung einer idempotenten Anfrage im selben Durchlauf.

Bei der Ordnererstellung bedeutet `created: false`, dass ein Ordner mit demselben Namen wiederverwendet wurde. Eine Freigabe liefert `url`, `target_type`, `target_id`, `expires_at`, `view_only`, `access_code_required`, `access_mode` und `created_at`. Senden Sie den Link erst, nachdem Sie Ziel und Beschränkungen geprüft haben.

## Zeitgrenzen, Wiederholungen und Nebenwirkungen

- Bis **50 MiB** (**52.428.800 Bytes**) wird der Upload in einer einzelnen Anfrage mit Prüfsumme übertragen; dafür gelten **10 Minuten**. Größere Dateien werden in einer Multipart-Sitzung mit **10-MiB**-Teilen (**10.485.760 Bytes**) übertragen. Der Abschluss erfolgt, sobald alle Teile erfolgreich sind.
- Normale Anfragen haben **60 Sekunden** Zeit. Bei `429` gilt `Retry-After` bis **30 Sekunden**; es gibt höchstens **3 Gesamtversuche**.
- Authentifizierte Leseabfragen, auch für kurzlebige signierte Download-URLs, sowie Ordnererstellung und Upload-Teile können nach Verbindungsabbrüchen sowie bei `502`/`503`/`504` wiederholt werden. Für den separaten Byteabruf gelten **10 Minuten**, ohne interne Wiederholung. Prüfen Sie den Fehler, bevor Sie den Vorgang erneut ausführen. Bei der Ordnererstellung werden vorhandene Namen wiederverwendet.
- Einzeluploads haben einen Idempotenzschlüssel aus Durchlauf, Node, Ziel, Name und Inhalt. **Retry On Fail** kann im selben n8n-Durchlauf das fertige Ergebnis wiederverwenden, statt doppelt zu schreiben.
- **Create Share Link** wird bei einem unklaren Netzwerkfehler nicht wiederholt. Prüfen Sie dosya: Ein weiterer Versuch kann einen zweiten aktiven Link erstellen.
- Ein vollständiger Neustart erzeugt einen neuen Durchlauf. Ein Upload mit gleichem Namen erstellt eine neue Version; eine erneute Freigabe erstellt eine neue URL.

Aktivierung lässt künftige Auslöser externe Nebenwirkungen ausführen. Upload/Ordnererstellung können gemeinsamen Workspace-Zustand ändern. Empfänger können Freigabe-URLs bis Gültigkeitsende oder Widerruf öffnen. Deaktivieren stoppt neue n8n-Durchläufe, entfernt aber keine Dateien, Versionen, Ordner oder Links.

## Häufige Fehler

- **No workspace selected**, **No file selected** oder **No folder selected**: Eine erforderliche Auswahl fehlt. Prüfen Sie den Ausdruck anhand der fehlgeschlagenen Eingabe.
- **The folder name is empty**: Name oder Ausdruck enthält kein verwendbares Segment.
- **The access code is shorter than 8 characters** wird vor dem Senden der Anfrage geprüft. Verlängern Sie den Zugangscode.
- Bei `401` erscheint **dosya.dev did not accept the API key**. Ersetzen Sie ungültige, abgelaufene oder widerrufene Zugangsdaten.
- `403` kann auf einen fehlenden Umfang, eine fehlende Mitgliedsberechtigung, eine Workspace-Bindung oder einen unzulässigen Ordneranker hinweisen. Folgen Sie der konkreten Meldung, statt alle Beschränkungen zu erweitern.
- `404` kann auf eine falsche ID, eine Löschung, einen Eintrag im Papierkorb oder fehlende Sichtbarkeit hinweisen.
- `413`: Die Tarif-, Workspace- oder API-Schlüsselgrenze pro Datei ist überschritten. Bei Speichergrenzen wenden Sie sich an den Inhaber für die Abrechnung oder an den Workspace-Admin für dessen eigene Grenze.

## Weitere Anleitungen

- [n8n verbinden](/integrations/n8n-connect)
- [Webhook-Ereignisse wählen](/developers/webhook-events)
- [Dateien hochladen](/uploading/files-and-folders)

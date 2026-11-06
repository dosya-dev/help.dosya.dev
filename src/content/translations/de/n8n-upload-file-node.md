---
{
  "articleId": "hc-n8n-upload-file-node",
  "locale": "de",
  "revision": 1,
  "title": "Eine Datei aus einem n8n-Dateiablauf hochladen",
  "summary": "Richten Sie den Datei-Upload mit Binäreingabe, Vollzugriff und Workspace ein. Prüfen Sie ausgegebene Metadaten, Multipart-Übertragungen, Wiederholungen und Versionen.",
  "category": "integrations",
  "articleSlug": "n8n-upload-file-node",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft. Kein Produktionskonto genutzt und keinen nativen Client installiert. Produktangaben anhand von apps/n8n/package.json, apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/nodes/Dosya/methods.ts, apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/finalize-session.ts, apps/api/src/lib/access/rest-scope.ts, apps/n8n/test/actions.test.mts, apps/n8n/test/transport.test.mts, apps/n8n/test/package.test.mts geprüft. Externes Verfahren mit https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httpRequest/, https://docs.n8n.io/integrations/community-nodes/installation/gui-install/ und https://docs.n8n.io/code/expressions/ abgeglichen. Helle/dunkle Diagramme zeigen dokumentierte Kontrollen und Ergebnisse, keine aufgenommenen Oberflächen.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n Datei in Cloud-Speicher hochladen",
    "Input Data Field Name",
    "n8n Binärdaten",
    "n8n Multipart-Upload",
    "No workspace selected"
  ],
  "sourceRevision": 6,
  "sourceHash": "8f74960593fb848ec08c600341491f0e5ae43a27bac4a59ab8a0d346eb8f8050"
}
---
Der n8n-Node **dosya.dev** lädt eine Binärdatei aus einem vorherigen Schritt in den gewählten dosya-Workspace hoch. Wählen Sie **Resource → File** und **Operation → Upload**. Eine URL in einem JSON-Feld ist nicht die erwartete Binäreingabe.

## Node und Zugangsdaten einrichten

In einer selbst gehosteten n8n-Instanz öffnen Inhaber oder Admins **Settings → Community Nodes → Install**, geben **n8n-nodes-dosya** ein, prüfen den Hinweis zu Community-Code und wählen **Install**. Community-Pakete müssen erlaubt sein. Aktuell ist Version **0.1.1** mit Node.js **20.15 oder neuer** erforderlich. Fehlt der Node, prüfen Sie Installation und Admin-Richtlinie, statt ein Zielfeld in einem anderen Node zu suchen.

Erstellen Sie **dosya.dev API**-Zugangsdaten. Das einzige Geheimnisfeld ist **API Key**. Legen Sie in dosya unter **Profil → API-Schlüssel** einen API-Schlüssel mit **Vollzugriff**, **REST-API** und ohne Ordneranker an. Binden Sie ihn bei Bedarf an den Workspace des Dateiablaufs. Nutzen Sie das vollständige Geheimnis, nicht das Präfix. Der Test lehnt nur lesenden Zugriff mit **This key is read-only. Uploads, folders and share links need a key with Full access scope.** ab. Ein API-Schlüssel mit reinem Upload-Zugriff reicht für die Konto- und Listenoperationen dieses Nodes nicht aus.

Die Workspace-Rolle des Schlüsselinhabers muss Uploads erlauben. Das Ziel muss innerhalb seiner Ordnerbeschränkung liegen. Vollzugriff ist ein Zugangsdatenumfang, keine Admin-Rolle. Gültigkeit, Adress-/Zeitregeln, Speicher, Dateitypen und ausdrückliche Größen-/Transfergrenzen gelten weiter. Der Node umgeht sie nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-light-href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-dark-href="/screenshots/n8n-upload-file-node-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-upload-file-node-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" alt="n8n-Binärupload: HTTP Request liefert data, dosya-Dateiupload schreibt in einen Ordner und gibt ID, Größe und Version aus." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Der Name des Binärfelds stammt aus dem Tab Binary des vorherigen Nodes. Er ist vom hochgeladenen File Name getrennt. <a class="workflow-map-full" href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-light-href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-dark-href="/screenshots/n8n-upload-file-node-process-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: einen Dateiablauf für kleine Dateien erstellen

1. Fügen Sie manuellen Auslöser und **HTTP Request** hinzu. Nutzen Sie **GET** für eine direkte HTTPS-URL einer eigenen kleinen Testdatei. Setzen Sie unter **Options → Response** **Response Format → File** und **Put Output in Field → data**. Führen Sie den Node aus. Prüfen Sie im Tab **Binary**, dass `data` richtige Bytes, Namen und Typ enthält. Keine Geheimnisse in der Test-URL.
2. Verbinden Sie **dosya.dev** mit gespeicherten **dosya.dev API**-Zugangsdaten. Wählen Sie **Resource → File** und **Operation → Upload**.
3. Setzen Sie **Workspace** per **From List** oder **By ID** (`ws_…`). Wählen Sie **Folder**. Leer oder **Workspace Root** bedeutet Stammordner. Ordner-IDs beginnen mit `fld_`. Beschränkte Mitglieder wählen einen erlaubten Schreibordner, statt Stammordnerzugriff vorauszusetzen.
4. Setzen Sie **Input Data Field Name** auf `data`. Nutzt der Vorgänger `attachment_0` oder einen anderen Namen, übernehmen Sie genau diese Binary-Eigenschaft. Gemeint ist der Feldname, nicht Dateiname oder JSON-Ausdruck für eine URL.
5. Setzen Sie **File Name** auf einen eindeutigen Testnamen mit Endung, etwa `n8n-proof-20261014.txt`. Leer behält den Originalnamen, ohne Originalnamen gilt `file`. Fehlt einer Vorgabe die Endung, wird die vorhandene Binär-Endung angehängt.
6. Führen Sie den dosya-Node einmal aus. Vergleichen Sie `id`, `name`, `size`, `workspace_id` und `folder_id` mit dem Ziel vor Aktivierung zeit-/ereignisgesteuerter Durchläufe.

Setzen Sie **File Name** für wechselnde Namen auf einen Ausdruck wie `{{ $json.outputName }}`, wenn das eingehende JSON `outputName` enthält. Für die Workspace- und Ordnerauswahl können Sie IDs aus vorherigen Nodes mit **By ID** übernehmen. Parameter werden je Eingabeelement aufgelöst. Ein leerer Ausdruck wählt kein Ziel. **Resource** und **Operation** sind fest wählbar und unterstützen keine Datenausdrücke.

## Ergebnis prüfen

Öffnen Sie dosya **Dateien** im gewählten Workspace und Ordner. Prüfen Sie Testname, Größe und Inhalt. Die Ausgabe enthält JSON-Metadaten, keine Dateibytes oder öffentliche Freigabe-URL. Dazu gehören `id`, `name`, `size`, `mime_type`, `version`, `is_new_version`, `workspace_id`, `folder_id`, `created_at`, `hash_verified`, `deduplicated` und `upload_method`. Bei einem Upload in den Stammordner ist `folder_id: null`.

Ein neuer Name erstellt eine Datei. Derselbe sichtbare Name im selben Ordner erstellt eine neue Version. `is_new_version` gibt an, ob die Version über 1 liegt. Mit einem anderen Testnamen vermeiden Sie, vorhandene aktuelle Inhalte zu ersetzen. Ein Upload erstellt keinen Freigabelink für Empfänger. Nutzen Sie **Share Link → Create** nur, wenn Sie die Datei tatsächlich freigeben möchten.

## Größe, Zeitgrenzen und wiederholte Durchläufe

Bis **52.428.800 Bytes (50 MiB)** wird eine Anfrage genutzt. Größere Binärdateien nutzen eine Multipart-Sitzung mit aufeinanderfolgenden Teilen nach der dosya-Größenvorgabe. Gespeicherte n8n-Binärdaten werden gestreamt; eingebettetes Base64 liegt bereits im Arbeitsspeicher. Damit entfällt die Einzelanfragegrenze, nicht Tarif-, Workspace-/Schlüsselgrenzen oder Hostkapazität.

Upload-, Teil- und Abschlussanfragen erlauben je **10 Minuten**. Normale API-Anfragen haben **60 Sekunden** Zeit. Sichere vorübergehende Fehler werden höchstens **3-mal** versucht. Anfragelimit-Wartezeiten über **30 Sekunden** werden gemeldet, statt den Node unbegrenzt zu blockieren. Nutzen Sie dafür einen Wait-Node oder eine bewusste Wiederholungsregel.

Der Einzelupload leitet den Idempotenzschlüssel aus Durchlauf, Node, Element, Ziel, Dateiname und Inhalt ab. Bei Wiederholung desselben Uploads kann das gespeicherte Ergebnis mit `deduplicated: true` zurückgegeben werden. Ein neuer Durchlauf hat eine andere Kennung; derselbe Name kann eine neue Version erstellen. Multipart-Teile lassen sich sicher wiederholen. Initialisierungs- und Abschlussanfragen werden nach einem ungewissen Ergebnis nicht automatisch erneut gesendet. Bei einem Fehler versucht der Node, die offene Multipart-Sitzung abzubrechen. Prüfen Sie dosya nach einer Zeitüberschreitung, bevor Sie es erneut versuchen. Eine Zeitüberschreitung beweist nicht, dass keine Datei gespeichert wurde.

## Fehlerhaftes Feld oder Antwort korrigieren

| Fehler | Maßnahme |
| --- | --- |
| **No workspace selected** | Wählen Sie einen Workspace oder korrigieren Sie die ID-Zuordnung. **Workspace IDs start with ws_** weist auf eine ungültige manuelle ID hin. |
| Binäreingabe fehlt | Führen Sie den Vorgänger-Node aus und prüfen Sie **Binary**. Übernehmen Sie den Eigenschaftsnamen in **Input Data Field Name**. Reine JSON-Eingaben lassen sich nicht hochladen. |
| **dosya.dev did not accept the API key** | Ersetzen Sie falsch eingegebene, abgelaufene oder widerrufene Zugangsdaten. |
| 403 mit **anchored at a folder** | Erlauben Sie die REST-API und verwenden Sie keinen Ordneranker. Ordneranker funktionieren nur über WebDAV/S3. |
| Anderes 403 oder unsichtbares Ziel | Prüfen Sie Workspace-Bindung, Mitgliedsrolle und Ordnerzugriff. Ein anderer **File Name** setzt keine abgelaufene Berechtigung zurück. |
| 413 | Prüfen Sie die geltende Tarif-, Workspace- oder API-Schlüsselgrenze pro Datei. Multipart umgeht diese Grenze nicht. |
| Speichergrenze | Geben Sie Speicher frei oder bitten Sie den Workspace-Admin um eine Erhöhung. Nicht jede Workspace-Grenze erfordert ein Tarif-Upgrade. |
| **dosya.dev did not open a multi-part upload** | Prüfen Sie den Dienststatus und versuchen Sie es erneut. Wenn der Fehler fortbesteht, senden Sie dem Support die Durchlaufbelege. |
| 429 | Beachten Sie die Wartezeit, senken Sie die Parallelität oder fügen Sie zwischen Upload-Paketen einen Wait-Node ein. |

## Erwartetes Ergebnis

Jede erfolgreich verarbeitete Eingabe liefert Metadaten zum Ziel, die Sie mit den ursprünglichen Binärdaten abgleichen können. Wenn Sie die n8n-Zugangsdaten trennen oder den API-Schlüssel widerrufen, endet die künftige API-Nutzung. Gespeicherte Dateien und Versionen aus früheren Durchläufen bleiben in dosya erhalten.

## Weitere Anleitungen

- [dosya mit n8n verbinden](/integrations/n8n-connect)
- [n8n-Dateiablauf erstellen](/integrations/n8n-workflow)

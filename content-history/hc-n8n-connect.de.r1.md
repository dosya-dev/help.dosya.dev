---
{
  "articleId": "hc-n8n-connect",
  "locale": "de",
  "revision": 1,
  "title": "dosya mit n8n verbinden",
  "summary": "Installieren Sie den dosya-Community-Node und verbinden Sie eigene REST-Zugangsdaten. Prüfen Sie den Workspace-Zugriff vor Aktivierung der Datei-Automation.",
  "category": "integrations",
  "articleSlug": "n8n-connect",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/n8n/package.json, apps/n8n/README.md, apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/methods.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/package.test.mts, apps/n8n/test/actions.test.mts, apps/n8n/test/transport.test.mts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/pages/api/me/api-keys/index.ts, apps/api/src/pages/api/me/api-keys/[id].ts quellengeprüft. Paketverträge, simulierte Anfragen und API-Schlüssel-Cache-Invalidierung lokal geprüft. Öffentliche Paketverfügbarkeit, eine produktive n8n-Instanz und die Live-dosya-API wurden nicht abgefragt.",
  "related": [
    "hc-api-key-scopes",
    "hc-zapier-connect"
  ],
  "keywords": [
    "n8n dosya",
    "n8n Zugangsdaten",
    "n8n-Node",
    "Datei hochladen"
  ],
  "sourceRevision": 6,
  "sourceHash": "e85eed11a23be8f11e4d33ba869d3aedd69500b1683553398ea6da17a44137bf"
}
---
Das Community-Paket `n8n-nodes-dosya` verbindet n8n über die REST-API mit dosya. Es kann Dateien hochladen, herunterladen und auflisten, Ordner erstellen oder wiederverwenden sowie Freigabelinks für Dateien und Ordner erstellen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" alt="n8n-Verbindung: Community-Node installieren, dosya-REST-Zugangsdaten erstellen, prüfen und einen begrenzten Workspace-Test ausführen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Installieren Sie das Community-Paket in n8n, speichern Sie eigene dosya-Zugangsdaten und prüfen Sie die genaue Workspace-Grenze mit einer harmlosen Operation. <a class="workflow-map-full" href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Voraussetzungen und Grenzen

- Das Repository-Paket ist `n8n-nodes-dosya`, Version **0.1.1**. Ziel ist n8n **2.42** mit Node.js **22**. Ob Community-Nodes installierbar sind, hängt weiter von Ihrer n8n-Bereitstellungsrichtlinie ab.
- Nutzen Sie einen dosya-API-Schlüssel, niemals das Kontopasswort. Alle fünf aktuellen Operationen erfordern **Vollzugriff**, das Protokoll **REST-API** und keinen Eintrag unter **Ordnerzugriff**. Workspace-Bindung ist möglich.
- Mitgliedschaft und Workspace-Rolle des Schlüsselinhabers gelten weiter. Vollzugriff umgeht keine verbotene Mitgliedsaktion.
- Aktuell: **File: Upload**, **File: Download**, **File: Get Many**, **Folder: Create** und **Share Link: Create**. Diese Version hat keine dosya-Auslöser-, Lösch-, Verschiebe-, Umbenennungs-, Synchronisierungs- oder Dateianfrageoperation.
- Die Vorgaben für den Free-Tarif: **5 GB** Speicher, **100 GB** täglicher Egress, höchstens **5 aktive Freigabelinks** und **7 Tage** Gültigkeit. Workspace- und Dateigrenzen können strenger sein.

## Schritte

1. Öffnen Sie in einer selbst gehosteten n8n-Instanz mit erlaubten Community-Paketen **Settings → Community Nodes → Install**.
2. Geben Sie `n8n-nodes-dosya` ein und bestätigen Sie die Installation. Danach sollten **dosya.dev** in der Node-Auswahl und **dosya.dev API** in der Zugangsdaten-Auswahl erscheinen.
3. Öffnen Sie in dosya **Profil → API-Schlüssel → API-Schlüssel erstellen**. Benennen Sie nach der n8n-Instanz, wählen Sie **Vollzugriff**, begrenzen Sie **Protokolle** auf **REST-API** und bei Bedarf auf einen Workspace.
4. Erstellen und kopieren Sie das einmalige Geheimnis. Kein Ordneranker: Die API lehnt ihn außerhalb WebDAV und S3 ab.
5. Erstellen Sie in n8n **dosya.dev API**-Zugangsdaten und fügen Sie das Token unter **API Key** ein. Beim Speichern wird der Zugang mit `GET https://api.dosya.dev/api/me` getestet.
6. Fügen Sie einem vorübergehenden Dateiablauf **dosya.dev** hinzu. Wählen Sie gespeicherte Zugangsdaten, **File** unter **Resource** und **Get Many** unter **Operation**.
7. Wählen Sie unter **Workspace** → **From List** den Zielnamen. Wählen Sie **Workspace Root** unter **Folder**. Lassen Sie **Return All** aus und setzen Sie **Limit** klein, etwa `1`.
8. Führen Sie den Node aus. Vergleichen Sie `workspace_id`, `folder_id`, `id`, `name` und `type` mit dem erwarteten harmlosen Element, bevor Sie Schreiboperationen hinzufügen.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="dosya-Zapier-Einrichtung im Vergleich zur separaten n8n-Community-Node-Installation und deren Zugangsdaten." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Diese dosya-Integrationsseite gehört zu Zapier. n8n wird über Community Nodes installiert und nutzt die oben beschriebenen **dosya.dev API**-Zugangsdaten. <a href="/screenshots/zapier-setup-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Zugangsdaten-Test besteht. Der Test mit **Get Many** liefert höchstens die gewählte Zahl an Dateien aus dem gewählten Stammordner. Der Node erhält nur Ressourcen, auf die der Schlüsselinhaber aufgrund seiner Workspace-Bindung und Rolle zugreifen darf.

Ressourcen-Auswahlfelder bieten **From List** und **By ID**. Workspace-IDs beginnen mit `ws_`, Ordner-IDs mit `fld_`, Datei-IDs mit `file_`. Ordner zeigen Pfade wie `Clients / Acme / Final`. Ohne Suchtext erscheinen neueste Stammordnerdateien. Mit Text wird der ganze gewählte Workspace in Seiten zu **50** durchsucht.

## Eine gescheiterte Verbindung prüfen

- **dosya.dev did not accept the API key** kann unvollständiges, abgelaufenes oder widerrufenes Token bedeuten. Ersetzen Sie die n8n-Zugangsdaten durch ein gültiges einmaliges Geheimnis.
- **This key is read-only. Uploads, folders and share links need a key with Full access scope.** erscheint beim Test nur lesender Zugangsdaten, obwohl `GET /api/me` die Anmeldung bestätigt.
- `403` mit **api surface** bedeutet fehlendes REST. Erstellen Sie API-Zugangsdaten mit **REST-API**.
- `403` mit **anchored at a folder** verlangt Ersatz ohne Ordneranker. Wählen Sie den Ordner stattdessen im Node als Ziel.
- **No workspace selected** ist n8n-Eingabevalidierung. Wählen Sie den Workspace oder seine `ws_…`-ID.
- Fehlt ein Workspace, können andere Bindung oder fehlende Mitgliedschaft die Ursache sein. Ein erfolgreicher Zugangsdaten-Test garantiert nicht alle Workspaces.
- Der Client wiederholt `429` höchstens **3 Versuche** bei `Retry-After` bis **30 Sekunden**. Längeres Warten wird dem Durchlauf gemeldet, statt unbemerkt zu blockieren.

Entfernen des n8n-Community-Pakets widerruft den dosya-API-Schlüssel nicht. Widerruf ist endgültig, doch erfolgreich zwischengespeicherte Prüfungen können bis zu **5 Minuten** weiter gelten. Erfassen Sie vor Rotation betroffene Dateiabläufe. Testen Sie nach dieser Frist erneut.

## Weitere Anleitungen

- [API-Schlüsselberechtigung wählen](/developers/api-key-scopes)
- [Zapier verbinden](/integrations/zapier)

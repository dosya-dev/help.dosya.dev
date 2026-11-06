---
{
  "articleId": "hc-mcp-connect",
  "locale": "de",
  "revision": 1,
  "title": "Einen MCP-Client mit dosya verbinden",
  "summary": "Verbinden Sie einen MCP-Client per OAuth mit einem dosya-Workspace und prüfen Sie seine Leseaktionen, Berechtigungen, Limits, Tokenlaufzeiten und die Möglichkeit, die Verbindung zu trennen.",
  "category": "developers",
  "articleSlug": "mcp-connect",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Am 2026-10-14 quellengeprüft. Kein Produktionskonto verwendet und keinen nativen Client installiert. Produktaussagen anhand von src/pages/integration/mcp.astro; apps/mcp/src/index.ts; apps/mcp/src/server.ts; apps/mcp/src/tools/index.ts; apps/mcp/src/tools/simple-tools.ts; apps/mcp/src/tools/list-folder.ts; apps/mcp/src/tools/paging.ts; apps/mcp/src/tools/listing-tools.unit.test.ts; apps/mcp/src/tools/read-file.ts; apps/mcp/src/tools/result.ts; apps/mcp/src/cache.ts; apps/api/src/mcp-gateway.ts; apps/api/src/mcp-principal.ts; apps/api/src/lib/oauth/server.ts; apps/api/src/lib/oauth/consent.ts; apps/api/src/lib/oauth/token-cache.ts; apps/api/src/lib/oauth/connections.ts; apps/api/src/lib/plans.ts; apps/web/src/pages/connect/ai.tsx; apps/web/src/pages/profile/ai-apps.tsx; apps/mcp/src/tools/research.ts; apps/mcp/src/tools/index.unit.test.ts; apps/mcp/src/cache.unit.test.ts; apps/api/src/mcp-principal.unit.test.ts; apps/api/src/mcp-gateway.meter.unit.test.ts; apps/api/src/lib/oauth/token-cache.unit.test.ts; apps/api/src/lib/download-ttl.ts geprüft. Externes Clientverfahren anhand von https://modelcontextprotocol.io/specification/2025-06-18/basic/authorization und https://modelcontextprotocol.io/specification/2025-06-18/basic/transports geprüft. Helle und dunkle Prozessdiagramme zeigen dokumentierte Bedienelemente und Ergebnisse, keine aufgenommenen Oberflächen.",
  "related": [
    "hc-ai-app-permissions",
    "hc-mcp-test-read-only-operation"
  ],
  "keywords": [
    "MCP-Client mit Cloud-Speicher verbinden",
    "Streamable-HTTP-Verbindung",
    "dosya MCP OAuth",
    "list_workspaces prüfen",
    "Verbundene KI-Apps",
    "MCP nur lesende Werkzeuge"
  ],
  "sourceRevision": 6,
  "sourceHash": "f4edf31f543bc93888f9799022b7c12a67f58ba7963b3075f2d8729561433ae4"
}
---
Verbinden Sie den entfernten **Model Context Protocol (MCP)**-Client Ihrer KI-App mit **https://mcp.dosya.dev/mcp**. dosya nutzt **Streamable HTTP mit OAuth-Autorisierung**. Die Verbindung nutzt keinen API-Schlüssel. Der Konnektor kann erlaubte Dateien finden und lesen sowie Download-Links liefern. Hochladen, Ändern, Freigeben und Löschen sind nicht möglich.

## Clientunterstützung und Zugriff prüfen

Ihr Client muss Streamable HTTP über HTTPS, OAuth-Erkennung, Autorisierungscode mit PKCE und dynamische Clientregistrierung unterstützen. Nur lokale Befehle/stdio-Server oder feste API-Schlüssel-Header reichen nicht aus. Client-Tarif und Admins können entfernte Konnektoren begrenzen. Prüfen Sie die aktuellen offiziellen Anleitungen Ihrer App. dosya erkennt Claude- und ChatGPT-Callback-Domains. Das bestätigt weder jede Clientversion noch die Identität eines Clients allein anhand seines selbst gewählten Namens.

Verwenden Sie ein dosya-Konto mit Mitgliedschaft im gewünschten Workspace. Ende-zu-Ende-verschlüsselte **Bereiche** und **Vault** werden nicht verbunden. Jede Freigabe ist an einen Workspace gebunden. Bei jedem Werkzeugaufruf gelten weiterhin Mitgliedschaft, Ordnerbeschränkung, verborgene oder gesperrte Inhalte und Rolle. Eine KI-Verbindung kann keine Datei zeigen, die Ihr Konto nicht lesen darf.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-connect-process-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-connect-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-connect-process-2026-10-14.webp" alt="dosya-MCP-OAuth: entfernten HTTPS-Server eintragen, Callback prüfen, einen Workspace freigeben und list_workspaces ohne Dateilesung testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>OAuth legt den Workspace bei Zustimmung fest. list_workspaces prüft die Freigabe ohne API-Schlüssel und ohne Dateiänderung. <a class="workflow-map-full" href="/screenshots/mcp-connect-process-2026-10-14.webp" data-light-href="/screenshots/mcp-connect-process-2026-10-14.webp" data-dark-href="/screenshots/mcp-connect-process-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: entfernten Server autorisieren

1. Geben Sie der Verbindung in der Server-/Konnektoreinrichtung des Clients einen erkennbaren Namen. Tragen Sie die vollständige URL `https://mcp.dosya.dev/mcp` ein. Wählen Sie, falls angeboten, HTTP/Streamable HTTP. Richten Sie keinen Shellbefehl ein und ersetzen Sie `/mcp` nicht durch `/sse`.
2. Starten Sie Verbinden/Autorisieren im Client. Er erkennt die geschützte Ressource beim MCP-Host und den Autorisierungsserver unter `https://api.dosya.dev`. Registrierung, Tokenaustausch und Erneuerung übernimmt der Client. Fügen Sie weder `dos_…`-API-Schlüssel noch Mobile-Token oder Ihr Kontopasswort in ein Bearer-Header-Feld ein.
3. Prüfen Sie auf der Browser-Zustimmungsseite von dosya Konto und Callback-Ziel. Bekannte gehostete Clients zeigen **Verifiziert: …**, lokale oder unbekannte Ziele **Nicht verifiziert · sendet an …**. Lokale Loopback-Clients sind nicht automatisch verifiziert. Stimmen Sie nur zu, wenn Sie die App gerade selbst gestartet haben. Der registrierte Name ist eine Eigenangabe.
4. Wählen Sie unter **Für die App lesbarer Workspace** das gewünschte Ziel. **Dateien und Ordner lesen** (`files.read`) ist Pflicht. **Tarif und Speichernutzung ansehen** (`account.read`) ist bei Anfrage optional. Lassen Sie es abgewählt, wenn der Client keine Kontonutzung braucht. Ausgeschlossen sind Ändern, Freigeben, Löschen sowie andere Workspaces und Vault.
5. Wählen Sie **Zulassen**, bei bekannten Clients **Claude/ChatGPT zulassen**. Kehren Sie zum Ausgangsclient zurück und lassen Sie ihn abschließen. **Ablehnen** verwirft die Freigabe. Zustimmungstransaktionen enden nach **10 Minuten**. Starten Sie eine alte Anfrage im Client neu.

Dies sind Verbindungswerte, kein allgemeingültiges JSON-Schema für jeden Client:

```text
Server URL: https://mcp.dosya.dev/mcp
Transport: Streamable HTTP
Authorization: OAuth through the browser
Required scope: files.read
Optional scope: account.read
Workspace: selected on the Dosya consent page
```

## Ergebnis mit einem Leseaufruf prüfen

Lassen Sie den Client **list_workspaces** mit dem leeren Argumentobjekt `{}` aufrufen. Die Antwort muss Workspace-ID und Namen enthalten. `structuredContent.workspaces` darf nur den autorisierten Workspace nennen. Damit prüfen Sie die Verbindung, ohne Dateiinhalte auszulesen. Ist der Workspace falsch, trennen und autorisieren Sie erneut. Eine andere Workspace-ID als Argument erweitert die Freigabe nicht.

Rufen Sie danach bei Bedarf **list_folder** mit `{"page":1,"per_page":5}` auf. Ohne Ordner beginnt die Liste am zugänglichen Stammordner, bei beschränkter Mitgliedschaft am erlaubten Anker. Vergleichen Sie die Namen mit der Dateiansicht von dosya. Standard sind **25 Einträge**, erlaubt sind **1–100** je Seite. Lassen Sie das Modell keine vertraulichen Inhalte lesen, nur um die Anmeldung zu prüfen.

## Welche Daten der Client erhalten kann

| Werkzeug | Ergebnis oder Fähigkeit |
| --- | --- |
| `list_workspaces` | Kennungen und Namen autorisierter Workspaces. |
| `list_folder`, `search_files` | Erlaubte Ordner- und Dateieinträge mit Seiten. Suche nach Name/Anfrage, kein uneingeschränktes Durchsuchen aller Konten. |
| `get_file_info` | Name, Bytegröße, Typ, aktuelle Version, Ordner/Workspace und Web-URL ohne Inhaltslesung. |
| `read_file` | Text oder Bildbeschreibung mit Quellen-/Versionsdaten und bei Kürzung einer Seitenmarke. |
| `get_download_link` | URL für **300 Sekunden** samt `expires_in_seconds` zum Originaldownload. Alle mit dieser URL können sie bis Fristende nutzen. |
| `get_account_info` | Kontotarif und Speichernutzung, nur mit optionalem account.read. |
| `search`, `fetch` | Recherchekompatible Namenssuche und Dokumenttext mit Quellenlinks. |

Es gibt **9 Werkzeuge**, keines zum Schreiben, Hochladen oder Löschen. Download-Link-Ausgabe und Textkonvertierung erzeugen trotzdem Zugriffs-/Nutzungsaktivität. Gespeicherte Dateien bleiben unverändert. Freigegebener lesbarer Inhalt kann gemäß den Einstellungen der KI-App in deren Chat oder Verlauf gelangen. Späteres Trennen holt empfangene Bytes oder Gesprächsprotokolle nicht zurück. Halten Sie signierte Download-URLs aus öffentlichen Chats und Protokollen heraus.

## Limits, Laufzeiten und erneute Autorisierung

Free erlaubt **100 Dateilesungen** und **25 Bildkonvertierungen pro Verbindung und UTC-Tag**. Bezahlte Tarife haben keine tägliche MCP-Zählgrenze für Lesen/Bilder. Anfragefrequenz, ausgehende Download-Daten und andere API-Tariflimits gelten weiter. Listen und Dateimetadaten führen keine Textlesung aus. Jeder angeforderte Textausschnitt kann als Lesung zählen, auch aus dem Cache. Die Zähler beginnen um **00:00 UTC** neu. Warten Sie bis zum in der Limitantwort genannten Neustart, statt wiederholt anzufragen.

Der Standardtextausschnitt umfasst **100.000 Zeichen**. Konvertierung nimmt normalerweise Quellen bis **26.214.400 Bytes (25 MiB)** an und hat **45 Sekunden** Zeit. Bereitstellungseinstellungen können die Grenzen ändern. Bei zu großen oder nicht unterstützten Typen bleibt get_download_link möglich, sofern erlaubt. `read_file` liefert `truncated`, `cursor`, `offset`, `total_chars`, `file_version` und Quellenangaben. Setzen Sie mit der gelieferten Seitenmarke fort. Beginnen Sie ohne Marke neu, wenn sich die Dateiversion ändert. Ausschnitte verschiedener Versionen lassen sich nicht mischen.

OAuth-Zugriffstoken gelten **1 Stunde**. Der Client erneuert sie. Nach **30 Tagen ohne Nutzung**, spätestens nach insgesamt **180 Tagen**, muss erneut autorisiert werden. Es gibt keine dauerhafte MCP-Sitzung als Ersatz für die OAuth-Freigabe. Aufrufe prüfen Kontosperre, Kontolöschung und Tarifänderungen. Der Verlust der Workspace-Mitgliedschaft sperrt weitere Zugriffe.

## Autorisierungs- und Werkzeugfehler beheben

| Meldung oder Zustand | Nächster Schritt |
| --- | --- |
| Browserzustimmung öffnet nicht | Entferntes HTTP/OAuth/DCR und Netzzugriff auf MCP- und API-Host prüfen. Ein API-Schlüssel ist kein Ersatz. |
| **Sie haben keinen Workspace, den diese App lesen kann. Ende-zu-Ende-verschlüsselte Bereiche lassen sich nicht verbinden.** | Erlaubten gewöhnlichen Workspace mit Mitgliedschaft nutzen, keinen verschlüsselten Bereich. |
| **This connection is not authenticated. Sign in to dosya again to reconnect.** | Gültigkeit/Widerruf prüfen, dann im Client neu autorisieren. |
| **dosya could not be reached just now. This is temporary: try again in a moment. Do not reconnect.** | Warten und wiederholen. Infrastrukturausfall bedeutet keinen Widerruf. |
| account.read fehlt | Für get_account_info die optionale Berechtigung bei erneuter Autorisierung gewähren. Andere Dateiwerkzeuge nutzen files.read. |
| **Not visible to this connection.** | Workspace, Ordnerbeschränkung, Rolle und Dateizustand in dosya prüfen. Keine fremde Konto-ID versuchen. |
| **dosya is rate limiting this connection right now. Wait a minute, then try again.** | Parallelität senken und mindestens die genannte Minute warten. |
| Konvertierung, Typ oder Größe verweigert | Bei Bedarf Originaldownload nutzen oder kleineres unterstütztes Dokument wählen. |
| Fortsetzungsmarke ungültig oder alt | read_file ohne alte Marke mit aktueller Dateiversion neu beginnen. |

## Verbindung trennen und Workspace wechseln

Öffnen Sie in dosya **Einstellungen → Verbundene KI-Apps**. Ordnen Sie die genaue Client-/Workspace-Zeile zu und wählen Sie **Verbindung trennen**. Entfernen Sie auch den Konnektor im KI-Client, wenn er dort nicht mehr angeboten werden soll. Widerruf sperrt neue Autorisierungsprüfungen. Ein bereits validiertes Token kann wegen des Caches noch bis zu **60 Sekunden** funktionieren. Bereits geladene Bytes, gelesener Text und ausgegebene Download-URLs werden nicht gelöscht.

Um den Workspace zu wechseln, widerrufen Sie die alte Freigabe und verbinden mit neuer Auswahl erneut. Zustimmen, Ablehnen und Trennen der KI-App ändern gespeicherte Dateien nicht.

## Erwartetes Ergebnis

Der Client erkennt die nur lesenden Werkzeuge von dosya. list_workspaces nennt die gewünschte Freigabe, erlaubte Listen stimmen mit der Web-App überein. Unter Verbundene KI-Apps können Sie genau diese Verbindung prüfen und widerrufen, ohne API-Schlüssel zu verwalten.

## Weitere Anleitungen

- [KI-App-Berechtigungen prüfen](/integrations/ai-app-permissions)
- [Eine nur lesende MCP-Aktion testen](/developers/mcp-test-read-only-operation)

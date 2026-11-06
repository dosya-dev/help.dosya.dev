---
{
  "articleId": "hc-mcp-troubleshoot",
  "locale": "de",
  "revision": 1,
  "title": "Fehler bei einer dosya-MCP-Verbindung beheben",
  "summary": "Unterscheiden Sie MCP-Transport, OAuth, Zugriffsumfang, Workspace-Sichtbarkeit, Anfragelimit und Dateikonvertierung. Prüfen Sie danach mit einem nur lesenden Werkzeugaufruf.",
  "category": "troubleshooting",
  "articleSlug": "mcp",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/mcp/src/index.ts, apps/mcp/src/server.ts, apps/mcp/src/tools/result.ts, apps/mcp/src/tools/read-file.ts, apps/mcp/src/tools/list-folder.ts, apps/api/src/mcp-gateway.ts, apps/api/src/mcp-principal.ts, apps/api/src/lib/oauth/consent.ts, apps/api/src/lib/oauth/token-cache.ts, apps/api/src/lib/oauth/connections.ts, apps/web/src/pages/connect/ai.tsx, apps/web/src/pages/profile/ai-apps.tsx quellengeprüft. Keinen externen MCP-Client verbunden. Nur lokale Repository-Belege, keine Produktionsanfrage.",
  "related": [
    "hc-mcp-connect",
    "hc-ai-app-disconnect",
    "hc-contact-support"
  ],
  "keywords": [
    "dosya-MCP-Fehler",
    "MCP-OAuth nicht autorisiert",
    "MCP-Werkzeuge fehlen",
    "MCP-Datei unsichtbar"
  ],
  "sourceRevision": 6,
  "sourceHash": "2f97b34c68469e20eb4172c5b31f7cbe2725319af10c5776a542566d17749fba"
}
---
Beginnen Sie mit der genauen Fehlermeldung und der ersten fehlerhaften Stufe. Wird der Server nicht erkannt, liegt ein Transportfehler vor. Sind Werkzeuge sichtbar, aber nicht aufrufbar, prüfen Sie Autorisierung, Umfang, Workspace, Sichtbarkeit, Nutzung oder Konvertierung. Ständige Neuverbindungen können nützlichen Zustand verwerfen und beheben keine vorübergehenden Dienstfehler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mcp-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mcp-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mcp-workflow-map-2026-10-14.webp" alt="MCP-Fehlerbehebung: Servererkennung, OAuth, Werkzeugliste, Workspace-Sichtbarkeit und ein list_workspaces-Test." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie mit harmlosem list_workspaces, ob die Freigabe funktioniert oder nur eine Datei abgelehnt wird. Lassen Sie den Client erst danach Inhalte lesen. <a class="workflow-map-full" href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mcp-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mcp-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

Server-URL: `https://mcp.dosya.dev/mcp`, per entferntem HTTPS-Transport **Streamable HTTP** und Browser-OAuth. Richten Sie weder `/sse`, lokalen stdio-Befehl, `dos_…`-API-Schlüssel, Mobile-Token noch dosya-Passwort ein.

Der Client muss OAuth-Erkennung, Autorisierungscode mit PKCE, dynamische Client-Registrierung und den entfernten Transport unterstützen. Nimmt der Modus nur einen lokalen Befehl oder festen Bearer-Header an, kann er dosya nicht autorisieren. Prüfen Sie, ob Client-Tarif oder Organisationsadmin entfernte Konnektoren erlauben.

Prüfen Sie im Zustimmungsfenster Konto, Callback-Ziel und **Für die App lesbarer Workspace**. **Dateien und Ordner lesen** (`files.read`) ist nötig. **Tarif und Speichernutzung ansehen** (`account.read`) ist optional und nur für `get_account_info` erforderlich. Die Zustimmungstransaktion ist 10 Minuten gültig. Starten Sie nach länger offener Seite erneut vom Client.

## Reparatur anhand der Meldung wählen

| Meldung oder Symptom | Bedeutung und nächster Schritt |
| --- | --- |
| Zustimmungsseite öffnet nicht | Server-URL, HTTP-/OAuth-Unterstützung und Netzzugriff auf `mcp.dosya.dev` sowie `api.dosya.dev` prüfen. Ein API-Schlüssel ersetzt keinen Transport. |
| **Sie haben keinen Workspace, den diese App lesen kann. Ende-zu-Ende-verschlüsselte Bereiche lassen sich nicht verbinden.** | Gewöhnlichen lesbaren Workspace wählen oder ihm beitreten. Vault und verschlüsselte Bereiche sind absichtlich ausgeschlossen. |
| **This connection is not authenticated. Sign in to dosya again to reconnect.** | Zugriffstoken oder Freigabe ungültig, abgelaufen oder widerrufen. Im Client neu autorisieren. |
| **dosya could not be reached just now. This is temporary: try again in a moment. Do not reconnect.** | Freigabe behalten, nach Dienstwiederkehr erneut versuchen. Neue Autorisierung behebt den abhängigen Dienst nicht. |
| Werkzeuge sichtbar, `get_account_info` abgelehnt | Nur bei nötigen Tarif-/Speicherangaben mit `account.read` neu autorisieren. Dateiwerkzeuge nutzen weiter `files.read`. |
| **Not visible to this connection.** | Workspace, Mitgliedschaft, Ordnerbeschränkung, Rolle, ausgeblendeten/gesperrten Zustand und Datei-ID in dosya prüfen. Andere Workspace-ID im Argument erweitert die Freigabe nicht. |
| **dosya is rate limiting this connection right now. Wait a minute, then try again.** | Parallele Aufrufe stoppen, mindestens die genannte Minute warten. Neuverbinden schafft kein Kontingent. |
| Tageskontingent für Lesen/Bilder verbraucht | Free-Verbindungen: 100 Dateilesungen und 25 Bildkonvertierungen je UTC-Tag. Bis 00:00 UTC warten oder passenden bezahlten Tarif nutzen. Metadaten-/Listenaufrufe sind getrennt. |
| Ungültige oder alte Seitenmarke | `read_file` ohne Marke mit aktueller Dateiversion neu beginnen. Ausschnitte verschiedener Versionen nicht kombinieren. |

## Erwartetes Ergebnis

Rufen Sie `list_workspaces` mit `{}` auf. Eine korrekte Antwort nennt genau den bei der Zustimmung festgelegten Workspace. Ist das nicht der richtige, öffnen Sie in dosya **Einstellungen → Verbundene KI-Apps**. Trennen Sie genau diese Client-/Workspace-Verbindung und autorisieren Sie sie mit dem richtigen Ziel erneut.

Rufen Sie danach `list_folder` mit `{"page":1,"per_page":5}` ohne Ordner-ID auf. Standard sind 25, erlaubt 1–100 je Seite. Ordnerbeschränkte Mitgliedschaften beginnen am erlaubten Anker. Vergleichen Sie Namen mit dosyas Dateiansicht desselben Kontos, statt vertrauliche Inhalte lesen zu lassen.

dosya bietet derzeit neun nur lesende Werkzeuge, keine MCP-Upload-, Bearbeiten-, Teilen- oder Löschwerkzeuge. Fehlen nach erfolgreichem OAuth alle Werkzeuge, entfernen und ergänzen Sie die Konnektordefinition oder erneuern Sie deren Erkennung. Mehr Dateiberechtigungen erzeugen keine Schreibwerkzeuge.

## Dateilesen und Download-Links prüfen

`read_file` liefert standardmäßig Ausschnitte bis 100.000 Zeichen. Konvertierung unterstützt normalerweise Quelldateien bis 26.214.400 Bytes (25 MiB) und hat 45 Sekunden Zeit. Bereitstellungseinstellungen können dies einschränken. Nutzen Sie bei falschem Typ oder Übergröße Metadaten oder, sofern erlaubt, `get_download_link`.

Eine Originaldatei-URL gilt 300 Sekunden. Alle mit der URL können bis Ende der Gültigkeit herunterladen. Stellen Sie sie nicht in öffentliche Protokolle oder Supportnachrichten. Linkausgabe und Konvertierung können Zugriffs-/Nutzungsaktivität erzeugen, obwohl gespeicherte Dateien unverändert bleiben.

OAuth-Zugriffstoken gelten eine Stunde und sollten vom Client erneuert werden. Nach 30 Tagen ohne Nutzung oder insgesamt 180 Tagen ist neue Autorisierung nötig. Aufrufe prüfen Mitgliedschaft, Kontozustand und Tarifänderungen erneut. Trennung kann bei einem schon vom Validierungscache akzeptierten Token bis zu 60 Sekunden verzögert sein. Sie holt bereits empfangene Inhalte, Gesprächsprotokolle oder Download-URLs der externen App nicht zurück.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="dosya-API-Schlüsseldialog nur zum Vergleich: API-Zugangsdaten unterscheiden sich von der nötigen MCP-OAuth-Freigabe." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>MCP nutzt dieses API-Schlüsselformular nicht. Entfernen Sie eingefügte API-Schlüssel aus dem Client und beginnen Sie die OAuth-Verbindung neu. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Mit sicheren Belegen Support anfragen

Scheitert `list_workspaces` weiterhin, notieren Sie Client und Version, Server-URL, Zeit und Zeitzone, die erreichte Stufe, die genaue nicht geheime Meldung und die sichtbare Zustimmung unter **Verbundene KI-Apps**. Halten Sie Bearer-Token, Autorisierungscodes, signierte Download-URLs und Dateiinhalte aus dem Supportticket heraus.

## Weitere Anleitungen

- [MCP verbinden](/developers/mcp-connect)
- [KI-App trennen](/integrations/disconnect-ai-app)
- [Support kontaktieren](/troubleshooting/contact-support)

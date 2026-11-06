---
{
  "articleId": "hc-ai-app-connect",
  "locale": "de",
  "revision": 1,
  "title": "Eine KI-App mit dosya verbinden",
  "summary": "Verbinden Sie einen KI-Client mit einem Workspace, den er lesen darf. Prüfen Sie Ziel und Berechtigungen und danach die gespeicherte Freigabe, bevor Sie private Dateien verwenden.",
  "category": "integrations",
  "articleSlug": "ai-app-connect",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/connect/ai.tsx, apps/web/src/pages/profile/ai-apps.tsx, apps/api/src/pages/authorize.ts, apps/api/src/pages/api/oauth/consent.ts, apps/api/src/pages/api/oauth/consent.unit.test.ts, apps/api/src/lib/oauth/consent.ts, apps/api/src/lib/oauth/consent.unit.test.ts, apps/api/src/lib/oauth/server.ts, apps/api/src/mcp-principal.ts, apps/api/src/mcp-gateway.ts, apps/api/src/lib/plans.ts und apps/api/src/lib/oauth/connections.ts im Quellcode geprüft. UI-, OAuth- und Berechtigungsverträge im Repository geprüft, ohne Produktionsautorisierung anzufragen oder echte Zugangsdaten zu nutzen.",
  "related": [
    "hc-ai-app-permissions",
    "hc-ai-app-disconnect",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "KI-App verbinden",
    "ChatGPT-Verbindung",
    "Claude-Verbindung",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "f45368bcff031d6289b9945c053429d53317fd0e5b2d36c5ad8f38de0858e5e5"
}
---
Ein KI-Client verbindet sich über OAuth unter `https://mcp.dosya.dev/mcp` mit dosya. Die Zustimmung erlaubt Lesezugriff auf einen Workspace. Die App erhält weder Ihr Passwort noch einen API-Schlüssel.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" alt="KI-App-Verbindung: von der Clientanfrage über die Zustimmung zu Workspace und Berechtigungen zur gespeicherten dosya-Freigabe." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Starten Sie im KI-Client, erteilen Sie in dosya die Freigabe für einen zulässigen Workspace und prüfen Sie den Eintrag unter Verbundene KI-Apps. <a class="workflow-map-full" href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-connect-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Verbinden

- Starten Sie im gewünschten Client und geben Sie dort die dosya-MCP-Server-URL ein. Ein bloßer Browseraufruf ist keine Verbindungsanfrage.
- Melden Sie sich beim dosya-Konto des Ziel-Workspaces an. Die Zustimmungsanfrage gilt **10 Minuten**. Starten Sie abgelaufene Anfragen im KI-Client neu.
- Ausgestellte Zugriffstoken gelten **1 Stunde**. Durch Token-Erneuerung bleibt eine Verbindung nur erhalten, wenn sie mindestens einmal alle **30 Tage** genutzt wird. Jede Freigabe verlangt spätestens nach **180 Tagen** erneutes Verbinden.
- Lesen Sie zuerst eine unkritische Datei. Das Trennen der Verbindung löscht keine Kopien, die eine externe App bereits gelesen hat.
- Ein normaler Workspace steht Mitgliedern zur Auswahl. Ende-zu-Ende-verschlüsselte Bereiche fehlen, weil der Server ihre Dateien nicht lesen kann. Die Zustimmung erfordert keinen bezahlten Tarif und umgeht keine Mitgliedschaft.
- Laut Quellkatalog hat jede Free-Verbindung pro UTC-Tag **100 Textdatei-Lesezugriffe** und **25 Bildkonvertierungen**. Für bezahlte Tarife sind beide Zähler derzeit standardmäßig unbegrenzt. Tarifänderungen greifen beim nächsten Aufruf.

## Schritte

1. Fügen Sie in Claude, ChatGPT oder einem anderen MCP-Client `https://mcp.dosya.dev/mcp` als Server hinzu und starten Sie die Verbindung.
2. Melden Sie sich bei Aufforderung bei dosya an. Bei **Dieser Link ist ungültig.** starten Sie im Client neu. Verwenden oder bearbeiten Sie die URL nicht erneut.
3. Lesen Sie die Identitätsmarkierung. Claude und ChatGPT gelten nur als verifiziert, wenn der Autorisierungscode an einen bekannten Claude- oder ChatGPT-Hostnamen zurückgeht. Andere entfernte Clients zeigen **Nicht verifiziert · sendet an _Host_**. Bei Loopback-Zielen erscheint **Damit erhält eine App auf Ihrem Computer Zugriff.**
4. Wählen Sie unter **Für die App lesbarer Workspace** den gewünschten Workspace. Gibt es nur einen zulässigen Workspace, wählt dosya ihn automatisch. Bei mehreren bleibt **Zulassen** bis zur Wahl deaktiviert. Ohne zulässigen Workspace erscheint **Sie haben keinen Workspace, den diese App lesen kann. Ende-zu-Ende-verschlüsselte Bereiche lassen sich nicht verbinden.**
5. Prüfen Sie die Berechtigungen. **Dateien in _Workspace_ finden und lesen** ist Pflicht und nicht abwählbar. Bei angefragtem `account.read` erscheint **Tarif und Speichernutzung ansehen** optional und vorausgewählt. Sie können diese Berechtigung abwählen.
6. Prüfen Sie die Ausschlüsse: Die Freigabe darf nichts ändern, teilen oder löschen und weder andere Workspaces noch Ihren Vault öffnen.
7. Wählen Sie **_App-Name_ zulassen**. Mit **Ablehnen** beenden Sie die Anfrage ohne Freigabe. dosya sendet das Autorisierungsergebnis an den angezeigten Callback-Host.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="dosya-API-Schlüsselbeschränkungen als separates Zugangssystem neben per OAuth verbundenen KI-Apps." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Für die Zustimmung zur KI-App-Verbindung wird dieses API-Schlüsselformular nicht verwendet. Verwalten Sie die OAuth-Freigabe unter Verbundene KI-Apps, ohne ein wiederverwendbares API-Geheimnis zu erstellen oder offenzulegen. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Client fährt nach der Autorisierung fort und kann nur im gewählten Workspace Dateien finden und lesen. Öffnen Sie das Kontomenü und **Profil** → **Verbundene KI-Apps**. Der Eintrag zeigt Clientname, Workspace, Verbindungszeit und Berechtigungen wie **Lesezugriff auf Dateien** und, falls gewährt, **Tarif und Speicher**.

Lesen Sie probeweise ein nicht vertrauliches Element. Dateien anderer Workspaces, E2EE-Bereiche und Vault bleiben unzugänglich. Der Connector darf weder schreiben noch teilen oder löschen.

## Wenn die Verbindung scheitert

- **Diese Anfrage ist nicht mehr gültig. Kehren Sie zu Ihrer KI-App zurück und verbinden Sie sie erneut.** bedeutet, dass die zehnminütige Zustimmungskennung nicht mehr verwendbar ist.
- **Die App ließ sich nicht verbinden. Versuchen Sie es erneut.** bezeichnet einen unerwarteten Client- oder Netzwerkfehler. Starten Sie im Client neu, wenn Wiederholen dieselbe Anfrage nicht fortsetzt.
- **Der Server hat ein unerwartetes Ziel zurückgegeben.** bedeutet, dass der zurückgegebene Host von dem vor der Zustimmung gezeigten Host abweicht. Stoppen Sie und starten Sie neu. Folgen Sie keiner Ersatzadresse manuell.
- `401` führt während des Vorgangs zur dosya-Anmeldung. Zustimmen muss weiterhin dasselbe angemeldete Konto, das die Anfrage geöffnet hat.
- **Connected apps could not be loaded. Try again in a moment.** meldet einen Ladefehler der Liste. Daraus folgt nicht, dass keine Freigabe besteht.

## Weitere Anleitungen

- [KI-App-Berechtigungen prüfen](/integrations/ai-app-permissions)
- [KI-App trennen](/integrations/disconnect-ai-app)
- [Auf verdächtige Aktivitäten reagieren](/account/suspicious-activity)

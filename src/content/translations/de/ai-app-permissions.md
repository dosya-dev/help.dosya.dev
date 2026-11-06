---
{
  "articleId": "hc-ai-app-permissions",
  "locale": "de",
  "revision": 1,
  "title": "Berechtigungen einer KI-App prüfen",
  "summary": "Prüfen Sie die KI-Zustimmung. Begrenzen Sie den Lesezugriff auf einen Workspace, wählen Sie optionalen Kontozugriff ab und lehnen Sie verdächtige Callback-Ziele ab.",
  "category": "integrations",
  "articleSlug": "ai-app-permissions",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/connect/ai.tsx, apps/web/src/lib/ai-brands.ts, apps/api/src/lib/oauth/consent.ts, apps/api/src/lib/oauth/consent.unit.test.ts, apps/api/src/lib/oauth/server.ts, apps/api/src/lib/oauth/server.unit.test.ts, apps/api/src/pages/api/oauth/consent.ts, apps/api/src/pages/api/oauth/consent.unit.test.ts, apps/api/src/mcp-principal.ts, apps/api/src/mcp-gateway.ts, apps/api/src/lib/plans.ts und apps/web/src/pages/profile/ai-apps.tsx im Quellcode geprüft. Lokale Quellen und Unit-Test-Verträge untersucht. Keine OAuth-Entscheidung in Produktion gesendet.",
  "related": [
    "hc-ai-app-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "KI-App-Berechtigungen",
    "Datei-Leseberechtigung",
    "Kontozugriff",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "1043645b4967ed0a1911980cb138a663ce06d188792e51aff74dc5821dbe17ef"
}
---
Die Zustimmungsseite setzt die Zugriffsgrenze einer KI-Verbindung durch. dosya erkennt nur `files.read` und `account.read`, bindet die Freigabe an einen Workspace und verwirft unbekannte angefragte Berechtigungen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" alt="Berechtigungen prüfen: Callback-Markierung, Workspace-Auswahl, nötiger Dateilesezugriff und optionaler Kontozugriff." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie zuerst das Ziel. Wählen Sie dann den Workspace und behalten Sie nur optionalen Zugriff, den der Client braucht. <a class="workflow-map-full" href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/ai-app-permissions-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bedeutung der Bedienelemente

| Bedienelement | Gewährter Zugriff |
| --- | --- |
| **Für die App lesbarer Workspace** | Begrenzt die Connector-Identität auf diese eine Workspace-ID. Andere Workspaces und Vault bleiben ausgeschlossen. |
| **Dateien in _Workspace_ finden und lesen** | Die erforderliche Berechtigung `files.read` erlaubt das Finden und Lesen von Dateien. dosya bietet daher keine Verbindung ohne diese Berechtigung. |
| **Tarif und Speichernutzung ansehen** | Die optionale Berechtigung `account.read` erlaubt das Lesen von Tarif und Speichernutzung. Wählen Sie sie ab, wenn nur Dateizugriff nötig ist. |
| **_Name_ zulassen** | Bestätigt das angezeigte Ziel und die gewählten Berechtigungen. |
| **Ablehnen** | Beendet die Anfrage als abgelehnt ohne nutzbare Freigabe. |


Die Seite nennt zwei feste Ausschlüsse: Der Connector darf keine Inhalte ändern, teilen oder löschen und weder ungewählte Workspaces noch Vault-Daten öffnen. Ihre Rolle kann den Zugriff bereits auf weniger Dateien begrenzen. OAuth erweitert diesen Mitgliedschaftszugriff nie.

## Schritte

1. Vergleichen Sie die App-Identität mit Ihrer gerade gestarteten Aktion. **Verifiziert:** beruht auf dem exakten Callback-Hostnamen, nicht auf dem selbst angegebenen App-Namen. dosya erkennt derzeit `claude.ai`, `claude.com`, `chatgpt.com` und `chat.openai.com` für die Markenverifizierung.
2. **Nicht verifiziert · sendet an _Host_** legt das Ziel offen. Stimmen Sie nur zu, wenn der Host dem bewusst eingerichteten Client gehört. Fahren Sie bei localhost nur fort, während die erwartete lokale App auf Zugriff wartet.
3. Prüfen Sie **Für die App lesbarer Workspace**. Zur Wahl stehen zulässige Workspaces ohne E2EE, in denen Sie Mitglied sind. Die Workspace-Auswahl fügt Sie nicht als Mitglied hinzu und ändert keine Rolle.
4. Lassen Sie **Dateien in _Workspace_ finden und lesen** ausgewählt. Der Ressourcenserver verlangt dies. Es wird immer ergänzt, selbst wenn der Client es nicht angefragt hat.
5. Prüfen Sie, ob Kontodaten nötig sind. Sonst wählen Sie **Tarif und Speichernutzung ansehen** ab. Optionale Berechtigungen gelten nur, wenn der Client sie angefragt, die Seite sie angeboten und Sie sie ausgewählt gelassen haben.
6. Lesen Sie unten **Zugriff erhält _Host_.** und die angemeldete E-Mail-Adresse. Ist etwas unerwartet, wählen Sie **Ablehnen**, schließen Sie die Clientanfrage und prüfen Sie die Ursache vor einem erneuten Versuch.
7. Öffnen Sie nach der Zustimmung **Profil → Verbundene KI-Apps**. Vergleichen Sie Workspace und Berechtigungen mit Ihrer Entscheidung. Die Markierungen heißen **Lesezugriff auf Dateien** und **Tarif und Speicher**.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="API-Schlüsselbeschränkungen für Protokoll, Workspace und Gültigkeit gelten nicht für die OAuth-Zustimmung für KI-Apps." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Diese API-Schlüsselbeschränkungen gehören zu wiederverwendbaren Entwicklerzugängen. KI-OAuth-Freigaben erlauben nur Lesezugriff, gelten im gewählten Workspace und werden unter Verbundene KI-Apps verwaltet. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die gespeicherte Verbindung nennt genau einen Workspace und zeigt immer **Lesezugriff auf Dateien**. **Tarif und Speicher** erscheint nur bei Zustimmung zu `account.read`. Lesen im gewählten Workspace gelingt. Schreiben, Teilen, Löschen, Prüfen anderer Workspaces oder Zugriff auf E2EE-Bereiche liegen außerhalb der Connector-Berechtigungen.

Das Trennen der Verbindung widerruft die Zustimmung und verhindert spätere Tokennutzung. Bereits empfangene Dateiinhalte oder Kontodaten lassen sich damit nicht zurückholen. Free-Grenzen zählen pro Freigabe: **100 Text-Lesezugriffe** und **25 Bildkonvertierungen**, zurückgesetzt um UTC-Mitternacht. Bei bezahlten Tarifen sind beide Zähler derzeit standardmäßig unbegrenzt.

## Sicher ablehnen oder neu verbinden

- Wählen Sie **Ablehnen**, wenn Callback-Host, Client-Identität, angemeldete E-Mail-Adresse oder Workspace unerwartet sind.
- **Sie haben keinen Workspace, den diese App lesen kann. Ende-zu-Ende-verschlüsselte Bereiche lassen sich nicht verbinden.** bedeutet, dass das Konto keine zulässige Auswahl hat. Daten allein für einen Connector aus einem E2EE-Bereich zu verschieben, ändert ihre Sicherheitsgrenze.
- Ist **Zulassen** nicht verfügbar, wählen Sie einen Workspace. Ohne Workspace-Wert bleibt die Schaltfläche deaktiviert.
- Eine abgelaufene Anfrage liefert `410` und verlangt einen Neustart. Die zehnminütige Kennung lässt sich weder verlängern noch wiederverwenden.
- Unbekannte Berechtigungen werden weder gezeigt noch gewährt. Behauptet ein Client, zusätzliche Berechtigungen zu haben, trennen Sie den Eintrag und klären Sie dieses Verhalten beim externen Client.

## Weitere Anleitungen

- [KI-App verbinden](/integrations/ai-app-connect)
- [API-Schlüsselberechtigung wählen](/developers/api-key-scopes)

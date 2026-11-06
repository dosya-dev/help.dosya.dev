---
{
  "articleId": "hc-notifications-open-resource",
  "locale": "de",
  "revision": 1,
  "title": "Verknüpftes Ziel einer Benachrichtigung öffnen",
  "summary": "Öffnen Sie unterstützte Benachrichtigungsziele mobil. Lernen Sie Lesemarkierung und ausgeblendete Aktionen kennen und reagieren Sie auf entfernte oder unzugängliche Ressourcen.",
  "category": "account",
  "articleSlug": "notifications-open-resource",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/mobile/src/notifications/remote.ts, apps/api/src/lib/notifications/logic.ts und Benachrichtigungsaktionstests verifiziert. Kein produktiver Link und keine Ressource wurden geöffnet.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "Ziel einer Benachrichtigung öffnen",
    "Benachrichtigungsposteingang",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "2c6c1bd3e4117cfa76153ab71bebe81a7575bb3b07495d8a99d3d6818be99825"
}
---
Ein Benachrichtigungslink verweist nur auf ein Ziel und gewährt keinen Zugriff. Mobil wird die Routenzuordnung geprüft. Das Ziel prüft die aktuelle Konto-/Workspace-Berechtigung erneut.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp" alt="Mobile Benachrichtigungslinks: Lesestatus, sichere Routenzuordnung, Berechtigung und Ersatz bei nicht unterstütztem Ziel." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Das Öffnen einer Nachricht gewährt niemals Zugriff, den die Ressourcen-API sonst verweigern würde. <a href="/screenshots/notifications-open-resource-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Benachrichtigungen** und prüfen Sie die handelnde Person, Text und Zeitstempel des gewünschten Eintrags.
2. Tippen Sie auf die Zeile. Dosya markiert sie lokal sofort als gelesen und sendet die Leseänderung im Hintergrund.
3. Prüfen Sie bei unterstützten Routen das Ziel: Datei, Hauptebene von **Dateien**, **Freigaben**, **Team**, **Meine Workspaces**, **Profil**, **Benachrichtigungen** oder Vault-Hauptebene.
4. Nutzen Sie eine gesonderte Aktion erst, nachdem Sie ihre Beschriftung gelesen haben. Bis zu zwei Katalogaktionen sind möglich. Nicht unterstützte Navigationsziele blendet die mobile App aus.
5. Kehren Sie zum Posteingang zurück und prüfen Sie, ob der Ungelesen-Punkt verschwunden ist. Das Schließen-Symbol entfernt die Nachricht zusätzlich. Nutzen Sie es nur, wenn Sie das möchten.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dosya-Kontobereich zum Öffnen des Benachrichtigungsposteingangs und einer unterstützten Zielroute." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Der Posteingang behält eine lesbare Nachricht, wenn die mobile App ihr Ziel nicht unterstützt. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Interne Ziele müssen mit einem `/` beginnen. Protokollrelative Links mit `//` werden abgelehnt. Der Serverkatalog kann HTTPS für Web-/Systemnachrichten erlauben. Mobil fehlt die Zuordnung externer Routen: Beim Antippen einer Push-Benachrichtigung gelangen Sie dann zum Posteingang. Eine nicht zuordenbare Zeile bleibt stehen, wird aber als gelesen markiert.

Lesen und Schließen ändern zunächst die vorläufige lokale Anzeige. Bei Anfragefehlern wird diese Anzeige auf dem Telefon verworfen und der Serverzustand neu geladen. Datei, Freigabelink, Anfrage, Rechnung und Mitgliedschaft bleiben bei beiden Vorgängen unverändert.

## Erwartetes Ergebnis

Ein gültiger unterstützter Link öffnet die aktuell berechtigte Ressource und hebt den Ungelesen-Status auf. Nicht unterstützte oder veraltete Ziele werden abgelehnt, ohne zu einem unvertrauenswürdigen URL-Schema zu navigieren.

## Fehlerbehebung

**Nach Antippen passiert nichts.** Vermutlich fehlt ein mobiles Gegenstück des Links. Nutzen Sie für die Nachricht die Web- oder Desktop-App oder öffnen Sie den betreffenden Bereich manuell.

**Die Dateiansicht verweigert Zugriff.** Das Ereignis kann nach Dateilöschung oder Berechtigungsänderung bestehen bleiben. Prüfen Sie die Workspace-Mitgliedschaft und den aktuellen Ressourcenstatus.

**Der Ungelesen-Punkt kehrt zurück.** Die Leseanfrage im Hintergrund war erfolglos. Stellen Sie die Verbindung wieder her und tippen Sie erneut. Maßgeblich ist der Serverzustand.

## Weitere Anleitungen

- [Themen zu Ressourcenbenachrichtigungen steuern](/account/notification-preferences)
- [Benachrichtigungsziel wieder öffnen](/troubleshooting/notifications)

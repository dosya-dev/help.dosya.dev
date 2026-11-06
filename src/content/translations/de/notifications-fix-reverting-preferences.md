---
{
  "articleId": "hc-notifications-fix-reverting-preferences",
  "locale": "de",
  "revision": 1,
  "title": "Zurückspringende Benachrichtigungseinstellungen beheben",
  "summary": "Prüfen Sie bei zurückspringenden Schaltern die vorläufige lokale Anzeige, Sitzungs- und Netzwerkfehler, die Geräteregistrierung und den vom Server bestätigten Wert.",
  "category": "account",
  "articleSlug": "notifications-fix-reverting-preferences",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal mit apps/mobile/app/notification-settings.tsx, apps/mobile/src/notifications/api.ts, apps/web/src/pages/profile/notifications.tsx, apps/api/src/pages/api/me/notifications.ts und Tests des Einstellungsendpunkts geprüft. Kein Schalter in der Produktion betätigt.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "Benachrichtigungseinstellungen springen zurück",
    "Benachrichtigungszustellung prüfen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "31f5c7f74720598140b479bad7b4c691ee2877edb087f15c8e10c947748a756a"
}
---
Benachrichtigungsschalter bewegen sich sofort. Danach speichert Dosya einen Einstellungsschlüssel auf dem Server. Misslingt die Anfrage, stellt die App den vorherigen Wert wieder her, statt eine gespeicherte Änderung vorzutäuschen.

<figure class="help-screenshot"><a href="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp" alt="Benachrichtigungsschalter: sofortige Anzeige, Rückkehr nach Speicherfehler und erneutes Lesen des Serverwerts." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Laden Sie nach einer einzelnen Änderung neu, um eine gespeicherte Einstellung vom nur vorläufig angezeigten Zustand zu unterscheiden. <a href="/screenshots/notifications-fix-reverting-preferences-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie die Konto-E-Mail-Adresse und öffnen Sie die Benachrichtigungseinstellungen mit stabiler Verbindung.
2. Ändern Sie nur eine Gruppe oder einen Kanal. In der Mobil-App gibt es eine vorläufige lokale Anzeige; auch im Web bewegt sich der Schalter vor der PUT-Antwort.
3. Achten Sie mobil auf **Speichern nicht möglich. Versuchen Sie es erneut.** und im Web auf **Nicht gespeichert.** mit dem Serverfehler.
4. Erscheint kein Fehler, verlassen Sie die Einstellungen und öffnen Sie sie erneut. Das startet eine GET-Anfrage an `/api/me/notifications`.
5. Prüfen Sie bei Push auch die Geräteberechtigung. Der Kontokanal wird vor der mobilen Registrierung gespeichert. Bei verweigerter OS-Berechtigung kehrt die Funktion regulär zurück, zeigt die Einstellungsnachricht und lädt die Abfrage neu. Sie setzt weder den gespeicherten Kontowert zurück noch entfernt sie ausdrücklich die vorläufige lokale Anzeige.
6. Versuchen Sie es nach der Wiederherstellung von Sitzung oder Netzwerk erneut. Schalten Sie bei der Suche nach einem Speicherfehler nicht mehrere Werte rasch um.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Dosya-Profil zum erneuten Öffnen der Benachrichtigungseinstellungen nach einem Speicherfehler." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Ein erneutes Lesen der Kontoeinstellungen zeigt den auf dem Server gespeicherten Schalterzustand. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Der Endpunkt nimmt Teilmengen an und speichert nur bekannte Kanäle, 14 Gruppenschlüssel oder unterstützte `type:`-Einwilligungen. API-Schlüssel dürfen diese Kontoeinstellungen nicht ändern. Die Route erfordert eine authentifizierte Sitzung. Pro Anfrage senden Apps absichtlich nur einen geänderten Einstellungsschlüssel, um Änderungen anderer offener Sitzungen nicht zu überschreiben.

## Erwartetes Ergebnis

Beim erneuten Öffnen erscheint der gewünschte, vom Server bestätigte Wert. Bei Push stimmen auch OS-Berechtigung und Geräteregistrierung mit dem Kontokanal überein.

## Fehlerbehebung

**Der Wert springt sofort zurück.** Das Speichern misslang. Die vorläufige Anzeige wurde zurückgesetzt. Melden Sie sich bei Bedarf neu an, stellen Sie die Verbindung her und ändern Sie den Wert erneut.

**Push bleibt nach verweigerter Berechtigung aktiviert.** Erlauben Sie Benachrichtigungen in den Geräteeinstellungen. Schalten Sie Push dann aus und ein. Kanalspeicherung und native Registrierung sind getrennte Vorgänge.

**Ein anderes Gerät hat die Einstellung geändert.** Laden Sie beide Sitzungen neu. Mit Teiländerungen wird bewusst vermieden, die gesamte alte Wertetabelle zu senden. Für denselben Einstellungsschlüssel gilt der letzte erfolgreiche Schreibvorgang.

## Weitere Anleitungen

- [Prüfen Sie das Einstellungsmodell nach dem Zurücksetzen](/account/notification-preferences)
- [Testen Sie die Zustellung nach dem Speichern](/troubleshooting/notifications)

---
{
  "articleId": "hc-signin-replace-expired-reset-link",
  "locale": "de",
  "revision": 1,
  "title": "Abgelaufenen Link zum Zurücksetzen des Passworts ersetzen",
  "summary": "Fordern Sie nach der Wartezeit einen Ersatz an. Verwerfen Sie ältere Nachrichten und nutzen Sie den neuesten einmal verwendbaren Link innerhalb seiner 30-minütigen Gültigkeit.",
  "category": "account",
  "articleSlug": "signin-replace-expired-reset-link",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle Seiten für vergessene Passwörter und Zurücksetzen, 30 Minuten Tokengültigkeit, Einmalnutzung, Ungültigmachen alter Tokens, 10 Minuten Versandwartezeit und Zwei-Faktor-Fortsetzung am 2026-10-14 anhand lokaler Produktquellen und relevanter Tests geprüft. Der Screenshot nutzt ein isoliertes Konto. Eng begrenzte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/auth/reset-password.ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts, apps/api/src/lib/kv-cache.ts, apps/web/src/pages/profile/sessions.tsx, apps/api/src/lib/totp.ts und src/pages/contact.astro geprüft. Cache-Verteilung und gegebenenfalls Erhalt der mit dem Aufrufer verknüpften Zugangsdaten präzisiert, Webwiderruf und Kontaktanweisungen im abgemeldeten Zustand angeglichen sowie das TOTP-Fenster mit drei Zeitschritten von der tolerierten Uhrzeitabweichung unterschieden. Bestehendes Prüfdatum des Gesamtartikels und Aufnahmen behalten ihren ursprünglichen Umfang. Keine Aktion an einem produktiven Konto durchgeführt.",
  "related": [
    "hc-password-reset",
    "hc-signin-find-missing-reset-email",
    "hc-two-factor"
  ],
  "keywords": [
    "abgelaufener Passwort-Zurücksetzlink",
    "neue Zurücksetz-E-Mail anfordern",
    "Dosya-Wiederherstellungslink abgelaufen",
    "Passwort einmalig zurücksetzen",
    "Kontowiederherstellung"
  ],
  "sourceRevision": 3,
  "sourceHash": "f7fcaa62061d8f1bac11c6c52fc6cc777f3e12f42db7cd80823344153e6e131e"
}
---
Ein Link zum Zurücksetzen des Dosya-Passworts ist ab Ausstellung 30 Minuten gültig und nur einmal nutzbar. Ein neues Zurücksetztoken macht außerdem ältere ungenutzte Tokens desselben Kontos ungültig. Ersetzen Sie abgelaufene Links, statt alte Nachrichten wiederholt zu öffnen.

## Bevor Sie beginnen

- Prüfen Sie, ob der Fehler auf einer Zurücksetzseite von `dosya.dev` auftrat.
- Halten Sie die richtige bestätigte Konto-E-Mail bereit.
- Schließen Sie alte Zurücksetz-Tabs. Kopieren Sie deren URLs nicht in Chats, Notizen oder Support-Tickets.
- Warten Sie nach der jüngsten Zurücksetzanfrage 10 Minuten, bevor Sie eine neue Nachricht anfordern.

## Schritte: Ersatz anfordern und nutzen

1. Wählen Sie in der Meldung zum abgelaufenen Link **Neuen Link anfordern** oder öffnen Sie direkt **Passwort vergessen?**.
2. Geben Sie die genaue Konto-E-Mail ein und schließen Sie die Bestätigungsabfrage ab.
3. Wählen Sie **Link zum Zurücksetzen senden** einmal. Anfragen innerhalb der kontoweiten 10-minütigen Wartezeit zeigen die normale Erfolgsmeldung, senden aber keine weitere E-Mail.
4. Suchen Sie die neueste Nachricht mit dem Betreff **Reset your dosya.dev password**. Vergleichen Sie die Zustellzeiten und ignorieren Sie alle früheren Zurücksetz-E-Mails.
5. Öffnen Sie den neuesten Link auf einem vertrauenswürdigen Gerät. Dosya liest das Token in den Arbeitsspeicher ein und entfernt es aus der Adressleiste, um versehentliche Offenlegung zu verringern.
6. Geben Sie ein starkes neues Passwort ein, bestätigen Sie es und senden Sie das Formular einmal ab.
7. Schließen Sie bei Aufforderung die Zwei-Faktor-Abfrage ab. Das Zurücksetzen ist davor bereits abgeschlossen. Der zweite Faktor autorisiert die neue Sitzung.

<figure class="help-screenshot"><a href="/screenshots/account-password-reset-2026-10-12.webp"><img src="/screenshots/account-password-reset-2026-10-12.webp" alt="Dosya-Seite Set a new password nach Öffnen einer gültigen Wiederherstellungs-E-Mail." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Der neueste gültige Link öffnet dieses Formular. Schließen Sie es innerhalb von 30 Minuten ab und senden Sie es nur einmal ab. <a href="/screenshots/account-password-reset-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der neueste Link öffnet das Passwortformular, das neue Passwort wird angenommen und das Token ist nicht erneut nutzbar. Dosya meldet das Konto mit einer neuen Sitzung an oder setzt den Vorgang mit der Zwei-Faktor-Bestätigung fort.

## Grenzen und wichtige Details

- Abgelaufene, bereits genutzte und ungültig gemachte Links sind nicht reaktivierbar.
- Eine zu frühe Anfrage verlängert das bestehende Token nicht und sendet keine zweite Nachricht.
- Das Zurücksetzen widerruft frühere Browser- und Mobilzugangsdaten und startet die Cache-Invalidierung. Ein anderes bereits laufendes Worker-Isolat oder ein Edge-Cache kann die Autorisierung kurzzeitig beibehalten. Prüfen Sie danach die Ablehnung mit einer neuen authentifizierten Anfrage auf einem anderen Gerät unter Ihrer Kontrolle.
- Scheitert die Zwei-Faktor-Zustellung nach dem Zurücksetzen, melden Sie sich normal mit dem neuen Passwort an und starten Sie eine neue Abfrage.

## Fehlerbehebung

**Auch die neueste Nachricht meldet einen abgelaufenen Link.** Prüfen Sie die Zustellzeit und die Geräteuhr. Warten Sie dann die Wartezeit ab und fordern Sie einen letzten Ersatz an.

**Der Link wurde laut Meldung bereits genutzt.** Versuchen Sie die Anmeldung mit dem dabei gesetzten Passwort. Funktioniert es nicht, fordern Sie einen neuen Link an.

**Laut Formular fehlt der Zurücksetzlink oder ist ungültig.** Öffnen Sie den vollständigen Link direkt aus der E-Mail. Eine Sicherheitssoftware oder manuelles Kopieren könnte das Tokenfragment entfernt haben.

## Weitere Anleitungen

- [Passwort zurücksetzen](/account/reset-password)
- [Fehlende Zurücksetz-E-Mail finden](/account/signin-find-missing-reset-email)
- [Zwei-Faktor-Authentifizierung nutzen](/account/two-factor)

---
{
  "articleId": "hc-two-factor-store-recovery-codes",
  "locale": "de",
  "revision": 1,
  "title": "Zwei-Faktor-Notfallcodes aufbewahren",
  "summary": "Bewahren Sie alle zehn Dosya-Notfallcodes offline auf. Beachten Sie die Einmalnutzung und erstellen Sie bei möglicher Offenlegung oder Verlust einer Kopie sicher neue Codes.",
  "category": "account",
  "articleSlug": "two-factor-store-recovery-codes",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand der Quellen apps/web/src/pages/profile/password.tsx, apps/api/src/lib/recovery.ts und apps/api/src/pages/api/me/2fa/recovery-codes.ts geprüft. Keine produktiven 2FA-Änderungen durchgeführt.",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "Zwei-Faktor-Notfallcodes aufbewahren",
    "Zwei-Faktor-Authentifizierung verwalten",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "ce4364fc5ed4891f6e14ff6129cac6ff1de4cadbad3b04e761a92132835916d3"
}
---
Die App-Einrichtung zeigt 10 Notfallcodes im Format XXXX-XXXX. Dosya zeigt die Codes in dieser Antwort im Klartext an und speichert Hashes. Jeder passende Code kann nur eine Anmeldung abschließen.

<figure class="help-screenshot"><a href="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp" alt="Notfallcode-Aufbewahrung von zehn Codes über Copy all oder Download zur Einmalnutzung und Regenerate codes." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Der Wiederherstellungsweg hält Codes getrennt vom Telefon der Authentifizierungs-App. Er zeigt, dass neue Codes sämtliche früheren Werte ungültig machen. <a href="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie unter **Notfallcodes** die Aktion **Alle kopieren** für einen vertrauenswürdigen Passwortmanager oder **Herunterladen** für die Datei dosya-recovery-codes.txt.
2. Bewahren Sie den Satz außerhalb des Telefons mit Ihrer Authentifizierungs-App auf. Eine Kopie auf demselben verlorenen Gerät hilft nicht.
3. Wählen Sie bei der Anmeldung **Stattdessen einen Notfallcode nutzen**, geben Sie einen Wert ein und wählen Sie **Notfallcode nutzen**. Groß-/Kleinschreibung, Leerzeichen und Bindestriche werden normalisiert.
4. Nach der Nutzung speichert der Server den Code als verbraucht. Die Einstellungszeile zeigt, wie viele der ursprünglich zehn Codes noch verfügbar sind.
5. Wählen Sie bei offengelegter Kopie oder zu wenigen Codes **Codes neu erstellen**. Geben Sie das aktuelle Passwort ein und wählen Sie **Neu erstellen**.
6. Die Neuerstellung löscht alle alten Codes, bevor sie zehn Ersatzcodes ausgibt. Die Warnung **Dadurch werden Ihre bisherigen Codes ungültig.** gilt wörtlich; die Änderung lässt sich nicht rückgängig machen.
7. Hat das Konto kein Passwort, legen Sie zuerst eines fest. Die Neuerstellung ist deaktiviert, weil eine Passwortbestätigung erforderlich ist.

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="Passwort- und Zwei-Faktor-Seite vor der Einrichtung: Authenticator mit Not enabled und Schaltfläche Enable authenticator." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot zeigt Password, Two-factor authentication und die anfängliche Zeile Authenticator mit der grünen Schaltfläche Enable authenticator. <a href="/screenshots/two-factor-start-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Ohne Passworteingabe erscheint **Passwort erforderlich — Geben Sie zum Fortfahren Ihr aktuelles Passwort ein.** Bei einem falschen Passwort erscheint **Incorrect password**. Neue Notfallcodes lassen sich nur für App-basierte 2FA erstellen.

## Erwartetes Ergebnis

Sie besitzen eine separate, gesicherte Kopie des aktuellen Satzes aus zehn Codes und erkennen, wie viele verbleiben. Nach der Neuerstellung ist mit keinem alten Notfallcode mehr eine Anmeldung möglich. Eine verpflichtende Sicherheitsmitteilung hält den Ersatz fest.

## Weitere Anleitungen

- [Zwei-Faktor-Authentifizierung einrichten](/account/two-factor)
- [Zwei-Faktor-Wiederherstellung nutzen](/account/two-factor-recovery)

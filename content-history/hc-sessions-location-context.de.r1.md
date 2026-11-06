---
{
  "articleId": "hc-sessions-location-context",
  "locale": "de",
  "revision": 1,
  "title": "Geografische Angaben und IP-Adressen von Sitzungen prüfen",
  "summary": "Deuten Sie geografische Angaben und IP-Adressen in Dosya-Sitzungen unter Berücksichtigung von VPN, Mobilfunk und Geolokalisierung, bevor Sie eine Anmeldung als fremd einstufen.",
  "category": "account",
  "articleSlug": "sessions-location-context",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand der Quellen apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/lib/geo.ts und apps/api/src/lib/notifications/request-context.ts geprüft. Das Sitzungsverhalten in der Produktion wurde nicht getestet.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "geografische Sitzungsangaben prüfen",
    "Kontositzungen und Sicherheit prüfen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ec507e81f57228a7c67ac8d2b5a746b6461231fb8e03fa89735a6ee02e9a9cf"
}
---
Browsersitzungen können geografische Angaben und die bei der Anmeldung erfasste IP-Adresse zeigen. Zeilen der mobilen App zeigen diese Felder derzeit nicht. Die geografische Angabe wird aus der IP abgeleitet, nicht aus dem Geräte-GPS.

<figure class="help-screenshot"><a href="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp" alt="Geografische Sitzungsangaben mit IP-Adresse, Gerät, Zeitangabe und Erklärungen durch VPN oder Mobilfunk vergleichen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Vergleichen Sie gespeicherte Browserangaben und Benachrichtigungszeit, bevor Sie über Passwortänderung und Sitzungswiderruf entscheiden. <a href="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Profil → Sitzungen** und suchen Sie Ihre mit **Aktuell** markierte Zeile.
2. Lesen Sie bei Browserzeilen die Angaben nach dem Browsernamen. Dosya verbindet verfügbare Werte in dieser Reihenfolge: gespeicherte geografische Angabe, IP-Adresse und Sitzungsalter.
3. Fehlende geografische Angaben oder IP-Adressen werden weggelassen. Eine kürzere Zeile belegt keine sichere Sitzung.
4. Vergleichen Sie die Adresse mit Heim- oder Büronetz, VPN-Ausgang, Mobilfunk-Gateway oder Unternehmensproxy. Verschiedene Geräte im selben Netz können eine öffentliche IP nutzen.
5. Vergleichen Sie geografische Angabe, Gerätebezeichnung und Zeit. Eine passende Stadt allein bestätigt keine Sitzung. Eine entfernte Stadt kann auf einem Datenbankfehler beruhen.
6. Passen die Hinweise insgesamt nicht zu Ihnen, ändern Sie das Passwort und wählen Sie **Alle anderen Sitzungen beenden**. Bewahren Sie für den Support den absoluten Zeitpunkt sowie Angaben zu Browser, Betriebssystem und IP aus der Sicherheitsmitteilung auf.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Zwei „Unknown device“-Browserzeilen mit Firefox, Brisbane, IP-Adresse und „active now“. Die untere ist als „Current“ markiert." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Die aufgenommenen Browserzeilen zeigen Stadt und IP zwischen Firefox und der Zeitangabe „active now“. <a href="/screenshots/sessions-review-2026-10-10.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

Neben einer groben geografischen Angabe kann die unveränderte IP stehen. Aus beiden lässt sich die genaue physische Position des Geräts nicht ermitteln. Die Browserzeile verfolgt keine Ortswechsel nach der Anmeldung.

## Erwartetes Ergebnis

Sie stufen die geografischen Browserangaben anhand mehrerer Felder als passend, erklärbar oder verdächtig ein. Mobile Zeilen beurteilen Sie nach App-Bezeichnung und Zeitangabe. Sie entfernen verdächtige Zugangsdaten, ohne sich allein auf die Geografie zu verlassen.

## Weitere Anleitungen

- [Aktive Sitzungen prüfen](/account/sessions)
- [Verdächtige Aktivitäten melden](/account/suspicious-activity)

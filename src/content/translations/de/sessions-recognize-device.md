---
{
  "articleId": "hc-sessions-recognize-device",
  "locale": "de",
  "revision": 1,
  "title": "Geräte in der Dosya-Sitzungsliste erkennen",
  "summary": "Deuten Sie Geräte- und Browserbezeichnungen der Dosya-Sitzungen. Vergleichen Sie App- und Web-Einträge und klären Sie vor dem Widerruf, welche Zugangsdaten zu Ihnen gehören.",
  "category": "account",
  "articleSlug": "sessions-recognize-device",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/api/src/pages/api/me/sessions/index.ts und apps/api/src/lib/share/user-agent.ts geprüft. Das Sitzungsverhalten in der Produktion wurde nicht getestet. Gezielte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts und apps/api/src/lib/kv-cache.ts geprüft. Die Angaben zu nativen Gerätebezeichnungen wurden an classifyDevice und den Rückfallwert Mobile app bei unbekannter Geräteklasse angepasst. Das bisherige Prüfdatum des Gesamtartikels und die Aufnahmen behalten ihren ursprünglichen Umfang. Es wurde keine Kontoaktion in der Produktion ausgeführt.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "Sitzungsgeräte erkennen",
    "Kontositzungen und Sicherheit prüfen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "c96af18d1c2e4a3e7cf73382c305ea06030b9a5b51cc42fce40548b2c47da69d"
}
---
Dosya leitet Gerätebezeichnungen im Browser aus dem gespeicherten User-Agent ab. Sie beruhen auf Angaben der Software und bestätigen keine Hardwareidentität. Datenschutzwerkzeuge können ihre Genauigkeit verringern.

<figure class="help-screenshot"><a href="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp" alt="Geräte anhand aktueller Sitzung, Browser- und Plattformnamen, App-Einträgen, IP-Kontext und Alter der Zugangsdaten erkennen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Werten Sie aus dem User-Agent abgeleitete Bezeichnungen als Hinweise. Bei unerklärten Einträgen ändern Sie das Passwort oder widerrufen Sie die Sitzung. <a href="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Profil → Sitzungen** und merken Sie sich zuerst die mit **Aktuell** markierte Zeile.
2. Die Browsererkennung unterscheidet Firefox, Edge, Chrome und Safari. Trifft nichts zu, steht im Browserfeld **Unknown**.
3. Die Geräteerkennung unterscheidet iPhone, iPad, Android-Telefon/-Tablet, Mac, Windows PC und Linux. Alles andere erscheint als **Unknown device**.
4. Ein nativer Token-Eintrag behält eine erkannte Plattformbezeichnung, etwa iPhone oder Android Phone. Bei unbekanntem User-Agent erscheint stattdessen **Mobile app**. In den Zusatzangaben steht in beiden Fällen **dosya.dev app**.
5. Vergleichen Sie Bezeichnung, Orts- und IP-Kontext sowie Zeitangabe. Zwei Browser auf demselben Rechner können eigene Zugangsdaten haben. Erneutes Anmelden kann eine weitere Zeile erzeugen.
6. Verlassen Sie sich nicht allein auf die Reihenfolge. Die Liste ist nach Erstellungszeit sortiert; mobile Zusatzangaben können spätere Token-Aktivität zeigen.
7. Sichern Sie bei unbekannten Einträgen das Konto, statt auf die Web-Gültigkeit von 30 Tagen oder das mobile Erneuerungsfenster von 60 Tagen zu warten.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Dosya-Sitzungsliste mit zwei „Unknown device“-Einträgen: Firefox, Brisbane, IP-Adressen, „active now“ und eine „Current“-Markierung." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Die Gerätebezeichnungen im Bild stehen in beiden Zeilen zusammen mit Browser, Stadt, IP-Adresse und Aktivitätsangaben. <a href="/screenshots/sessions-review-2026-10-10.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

Diese Web-Liste zeigt weder Seriennummern noch Gerätenamen des Betriebssystems oder genaue Hardwaremodelle.

## Erwartetes Ergebnis

Bei jeder bekannten Zeile können Sie die Art der Zugangsdaten, die Geräteklasse, die Browser- oder App-Bezeichnung und die Zeitangaben einordnen. Unerklärte Einträge werden als Sicherheitsvorfall behandelt und durch Passwortänderung oder Sammelwiderruf entfernt.

## Weitere Anleitungen

- [Aktive Sitzungen prüfen](/account/sessions)
- [Verdächtige Aktivitäten melden](/account/suspicious-activity)

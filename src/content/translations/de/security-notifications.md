---
{
  "articleId": "hc-security-notifications",
  "locale": "de",
  "revision": 1,
  "title": "Sicherheitsbenachrichtigungen prüfen",
  "summary": "Deuten Sie verpflichtende Sicherheitsmeldungen. Vergleichen Sie Geräte und geografische Angaben. Reagieren Sie auf Änderungen an Passwort, Sitzungen, Zwei-Faktor-Schutz oder Notfallcodes.",
  "category": "account",
  "articleSlug": "security-notifications",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand der Quellen apps/api/src/lib/auth-login.ts, apps/api/src/lib/notifications/failed-attempts.ts, apps/api/src/lib/notifications/catalog.ts, apps/api/src/lib/notifications/security-login.ts und apps/api/src/lib/notifications/notify.ts geprüft. Es wurden keine Sicherheitsereignisse in der Produktion ausgelöst.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "Sicherheitsbenachrichtigungen",
    "Kontodatenschutz und Zugriff",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe5546a51a4a2bed968b76031e10b1f9bfcbcb945e142b7b3cc892094f0e336d"
}
---
Sicherheitsmitteilungen betreffen neue Anmeldegeräte, Fehlversuchsschwellen, Passwort- und E-Mail-Änderungen, Zwei-Faktor-Änderungen, neue Notfallcodes und Sitzungswiderrufe. Die meisten sind verpflichtend: E-Mails werden trotz deaktivierter Benachrichtigungen gesendet. Ein einzelner Sitzungswiderruf ist die Ausnahme. Er nutzt In-App und Push ohne E-Mail.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/security-notifications-workflow-map-2026-10-14.webp" alt="Vier Schritte: Benachrichtigung und Sicherheit öffnen, Hinweise vergleichen, bekannte oder verdächtige Aktivität unterscheiden und erneut prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vergleichen Sie anhand der Karten Gerät, Zeit und geografische Angaben. Unterscheiden Sie anschließend bekannte von verdächtiger Aktivität und prüfen Sie das gespeicherte Ergebnis. <a class="workflow-map-full" href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-light-href="/screenshots/security-notifications-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/security-notifications-workflow-map-2026-10-14-dark.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie die Mitteilung. Gleichen Sie den genauen Titel und die Zeit mit einer eigenen Aktion ab. E-Mails zu neuen Geräten enthalten Stadt, Land, IP-Adresse, Browser, Betriebssystem und absoluten Zeitstempel.
2. Werten Sie Geografie als Hinweis, nicht als Beweis. VPN, Mobilfunknetze, Unternehmensgateways und IP-Datenbanken können eine berechtigte Anmeldung an anderer Stelle erscheinen lassen.
3. Nutzen Sie bei **New sign-in from …** die Aktion **Review sessions**. Erkennen Sie die Anmeldung nicht, wählen Sie **Change password** und prüfen Sie danach die verbleibenden Sitzungen.
4. Eine Fehlversuchsmeldung erscheint beim Überschreiten einer Anmeldesperrschwelle. Die erste Passwortstufe zählt 5 Fehlversuche für dasselbe Konto und dieselbe IP, solange der zugehörige Ein-Stunden-Zähler aktiv ist. Sie sperrt diese Kombination 15 Minuten. Die Meldung nennt die gemessene Fehlversuchsspanne aus dem Prüfverlauf. Nur wenn sich dort kein Beginn ermitteln lässt, wird **15 minutes** verwendet. Laut Meldung hat niemand Zugriff erhalten. Aktivieren Sie Zwei-Faktor-Schutz, wenn die Versuche nicht von Ihnen stammen.
5. Passwortmeldungen erklären, dass alle anderen angemeldeten Sitzungen beendet wurden. E-Mail-Meldungen unterscheiden beantragte von abgeschlossenen Änderungen. Nach Abschluss kann die alte Adresse nicht mehr zur Anmeldung dienen.
6. Sichern Sie bei unerwarteter Zwei-Faktor-Aktivierung/-Deaktivierung, neuen Notfallcodes oder Sitzungswiderruf zunächst Passwort und aktuelle Sitzung. Kontaktieren Sie dann den Support.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identitätsseite im Profil mit Kontodetails und einer Seitenleiste für Passwort, Zwei-Faktor-Schutz, Sitzungen und Benachrichtigungen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Aufnahme zeigt die Sicherheitsziele links neben Kontoname, bestätigter E-Mail-Adresse und Mitgliedschaftsangaben. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

Verpflichtende Mitteilungen können laut Ereigniskatalog auch in der App und per Push erscheinen. Diese Zustellungswege sind nicht garantiert. Sicherheits-E-Mails lassen sich über die Benachrichtigungseinstellungen nicht abschalten.

## Erwartetes Ergebnis

Bei bekannten Aktionen stimmen Gerät, Zeit und Kontoänderung mit der Meldung überein. Bei fremden Ereignissen ändern Sie das Passwort, widerrufen andere Zugangsdaten, prüfen den Zwei-Faktor-Status und dokumentieren den Fall bei Bedarf beim Support. Verpflichtende Sicherheits-E-Mails nennen ihren Versandgrund und haben keine Abmeldefunktion. Gewöhnliche einzelne Sitzungswiderrufe bleiben über ihre aktivierten Kanäle ohne E-Mail sichtbar.

## Weitere Anleitungen

- [Profildetails und Kontoeinstellungen ändern](/account/profile-settings)
- [Aktive Sitzungen prüfen](/account/sessions)

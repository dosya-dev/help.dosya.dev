---
{
  "articleId": "hc-contact-support-safely",
  "locale": "de",
  "revision": 1,
  "title": "Hilfreiche Angaben für ein dosya-Support-Ticket",
  "summary": "Bereiten Sie Uhrzeit, Schritte und geschwärzte Belege für den dosya-Support vor. Halten Sie Passwörter, Notfallcodes und API-Schlüssel geheim.",
  "category": "troubleshooting",
  "articleSlug": "contact-support-safely",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand der Ansichten Hilfe und Neues Support-Ticket in apps/web/src/pages/support.tsx, Anhangprüfung in apps/web/src/components/support/attach-images.tsx und Ticket-Längenprüfung in apps/api/src/lib/validation-policy.generated.ts geprüft. Die Anhanggrenze beträgt 5 MiB (5.242.880 Bytes) entsprechend MAX_BYTES und der gemeinsamen MB-Konstante.",
  "related": [
    "hc-contact-support",
    "hc-support-privacy",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "Angaben für eine dosya-Supportanfrage",
    "sichere Angaben im Support-Ticket",
    "Support-Screenshot schwärzen",
    "API-Schlüssel nie an Support senden"
  ],
  "sourceRevision": 2,
  "sourceHash": "e1db40f21ffcd059bfdf272f41aeac16a50d7adfc9013e1b9d1d23e7c1140f9f"
}
---
Notieren Sie vor dem Senden unter **Profil** → **Hilfe erhalten** Aktion, genaue Uhrzeit und Zeitzone, erwartetes und tatsächliches Ergebnis, Client-Version und sichtbaren Fehler. Entfernen Sie Passwörter, Anmelde- und Notfallcodes, API-Schlüssel, Cookies und private Link-Token aus Nachricht und Anhängen.

Nutzen Sie angemeldet die Seite **Hilfe** für kontobezogene Hilfe. Die vollständigen Schritte finden Sie unter [dosya-Support kontaktieren](/troubleshooting/contact-support).

<figure class="help-screenshot">
  <a href="/screenshots/support-ticket-form-2026-10-12.webp"><img src="/screenshots/support-ticket-form-2026-10-12.webp" alt="dosya-Formular Neues Support-Ticket mit kurzem Betreff, technischer Kategorie und nachvollziehbaren Fehlerdetails." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Nutzen Sie Neues Support-Ticket für eine private Kontounterhaltung. Prüfen Sie Betreff, Beschreibung und jedes Bild, bevor Sie Ticket erstellen. <a href="/screenshots/support-ticket-form-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Hilfreiche Support-Angaben vorbereiten

1. Öffnen Sie unter **Profil** → **Hilfe erhalten** die Aktion **Neues Ticket**.
2. Nennen Sie unter **Betreff** die gescheiterte Aufgabe und das Ergebnis in einer Zeile.
3. Listen Sie unter **Description** die auslösenden Schritte in genauer Reihenfolge auf.
4. Ergänzen Sie Zeilen **Erwartet** und **Tatsächlich**, damit der Unterschied klar wird.
5. Ergänzen Sie unter **Description** Datum, Ortszeit und Zeitzone. Nennen Sie bei gelegentlichen Fehlern den letzten Erfolg.
6. Nennen Sie dosya-App- oder Browserversion und Betriebssystem.
7. Fügen Sie unter **Description** den genauen Fehlertext ein. Entfernen Sie vorher Token, private URLs und personenbezogene Daten.

Nutzen Sie eine harmlose Probe, wenn Sie den Fehler sicher nachstellen können. Nennen Sie bei Transfers Dateityp, ungefähre Größe, Ziel und sichtbaren Fortschritt. Bei Protokoll- oder API-Fehlern helfen Anfragemethode, HTTP-Status, Zeitstempel und eine geschwärzte Anfrage-ID.

## Diese Angaben entfernen

Senden Sie nie Passwort, Bestätigungscode, Zwei-Faktor-Code, Notfallcode, Sitzungs-Cookie, API-Schlüssel, S3-Geheimnis, WebDAV-Zugangsdaten, private Freigabe-URL oder vollständige Kartennummer. dosya-Support braucht kein Authentifizierungsgeheimnis zur Untersuchung.

Ist ein Geheimnis im Entwurf oder Screenshot sichtbar, entfernen Sie den Anhang und schwärzen Sie den Text. Wurde es schon gesendet oder offengelegt, widerrufen oder ersetzen Sie es zuerst. Teilen Sie Support danach mit, dass Sie es ersetzt haben. Bei unbekanntem Kontozugriff folgen Sie [den Schritten für verdächtige Aktivität](/account/suspicious-activity).

## Geschwärzten Screenshot vorbereiten

- Erfassen Sie nur das zum Erklären nötige Bedienelement, den Status oder Fehler.
- Verdecken Sie private Dateinamen, E-Mail-Adressen, lokale Benutzerpfade, Zahlungsdaten und Link-Token.
- Prüfen Sie das geschwärzte Bild vor dem Anhängen in voller Größe.
- Lassen Sie Beschriftung und Fehler lesbar, damit Support den Schritt erkennt.

Das Formular erlaubt je Nachricht bis zu drei PNG-, JPEG-, WebP- oder GIF-Bilder. Je Bild sind bis zu 5 MiB (5.242.880 Bytes) zulässig. Das Formular nennt dies „unter 5 MB“. Weitere Hinweise bietet [Diagnosedaten sicher weitergeben](/troubleshooting/support-privacy).

## Erwartetes Ergebnis

Das Ticket beschreibt einen nachvollziehbaren Fehler mit genügend Kontext, der keine Geheimnisse enthält. Nach erfolgreichem **Ticket erstellen** öffnet sich die Unterhaltung unter **Offen**. Ergänzen Sie spätere Belege im selben Verlauf.

## Weitere Anleitungen

- [Support mit hilfreichen Angaben kontaktieren](/troubleshooting/contact-support)
- [Diagnosedaten sicher an Support weitergeben](/troubleshooting/support-privacy)
- [Auf verdächtige Kontoaktivität reagieren](/account/suspicious-activity)

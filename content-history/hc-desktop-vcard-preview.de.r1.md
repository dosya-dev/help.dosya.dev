---
{
  "articleId": "hc-desktop-vcard-preview",
  "locale": "de",
  "revision": 1,
  "title": "vCards in der Desktop-App ansehen",
  "summary": "Prüfen Sie einen oder mehrere Kontakte in der VCF-Vorschau. Durchsuchen Sie ausgelesene Felder, kopieren Sie exakte Werte und beachten Sie die Datenweitergabe externer Kontaktlinks.",
  "category": "desktop",
  "articleSlug": "desktop-vcard-preview",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-14 lokal anhand von apps/desktop/src/renderer/components/files/VCardView.tsx, apps/desktop/src/renderer/lib/vcard.ts, apps/desktop/src/renderer/lib/file-type.ts und apps/desktop/src/main/index.ts geprüft. Bestätigt: VCF/VCard-Zuordnung, Parsing im Renderer, Suchfelder bei mehreren Kontakten, 1,2-Sekunden-Kopierbestätigung, HTTP/HTTPS-Regel für externe Links und genaue Lade-/Fehlerzustände. Kein eigener Desktop-vCard-Test gefunden. Verhalten in Produktion nicht erneut getestet.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "Desktop-vCard-Vorschau",
    "Desktop-Dateiansicht",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "6610e81e88e776fa395a2e560a39c00bb9f81c76d8e951521705bd6bf80de754"
}
---
Die vCard-Ansicht lädt eine `.vcf`- oder `.vcard`-Datei und liest Kontakte im Desktop-Renderer aus. Beim Prüfen und Suchen werden Daten nur gelesen. Sie importieren keine Kontakte in ein Adressbuch.

<figure class="help-screenshot"><a href="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp" alt="vCard-Vorschau mit Mehrkontaktsuche, ausgelesenen Details, Kopieraktionen und externen Links." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die angezeigten Kontaktkarten lassen sich nur lesen. Zwischenablage und externe Links haben jeweils eigene Datenschutzfolgen. <a href="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Öffnen Sie eine Kontaktdatei, die Sie ansehen dürfen. Behandeln Sie Kontaktdaten vertraulich: Kopieren legt den exakten Wert in die Systemzwischenablage. Das Öffnen einer Karte oder Website kann ihn an einen externen Dienst weitergeben.

## Schritte

1. Öffnen Sie die Datei und warten Sie bei **Kontakt wird geladen…**.
2. Prüfen Sie Name, Berufsbezeichnung, Organisation, Telefonnummern, E-Mail- und Postadressen, Websites, Geburtstag, Notiz und eingebettetes Foto der gewählten Karte, soweit vorhanden.
3. Bei mehreren Kontakten nutzen Sie **Kontakte suchen**. Geprüft werden vollständiger Name, E-Mail, Telefon und Organisation. Ohne Treffer erscheint **Keine Treffer**.
4. Wählen Sie eine Adresse, um das HTTP/HTTPS-Ziel in Google Maps zu öffnen, oder eine Website für den Systembrowser. Die Desktop-Navigationsregel blockiert `tel:` und `mailto:`. Nutzen Sie daher die Kopiertaste des Telefon- oder E-Mail-Felds, statt den Start einer Telefon- oder E-Mail-App zu erwarten.
5. Nutzen Sie die Kopiertaste eines Felds für den unveränderten Feldwert. Das Erfolgshäkchen bleibt etwa **1,2 Sekunden**.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktop-Dateibrowser zur Auswahl der VCF-Quelldatei ohne Kontaktimport." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Das Prüfen dieser Datei erzeugt weder Adressbucheinträge noch eine neue Dosya-Version. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Google Maps erhält die in der URL enthaltene Adresse. Websites erhalten eine normale Browseranfrage. Leeren Sie danach die Zwischenablage, wenn kopierte Kontaktdaten anderen lokalen Apps nicht weiter zugänglich bleiben sollen.

## Erwartetes Ergebnis

Die Ansicht trennt die gelesenen Kontakte und zeigt nur vorhandene Felder. Die Vorschau erzeugt weder Dosya-Datei noch Kontaktdatensatz oder Version.

## Fehlerbehebung

**„Diese Kontaktdatei ließ sich nicht lesen.“** bedeutet, dass Rohdatenanfrage oder vCard-Parsing scheiterten. Prüfen Sie, ob die gespeicherte Datei gültigen vCard-Text enthält und Ihre Sitzung Zugriff hat. Öffnen Sie die Vorschau erneut.

Fehlen erwartete Angaben, prüfen Sie das Original mit einem anderen vCard-Werkzeug. Die Ansicht kann kein Feld darstellen, das in der hochgeladenen Karte fehlt oder fehlerhaft ist.

Reagiert eine Telefonnummer oder E-Mail-Adresse nicht auf Auswahl, liegt dies an der Beschränkung externer Desktop-Navigation. Fahren Sie über die Zeile und wählen Sie **Kopieren**, um den Wert in einer anderen App zu nutzen.

## Verwandte Anleitungen

- [Desktop-App installieren](/desktop/install-and-sign-in)
- [Dateivorschau nutzen](/files/preview-files)


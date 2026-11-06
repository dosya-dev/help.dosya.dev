---
{
  "articleId": "hc-preview-vcard-contact",
  "locale": "de",
  "revision": 1,
  "title": "vCard-Kontaktdatei in der Vorschau öffnen",
  "summary": "Prüfen Sie einzelne oder mehrere vCard-Kontakte. Bearbeiten Sie unterstützte Werte sicher. Nicht angezeigte Daten bleiben beim Speichern einer neuen Version erhalten.",
  "category": "files",
  "articleSlug": "preview-vcard-contact",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/components/vcard-viewer.tsx, apps/web/src/lib/vcard.ts, apps/web/src/lib/vcard.test.ts und apps/mobile/src/contacts/vcardFile.ts geprüft. Produktive Kontaktdateien nicht geändert. Keine Aktion in Produktion ausgeführt.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "vCard-Kontaktvorschau",
    "Dokument- und Datenvorschau",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "8411ec110a9e96d192f2b3a15c8de6d4b4f79e8f8e5ec241d451302515f9ed49"
}
---
dosya erkennt VCF- oder vCard-Endungen, bevor allgemeine Textdateien geprüft werden. Die Webansicht liest einen oder mehrere Kontakte und zeigt Namen, Organisation, Titel, Telefonnummern, E-Mails, Adressen, URLs, Geburtstag, Notizen und eingebettetes Foto.

<figure class="help-screenshot"><a href="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp"><img src="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp" alt="vCard-Vorschau mit Kontaktsuche, ausgelesenen Feldern, Edit, Save und Bestätigung einer neuen Version." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie ausgelesene Felder vor Edit. Save lädt eine neue Version der Kontaktdatei hoch. <a href="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Prüfen Sie Workspace, Dateiname und Version. Nur die Vorschau ist schreibgeschützt. **Speichern** im Kontakteditor ersetzt den Inhalt durch eine neue Version.
- Telefonnummern, Adressen, Notizen, Geburtstage und Fotos sind personenbezogene Daten. Links können Daten an Telefon-, Mail-, Karten- oder Browser-App übergeben.
- Mobil werden vCards nur bis einschließlich 5 MiB synchron zu Kontakten verarbeitet. Bei größeren Dateien entfällt dieser Schritt. Im Web wird der vCard-Inhalt ohne diese mobile Grenze geladen.

## Schritte

1. Öffnen Sie eine VCF- oder vCard-Datei unter **Dateien**. Warten Sie, bis **Kontakt wird geladen…** endet.
2. Nutzen Sie bei mehreren Kontakten **Kontakte suchen**. Gesucht wird nach angezeigtem Namen, E-Mail, Telefon oder Organisation. Ohne Treffer erscheint **Keine Treffer**.
3. Wählen Sie einen Kontakt. Vergleichen Sie Name, Organisation/Titel, Telefon, E-Mail, Adresse, URL, Geburtstag, Notiz und Foto mit der erwarteten Quelle.
4. Prüfen Sie Linkziele vor dem Öffnen. Zeigen Sie auf ein Feld und wählen Sie für den genauen Wert **Kopieren**.
5. Wählen Sie zum Ändern **Bearbeiten**. Im Web sind **Name**, **Telefon** und **E-Mail** bearbeitbar. Telefontypen sind mobile, home, work, main, fax, other; E-Mail-Typen home, work, other.
6. Wählen Sie **Speichern**. Bei Erfolg erscheinen **Gespeichert** und **Kontakt als neue Version gespeichert.** Adresse, Organisation, Notizen, Foto und andere unberührte Eigenschaften bleiben in der vCard erhalten.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="dosya-Dateiansicht zum Prüfen von vCard-Name und Version vor Änderungen an Kontaktdaten." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie die umgebenden Dateiangaben, um keine gleichnamige Kontaktsicherung aus einem anderen Ordner oder einer anderen Version zu ändern. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Fehler und Wiederherstellung

**Diese Kontaktdatei ließ sich nicht lesen.** erscheint bei Downloadfehlern oder ohne erkennbaren vCard-Eintrag. Laden Sie das Original herunter und suchen Sie `BEGIN:VCARD`. Ein passendes `END:VCARD` ist Standard, aber nicht nötig: Eine begonnene, ungeschlossene Karte mit mindestens einer durch Doppelpunkt getrennten Eigenschaft wird akzeptiert. Ein leerer geschlossener `BEGIN:VCARD`/`END:VCARD`-Block gilt als namenloser Kontakt.

Die Speicherinitialisierung kann **Speichern nicht möglich** mit **Upload ließ sich nicht starten** melden. Der Upload kann stattdessen **Nicht gespeichert.** zeigen. Bei Fehlern beider Anfragen bleibt der angezeigte Kontakt unverändert. Prüfen Sie nach erfolgreichem Speichern bei Bedarf die vorige Version über **Versionen** oder stellen Sie sie dort wieder her.

## Erwartetes Ergebnis

dosya zeigt die erwarteten Kontakte und Felder, ohne sie ins Geräteadressbuch zu importieren. Erfolgreiches Bearbeiten erzeugt eine wiederherstellbare neue Cloud-Version. Nicht im Editor sichtbare Felder bleiben erhalten.

## Weitere Anleitungen

- [Dateien in der Vorschau öffnen](/files/preview-files)
- [Archiv prüfen](/files/archive-preview)

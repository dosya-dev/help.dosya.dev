---
{
  "articleId": "hc-mobile-preview-vcard",
  "locale": "de",
  "revision": 1,
  "title": "vCards auf dem Mobilgerät öffnen",
  "summary": "Sehen Sie vCards bis zur Textgrenze von 200 KiB direkt auf dem Mobilgerät an. Öffnen Sie die Kontaktansicht und beachten Sie deren separate Parsergrenze von 5 MiB.",
  "category": "files",
  "articleSlug": "mobile-preview-vcard",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-14 lokal anhand von apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/ContactsStage.tsx, apps/mobile/src/contacts/vcardFile.ts und apps/mobile/app/(tabs)/(files)/file/[id]/contacts.tsx geprüft. Das Verhalten in Produktion wurde nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "Mobile vCard-Vorschau",
    "Mobile Dokumentvorschau",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "9c488b6e21a1f4bc233dda9245e41a15742b141a95cee494a827e00e9f918a67"
}
---
Eine `.vcf`-Datei erscheint nur bis 200 KiB in der direkten Kontaktvorschau. Die erste Ansicht zeigt bis zu vier Karten anstelle des reinen `BEGIN:VCARD`-Texts. **View contact** oder **Kontakte anzeigen** öffnet die durchsuchbare Kontaktansicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" alt="Mobiler vCard-Ablauf: 200-KiB-Grenze der direkten Vorschau prüfen, View contacts öffnen, Kontaktaktionen nutzen und eine ungesperrte Datei als neue Version speichern." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Dateiansicht lädt bis zu 200 KiB. Die spätere Auswertung in der Kontaktansicht hat eine separate Schutzgrenze von 5 MiB. <a class="workflow-map-full" href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Vorschau zeigt den Anzeigenamen jedes Kontakts und die erste Telefonnummer, E-Mail-Adresse, Organisation oder **Keine Nummer**. Bei mehr als vier Karten ergänzt sie **und _N_ weitere**. Die separate Kontaktansicht lehnt Inhalte über 5 MiB ab. Diese spätere Parserprüfung erhöht die Ladegrenze der Dateiansicht von 200 KiB jedoch nicht.

## Schritte

1. Öffnen Sie die `.vcf`-Datei unter **Dateien**. Prüfen Sie, ob die angezeigte Größe für die direkte Kontaktvorschau höchstens 200 KiB beträgt.
2. Prüfen Sie die bis zu vier Karten der vCard-Vorschau und die Anzahl der übrigen Kontakte, bevor Sie die Gesamtliste öffnen.
3. Tippen Sie auf **1 Kontakt anzeigen** oder **_N_ Kontakte anzeigen**, um die Kontaktansicht zu öffnen.
4. Suchen Sie dort nach Name, Telefonnummer, E-Mail-Adresse oder Organisation. Dabei wird nichts ins Adressbuch des Geräts importiert.
5. Tippen Sie nur auf eine Telefonnummer oder E-Mail-Adresse, wenn Sie sie an die Telefon- oder E-Mail-App übergeben möchten. Das bloße Öffnen der VCF importiert nichts.
6. Ist die Datei ungesperrt, wählen Sie **Speichern** nur, wenn Sie eine neue Cloud-Version erstellen möchten. Unveränderte ausgeblendete Felder bleiben erhalten.

Vollständig gesperrte Dateien, die noch ein Passwort erfordern, sowie Dateien über 200 KiB bleiben in der Dateiansicht. Die Ersatzansicht für große Texte bietet einen Download statt einer Auswertung der Kontakte. Die Kontaktansicht selbst hat bei direktem oder bereits erfolgtem Aufruf eine separate 5-MiB-Grenze. Dateien mit reinem Lesezugriff lassen sich nur lesen. Ungesperrte Dateien können Sie in dosya bearbeiten. Speichern lädt jedoch eine neue VCF-Version hoch und fügt keine Kontakte unbemerkt zur Kontaktdatenbank des Telefons hinzu.

## Erwartetes Ergebnis

Eine VCF bis zur Grenze der Dateiansicht von 200 KiB zeigt eingelesene Kontaktnamen und nutzbare Felder ohne Import auf das Gerät. Größere Dateien bleiben in der Download-Ersatzansicht. Eine bewusste Bearbeitung erzeugt eine neue Version in dosya.

## Verwandte Anleitungen

- [Dateien auf dem Mobilgerät durchsuchen](/files/mobile-browse-files)
- [Auf dem Mobilgerät herunterladen](/files/mobile-download-file)


---
{
  "articleId": "hc-desktop-office-preview",
  "locale": "de",
  "revision": 1,
  "title": "Office-Dokumente in der Desktop-App ansehen",
  "summary": "Sehen Sie Office-Dateien als serverseitig konvertierte PDFs in der Desktop-App an. Beachten Sie die 50-MiB-Quelldateigrenze und beheben Sie Konvertierungs- oder Netzwerkfehler.",
  "category": "desktop",
  "articleSlug": "desktop-office-preview",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-14 lokal anhand von apps/desktop/src/renderer/components/files/OfficePreview.tsx, apps/desktop/src/renderer/lib/file-type.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts, apps/api/src/lib/onlyoffice/convert.ts und apps/desktop/tests/e2e/office-preview.spec.ts geprüft. Bestätigt: Formate, 50-MiB-Grenzen, Wiederholung alle 3 Sekunden, 20-Versuche-Zeitgrenze, Versionsverhalten und genaue Fehlertexte. Verhalten in Produktion nicht erneut getestet.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "Desktop-Office-Vorschau",
    "Desktop-Dateiansicht",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "7fdcd5371b128691fc7b5cc81f968b257ba8c24d4bcf615a9bbc45161ec08a58"
}
---
Die Desktop-App fordert eine PDF-Konvertierung auf dem Server an und zeigt das PDF in einer eingebetteten Ansicht nur zum Lesen. Das Dokument wird nicht allein auf Ihrem Gerät konvertiert. Die Vorschau bearbeitet das Original nicht.

<figure class="help-screenshot"><a href="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp" alt="Office-Vorschau vom serverseitigen Konvertierungsstatus zum nur lesbaren PDF im Desktop-Fenster." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Dosya konvertiert ein geeignetes Office-Original auf dem Server und bettet das temporäre PDF zum Lesen ein. <a href="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Nutzen Sie DOCX, XLSX, PPTX, DOC, XLS, PPT, ODT, ODS, ODP, RTF oder CSV bis **50 MiB**. Sie müssen angemeldet sein und die Datei ansehen dürfen. Es gibt keine eigene Rollensteuerung für die Desktop-Vorschau.

## Schritte

1. Öffnen Sie die Office-Datei unter **Dateien**.
2. Lassen Sie die Ansicht während der Serverkonvertierung bei **Vorschau wird vorbereitet…** offen. Eine laufende Konvertierung wird alle **3 Sekunden** erneut abgefragt; es gibt höchstens **20 Versuche**.
3. Lesen Sie das Ergebnis mit den eingebetteten PDF-Bedienelementen. Diese Ansicht dient dem Ansehen. Zum Ändern des Dokumentinhalts nutzen Sie den separaten Editor des Produkts.
4. Haben Sie vor dem Öffnen eine ältere Dateiversion gewählt, prüfen Sie deren Seiten. Die aktuelle Version wird getrennt von versionsspezifischen Anfragen im Cache gespeichert.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktop-Bereich Files mit dem Office-Original vor der serverseitigen PDF-Konvertierung." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Das PDF ist eine Fassung zum Ansehen. Das Office-Original bleibt das maßgebliche gespeicherte Objekt. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die temporäre PDF-Blob-URL wird beim Schließen der Komponente widerrufen. Dies betrifft nur die lokale Vorschauressource, nicht das gespeicherte Office-Dokument.

## Erwartetes Ergebnis

Die konvertierten Seiten werden im Desktop-Fenster lesbar. Das ursprüngliche Cloud-Objekt und der Versionsverlauf bleiben unverändert.

## Fehlerbehebung

Nach der Wartefrist erscheint **„Die Vorschau dauert zu lange. Laden Sie die Datei stattdessen herunter.“** Zu große Originale melden **„Die Datei ist zu groß für eine Vorschau. Laden Sie sie stattdessen herunter.“**

**„Keine Vorschau für diesen Dateityp. Laden Sie die Datei stattdessen herunter.“** meldet ein nicht unterstütztes Format. **„Server nicht erreichbar.“** deutet auf Verbindungsfehler, **„Für diese Datei ließ sich keine Vorschau erstellen.“** auf einen anderen Konvertierungsfehler. Laden Sie das Original herunter, wenn erneute Versuche keine Vorschau liefern.

## Verwandte Anleitungen

- [Desktop-App installieren](/desktop/install-and-sign-in)
- [Dateivorschau nutzen](/files/preview-files)


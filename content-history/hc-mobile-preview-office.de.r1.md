---
{
  "articleId": "hc-mobile-preview-office",
  "locale": "de",
  "revision": 1,
  "title": "Office-Dokumente auf dem Mobilgerät ansehen",
  "summary": "Nutzen Sie die serverseitige PDF-Konvertierung für die mobile Office-Vorschau. Beachten Sie die Quelldateigrenze von 50 MiB und beheben Sie Vorbereitungs- oder Zugriffsfehler.",
  "category": "files",
  "articleSlug": "mobile-preview-office",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-14 lokal anhand von apps/mobile/src/viewer/stages/OfficeStage.tsx, apps/mobile/src/viewer/officePreview.ts, apps/mobile/src/viewer/useFilePreview.ts, apps/api/src/pages/api/files/[id]/preview-pdf.ts geprüft. Verhalten in Produktion nicht getestet. Fassung wartet auf Veröffentlichung. Gezielte Quellcodeprüfung am 2026-10-23: apps/mobile/src/files/fileUrl.ts und apps/mobile/src/viewer/useFilePreview.ts fragen preview-pdf ohne Parameter für historische Versionen an. Mobile Versionsansicht bietet Wiederherstellen, keine Vorschauauswahl. Obergrenzen von 50 * 1024 * 1024 Byte für Quelle/PDF in apps/api/src/pages/api/files/[id]/preview-pdf.ts und apps/api/src/lib/onlyoffice/convert.ts bestätigt. Geprüfte allgemeine Ablaufillustration mit veralteter Einheit 50 MB entfernt, Arbeitsschritte beibehalten. Ursprüngliches Prüfdatum des Gesamtartikels beibehalten. Keine Produktionskonvertierung.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "Mobile Office-Vorschau",
    "Mobile Dokumentvorschau",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "c4433b46cb759bd6e9a96b6c617534e33f7bbe2246273024a8ec649a2f6c5994"
}
---
Für die mobile Vorschau unterstützter Office-Dateien lässt dosya die aktuelle Version auf dem Server in PDF konvertieren. Die Ansicht ist nur zum Lesen. Bearbeiten können Sie die Datei im Webeditor. Vollständig gesperrte, ausgeblendete, anderweitig unzugängliche Dateien und solche mit reinem Lesezugriff werden nicht konvertiert.

Unterstützt werden DOCX, XLSX, PPTX sowie die vom Konvertierungsdienst akzeptierten älteren DOC-, XLS- und PPT-Formate. Die Quelldatei darf höchstens 50 MiB (52.428.800 Byte) groß sein. Für das konvertierte PDF gilt dieselbe Grenze von 50 MiB. Das Konvertierungsergebnis der aktuellen Version kann im Cache liegen. Die mobile Office-Vorschau fragt die aktuelle Version an. Das Öffnen des mobilen Versionsverlaufs wählt keine ältere Fassung für die Vorschau aus.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" alt="Vier Schritte zum Öffnen eines Office-Dokuments, Warten auf die Konvertierung und Beheben von Größen- oder Vorbereitungsfehlern." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie die aktuelle Office-Datei und warten Sie auf die PDF-Konvertierung. Stoppt die Vorbereitung, folgen Sie der jeweiligen Download- oder Wiederholungsanleitung. <a class="workflow-map-full" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Dateien** im gewünschten Workspace und wählen Sie das Office-Dokument anhand seines vollständigen Namens.
2. Nutzen Sie bei einer Sperrkennzeichnung einen zulässigen Download-Weg. Die PDF-Konvertierung akzeptiert weder vollständig gesperrte Quelldaten noch solche mit reinem Lesezugriff, auch nach erfolgreicher Passworteingabe auf dem Mobilgerät.
3. Warten Sie bei **Vorschau wird vorbereitet…**. Die App prüft alle 3 Sekunden erneut und erlaubt 20 Vorbereitungsversuche.
4. Blättern Sie durch das PDF. Prüfen Sie eine Überschrift oder einen Wert aus dem Originaldokument.
5. Nutzen Sie bei **Die Datei ist zu groß für eine Vorschau. Laden Sie sie stattdessen herunter.** den Download. Die Quelle oder das konvertierte PDF überschreitet 50 MiB.
6. Prüfen Sie bei **Keine Vorschau für diesen Dateityp.** oder **Für diese Datei ließ sich keine Vorschau erstellen.** Zugriff und Format. Laden Sie dann das Original herunter oder versuchen Sie es erneut, wenn der Dienst wieder verfügbar ist.

Eine 503-Antwort bedeutet, dass die Konvertierung noch läuft. Das Dokument ist deshalb nicht beschädigt. Nach 20 Prüfungen, etwa einer Minute plus Anfragezeit, beendet die App die Abfragen und meldet, dass die Vorschau zu lange dauert. Bei nicht unterstützten Formaten erscheint ein eigener Download-Hinweis. Bei fehlenden, ausgeblendeten, gesperrten Dateien und anderen Fehlern erscheint die allgemeine Vorbereitungsmeldung.

## Erwartetes Ergebnis

Das unterstützte Dokument öffnet sich als lesbares PDF der aktuellen Version. Ist die Konvertierung nicht möglich, zeigt die Ansicht einen konkreten Größen-, Typ- oder Vorbereitungsfehler oder eine Zeitüberschreitung. Das Original bleibt zum Download verfügbar.

## Verwandte Anleitungen

- [Dateien auf dem Mobilgerät durchsuchen](/files/mobile-browse-files)
- [Auf dem Mobilgerät herunterladen](/files/mobile-download-file)


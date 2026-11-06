---
{
  "articleId": "hc-file-origin-details",
  "locale": "de",
  "revision": 1,
  "title": "Herkunft einer Datei prüfen",
  "summary": "Prüfen Sie Herkunft, hochladende Person, Zeiten, Region, Importquelle und Konto. Erfahren Sie, wie Kopieren das erfasste Erstellungsereignis ändert.",
  "category": "files",
  "articleSlug": "file-origin-details",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/components/file-detail-panel.tsx, apps/web/src/lib/helpers.ts, apps/web/src/lib/file-columns.tsx und apps/api/src/pages/api/files/[id]/copy.ts geprüft. Keine Metadaten aus Produktion abgefragt.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "Herkunft einer Datei",
    "Dateidetails und Kopieren",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "31776e56b0e98004fb403afc877a2092603a8addd9ad48a00828af17170689f0"
}
---
**Herkunft** bezeichnet den Client oder das Protokoll, mit dem der aktuelle Dateidatensatz erstellt wurde. Diese Angabe hilft im Betrieb, liefert aber weder einen lückenlosen Herkunftsnachweis noch Angaben zum früheren Ordner der Datei.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" alt="Übersicht in vier Schritten in heller und dunkler Darstellung: Dateidetails öffnen, Quelle, hochladende Person und Erstellungsdaten prüfen und Herkunft mit dem erwarteten Eingangsweg abgleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Übersicht in heller und dunkler Darstellung zeigt die Metadatenfelder, mit denen Sie den Eingang einer Datei in dosya nachvollziehen können. <a class="workflow-map-full" href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-origin-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-origin-details-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Verfügbare Angaben.** Der Tab **Details** der Vorschau zeigt immer **Größe**, **Typ**, **Region**, **Hochgeladen von**, **Erstellt** und **Geändert**. **Herkunft** erscheint nur bei gespeichertem Herkunftswert, **Synchronisiert** nur bei synchronisierten Dateien. Die Dateidetails der Dateiliste können zusätzlich die Importangaben **Quelle** und **Konto** zeigen. **Info** enthält Speicherort- und Versionsangaben, aber kein allgemeines Herkunftsfeld.

## Schritte

1. Öffnen Sie die Dateivorschau und wählen Sie **Details**. Prüfen Sie Dateiname und Datei-ID, damit Sie keine ähnlich benannte Kopie untersuchen.
2. Lesen Sie **Herkunft**, falls vorhanden, zusammen mit **Hochgeladen von**, **Erstellt** und **Geändert**. dosya ordnet gespeicherte Werte den Bezeichnungen **Web**, **Desktop**, **Mobil**, **CLI**, **WebDAV**, **S3**, **FTP** oder **Import** zu. Ohne gespeicherte Herkunft entfällt die Zeile in der Vorschau. Ein unbekannter, nicht leerer Wert erscheint als `-`. Dasselbe gilt für fehlende oder unbekannte Werte in der Herkunftsspalte der Dateitabelle.
3. Öffnen Sie bei importierten Dateien die Dateidetails der Dateiliste und vergleichen Sie **Quelle** und **Konto**. Diese Felder bezeichnen die Importverbindung und sind von der allgemeinen Herkunftsangabe getrennt.
4. Ziehen Sie **Region** und **Synchronisiert** nur für ihre jeweiligen Aussagen heran. Sie nennen weder den früheren Ordner noch die Person, die die Daten ursprünglich außerhalb von dosya erstellt hat.
5. Bei einer Kopie wird der kopierende Client als Herkunft und die ausführende Person als hochladende Person erfasst. Das gilt auch dann, wenn Quellzeitstempel und Inhaltshash intern erhalten blieben.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Campaign overview.png in der Bildvorschau mit Größe, Typ, Region, hochladender Person, Erstellungs- und Änderungszeit sowie Origin: Web." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Screenshot zeigt genau den Metadatenbereich, anhand dessen Sie den Eingang der Datei und die Angaben zum aktuellen Datensatz einordnen können. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Leiten Sie daraus keinen umfassenderen Herkunftsnachweis ab.** Die Herkunft nennt keinen Freigabeabsender, belegt keine Inhaberschaft am Inhalt und erfasst weder jede Übertragungsstation noch Verschiebungen. Verschieben ändert nur den Ordnerverweis und lässt die Herkunft bestehen. Kopieren erstellt einen neuen Datensatz und damit ein neues Eingangsereignis.

**Das Feld fehlt oder zeigt einen Strich.** Ohne Zeile in der Vorschau hat der Datensatz keine gespeicherte Herkunft. Ein Strich in der Dateitabelle kann einen fehlenden oder der aktuellen Zuordnung unbekannten Wert bedeuten. Nutzen Sie für weitere Nachforschungen die Importangaben **Quelle** und **Konto**, die hochladende Person, Zeitstempel, Aktivitätsnachweise oder Protokolle des ursprünglichen Clients.

## Erwartetes Ergebnis

Sie erkennen, mit welcher unterstützten Clientkategorie der Datensatz erstellt wurde. Sie unterscheiden sie von der hochladenden Person, der Importverbindung, der Speicherregion, dem Synchronisierungsstatus und dem Ordnerverlauf.

## Weitere Anleitungen

- [Vorschau für vollständige Dateidetails öffnen](/files/preview-files)
- [Datei ohne Änderung ihres Herkunftseintrags organisieren](/files/organize-files)
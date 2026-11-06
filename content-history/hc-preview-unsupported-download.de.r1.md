---
{
  "articleId": "hc-preview-unsupported-download",
  "locale": "de",
  "revision": 1,
  "title": "Nicht unterstützte Dateivorschau behandeln",
  "summary": "Nutzen Sie Als Text öffnen oder Herunterladen bei fehlender Vorschau. Ordnen Sie unlesbare Binärdaten richtig ein und erhalten Sie das Cloud-Original.",
  "category": "files",
  "articleSlug": "preview-unsupported-download",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/download.ts im Quellcode geprüft. Produktivverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "Nicht unterstützte Vorschau herunterladen",
    "Dokument- und Datenvorschau",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "9951ffc6d16988d48aa3d9a9e0316ab5235ce216be1b92ae552040fc85131c10"
}
---
Ohne passenden Spezialviewer zeigt dosya die Endung und meldet **Für diesen Dateityp gibt es keine Vorschau. Sie können die Datei als Text öffnen. Binärdaten erscheinen dabei unlesbar.**

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" alt="Nicht unterstützte Datei: Angaben prüfen, unlesbaren Binärtext einordnen, unbekannten Download prüfen und unveränderte Kopie in passender App öffnen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nicht unterstützte Datei: Angaben prüfen, unlesbaren Binärtext einordnen, unbekannten Download prüfen und unveränderte Kopie in passender App öffnen. <a class="workflow-map-full" href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Als Text öffnen** ist ein bewusster Diagnoseweg, keine Umwandlung. Text über 2 MB wird abgelehnt. Normalerweise warnt die Ansicht bei binären Bytes. Diese ausdrückliche Aktion akzeptiert unlesbaren Binärtext. **Herunterladen** liefert die gespeicherten Bytes unverändert, soweit Sperrmodus und Berechtigungen es erlauben.

## Schritte

1. Prüfen Sie Name, Endung, MIME-Typ und Version in Details.
2. Wählen Sie **Als Text öffnen** nur, wenn die Datei Text enthalten könnte oder Sie bewusst eine Rohansicht wünschen.
3. Deuten Sie unlesbare Binärzeichen nicht als Quelldefekt.
4. Wählen Sie **Herunterladen**, um das unveränderte Original in einer passenden App zu öffnen.
5. Prüfen Sie unbekannte ausführbare Dateien und Archive vor dem Öffnen nach Vorgaben Ihrer Organisation.
6. Öffnen Sie die Kopie in einer passenden App. Bewahren Sie die Cloud-Quelle auf, bis das Format bestätigt ist.

Vollständig gesperrte Dateien müssen vor dem Lesen entsperrt sein. Reiner Lesezugriff kann erlaubte eingebettete Vorschauen zulassen, aber Downloads blockieren. Fehlen beide Aktionen, prüfen Sie Sperre und Zugriff, statt die Endung zu ändern.

## Erwartetes Ergebnis

Die Datei wird bewusst als Text geprüft oder bytegenau für eine passende App heruntergeladen. Vorschauversuche verändern das Original nicht und garantieren keine lesbare Darstellung von Binärdaten.

## Weitere Anleitungen

- [Dateien in der Vorschau öffnen](/files/preview-files)
- [Archiv prüfen](/files/archive-preview)

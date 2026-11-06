---
{
  "articleId": "hc-preview-refresh-new-version",
  "locale": "de",
  "revision": 1,
  "title": "Vorschau nach Ersetzen einer Datei aktualisieren",
  "summary": "Aktualisieren Sie nach einem gleichnamigen Upload die Vorschau. Wählen Sie Neueste. Verwechseln Sie eine bewusst gewählte alte Version nicht mit einer veralteten Anzeige.",
  "category": "files",
  "articleSlug": "preview-refresh-new-version",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/versions.ts im Quellcode geprüft. Produktivverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "Vorschau neuer Version aktualisieren",
    "Fehlerbehebung bei Dateivorschauen",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc2917eb1629e4751827672f0c52111e4788e905f323396f1c1d6b872c31c086"
}
---
Eine gleichnamige hochgeladene Datei erzeugt am bestehenden Datensatz eine neue Version. Die Ansicht sortiert Versionen absteigend und markiert die neueste mit **Neueste**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" alt="Neue Version anzeigen: Files neu laden, denselben Dateieintrag öffnen, Latest wählen und neue Inhalte sowie Versionsnummer prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Neue Version anzeigen: Files neu laden, denselben Dateieintrag öffnen, Latest wählen und neue Inhalte sowie Versionsnummer prüfen. <a class="workflow-map-full" href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Rohdatei- und PDF-URLs enthalten die gewählte Version. Nach der bewussten Wahl einer alten Fassung unter **Versionen** kehren Sie am einfachsten durch Schließen, Neuladen der Liste und erneutes Öffnen zur neuesten zurück.

## Schritte

1. Warten Sie den erfolgreichen Ersatz-Upload und die neue Version ab.
2. Schließen Sie die Ansicht, um deren Versionswahl nicht mit der neuen Liste zu verwechseln.
3. Wählen Sie **Neu laden** im Menü einer freien Listenfläche oder laden Sie die Seite neu. Öffnen Sie denselben kanonischen Dateieintrag.
4. Öffnen Sie **Versionen** und wählen Sie die erste Zeile mit **Neueste**.
5. Prüfen Sie Versionsnummer, Uploadzeit, Größe und eine bekannte Inhaltsänderung.
6. Wird weiterhin alter Inhalt angezeigt, prüfen Sie, ob eine Version dieser Datei oder eine separate Datei mit Konfliktnamen entstand. Laden Sie dann einmal neu.

**Wiederherstellen** an einer alten Zeile schreibt Daten: Historischer Inhalt wird aktuell. Dies ist kein harmloses Neuladen. Das reine Auswählen liest die Daten nur. Aktuelle Vorschauen sind nach Datei und Version zwischengespeichert. Eine korrekt erhöhte Version erhält eine andere Quell-URL.

## Erwartetes Ergebnis

Die neu geöffnete Ansicht zeigt die als Neueste markierte Version mit neuem Inhalt. Alte Versionen bleiben wählbar. Zum bloßen Neuladen braucht es weder eine Wiederherstellung noch einen weiteren Upload.

## Weitere Anleitungen

- [Dateien in der Vorschau öffnen](/files/preview-files)
- [Nicht unterstützte Vorschau behandeln](/files/preview-unsupported-download)

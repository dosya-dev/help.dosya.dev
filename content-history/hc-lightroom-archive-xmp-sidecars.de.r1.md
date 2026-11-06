---
{
  "articleId": "hc-lightroom-archive-xmp-sidecars",
  "locale": "de",
  "revision": 1,
  "title": "Lightroom-XMP-Begleitdateien mit Originalen archivieren",
  "summary": "Archivieren Sie unveränderte Fotos mit aktuellen XMP-Begleitdateien. Prüfen Sie die Regeln zum Überspringen und den vollständig gespiegelten Lightroom-Ordnerbaum in dosya.",
  "category": "integrations",
  "articleSlug": "lightroom-archive-xmp-sidecars",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua, apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua, apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom XMP-Begleitdateien archivieren",
    "Lightroom Export und Archivierung",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "151bd87f51595f634878b3c85d7a13679282d1545f2363f074e0b7bb06881e5d"
}
---
**dosya Archive (originals)** überspringt die Bildausgabe und liest den Quellpfad jedes Originals. Mit **Include XMP sidecar files** wird eine daneben liegende `.xmp`-Datei nur dann mit hochgeladen, wenn sie tatsächlich existiert. Virtuelle Kopien werden übersprungen, da sie ein Original gemeinsam nutzen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" alt="Vier Schritte in Lightroom: dosya Archive originals und den richtigen Workspace wählen. Folder in dosya setzen und Include XMP sidecar files anlassen. Regeln zum Überspringen wählen und für bestehende XMP denselben Inhalt verlangen. Originale und aktuelle XMP-Begleitdateien im gespiegelten dosya-Ordner prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „dosya Archive originals und den richtigen Workspace wählen“ und endet mit „Originale und aktuelle XMP im gespiegelten dosya-Ordner prüfen“. <a class="workflow-map-full" href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie im Lightroom Classic-Exportdialog **dosya Archive (originals)**. Die Verbindung muss zum gewünschten Workspace führen.
2. Setzen Sie **Folder in dosya**, standardmäßig **Lightroom Originals**, und lassen Sie **Include XMP sidecar files** an.
3. Wählen Sie die Einstellung zum Überspringen vorhandener Dateien. Originale nutzen Name und Größe; XMP-Begleitdateien erfordern einen identischen Inhaltshash.
4. Vergleichen Sie beim Erneuern einer bestehenden `.xmp` zuerst die Dateien. Benennen Sie die alte dosya-Begleitdatei um oder entfernen Sie sie. Das Archiv behält den Originalnamen und kann sie nicht überschreiben.
5. Lesen Sie unter **dosya archive** die Zahlen für archivierte, vorhandene und gescheiterte Dateien, virtuelle Kopien und nicht versuchte Fotos sowie gruppierte Fehler.
6. Prüfen Sie im gespiegelten dosya-Ordner jedes passende Original und die aktuelle `.xmp`, auch erneuerte Begleitdateien, deren alten Namen Sie zuvor freigegeben haben.

Lokale Dateien werden nie verschoben oder gelöscht. Fehlt eine Begleitdatei, entsteht kein zweiter Upload. Originalnamen bleiben erhalten. Eine geänderte Begleitdatei mit belegtem Namen wird nicht als identisch übersprungen: Sie scheitert mit dem Hinweis, dass keine umbenannte Kopie erstellt wurde. Nach drei Netzwerkfehlern in Folge gelten die übrigen Fotos als nicht versucht und können erneut exportiert werden.

## Erwartetes Ergebnis

Jedes erfolgreich archivierte, nicht virtuelle Original liegt bytegenau im gespiegelten Pfad. Jede zuvor fehlende, identische oder unter freigegebenem Namen erneuerte Begleitdatei ist im Ergebnis erfasst. Am Ende steht **Your local files were not changed.**

## Weitere Anleitungen

- [Lightroom-Veröffentlichungen einrichten](/integrations/lightroom-configure-publish-service)
- [Einen unterbrochenen Upload fortsetzen](/uploading/progress-and-states)

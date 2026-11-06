---
{
  "articleId": "hc-lightroom-resume-archive-upload",
  "locale": "de",
  "revision": 1,
  "title": "Einen unterbrochenen Lightroom-Archivupload fortsetzen",
  "summary": "Setzen Sie Lightroom-Originaluploads vor 23 Stunden ohne Sitzungsaktivität fort. Überspringen Sie fertige Teile sicher und prüfen Sie gespeicherte Größe sowie Abschlusszahlen.",
  "category": "integrations",
  "articleSlug": "lightroom-resume-archive-upload",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua, apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua, apps/lightroom/tests/archive_test.lua und apps/lightroom/tests/upload_test.lua quellengeprüft. Lightroom-Produktionsverhalten nicht erprobt; diese Fassung wartet auf Veröffentlichung. Begrenzte Quellprüfung am 2026-10-23: apps/lightroom/dosya.lrdevplugin/Info.lua nennt den Dienst dosya Archive (originals), apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua das Stammfeld Folder in dosya. Nur diese zitierten Bedienelemente korrigiert. Sitzungsverhalten unverändert. Kein Produktionsupload ausgeführt.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom Archivupload fortsetzen",
    "Lightroom Export und Archivierung",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe86fac8e362a6705bcc11c6f2d4ec93dcc05ddbcca4ee1f4acf88ee4a696135"
}
---
**dosya Archive (originals)** liest Originaldateien direkt, statt sie zu rendern. Oberhalb der Einzelupload-Grenze nutzt es eine Multipart-Sitzung nach Quellpfad, Bytegröße und Änderungszeit. Ein späterer identischer Export kann mit den fehlenden Teilen fortfahren.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" alt="Vier Schritte in Lightroom: unterbrochene Quelldatei unverändert lassen, vor 23 Stunden ohne Aktivität neu starten, Archivabschluss lesen und Namen sowie Größe prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte in Lightroom: unterbrochene Quelldatei unverändert lassen, vor 23 Stunden ohne Aktivität neu starten, Archivabschluss lesen und Namen sowie Größe prüfen. <a class="workflow-map-full" href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-resume-archive-upload-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Lassen Sie das unterbrochene Original unter demselben Pfad mit derselben Größe und Änderungszeit. Jede Änderung dieser Werte beginnt bewusst eine andere Upload-Identität.
2. Öffnen Sie Lightroom Classic **Export** erneut und wählen Sie **dosya Archive (originals)**. Behalten Sie **Folder in dosya** und die XMP-Begleitdatei-Einstellung bei.
3. Starten Sie, bevor die gespeicherte Sitzung 23 Stunden ohne Aktivität war. Das Plugin fragt den Status bei dosya ab und überspringt bereits angenommene Teile.
4. Lassen Sie Lightroom laufen, bis jedes Original Erfolg oder einen benannten Fehler meldet. Fehlende lokale Bytes ergeben **Could not read the local file (…)**, keinen leeren Upload.
5. Lesen Sie unter **dosya archive** die Meldung **Archived _ files, skipped _ already in dosya, failed _.**. Virtuelle Kopien und nicht versuchte Fotos werden separat erfasst.
6. Prüfen Sie in dosya den genauen Originalnamen und die gespeicherte Bytegröße. Bei abweichender Server- und lokaler Größe lehnt der Abschluss das Ergebnis mit **Size check failed** ab.

Bis einschließlich 50 MiB werden Dateien normalerweise einzeln hochgeladen. Eine gepufferte Lightroom-Sitzung kann diese Grenze auf 8 MiB senken. Größere Dateien nutzen Multipart. Ein vorhandenes Original mit gleichem Namen und gleicher Größe wird übersprungen. Eine XMP-Begleitdatei wird nur bei übereinstimmendem gespeichertem SHA-256 übersprungen: Bearbeitungen können ihre Größe unverändert lassen.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referenz zum Fortsetzen eines unterbrochenen Originaluploads: Titelkarte der Lightroom Classic-Integration mit Blendenillustration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Fortsetzen eines unterbrochenen Originaluploads: Titelkarte der Lightroom Classic-Integration mit Blendenillustration. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ein passender unterbrochener Multipart-Upload wird fortgesetzt, ohne angenommene Teile erneut zu senden. Danach wird die gespeicherte Sitzung gelöscht. Fertige unveränderte Originale werden übersprungen. Lokale Dateien bleiben unverändert. Die Meldung erfasst jedes gewählte Foto.

Eine ungültige, gescheiterte, fehlende oder unpassende Sitzung beginnt einen neuen Upload. Ein neuer Versuch umgeht weder Kontingente noch Authentifizierungs- oder durchlaufstoppende Fehler. Beheben Sie die gemeldete Ursache vor einem weiteren Export.

## Weitere Anleitungen

- [Lightroom-Veröffentlichungen einrichten](/integrations/lightroom-configure-publish-service)
- [Einen unterbrochenen Upload fortsetzen](/uploading/progress-and-states)

---
{
  "articleId": "hc-version-upload-replacement",
  "locale": "de",
  "revision": 1,
  "title": "Ersatzdatei als neue Version hochladen",
  "summary": "Nutzen Sie „Neue Version hochladen“ für eine Ersatzdatei. Verfolgen Sie die Uploadleiste. Prüfen Sie die höhere Version, die gleiche Datei-ID und Grenzen bei gleichzeitigen Uploads.",
  "category": "files",
  "articleSlug": "version-upload-replacement",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/web/src/lib/upload-runner.ts, apps/api/src/pages/api/upload/init.ts und apps/web/src/components/file-viewer.tsx geprüft. Produktivverhalten nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "Ersatzdatei als neue Version hochladen",
    "Aktionen im Versionsverlauf",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "3181fad4f180153dc2db600034121cc973d0347c0e570af2b5da87da300c45ee"
}
---
**Neue Version hochladen** übergibt die ausgewählte lokale Datei mit der ID der bestehenden Cloud-Datei an den gemeinsamen Uploadvorgang. Der lokale Dateiname erstellt dabei keinen zweiten Cloud-Datensatz.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" alt="Übersicht in heller und dunkler Darstellung: Upload new version wählen, eine lokale Datei auswählen, Uploadleiste beobachten und neue Latest-Zeile prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Beim Ersetzen bleibt der Cloud-Datensatz bestehen. Seine neuen Daten werden als weitere Version angehängt. <a class="workflow-map-full" href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-upload-replacement-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie unter **Dateien** die Cloud-Zieldatei anhand von Name, Speicherort, Details und aktueller Version. Die Kontextmenüaktion erscheint nur mit `upload_files`.
2. Öffnen Sie ihr Menü und wählen Sie **Neue Version hochladen**. Das intern verborgene Dateiauswahlfeld nimmt eine lokale Datei für dieses Ziel an.
3. Wählen Sie die Ersatzdatei. dosya meldet sofort **Version wird hochgeladen — [lokaler Name] wird hochgeladen. Den Fortschritt sehen Sie im Upload-Bereich.**
4. Lassen Sie die App offen. Nutzen Sie die Uploadleiste für Fortschritt, Abbrechen oder Fortsetzen. Oberhalb des eingestellten Schwellenwerts nutzt der gemeinsame Uploadvorgang mehrteilige Übertragung. Tarif-, Speicher-, Dateiendungs-, Mitglieds- und Parallelitätsgrenzen gelten.
5. Öffnen Sie nach Abschluss die Zieldatei erneut und wählen Sie **Versionen**. Eine neue höchste Zeile sollte **Neueste** tragen. Die Cloud-Datei behält ihre ursprüngliche ID und Identität in der Liste.
6. Prüfen Sie die neue Zeile in der Vorschau. Vergleichen Sie Größe, MIME-Verhalten und Inhalt. Bei einem Uploadfehler prüfen Sie zuerst die Uploadleiste, bevor Sie die lokale Datei erneut auswählen. So vermeiden Sie einen unnötigen doppelten Versuch.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Versionsbereich einer Cloud-Datei mit v3 Latest und zwei erhaltenen älteren Zeilen." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Eine erfolgreiche Ersetzung ergänzt eine weitere nummerierte Zeile im Verlauf derselben Datei. <a href="/screenshots/file-versions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Grenze bei gleichzeitigen Änderungen.** Die Upload-API unterstützt `expected_version` und kann Anfragen mit veraltetem Stand ablehnen. Diese Dateiaktion übergibt derzeit aber nur Workspace-ID, Zieldatei-ID und ausgewählte Datei. Sie bindet den Upload nicht an die vor Öffnen der Dateiauswahl gesehene Version. Prüfen Sie nach Abschluss die aktuelle Version erneut, wenn andere gleichzeitig hochladen könnten.

## Erwartetes Ergebnis

Der bestehende Cloud-Datensatz erhält eine neue aktuelle Fassung, behält seine bisherigen Versionen und bleibt unter derselben Datei-ID erreichbar. Es entsteht keine gesonderte gleichnamige Dateizeile.

## Weitere Anleitungen

- [Alle Versionen der Zieldatei prüfen](/files/version-history)
- [Datensatzidentität in den Dateidetails bestätigen](/files/file-details)
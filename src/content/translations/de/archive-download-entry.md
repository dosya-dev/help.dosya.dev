---
{
  "articleId": "hc-archive-download-entry",
  "locale": "de",
  "revision": 1,
  "title": "Einen Archiveintrag herunterladen",
  "summary": "Laden Sie eine geeignete Datei aus ZIP-, ISO- oder IMG-Archiven herunter. Das gespeicherte Archiv bleibt unverändert. Zugriffsregeln für Nur ansehen gelten weiterhin.",
  "category": "files",
  "articleSlug": "archive-download-entry",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/lib/files/download-gate.ts und apps/api/src/lib/container/refusals.ts geprüft. Das Produktivverhalten wurde nicht erneut getestet.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "Archiveintrag herunterladen",
    "Archivwerkzeuge",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "2785e5d77e33de1a6b46b05ef77a86d1b975e62bb79e90fe8a0a1f0d3d0d158c"
}
---
Laden Sie einzelne Einträge herunter, wenn Sie nicht die ganze ZIP-Datei oder das Datenträgerabbild brauchen. Die Aktion streamt den gewählten Zentralverzeichniseintrag. Das in dosya gespeicherte Archiv bleibt unverändert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" alt="Einzeldownload aus einem Archiv: indizierte Datei wählen und gespeicherte lokale Kopie prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie die genaue Archivzeile und ihre Download-Aktion. Prüfen Sie die lokale Ergebnisdatei, statt den Container herunterzuladen. <a class="workflow-map-full" href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-download-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-download-entry-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Voraussetzungen

- Der Eintrag muss eine Datei mit STORE- oder DEFLATE-Komprimierung sein. Ordner, verschlüsselte Einträge und nicht unterstützte Komprimierungsverfahren lassen sich nicht streamen.
- Sie müssen das Archiv weiterhin ansehen dürfen. Auch die Prüfung für Datenkopien muss erfolgreich sein. Die Eintragsroute prüft die Rollenberechtigung `download_files` nicht gesondert. Sie lehnt Nur-ansehen-Archive und blockierende übergeordnete Nur-ansehen-, gesperrte oder ausgeblendete Ordner ab.
- Browserdownloads nutzen das eingestellte Browserziel. Die Desktop-App öffnet den nativen Speichern-Dialog und fordert den gewählten Eintragsindex an, nicht das ganze Archiv.

## Schritte

1. Öffnen Sie das Archiv unter **Dateien** und den Ordner des Eintrags.
2. Wählen Sie die Zeile. Vergleichen Sie Dateiname und unkomprimierte Größe mit der gewünschten Datei.
3. Wählen Sie **Herunterladen** im Kopfbereich des gewählten Eintrags. Ohne Inline-Darstellung nutzen Sie **Diese Datei herunterladen** auf der Ersatzkarte.
4. Wählen Sie am Desktop im Systemdialog ein lokales Ziel. Warten Sie im Browser, bis der Download abgeschlossen ist.
5. Öffnen Sie die Datei mit einem passenden lokalen Programm. Prüfen Sie Name, Größe und Inhalt, bevor Sie das Quellarchiv löschen oder ändern.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Ausgewähltes Bild zur Prüfung, ob der heruntergeladene Archiveintrag zum aufgeführten Namen und sichtbaren Inhalt passt." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vergleichen Sie bei Bildinhalten die heruntergeladene Datei mit der Eintragsvorschau und der Namens-/Größenbeschriftung in der Archivansicht. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Ablehnungen und Abhilfe

Die Download-Anfrage enthält `dl=1`. Nach erfolgreicher Vorschauprüfung folgt damit die Prüfung für Datenkopien. Hat das Archiv selbst den Sperrmodus Nur ansehen, erscheint **This file is view-only and cannot be downloaded** mit 403. Blockierende übergeordnete Ordner werden als **File not found** mit 404 verborgen. Entsperren Sie die betreffende vollständige Sperre oder lassen Sie einen Admin Sperre, Ausblendung oder Ordnerzugriff ändern. Erneutes Öffnen derselben URL umgeht diese Prüfungen nicht.

Weitere Serverantworten unterscheiden die Fehler:

- **That entry is a folder, not a file.** bedeutet, dass der gewählte Index einen Ordner bezeichnet.
- **This entry is password-protected.** bedeutet, dass dosya den Eintrag nicht entschlüsseln kann.
- **This entry uses … compression, which is not supported.** benennt das nicht unterstützte Verfahren.
- **No such entry in this archive.** ist möglich, wenn gewählte Version und Eintragsindex nicht mehr zusammenpassen.
- **Archive not found in storage.** bedeutet, dass Metadaten vorhanden sind, die Archivdaten sich aber nicht lesen lassen.

Vor dem Streamen wird die unkomprimierte Eintragsgröße auf Download-Nutzung und Übertragungslimits angerechnet. Wird die Anfrage wegen eines Nutzungs-, Egress- oder Parallelitätslimits abgelehnt, warten Sie auf das Ende einer aktiven Übertragung oder beheben Sie das Kontolimit. Versuchen Sie es dann erneut. Eine unvollständige lokale Datei ist kein geprüftes Ergebnis. Entfernen Sie sie und starten Sie den Download neu.

## Erwartetes Ergebnis

Aus dem gewählten Archivindex entsteht genau eine lokale Datei. Ihr Inhalt stimmt mit Liste und Vorschau überein. Cloud-Archiv, Versionsverlauf und alle anderen Einträge bleiben unberührt.

## Weitere Anleitungen

- [Archive prüfen](/files/archive-preview)
- [Dateivorschau](/files/preview-files)

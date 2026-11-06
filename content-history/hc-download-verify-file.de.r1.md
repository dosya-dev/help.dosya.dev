---
{
  "articleId": "hc-download-verify-file",
  "locale": "de",
  "revision": 1,
  "title": "Heruntergeladene Datei nach Name und Größe prüfen",
  "summary": "Vergleichen Sie Name und angezeigte Größe des Downloads mit den Dosya-Dateidetails. Öffnen Sie die lokale Kopie und prüfen Sie, ob die gewünschte Datei heruntergeladen wurde.",
  "category": "uploading",
  "articleSlug": "download-verify-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-15 lokal geprüft. Produktivverhalten für diese Revision nicht erprobt. Geprüfte Quellen: apps/web/src/components/file-detail-panel.tsx; apps/web/src/components/file-viewer.tsx; apps/web/src/pages/files.tsx; apps/api/src/pages/api/files/[id]/download.ts. Gezielte Quellprüfung am 2026-10-23: Bestätigt, dass apps/web/src/pages/files.tsx handleDownload sowie Download-Links in apps/web/src/components/file-detail-panel.tsx und apps/web/src/components/file-viewer.tsx das persönliche Datei-Token auslassen. apps/api/src/pages/api/files/[id]/download.ts erfordert ut für den eigenen full_lock der Datei, ermittelt Freigaben übergeordneter Ordner aber über die Identität der betrachtenden Person. Ursprünglicher Prüftermin des vollständigen Artikels beibehalten; kein produktiver Download.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "heruntergeladene Datei prüfen",
    "Download-Vorbereitung und Prüfung",
    "Dosya-Hilfe",
    "Datei hochladen"
  ],
  "sourceRevision": 6,
  "sourceHash": "83ee361d079f4f975977131c77095492a280f07857c6633338713916225f5f8b"
}
---
Die Aktion **Herunterladen** für eine Einzeldatei öffnet `/api/files/:id/download`. Geprüft werden Mitgliedschaft, Zugriff auf Dateien, Berechtigung `download_files`, Ordnerbeschränkung, Ausblendungsstatus und Sperren. Eine zulässige Anfrage leitet auf eine signierte Objekt-URL mit 300 Sekunden Gültigkeit weiter. Der Download verändert die Dosya-Datei nicht.

Unter **Dateidetails** zeigt Dosya den gespeicherten Namen und die lesbar formatierte Größe. Identifizieren Sie damit die vom Browser gespeicherte Datei. Für diesen manuellen Vergleich zeigt Dosya keine Prüfsumme an und fügt auch keine hinzu.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" alt="Vier Prüfschritte: File details öffnen, Dosya-Name und Größe notieren, Datei herunterladen und lokale Kopie vor dem Öffnen vergleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Notieren Sie den Namen der Quelldatei und die angezeigte Größe aus <strong>File details</strong> und vergleichen Sie beide mit dem abgeschlossenen lokalen Browser-Download. <a class="workflow-map-full" href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-verify-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-verify-file-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie unter **Dateien** die gewünschte Datei und öffnen Sie **Dateidetails**. Notieren Sie den vollständigen Namen, die Endung und die angezeigte **Größe**.
2. Prüfen Sie, ob Sie die aktuelle Datei statt einer älteren Version betrachten. Ein Download aus einer Versionszeile kann eine andere Bytezahl haben.
3. Wählen Sie **Herunterladen** und warten Sie auf den Abschluss im Browser. Funktioniert eine alte signierte Weiterleitung nach 300 Sekunden nicht mehr, beginnen Sie erneut in Dateien.
4. Vergleichen Sie den gespeicherten Namen in der Download-Liste des Browsers oder den Dateieigenschaften des Betriebssystems mit Dosya. Gibt es den Namen lokal schon, kann der Browser einen Zusatz anhängen.
5. Vergleichen Sie die lokale Bytezahl oder formatierte Größe mit **Dateidetails**. Berücksichtigen Sie nur die Rundung durch lesbar formatierte Einheiten.
6. Öffnen Sie die lokale Kopie mit einer vertrauenswürdigen Anwendung. Prüfen Sie typische Inhalte bevor Sie die Datei nutzen, weitergeben oder eine andere Kopie löschen.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Dosya-Liste Files mit benannten Elementen und Spalte Size vor der lokalen Download-Prüfung." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Die Liste Files liefert den Namen der Quelldatei und die angezeigte Größe für den Vergleich mit dem lokalen Download. <a href="/screenshots/download-multi-select-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die lokale Datei entspricht dem gewählten Dosya-Element: Der Originalname ist erkennbar, die Größe stimmt unter Berücksichtigung der Einheitenrundung mit den Dateidetails überein und eine vertrauenswürdige Anwendung kann sie lesen. Das Original bleibt im Workspace.

Ein lokal angehängter Namenszusatz wie `report (1).pdf` bedeutet meist, dass der Browser eine vorhandene Datei nicht überschrieben hat. Prüfen Sie Größe und Inhalt, statt eine Umbenennung in Dosya anzunehmen. **This file is view-only and cannot be downloaded** erfordert eine andere Datei oder eine Sperränderung durch ein berechtigtes Mitglied. Bei **This file is locked. Enter the lock password to access it** benötigt die direkte API das ausgestellte persönliche Datei-Entsperr-Token in der Download-Anfrage. Das aktuelle Dateien-Menü, die Download-Schaltfläche der Details und die Aktion Download im Vorschaukopf senden es nicht. Daher genügt es nicht, die Vorschau zu entsperren und diese Aktionen erneut zu wählen. Nutzen Sie einen Client, der das gültige Token sendet, oder bitten Sie eine berechtigte verwaltende Person, die Dateisperre nur dann zu entfernen, wenn der normale Download-Zugriff beabsichtigt ist. Passwortgesperrte übergeordnete Ordner nutzen eine separate persönliche Freigabe, die über Ihr Konto ermittelt wird.

## Verwandte Anleitungen

- [Zu prüfende Quelldatei herunterladen](/uploading/download-files)
- [Heruntergeladenes Dosya-ZIP-Archiv prüfen](/uploading/verify-downloaded-archive)

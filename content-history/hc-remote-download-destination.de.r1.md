---
{
  "articleId": "hc-remote-download-destination",
  "locale": "de",
  "revision": 1,
  "title": "Einen Zielordner für einen Download per URL wählen",
  "summary": "Wählen Sie Stammordner oder einen erlaubten Ordner im aktiven Workspace. Prüfen Sie die Auswahl vor dem Abruf und suchen Sie die fertige Datei an diesem Ziel.",
  "category": "integrations",
  "articleSlug": "remote-download-destination",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal mit der veröffentlichten Implementierung abgeglichen: apps/web/src/pages/integrations/remote-download.tsx, apps/api/src/pages/api/remote-downloads/index.ts, apps/api/src/lib/ingest/register.ts. Die Produktionsansicht wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Beschreibt keine unveröffentlichten Funktionen.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "Download per URL Zielordner",
    "Download per URL verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "36589b3ee2acbc6108763cd63edecb70cd6b32fbd2f3245ffa28baa8f5367a46"
}
---
Ein Download per URL wird im aktiven Workspace gespeichert: entweder im **Stammordner** oder in einem bestehenden, über **In Ordner herunterladen** gewählten Ordner. Sobald **Datei abrufen** erfolgreich ist, steht das Ziel für diesen Download fest.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" alt="Wechseln Sie vor der Eingabe in den Workspace, der die Datei erhalten soll. Wählen Sie den Zielordner und prüfen Sie seinen Namen neben dem URL-Feld. Senden Sie erst ab, wenn Workspace und Ordner stimmen. Öffnen Sie nach Abschluss das Ziel und vergleichen Sie die gespeicherte Bytezahl mit der Quelle." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wechseln Sie vor der Eingabe in den Workspace, der die Datei erhalten soll. Wählen Sie den Zielordner und prüfen Sie seinen Namen neben dem URL-Feld. Senden Sie erst ab, wenn Workspace und Ordner stimmen. Öffnen Sie nach Abschluss das Ziel und vergleichen Sie die gespeicherte Bytezahl mit der Quelle. <a class="workflow-map-full" href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-destination-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Ihre Workspace-Rolle muss Uploads erlauben. Mitglieder mit Ordnerbeschränkung bleiben automatisch in ihrem Teilbaum. Bei ihnen führt die Auswahl Stammordner zum zugewiesenen Ordneranker und nicht zum tatsächlichen Workspace-Stammordner.

Nach einem Workspace-Wechsel kann der zuvor gewählte Ordnername im Formular stehen bleiben. Die API lehnt diese Kombination mit **Folder not found in this workspace** ab. Wählen Sie daher nach jedem Workspace-Wechsel das Ziel neu.

## Schritte

1. Wechseln Sie in den Workspace, in dem die heruntergeladenen Bytes gespeichert werden sollen. Öffnen Sie erst dann **Integrationen → Direktdownload**.
2. Öffnen Sie die zunächst mit **Stammordner** beschriftete Ordnerauswahl. Durchsuchen Sie in **In Ordner herunterladen** den erlaubten Teilbaum.
3. Markieren Sie den Zielordner und wählen Sie **Auswählen**. Sein Name muss **Stammordner** neben dem URL-Feld ersetzen.
4. Fügen Sie die direkte HTTPS-Datei-URL ein. Prüfen Sie aktiven Workspace und angezeigten Ordner zusammen und wählen Sie **Datei abrufen**.
5. Bestätigen Sie **Download gestartet**. Notieren Sie Namen und Gesamtbytes der eingereihten Zeile. Während des Serverabrufs können Sie die Seite schließen.
6. Öffnen Sie bei **Fertig** den gewählten Ordner und prüfen Sie die gespeicherte Bytezahl. War der Name schon vorhanden, suchen Sie den numerischen Zusatz, etwa `report (2).pdf`.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referenz zu Zielordnern für Downloads per URL: Übersichtsseite der dosya-Downloads per URL." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu Zielordnern für Downloads per URL: Übersichtsseite der dosya-Downloads per URL. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die fertige Datei wird im Ordner gespeichert, der beim Absenden ausgewählt war. Eine gleichnamige Datei bleibt erhalten. Die importierte Datei erhält einen Namenszusatz statt einer neuen Version. Upload-Richtlinien, Speicherkontingent und Sicherungssperren gelten auch für diesen Serverabruf.

Wenn der Ordner im Papierkorb liegt, verschoben wurde oder zu einem anderen Workspace gehört, wählen Sie ein gültiges Ziel und starten Sie einen neuen Download. Einen bereits abgesendeten Download können Sie nicht umleiten.

## Weitere Anleitungen

- [Eine Datei per URL herunterladen](/integrations/remote-download)
- [Speichergrenzen verstehen](/uploading/storage-usage)

---
{
  "articleId": "hc-mobile-browse",
  "locale": "de",
  "revision": 1,
  "title": "Gesicherte Dateien auf dem Mobilgerät durchsuchen",
  "summary": "Wählen Sie den richtigen Workspace, durchsuchen Sie Cloud-Ordner, laden Sie weitere Ergebnisse und öffnen Sie gesicherte Dateien, ohne sie mit Telefonoriginalen zu verwechseln.",
  "category": "files",
  "articleSlug": "mobile-browse-files",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand der lokalen Implementierungen apps/mobile/src/files/FileBrowser.tsx, WorkspaceHeader.tsx, api.ts, hooks.ts und apps/mobile/app/search.tsx samt Tests geprüft. Produktive Inhalte wurden nicht geprüft, da diese Fassung noch nicht veröffentlicht ist.",
  "related": [
    "hc-search-files",
    "hc-preview-files",
    "hc-switch-workspaces",
    "hc-mobile-rename-file",
    "hc-mobile-move-file"
  ],
  "keywords": [
    "mobile Dateien durchsuchen",
    "mobile Dateivorschau",
    "gesicherte Fotos",
    "Cloud-Speicher",
    "Dateisicherung"
  ],
  "sourceRevision": 6,
  "sourceHash": "1be2e36dc837713f527bb2341c81f6e3aad1a17fead4be642198b8fc2d73ba42"
}
---
Unter **Dateien** sehen Sie den Inhalt des aktiven Workspace. Dabei gelten Mitgliedschaft, Ordnerbeschränkung, Sichtbarkeitsregeln, aktueller Ordner und gewählter Filter. Eine Cloud-Datei ist unabhängig von einem Original, das noch in der Fotomediathek des Telefons gespeichert ist.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" alt="Mobiler Weg zur Cloud-Datei: Workspace-Auswahl, Ordnerfilter, Suche, weitere Ergebnisse und Vorschau." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie den Workspace, bevor Sie Cloud-Dateien filtern, suchen oder aus der Liste öffnen. <a class="workflow-map-full" href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie den Tab **Dateien**. Wechseln Sie über den Workspace-Namen oben, falls die erwartete Sicherung in einem anderen Workspace liegt.
2. Öffnen Sie auf der obersten Ebene **Mobile Backup**, Ihren Gerätenamen, **Camera Roll**, dann das Aufnahmejahr und den zweistelligen Monat. Das Sicherungsmodul ordnet Medien nach dem lokalen Aufnahmemonat des Telefons ein.
3. Wählen Sie **Alle**, **Dok.**, **Bilder**, **Videos** oder **Ausgeblendet**. Ausgeblendete Ergebnisse unterliegen weiterhin Ihren Sichtbarkeitsregeln. Ein Filter gibt keine für Ihr Konto unsichtbaren Elemente frei.
4. Wählen Sie unter **Alle** die Sortierung **Neueste**, **Älteste**, **Name A–Z**, **Name Z–A**, **Größte** oder **Kleinste**. Wechseln Sie nach Bedarf zwischen Liste und Raster. Medien- und Dokumentmediatheken haben eine eigene Darstellung und bieten nicht alle Sortierungen der Hauptliste.
5. Ziehen Sie unter **Dateien** nach einem abgeschlossenen Upload nach unten, um die Liste neu zu laden. Am Listenende wird die nächste API-Seite automatisch geladen. Die erste Seite umfasst daher nicht unbedingt den ganzen Ordner.
6. Tippen Sie eine Datei an, um die unterstützte Vorschau zu öffnen. Beim Vor- und Zurückblättern sehen Sie nur bereits aus dieser Liste geladene Dateien. Laden Sie vor dem Öffnen weitere Seiten, wenn Sie auch spätere Dateien durchblättern möchten.
7. Ist der Speicherort unbekannt, wählen Sie **Suche** in der Workspace-Kopfzeile. Geben Sie unter **Dateien und Ordner suchen** einen Namen ein. Wählen Sie **Alle**, **Dateien** oder **Ordner** und sortieren Sie nach **Name A–Z**, **Name Z–A**, **Neueste zuerst** oder **Älteste zuerst**.

Suche und Ordnernavigation bleiben im aktiven Workspace. Bei einer Ordnerbeschränkung beginnt die Ansicht am erlaubten Ankerordner. Die mobile Navigation umgeht diese Beschränkung nicht. Rollenberechtigungen steuern auch **Neuer Ordner**, Umbenennen, Verschieben und Hochladen. Das Öffnen einer Datei erlaubt nicht automatisch, sie zu ändern.

Bei Live Photos kann das Raster Standbild und Bewegung zu einem sichtbaren Element zusammenfassen. Die Liste kann die zugehörige Datei darunter zeigen. Dieser Darstellungsunterschied erstellt oder entfernt keine gespeicherten Objekte.

Lässt sich eine Listenabfrage nicht laden, zeigt Dateien **Dateien nicht geladen.** und **Erneut versuchen**. **Dieser Ordner ist leer** bedeutet, dass der Ordner mit dem gewählten Filter keine sichtbaren Unterelemente enthält. Eine eingegebene Suchanfrage ohne passende sichtbare Dateien oder Ordner zeigt **Keine Treffer**. Prüfen Sie Workspace, Ordner, Schreibweise, Filter und Rolle, bevor Sie davon ausgehen, dass ein Element nicht gesichert wurde.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Downloadkarten der mobilen Clients mit Files-Tab, Workspace-Kopfzeile, Suche und Dateivorschauen." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Installieren Sie den passenden nativen Client, um Cloud-Objekte zu durchsuchen und seine plattformspezifischen Vorschauen zu nutzen. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Nach dem Neuladen des richtigen Workspaces und Ordners erscheint die gesicherte Cloud-Datei im Pfad ihres Aufnahmemonats. Sie öffnet sich in der mobilen Vorschau. Das Original in der Telefonmediathek und die gespeicherten Cloud-Daten bleiben unverändert.

Vergleichen Sie bei einer neuen Sicherung Dateinamen und Ziel mit dem Status im Tab **Sicherung**. Das Löschen des Originals auf dem Telefon entfernt die Cloud-Kopie nicht. Das Löschen oder Ändern der Cloud-Datei ist eine separate Aktion mit eigenen Workspace-Berechtigungen.

## Weitere Anleitungen

- [Dateien suchen](/files/search-files)
- [Dateivorschau öffnen](/files/preview-files)
- [Workspaces wechseln](/account/switch-workspaces)
- [Cloud-Datei mobil umbenennen](/files/mobile-rename-file)
- [Gespeicherte Datei mobil verschieben](/files/mobile-move-file)

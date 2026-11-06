---
{
  "articleId": "hc-mobile-navigate-nested-folder",
  "locale": "de",
  "revision": 1,
  "title": "Tief verschachtelten Ordner auf dem Mobilgerät öffnen",
  "summary": "Finden Sie verschachtelte Ordner über Workspace-Kopfzeile, Ordnertitel und Zurück-Verlauf. Beachten Sie, dass die Suche den ganzen Workspace umfasst.",
  "category": "files",
  "articleSlug": "mobile-navigate-nested-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/app/(tabs)/(files)/index.tsx, apps/mobile/app/(tabs)/(files)/folder/[id].tsx, apps/mobile/src/files/FileBrowser.tsx, apps/mobile/src/files/FolderRow.tsx, apps/mobile/app/search.tsx geprüft. Produktivverhalten nicht erprobt; Veröffentlichung dieser Fassung steht aus.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "mobil verschachtelte Ordner öffnen",
    "mobile Navigation und Suche",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "ccb30b4b7a0faad110bb2f3a3b833585e125e695eee962521cc89de2537e30a4"
}
---
Die mobile Ordnernavigation nutzt einen Stapel von Ansichten. Jeder Ordner öffnet eine neue Route mit seinem Namen als nativem Kopfzeilentitel. Der veröffentlichte Dateibrowser zeigt keine vollständige Pfadnavigation.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" alt="Verschachtelte Ordner öffnen: Workspace prüfen, Ordner nacheinander öffnen, aktuellen nativen Titel lesen, zurückgehen und abschließend die Dateiliste prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verschachtelte Ordner: Prüfen Sie den Workspace, öffnen Sie die Ordner nacheinander, lesen Sie Titel und Elementzahl, korrigieren Sie falsche Wege mit Zurück und prüfen Sie die Zielliste. <a class="workflow-map-full" href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Ordnerzeilen zeigen den Namen, die Elementzahl, die Sperre, gegebenenfalls die Kennzeichnung als verborgen und einen Pfeil. Die Suche im Ordnerfenster durchsucht den gesamten aktiven Workspace, nicht nur diesen Ordner.

## Schritte

1. Prüfen Sie vor dem Öffnen des Pfads den aktiven Workspace in der Dateikopfzeile.
2. Öffnen Sie den ersten Ordner. Sein Name muss als Ansichtstitel erscheinen.
3. Öffnen Sie weitere Ordner einzeln und vergleichen Sie Namen und Elementzahl mit dem gewünschten Pfad.
4. Nutzen Sie nach einem falschen Abzweig sofort den nativen Zurück-Pfeil. Eine Auswahl von Pfadsegmenten gibt es nicht.
5. Prüfen Sie am Ziel Titel, erwartete Dateien, Filterchip, Sortierung und Listen- oder Rasteransicht.
6. Öffnen Sie die Zieldatei und prüfen Sie Namen und Vorschau vor dem Speichern, Teilen, Verschieben oder Löschen.

### Suche innerhalb eines Ordners

Die Lupe in der Ordnerkopfzeile öffnet **Suche**. Die API-Abfrage ist aber nur auf den aktiven Workspace begrenzt. Treffer können aus anderen Ordnern stammen. Die Ergebniszeilen zeigen keinen Ordnerpfad. Unterscheiden Sie gleichnamige Dateien anhand der Größe, des Datums des Hinzufügens, der Vorschau und der Details.

### Lade- und Zugriffszustände

**Dateien nicht geladen.** bietet **Erneut versuchen** an und bedeutet keinen leeren Ordner. **Dieser Ordner ist leer** heißt: Die Liste wurde ohne sichtbare Zeilen geladen. Ein Schlosssymbol weist auf Zugriffsbeschränkungen hin. Ordnerbeschränkte Rollen können möglicherweise nicht oberhalb oder außerhalb ihres Stammordners navigieren.

Herunterziehen lädt den aktuellen Ordner neu. Nahe dem Listenende werden weitere Seiten geladen. Halten Sie einen großen Ordner erst für vollständig, wenn die Ladeanzeige am Listenfuß nicht mehr läuft.

## Erwartetes Ergebnis

Die native Kopfzeile nennt auf jeder Ebene den aktuellen Ordner. Zurück führt im Navigationsstapel eine Ebene zurück. Die Zielliste gehört zum gewählten Workspace und zur Ordnerroute. Die Suche bleibt Workspace-weit.

## Weitere Anleitungen

- [Dateien auf dem Mobilgerät durchsuchen](/files/mobile-browse-files)
- [Mobiles Konto wechseln](/account/mobile-switch-account)

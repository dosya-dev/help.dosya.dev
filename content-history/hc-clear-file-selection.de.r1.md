---
{
  "articleId": "hc-clear-file-selection",
  "locale": "de",
  "revision": 1,
  "title": "Eine Mehrfachauswahl zurücksetzen",
  "summary": "Heben Sie in der Sammelleiste unter Dateien die Auswahl aller Dateien und Ordner auf. Beachten Sie automatische Rücksetzungen und vermeiden Sie Aktionen mit veralteter Auswahl.",
  "category": "files",
  "articleSlug": "clear-file-selection",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode lokal am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/web/src/hooks/use-files-listing.ts, apps/web/src/lib/files-request.ts und apps/web/src/lib/library-request.ts geprüft. Die Auswahl wurde nicht auf der produktiven Dateien-Seite erprobt.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "Dateiauswahl zurücksetzen",
    "Sammelaktionen für Dateien",
    "Dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "2096885fd11a1cba87f47c0703f116210778ac6ad14a475b1497f28ac8c4f9cc"
}
---
Die Browserseite **Dateien** hält gewählte Datei- und Ordner-IDs im Client-Arbeitsspeicher. **Zurücksetzen** leert beide Mengen ohne API-Aufruf. Gespeicherte Objekte oder Serveraufträge ändern sich nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" alt="Files-Sammelleiste mit Auswahlzahl und Clear zum Aufheben aller Datei- und Ordnermarkierungen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nutzen Sie Clear in der Sammelleiste. Prüfen Sie, dass Auswahlzahl und alle Markierungen verschwinden. <a class="workflow-map-full" href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Nutzen Sie **Dateien** im Browser; die beschriebene Sammelleiste gehört zum Web.
- Prüfen Sie vorher die Auswahlzahl, etwa **3 ausgewählt**, um das vollständige Zurücksetzen zu erkennen.
- Brechen Sie offene Lösch- oder andere Bestätigungen zuerst ab. Zurücksetzen nimmt bereits gestartete Anfragen nicht zurück.

## Schritte

1. Suchen Sie markierte Zeilen oder Karten. Ordner und Dateien werden gemeinsam gezählt.
2. Wählen Sie in der Sammelleiste **Zurücksetzen** neben **Alle auswählen**.
3. Warten Sie die Einklappanimation von 140 ms ab; bei reduzierter Bewegung erfolgt sie sofort.
4. Prüfen Sie, dass Auswahlzahl, Häkchen, Ringe und Zeilenmarkierungen zum normalen Zustand zurückkehren.
5. Beginnen Sie die nächste Auswahl bei null.

Ein Wechsel von Workspace, Ordner, Filter, Gruppe, Suchtext, Sortierung, normaler Listenseite, Art der Mediathek oder deren Sortierung setzt die Auswahl automatisch zurück. Eine Hintergrundaktualisierung leert sie nicht bloß wegen geänderter Zeilen.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Files-Übersicht zur Prüfung, dass nach dem Zurücksetzen keine Karte, Datei- oder Ordnerzeile markiert bleibt." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Eine leere Auswahl lässt die Files-Ansicht unverändert und deaktiviert die Sammelleiste. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Auswahlzahl ist null; die Sammelleiste ist inaktiv und eingeklappt. Kein Sammelendpunkt erhält eine Anfrage. Dateien, Ordner, Favoriten, Gruppen, Versionen und Speicherbelegung bleiben unberührt.

Es gibt keinen Rückgängig-Eintrag, da nur die lokale Auswahl in der Oberfläche zurückgesetzt wird. Wählen Sie nach einem Versehen die nötigen Elemente erneut.

## Fehlerbehebung

**Zurücksetzen fehlt.** Die Sammelleiste erscheint erst nach mindestens einem Klick auf ein Kontrollfeld oder einem Modifikatorklick. Ohne Markierung ist nichts mehr zurückzusetzen.

**Beim Schließen blinkt die alte Zahl.** Die Komponente hält die letzte Zahl während der 140 ms dauernden Einklappanimation bewusst fest, damit nicht kurz null erscheint. Bei leerer Auswahl lässt sich die Sammelleiste nicht anklicken.

**Eine Sammelaktion lief weiter.** **Zurücksetzen** stoppt keine bereits angefragte Verschiebung, Löschung, Wiederherstellung oder Archiverstellung. Lesen Sie das Ergebnis und laden Sie den betreffenden Ordner neu.

## Weitere Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Dateien verschieben und umbenennen](/files/move-and-rename)


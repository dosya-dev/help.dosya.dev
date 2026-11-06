---
{
  "articleId": "hc-archive-browse",
  "locale": "de",
  "revision": 1,
  "title": "Ordner in einem Archiv durchsuchen",
  "summary": "Durchsuchen und filtern Sie Ordner in ZIP-, ISO- und IMG-Dateien ohne Entpacken. Beachten Sie Listengrenzen und unvollständige Archivergebnisse in dosya.",
  "category": "files",
  "articleSlug": "archive-browse",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/lib/zip/central-directory.ts und apps/api/src/lib/container/iso/directory.ts geprüft. Das Produktivverhalten wurde nicht erneut getestet.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "Archiv durchsuchen",
    "Archivwerkzeuge",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "8ba601d1236cda44ffd910a5e068d8b24677f7bda14235e593831853e1053669"
}
---
Im Archivbaum prüfen Sie verschachtelte Pfade, ohne dosya-Ordner anzulegen oder Eintragsdaten zu kopieren. Browser und Desktop nutzen einen aufklappbaren Baum. Mobilgeräte zeigen jeweils eine Ordnerebene.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-browse-workflow-map-2026-10-14.webp" alt="Archivsuche mit eingeklappten Ordnern, Namensfilter, verschachtelten Ergebnissen und Hinweis auf eine unvollständige Liste." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie nur nötige Ordner. Zeigen Sie dann passende untergeordnete Einträge mit dem Filter an, ohne das Archiv zu entpacken. <a class="workflow-map-full" href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-browse-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-browse-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Funktionsweise des Baums

Der Dienst liest ZIP-Zentralverzeichnis- oder ISO-9660-Ordnereinträge und liefert sicher darstellbare Einträge. Archivdateien werden über ihren Verzeichnisindex adressiert, nicht über einen vom Aufrufer angegebenen Entpackpfad. Die Oberfläche bildet Ordner aus bereinigten Namen. Das Durchsuchen ändert nur den lokalen Zustand der Oberfläche und entpackt den Container nicht im Speicher.

Ordner sind zunächst eingeklappt und zeigen die Zahl aller enthaltenen Dateien. Öffnbare Dateien zeigen ihre unkomprimierte Größe. Ein Schloss kennzeichnet passwortgeschützte Einträge. Ein anderes Symbol kennzeichnet nicht unterstützte Komprimierung. Deaktivierte Zeilen bleiben fokussierbar, damit Menschen, die Tastatur und Screenreader nutzen, den Ablehnungsgrund hören können.

## Schritte

1. Öffnen Sie das Archiv. Warten Sie, bis **Archivinhalte** die Ladezeilen ersetzt.
2. Wählen Sie eine Ordnerzeile oder drücken Sie bei Tastaturfokus Enter oder die Leertaste, um sie zu öffnen. Wiederholen Sie dies für tiefere Ordner.
3. Wählen Sie die Zeile erneut, um den Zweig einzuklappen. Dabei gehen keine Archivdaten verloren und keine werden geändert.
4. Geben Sie unter **Einträge filtern** einen Namensteil ein. Die Groß-/Kleinschreibung wird nicht berücksichtigt. Passende Dateien bleiben sichtbar, übergeordnete Ordner öffnen sich für die Suche automatisch.
5. Leeren Sie das Feld, um zu den manuell geöffneten Ordnern zurückzukehren. Der Filter durchsucht keine Dateiinhalte.
6. Bei **Die ersten X von Y Einträgen werden angezeigt.** unten im Baum ist das Ergebnis unvollständig. Prüfen Sie bekannte Namen im gelieferten Teil oder laden Sie das ganze Archiv herunter, um lokal eine vollständige Liste zu erhalten.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Bilddatei als Beispiel für den Inhalt, der über einen verschachtelten Archivpfad im Eintragsbaum erreichbar ist." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Folgen Sie dem verschachtelten Pfad und wählen Sie eine Datei am Ende des Zweigs. Vergleichen Sie ihren sichtbaren Inhalt mit dem Dateinamen in diesem Zweig. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Grenzen und ungewöhnliche Archive

Eine Antwort enthält höchstens 20.000 Einträge. Die Verarbeitung von ZIP- und ISO-Verzeichnissen ist auf 16 MiB, alle dekodierten Namen zusammen auf 2 MiB und ISO-Durchläufe auf 400 Verzeichnislesevorgänge begrenzt. Überschrittene Namens- oder Eintragsbudgets können unvollständige Listen ergeben. Bei größeren Strukturen kann stattdessen HTTP 413 mit der Aufforderung zum Archivdownload erscheinen.

Ein leeres Ergebnis zeigt **Dieses Archiv ist leer.** Das Archiv kann tatsächlich leer sein, oder unbrauchbare Anzeigenamen wurden beim Aufbau des sicheren Baums entfernt. Es wird kein leerer dosya-Ordner angelegt.

Fehlt ein bekannter Pfad, leeren Sie zuerst **Einträge filtern**, öffnen Sie übergeordnete Ordner erneut und prüfen Sie den Kürzungshinweis. Prüfen Sie dann die geöffnete Dateiversion. Laden Sie das Original zur lokalen Prüfung herunter, wenn die Verzeichnisgrenzen des Servers eine vollständige Liste verhindern.

## Erwartetes Ergebnis

Die Dateiansicht zeigt die gelieferte Hierarchie und ermöglicht den Zugriff auf den gewünschten sicher darstellbaren Eintrag. Eintragsdaten werden erst bei Vorschau, Download oder Speichern übertragen. Das Durchsuchen selbst ändert den Cloud-Speicher nicht.

## Weitere Anleitungen

- [Archive prüfen](/files/archive-preview)
- [Dateivorschau](/files/preview-files)

---
{
  "articleId": "hc-search-current-folder",
  "locale": "de",
  "revision": 1,
  "title": "Im richtigen Ordner suchen",
  "summary": "Suchen Sie Datei- und Ordnernamen im aktuellen dosya-Ordner. Unterordner werden nicht durchsucht; die Suche wartet 300 ms. Erfahren Sie, warum Treffer fehlen.",
  "category": "files",
  "articleSlug": "search-current-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 wurden die Dateien apps/web/src/pages/files.tsx, apps/web/src/lib/files-request.ts, apps/api/src/pages/api/files/index.ts und apps/api/src/lib/repo/repo-d1/listing.ts lokal geprüft. Produktive Suchdaten wurden nicht abgerufen. Die begrenzte Korrektur der Ordnersuche vom 2026-10-22 wurde anhand von apps/api/src/lib/listing/folder-listing-core.ts und apps/api/src/pages/api/files/index.search-sort.unit.test.ts geprüft: Die Namenssuche im aktuellen Ordner filtert Ordner- und Dateieinträge. Unterordner werden nicht rekursiv durchsucht. Datum und Geltungsumfang der Gesamtprüfung und der Aufnahmen bleiben unverändert. Es wurde keine Suche im Produktivbetrieb ausgeführt.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "Suche im aktuellen Ordner",
    "Suche, Sortierung und Ansichten",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "a484922c74ee241190fd97c64fe3d81bfca75f8a66c1ebac5111866a146d7d5b"
}
---
Das Feld **Dateien suchen …** sucht Datei- und Ordnernamen direkt in dem Ordner, der in der Pfadnavigation angezeigt wird. Eine gesonderte Bereichsauswahl gibt es nicht. Treffer in tiefer liegenden Ordnern werden nicht einbezogen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" alt="Suche im aktuellen Ordner: Pfadnavigation, Dateinameneingabe, Anzeige nach 300 Millisekunden, direkte Inhalte und Seitennavigation." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie den Ordner und durchsuchen Sie direkte Dateieinträge. Prüfen Sie die Pfadnavigation, wenn ein Treffer außerhalb des Suchbereichs liegt. <a class="workflow-map-full" href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-current-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-current-folder-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie im Web **Dateien**. Nutzen Sie die Pfadnavigation oder öffnen Sie Ordner, bis Sie den Zielordner erreichen. Bei einer Ordnerbeschränkung für Mitglieder ist der scheinbare Stammordner der zugewiesene Ausgangsordner. Darüber hinaus reicht die Suche nicht.
2. Klicken Sie auf **Dateien suchen …** und geben Sie einen Namensteil ein. Bei ASCII-Text wird nicht zwischen Groß- und Kleinschreibung unterschieden. % und _ gelten als normale Zeichen, nicht als Platzhalter.
3. Warten Sie nach der letzten Eingabe 300 ms. dosya schreibt den Suchtext in den URL-Parameter `q` und setzt die Ergebnisseite auf Seite 1 zurück.
4. Prüfen Sie passende Datei- und Ordnereinträge direkt in diesem Ordner. Auch Ordnernamen werden gefiltert. Dateien in einem passenden Unterordner erscheinen erst, wenn Sie diesen öffnen.
5. Nutzen Sie **Zurück** oder **Weiter**, wenn **Seite X von Y** angezeigt wird. Die Web-App fragt 100 Einträge pro Seite ab. Die API akzeptiert Seitengrößen von 10 bis 500.
6. Wechseln Sie für die Suche in einen anderen Ordner, ohne den Suchtext zu löschen. Die Ordnernavigation übernimmt `q`, durchsucht die neuen direkten Inhalte und setzt die Seitennavigation zurück.

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Dateiergebnisse mit Pfadnavigation und Seitennavigation. Sichtbare Unterordner dienen der Navigation, nicht als rekursive Dateitreffer." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Dateiergebnisse mit Pfadnavigation und Seitennavigation. Sichtbare Unterordner dienen der Navigation, nicht als rekursive Dateitreffer. <a href="/screenshots/search-files-results-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das Ergebnis enthält aufgelistete, nicht gelöschte Dateieinträge, deren Name den Suchtext enthält und deren Ordner-ID genau dem aktuellen Pfad entspricht. Bei einer eigenen Sperre `full_lock` kann ein Eintrag weiterhin als eingeschränkt angezeigt werden. Entsperren Sie ihn, bevor Sie die Dateiinhalte öffnen. Im Stammordner des Workspace gilt dieselbe Regel für die dortigen Dateien. Die Suche berücksichtigt keine Dokumenttexte, Audio-Tags, Kommentare oder sonstigen Metadaten.

Die Suche liest nur Daten. Sie berücksichtigt Dateiberechtigungen, Ordnerbeschränkungen, Regeln für ausgeblendete Dateien und die Sichtbarkeit vollständig gesperrter Elemente. Durch Leeren der Suche erhält ein Mitglied keinen zusätzlichen Zugriff.

## Fehlerbehebung

- **Ein Treffer in einem Unterordner fehlt.** Öffnen Sie den Unterordner. Die beibehaltene Suche läuft dort erneut. Die Suche im aktuellen Ordner ist bewusst nicht rekursiv.
- **Ordner stehen neben passenden Dateien.** Der Suchtext filtert Datei- und Ordnernamen. Ein passender Ordner dient der Navigation; seine Dateien sind keine rekursiven Treffer.
- **„Keine Dateien passen zu Ihrer Suche“ erscheint.** Entfernen Sie Satzzeichen oder kürzen Sie den Namensteil. Warten Sie anschließend die Eingabeverzögerung ab.
- **„Dieser Ordner ließ sich nicht laden.“ erscheint.** Lesen Sie den genauen Fehler darunter und wählen Sie **Wiederholen**. Hat sich Ihr Zugriff geändert, wechseln Sie zurück in einen Ordner Ihres zugewiesenen Bereichs.

## Weitere Anleitungen

- [Dateien suchen](/files/search-files)
- [Dateien organisieren](/files/organize-files)

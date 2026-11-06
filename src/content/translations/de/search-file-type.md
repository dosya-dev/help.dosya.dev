---
{
  "articleId": "hc-search-file-type",
  "locale": "de",
  "revision": 1,
  "title": "Suchergebnisse nach Dateityp filtern",
  "summary": "Durchsuchen Sie Fotos, Videos oder Dokumente nach unterstützten Dateiendungen in allen zugänglichen dosya-Ordnern. Laden und prüfen Sie im Web alle Treffer.",
  "category": "files",
  "articleSlug": "search-file-type",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/library-request.ts, apps/web/src/components/library/library-view.tsx und apps/api/src/lib/library/kinds.ts geprüft. Mediathek-Ergebnisse im Produktivbetrieb wurden nicht abgerufen.",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "Suche Dateityp",
    "Suche, Sortierung und Ansichten",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "52f1ce126def21d0e185f6d85a9293b2e5e6427503e472a2a317187259d6f994"
}
---
Die Seitenleisteneinträge **Bilder**, **Videos** und **Dokumente** öffnen Web-Mediatheken für alle zugänglichen Ordner im Workspace. Sie beschränken sich nicht auf den Ordner der Pfadnavigation. Sie prüfen weder Dateiinhalte noch leiten sie den Typ aus MIME-Daten ab.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-file-type-workflow-map-2026-10-14.webp" alt="Dateityp-Mediatheken: Bilder, Videos und Dokumente wählen, Namen suchen, nach Datum sortieren und jeweils bis zu 60 Elemente laden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie eine nach Dateiendungen gefilterte Mediathek. Suchen Sie darin nach Namen und laden Sie weiter, bis laut Gesamtzahl alle zugänglichen Treffer vorhanden sind. <a class="workflow-map-full" href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Unterstützte Dateiendungen

- **Bilder** enthält .png, .jpg, .jpeg, .gif, .svg, .webp, .bmp, .heic, .heif, .avif, .tif und .tiff.
- **Videos** enthält .mp4, .mov, .avi, .mkv, .webm, .m4v, .3gp, .mpg, .mpeg und .wmv.
- **Dokumente** enthält .pdf, .doc, .docx, .xls, .xlsx, .ppt, .pptx, .csv, .txt, .md, .rtf, .odt, .ods, .odp und .epub.

Dateien mit anderen Endungen erscheinen in keiner der drei Mediatheken.

## Schritte

1. Öffnen Sie im Web **Dateien**. Wählen Sie in der Seitenleiste **Bilder**, **Videos** oder **Dokumente**. Ihre Rolle muss Zugriff auf die Dateiseite gewähren. Ordnerbeschränkte Mitglieder sehen nur Ergebnisse ihres zugewiesenen Unterbaums.
2. Nutzen Sie das passende Feld: **Fotos suchen …**, **Videos suchen …** oder **Dokumente suchen …**. Nach 300 Millisekunden wird ohne Beachtung der Groß-/Kleinschreibung nach Namensteilen gesucht. % und _ gelten als normale Zeichen.
3. Wählen Sie eine Datumssortierung. Fotos bieten **Aufnahmedatum: neueste zuerst**, **Aufnahmedatum: älteste zuerst** und **Upload-Datum · neueste zuerst**. Bei Videos und Dokumenten beginnen die ersten beiden Angaben mit **Erstellungsdatum**.
4. Prüfen Sie Monatsgruppen und Gesamtzahl. Die erste Anfrage lädt höchstens 60 Elemente.
5. Gibt es weitere Treffer, wählen Sie **Noch N Dateien laden**. Es werden höchstens 60 weitere Elemente geladen. Am Ende erscheint **Das sind alle N Fotos.**, **Das sind alle N Videos.** oder **Das sind alle N Dokumente.**

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="Referenz der dosya-Ergebnisliste zum Prüfen von Dateinamen und Zahlen in einer nach Dateiendungen gefilterten Foto-, Video- oder Dokumentmediathek." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie Dateinamen und die Zahl geladener Elemente im Verhältnis zur Gesamtzahl, bevor Sie einen Treffer aus der gewählten Mediathek öffnen. <a href="/screenshots/search-files-results-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Jeder Treffer hat eine Endung des gewählten Typs und liegt im Zugriffsbereich des Mitglieds. Gelöschte Dateien sind ausgeschlossen. Ohne Berechtigung zum Ausblenden von Dateien erscheinen weder ausgeblendete Dateien noch Nachfahren ausgeblendeter Ordner. Wer ausgeblendete Elemente verwalten darf, kann sie sehen. Eine Datei mit eigener Sperre kann als eingeschränktes Element sichtbar bleiben. Nachfahren eines vollständig gesperrten Ordners bleiben von der Mediathek ausgeschlossen, bis das Mitglied ein noch gültiges Ordner-Entsperrtoken hat. Die Suche prüft nur Dateinamen. Passender Text im Dokument allein führt nicht zu einem Treffer.

Mit **Alle** verlassen Sie die Mediathek und kehren zum Ordner aus der URL zurück. Typauswahl und Suche lesen nur Daten. Sie konvertieren oder verschieben keine Dateien und ändern keine Dateischlagwörter.

## Fehlerbehebung

- **Die Mediathek meldet keine Treffer.** Suchen Sie nach einem kürzeren Namensteil oder leeren Sie das Feld.
- **Ein bekanntes Format fehlt.** Vergleichen Sie die letzte Dateiendung mit den Listen oben. Andere Endungen gehören bewusst nicht zu diesen Mediatheken.
- **Nur ein Teil der Gesamtzahl ist sichtbar.** Nutzen Sie **Noch N Dateien laden**, bis die Abschlussmeldung erscheint.
- **Ihre Fotos ließen sich nicht laden., Ihre Videos ließen sich nicht laden. oder Ihre Dokumente ließen sich nicht laden. erscheint.** Lesen Sie den Fehler und wählen Sie **Wiederholen**.

## Weitere Anleitungen

- [Dateien suchen](/files/search-files)
- [Dateien organisieren](/files/organize-files)

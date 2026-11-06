---
{
  "articleId": "hc-mobile-open-same-name-result",
  "locale": "de",
  "revision": 1,
  "title": "Gleichnamige mobile Suchtreffer sicher unterscheiden",
  "summary": "Unterscheiden Sie gleichnamige mobile Suchtreffer anhand von Workspace, Größe, Datum, Vorschau und Details. Beachten Sie, dass der Ordnerpfad fehlt.",
  "category": "files",
  "articleSlug": "mobile-open-same-name-result",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/app/search.tsx, apps/mobile/src/files/search-view.ts, apps/mobile/src/files/FileRow.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/viewerModel.ts geprüft. Produktivverhalten nicht erprobt; Veröffentlichung dieser Fassung steht aus.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "gleichnamigen mobilen Suchtreffer öffnen",
    "mobile Navigation und Suche",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "f5e9699c6c3619e1373b0df48a7db897b15114ae4dd5c22ce60343ff2f2399ed"
}
---
Die mobile Suche umfasst den aktiven Workspace. Dateizeilen zeigen den Namen, die Größe, das Datum des Hinzufügens sowie Sperr- und Freigabesymbole. Den Pfad des übergeordneten Ordners zeigen sie nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" alt="Gleichnamige Suchtreffer: aktiven Workspace prüfen, Dateien filtern und sortieren, Größe und Datum vergleichen, Vorschau und erweiterte Dateidetails prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Gleichnamige Suchtreffer: Prüfen Sie den Workspace, filtern Sie auf **Files**, sortieren Sie Kandidaten, vergleichen Sie Größe und Datum und prüfen Sie Vorschau und Details vor jeder Aktion. <a class="workflow-map-full" href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Sortiert wird die abgerufene Ergebnisseite innerhalb der App. Zur Wahl stehen **Name A–Z**, **Name Z–A**, **Neueste zuerst** und **Älteste zuerst**. Im Tab **Alle** bleiben Ordner vor Dateien.

## Schritte

1. Prüfen Sie den Workspace in der Kopfzeile, bevor Sie **Suche** öffnen.
2. Geben Sie genug vom Dateinamen ein, um die Treffer einzugrenzen. Wählen Sie dann den Tab **Dateien**.
3. Nutzen Sie **Neueste zuerst** oder **Älteste zuerst**, wenn das Datum des Hinzufügens das klarste Merkmal ist.
4. Vergleichen Sie Größe, Datum, Schlosssymbol und Symbol für aktive Links jeder gleichnamigen Zeile.
5. Öffnen Sie einen Kandidaten, prüfen Sie die Vorschau und die unter **Dateidetails** verfügbaren Angaben zu Art, Zeitstempeln, hochladender Person, Region, Version, Links und Endung.
6. Kehren Sie zur Suche zurück und wiederholen Sie dies, bis der Inhalt stimmt. Erst dann speichern, teilen, umbenennen, verschieben oder in den Papierkorb legen.

### Was mobile Suchtreffer nicht zeigen

Weder Ergebniszeilen noch erweiterte Dateidetails zeigen den übergeordneten Ordnerpfad. **Gespeichert in** nennt die Stadt der Speicherregion, keinen Ordner. Ist die Ordnerzuordnung entscheidend, navigieren Sie über die bekannte Ordnerstruktur oder nutzen Sie einen anderen Dosya-Client, der diesen Kontext zeigt.

Ein direkt geöffneter Suchtreffer hat auch keine Liste benachbarter Dateien aus der Ordnervorschau. Durch benachbarte Ordnerdateien zu wischen, ist hier deshalb kein verlässlicher Vergleich.

### Fehler und veraltete Hinweise

Das Symbol für aktive Freigabelinks identifiziert keinen Inhalt. Es zeigt nur einen oder mehrere Links an. Die Versionsnummer erscheint nur oberhalb von Version 1, Geändert nur bei Abweichung von Hinzugefügt. Bei Vorschaufehlern gibt es **Wiederholen**. Der Fehler beweist nicht, dass es die falsche gleichnamige Datei ist.

## Erwartetes Ergebnis

Die bearbeitete Datei entspricht dem gewünschten Inhalt und den verfügbaren Metadaten im bestätigten Workspace. Bleiben Kandidaten wegen fehlender Ordnerpfade ununterscheidbar, halten Sie an und prüfen Sie die Ordnerstruktur.

## Weitere Anleitungen

- [Dateien auf dem Mobilgerät durchsuchen](/files/mobile-browse-files)
- [Mobiles Konto wechseln](/account/mobile-switch-account)

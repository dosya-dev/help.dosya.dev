---
{
  "articleId": "hc-duplicates-select-all-but-newest",
  "locale": "de",
  "revision": 1,
  "title": "Alle Duplikate außer dem neuesten auswählen",
  "summary": "Nutzen Sie Alle außer der neuesten wählen als Ausgangspunkt. Prüfen Sie die Wahl nach Erstellungszeit in jeder Gruppe und behalten Sie die tatsächlich nützliche Kopie.",
  "category": "files",
  "articleSlug": "duplicates-select-all-but-newest",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/duplicates.tsx, apps/api/src/lib/duplicates/group.ts und apps/api/src/pages/api/files/batch-delete.ts geprüft. Keine Produktionslöschung durchgeführt.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Alle außer neuestem Duplikat wählen",
    "Bereinigung von Dateiduplikaten",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "d90c573aa30db5502301d602ab4593c8e3edd6bcc76c78f6836f798389789c24"
}
---
**Alle außer der neuesten wählen** markiert ältere Einträge in Duplikatgruppen. Der nach Erstellungszeit erste Eintrag bleibt unmarkiert. Die Auswahlhilfe beweist nicht, dass diese Datei die richtige zu behaltende Kopie ist.

<figure class="help-screenshot"><a href="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp" alt="Vier Schritte für Select all but newest: die resultierende Auswahl prüfen und bestätigen, dass die gewünschte neueste Kopie unmarkiert bleibt." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Übersicht zeigt die vor jeder Papierkorbbestätigung zu prüfende Mehrfachauswahl. <a href="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Wie neueste bestimmt wird.** Dateien innerhalb einer Gruppe werden nach `created_at` absteigend geordnet, bei gleicher Zeit nach Datei-ID. Ordnerbedeutung, Kommentare, Freigaben, klare Namen oder persönliche Vorlieben bestimmen die Markierung nicht.

## Schritte

1. Öffnen Sie **Duplikate** und prüfen Sie Workspace-Summe und sichtbare Gruppen. Angezeigt werden höchstens die 100 Gruppen mit dem meisten freigebbaren Speicher.
2. Wählen Sie **Alle außer der neuesten wählen** auf Seitenebene oder für einen kleineren Umfang in einer Gruppe.
3. Prüfen Sie jede markierte Zeile. **neueste** sollte unmarkiert bleiben, ältere Kopien markiert. Entfernen Sie die Markierung älterer Dateien, die weiter die maßgebliche Arbeitskopie sind.
4. Öffnen Sie übergeordnete Ordner, wenn Namen oder Daten den Einsatz nicht erklären. Die Auswahl selbst ändert keine Datei.
5. Lesen Sie **N in den Papierkorb verschieben** und die freigebbare Menge. Bei **In N Gruppen haben Sie alle Kopien ausgewählt. Keine dieser Dateien bleibt außerhalb des Papierkorbs.** stoppen Sie und lassen Sie mindestens eine gewünschte Kopie wieder unmarkiert.
6. Fahren Sie nur fort, wenn Sie die getrennte Papierkorbbestätigung nutzen wollen. **Zurücksetzen** verwirft die aktuelle Kontrollkästchenauswahl.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Ansicht Duplicates mit Select all but newest über zwei Gruppen und Kontrollkästchen neben exakten Kopien." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Das Bild zeigt den Einstieg in die Mehrfachauswahl und weiterhin prüfbare Einzeldateiangaben. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Bei bestätigter Bereinigung.** Der Dialog zeigt **N Dateien in den Papierkorb verschieben?** und **Dadurch werden X frei. Die Dateien landen im Papierkorb und können von dort wiederhergestellt werden.** Anfragen umfassen je 500 Dateien. Bereits verarbeitete Dateien können bei einem späteren Fehler im Papierkorb bleiben. Prüfen Sie das Ergebnis, statt einen einzigen atomaren Vorgang anzunehmen.

**Wiederherstellung.** Gewählte Dateien werden wiederherstellbar gelöscht und können innerhalb der Papierkorbaufbewahrung zurückgeholt werden. Ihr früherer Ordner ist entscheidend dafür, ob sie wieder aktiv genutzt werden sollten.

## Erwartetes Ergebnis

Die Auswahlhilfe lässt die nach Erstellungszeit neueste Kopie jeder betroffenen Gruppe unmarkiert und wählt ältere Treffer. Vor der Papierkorbverschiebung entscheiden Sie weiter über jedes Kontrollkästchen.

## Weitere Anleitungen

- [Jede exakte Gruppe vor der Auswahl prüfen](/files/review-duplicates)
- [Nach falscher Bereinigung Kopien wiederherstellen](/files/restore-deleted)

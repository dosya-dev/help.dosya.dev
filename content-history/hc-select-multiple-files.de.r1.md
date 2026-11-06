---
{
  "articleId": "hc-select-multiple-files",
  "locale": "de",
  "revision": 1,
  "title": "Mehrere Dateien sicher auswählen",
  "summary": "Wählen Sie Dateien und Ordner für Sammelaktionen aus, beachten Sie Seiten- und Sperrgrenzen und prüfen Sie die Zahl vor dem Verschieben, Teilen, Herunterladen oder Löschen.",
  "category": "files",
  "articleSlug": "select-multiple-files",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Am 2026-10-14 anhand der lokalen Implementierung in apps/web/src/pages/files.tsx, apps/web/src/hooks/use-files-listing.ts, apps/web/src/lib/files-request.ts, apps/web/src/lib/library-request.ts, apps/web/src/lib/bulk-run.ts, apps/api/src/pages/api/files/index.ts und apps/api/src/pages/api/files/batch-delete.ts geprüft. Keine Sammelaktion im Produktivbetrieb ausgeführt.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "mehrere Dateien auswählen",
    "Datei-Sammelaktionen",
    "Dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "4022a95e95ff7c79dfda6c46bbf874e0003f6e863c3f23d9bb404e9f603ea44c"
}
---
Die Mehrfachauswahl unter **Dateien** im Browser umfasst Dateien und Ordner. Die Anzeige zählt beide Arten; jede Sammelaktion hat eigene Berechtigungs- und Kombinationsregeln.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" alt="Files im Browser: Zeilen mit Auswahlfeldern, markierte Karten, Auswahlzahl und durch Berechtigungen beschränkte Sammelaktionen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie sichtbare Einträge aus, gleichen Sie jede Markierung mit der Anzahl ab und wählen Sie erst dann eine Sammelaktion. <a class="workflow-map-full" href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Öffnen Sie **Dateien** im Web im richtigen Workspace, Ordner, Filter oder in Ihrer persönlichen Gruppe.
- Üben Sie das Löschen mit entbehrlichen Einträgen. Beim Löschen eines Ordners wird sein gesamter Inhalt erfasst; ein gewähltes Live-Photo-Standbild kann sein gekoppeltes Video einschließen.
- Entsperren Sie vollständig gesperrte Dateien vor der Auswahl. **Alle auswählen** überspringt gesperrte Dateien ohne Entsperrtoken, nimmt sichtbare Ordner aber auf.

## Schritte

1. Zeigen Sie auf eine Listenzeile oder Rasterkarte und aktivieren Sie ihr Auswahlfeld. Strg-Klick unter Windows/Linux bzw. Command-Klick unter macOS schaltet die Auswahl um, statt den Eintrag zu öffnen.
2. Gleichen Sie **N ausgewählt** mit den markierten Dateien und Ordnern ab.
3. Ersetzen Sie die Auswahl durch das aktuelle Ergebnis mit **Alle auswählen**:
   - Normale Ordner-/Gruppenlisten: alle sichtbaren Ordner und die aktuelle Dateiseite, standardmäßig bis zu 100 Dateien.
   - Fotos, Videos, Dokumente: die derzeit in 60er-Schritten geladenen Mediathekeinträge, keine künftigen Ergebnisse.
4. Klicken Sie erneut auf ein Auswahlfeld, um den Eintrag abzuwählen. **Zurücksetzen** verwirft die gesamte Datei- und Ordnerauswahl.
5. Prüfen Sie die Aktion:
   - **ZIP herunterladen** erfordert Downloadberechtigung.
   - **Teilen** erfordert Freigabelink-Berechtigung: ein Ordner oder eine oder mehrere Dateien. Bei gemischter Auswahl oder mehreren Ordnern ist die Aktion deaktiviert.
   - **Verschieben** erscheint, wenn die Rolle berechtigt ist, Dateien hochzuladen oder Ordner umzubenennen.
   - **Löschen** richtet sich nach der Berechtigung, eigene oder beliebige Dateien zu löschen, und öffnet eine Bestätigung.
6. Starten Sie erst, wenn Zahl, Eintragsarten und Ziel bzw. Löschbestätigung stimmen.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Files-Übersicht mit der sichtbaren Seitengrenze für Select all in normalen Ordner- und Gruppenlisten." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Seiteneinteilung und schrittweises Laden der Mediathek bestimmen, welche Zeilen Select all aktuell erfasst. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Jeder gewünschte Eintrag ist genau einmal markiert. Die Anzeige zählt die ausgewählten Datei- und Ordner-IDs zusammen. Cloud-Daten ändern sich erst mit dem Start einer Sammelaktion.

Die Auswahl gilt pro Ansicht. Ein Wechsel von Seite, Ordner, Workspace, Filter, Gruppe, Suche oder Mediathek-Sortierung setzt sie zurück, damit keine verborgenen IDs ins neue Ergebnis gelangen.

## Fehlerbehebung

**Eine gesperrte Datei wurde nicht ausgewählt.** Öffnen und entsperren Sie sie zuerst. Die Auswahl ignoriert bewusst ungeöffnete, vollständig gesperrte Dateien.

**Alle auswählen erfasst nicht den ganzen Workspace.** Es gilt für die aktuelle Listenseite oder geladene Mediathekzeilen. Öffnen Sie die nächste Seite oder laden Sie mehr und führen Sie die Aktion für eine separate, geprüfte Auswahl aus.

**Die Löschmeldung zählt mehr Einträge als unter Gelöscht.** Das Web zählt bei HTTP-Erfolg eines 20-ID-Blocks alle übermittelten IDs als gelöscht, statt die tatsächlichen Werte `deleted` und `folders_deleted` auszuwerten. Der API-Endpunkt kann verborgene, fehlende, schon gelöschte oder durch Nur-eigene-Dateien beschränkte Dateien still auslassen. Ordner kann der Endpunkt wegen der Inhaberschaft, eigener/übergeordneter Sperre, Berechtigungen im Unterbaum, verborgenem Zustand oder internem Papierkorbfehler überspringen. Aktualisieren Sie Ausgangsansicht und **Gelöscht** und gleichen Sie verbleibende IDs vor einem neuen Versuch ab.

**Gemischte Inhaber: nur teilweise abgeschlossen.** Mit `delete_own_files` entfallen fremde Uploads; Ordner werden übersprungen, sobald ein erforderlicher Untereintrag `delete_any_file` benötigt. Eine ausgewählte sichtbare Datei mit eigener oder übergeordneter Sperre lässt dagegen den ganzen HTTP-Block scheitern. Trennen Sie verbleibende Zeilen nach Inhaber oder Sperrstatus und senden Sie nur die korrigierte Auswahl.

**Eine andere Sammelaktion meldet Fehler.** Verschieben und Wiederherstellen zählen Erfolge und Fehler je Eintrag. Aktualisieren Sie den Ordner, vergleichen Sie Meldung und tatsächliche Zeilen und wiederholen Sie die Aktion nur für Objekte am Ausgangsort.

## Verwandte Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Dateien verschieben und umbenennen](/files/move-and-rename)

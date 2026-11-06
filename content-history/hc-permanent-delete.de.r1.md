---
{
  "articleId": "hc-permanent-delete",
  "locale": "de",
  "revision": 1,
  "title": "Dateien endgültig löschen und Speicher freigeben",
  "summary": "Prüfen Sie Gelöscht und entfernen Sie nur die gewünschten Dateien oder Ordner endgültig. Erfahren Sie, wann ihre Bytes nicht mehr zum Workspace-Speicher zählen.",
  "category": "files",
  "articleSlug": "permanently-delete-files",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle englische Ansicht Gelöscht, Web-/API-Quellcode und gezielte Tests am 2026-10-12 geprüft. Screenshots stammen aus einem isolierten lokalen Inhaber-Workspace mit kontrollierten aktuellen API-Testdaten und erfundenen gelöschten Elementen. Bestätigt wurden Speicherhinweis, einzelne und gemeinsame endgültige Löschung, Bestätigung ohne Rückweg, eigene/fremde Löschberechtigungen, Entfernen aktueller und früherer Versionen, Speicherentlastung danach und begrenzte mehrstufige Ordnerlöschung. Kein Produktionselement endgültig gelöscht. Kein sehr großer aktiver Ordner vollständig von Anfang bis Ende endgültig gelöscht.",
  "related": [
    "hc-restore-deleted",
    "hc-storage-usage",
    "hc-review-duplicates",
    "hc-version-history"
  ],
  "keywords": [
    "Datei endgültig löschen",
    "Papierkorb leeren",
    "Ansicht Gelöscht",
    "Speicher freigeben",
    "Datei endgültig entfernen",
    "Ordner endgültig entfernen",
    "Nicht rückgängig zu machen",
    "Speicherkontingent"
  ],
  "sourceRevision": 1,
  "sourceHash": "2fa93f27d9e552da3e05490f84733fedec9544dcf6fca9abfe76dd75ced77b08"
}
---
Das erste **Löschen** verschiebt Dateien oder Ordner in die Ansicht **Gelöscht**. Dort bleiben sie wiederherstellbar und belegen weiter Workspace-Speicher. **Endgültig löschen** entfernt das gewählte Papierkorbelement, gespeicherte Dateiversionen und zugehörige Vorschaudaten. Das lässt sich nicht rückgängig machen.

## Vor dem Start

- Üben Sie mit entbehrlichen Elementen.
- Prüfen Sie den aktiven Workspace. Jeder hat seine eigene Ansicht Gelöscht und Speichersumme.
- Stellen Sie möglicherweise benötigte Inhalte vorher wieder her. Nach endgültigem Löschen der Datei ist der Versionsverlauf kein Rückweg.
- Prüfen Sie die Löschberechtigung Ihrer Rolle. **Eigene Dateien löschen** gilt für eigene Uploads oder selbst erstellte Ordner, **Beliebige Datei löschen** für Elemente anderer Mitglieder.
- Prüfen Sie bei Ordnern Namen und Dateianzahl. Endgültiges Löschen umfasst den gelöschten Stammordner und seinen ganzen verbliebenen Inhalt.
- Erwägen Sie bei rechtlichen, Aufbewahrungs- oder Übergabeanforderungen den Download einer unabhängigen Kopie.

## Schritte: Gelöscht vor dem Entfernen prüfen

1. Öffnen Sie **Dateien** im richtigen Workspace.
2. Wählen Sie **Gelöscht** in der Dateiseitenleiste.
3. Lesen Sie den Hinweis: Papierkorbinhalte zählen weiter zum Speicher.
4. Vergleichen Sie Namen, Größe, Erstellungs- und Löschdatum sowie Herkunft.
5. Wählen Sie bei Unsicherheit **Wiederherstellen** im Menü, statt endgültig zu löschen.

<figure class="help-screenshot">
  <a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="dosya-Ansicht Gelöscht mit erfundenem früherem Kampagnenordner und zwei Dateien unter dem Hinweis auf weiter belegten Speicher." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Die Ansicht Gelöscht zeigt wiederherstellbare Inhalte und die Speicherregel, bevor Sie eine unumkehrbare Aktion ausführen. Namen und Daten sind erfundene lokale Testdaten. <a href="/screenshots/deleted-items-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: eine einzelne Datei oder einen Ordner endgültig löschen

1. Öffnen Sie das Dreipunktmenü des richtigen Elements oder dessen Kontextmenü per Rechtsklick.
2. Wählen Sie **Endgültig löschen**.
3. Lesen Sie die Bestätigung. Bei einem Ordner nennt sie auch die Dateianzahl, sofern verfügbar.
4. Prüfen Sie, ob der Name zum gewünschten Element gehört.
5. Wählen Sie **Endgültig löschen**.
6. Warten Sie auf die Erfolgsmeldung und das Neuladen der Liste Gelöscht. Senden Sie keine zweite Anfrage, solange die erste noch bearbeitet wird.

<figure class="help-screenshot">
  <a href="/screenshots/permanent-delete-confirmation-2026-10-12.webp"><img src="/screenshots/permanent-delete-confirmation-2026-10-12.webp" alt="dosya-Bestätigung Delete permanently für die erfundene Datei Old campaign archive.zip mit Warnung, dass Löschen nicht rückgängig zu machen ist." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Die Bestätigung nennt den genauen Elementnamen erneut und erklärt, dass Löschen nicht rückgängig zu machen ist. <a href="/screenshots/permanent-delete-confirmation-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: mehrere gewählte Elemente endgültig löschen

1. Wählen Sie unter **Gelöscht** die Kontrollkästchen der gewünschten Dateien und Ordner.
2. Prüfen Sie die Anzahl in der Auswahlleiste.
3. Wählen Sie **Endgültig löschen**.
4. Lesen Sie die Datei- und Ordnerzahlen. Der gesamte Inhalt gewählter Ordner gehört dazu.
5. Bestätigen Sie und lassen Sie die Seite während des Vorgangs offen.
6. Lesen Sie das Ergebnis. Bei Fehlern, Abbruch oder noch laufender Leerung gelten nur die ausdrücklich als abgeschlossen gemeldeten Elemente als endgültig entfernt.

## Erwartetes Ergebnis

Erfolgreich endgültig gelöschte Dateien oder fertig geleerte Ordner fehlen unter **Gelöscht**. Aktuelle Bytes und gespeicherte Versionen zählen nicht mehr zum gemessenen Workspace-Speicher. Aktualisieren Sie die Speicherübersicht, falls eine andere offene Ansicht einen Cache-Wert zeigt.

Ein sehr großer Ordner wird in mehreren begrenzten Durchgängen geleert. dosya zeigt Fortschritt und behält noch nicht vollständig geleerte Ordner unter Gelöscht, damit Sie die Arbeit sicher fortsetzen können.

## Grenzen und Berechtigungen beim endgültigen Löschen

- Endgültiges Löschen lässt sich nicht rückgängig machen. Der Support kann danach keine Wiederherstellung zusagen.
- Normales Löschen gibt kein Kontingent frei. Dabei werden die Elemente nur in die Ansicht Gelöscht verschoben. Erst das endgültige Entfernen gespeicherter Dateien und Versionen entlastet den Speicher.
- Datei- und Ordnersperren, Ausblendung, Ordnerbeschränkung oder Rollenberechtigungen entsprechend dem Mitglied, das ein Element erstellt oder hochgeladen hat, können die Löschung verhindern.
- Nur ein gelöschter Stammordner lässt sich direkt endgültig löschen. Mit ihm gelöschte Unterordner müssen über diesen Stamm verarbeitet werden.
- Vor endgültiger Ordnerlöschung werden enthaltene Dateien und Ordner geprüft. Gesperrte Unterelemente oder fehlende Löschberechtigung können den Vorgang stoppen.
- Große Ordner werden bewusst schrittweise geleert. Abbrechen stoppt künftige Durchgänge. Bereits entfernte Dateien kehren nicht zurück.
- Mehrfachaktionen können nur teilweise abgeschlossen werden. Ergebnismeldung und neu geladene Liste zeigen den Rest.

## Fehlerbehebung

**Gelöscht fehlt in der Seitenleiste.** Ihre Rolle hat womöglich weder **Eigene Dateien löschen** noch **Beliebige Datei löschen**. Bitten Sie einen Workspace-Inhaber, Ihre Berechtigungen zu prüfen.

**Bei einem Element fehlt Endgültig löschen.** Wenn Sie nur **Eigene Dateien löschen** haben, muss das Element ein eigener Upload oder ein selbst erstellter Ordner sein. Sperren und Stammordnerregeln können die Aktion ebenfalls begrenzen.

**Der Ordner wird noch geleert.** Lassen Sie ihn unter Gelöscht und setzen Sie den Vorgang später fort. Sehr große Ordner werden in begrenzten Durchgängen verarbeitet, damit keine Anfrage endlos läuft.

**Der Vorgang stoppte nach einigen Dateien.** Lesen Sie die Anzahl und die Fehlermeldung. Abgeschlossene Entfernungen sind bereits endgültig. Klären Sie das Sperr-, Berechtigungs- oder Dienstproblem, bevor Sie die Löschung des verbleibenden Ordners erneut versuchen.

**Der Speicher scheint unverändert.** Prüfen Sie, ob das Element unter Gelöscht fehlt. Aktualisieren Sie dann die Workspace-Auswahl oder die Speicherseite. Wiederherstellbar gelöschte Inhalte belegen weiter Speicher. Ein noch nicht vollständig geleerter Ordner enthält Bytes, die noch nicht endgültig entfernt wurden.

**Das falsche Element wurde endgültig gelöscht.** Stoppen Sie noch laufende Mehrfach- oder Ordnerlöschungen. Bewahren Sie andere Kopien auf und nennen Sie dem Support Workspace, Elementnamen und ungefähre Zeit. Rechnen Sie nach erfolgreicher endgültiger Löschung nicht mit einer Wiederherstellung.

## Häufige Fragen

### Gibt Löschen sofort Speicher frei?

Nein. Normales Löschen verschiebt die Elemente in die Ansicht Gelöscht; ihre Bytes zählen weiter zum Speicher. Erfolgreiches **Endgültig löschen** entlastet den Speicher um die tatsächlich entfernten Bytes.

### Lässt sich endgültiges Löschen rückgängig machen?

Nein. Stellen Sie das Element bei Unsicherheit vor dem Bestätigen wieder her.

### Was geschieht mit früheren Versionen?

Das endgültige Löschen einer Datei entfernt gespeicherte Versionen mit der aktuellen Datei. Der Versionsverlauf ist nur verfügbar, solange die Datei noch besteht.

## Weitere Anleitungen

- [Gelöschte Datei oder Ordner wiederherstellen](/files/restore-deleted)
- [Speichernutzung und abgewiesene Kontingentprüfungen verstehen](/uploading/storage-usage)
- [Exakte Duplikate vor dem Entfernen prüfen](/files/review-duplicates)
- [Frühere Dateiversion wiederherstellen](/files/version-history)

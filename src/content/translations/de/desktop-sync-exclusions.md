---
{
  "articleId": "hc-desktop-sync-exclusions",
  "locale": "de",
  "revision": 1,
  "title": "Dateien und Ordner von der Desktop-Synchronisierung ausschließen",
  "summary": "Prüfen Sie die Standardausschlüsse. Fügen Sie vor dem Verknüpfen Namen oder unterstützte Platzhaltermuster hinzu und testen Sie, ob passende Dateien übersprungen werden.",
  "category": "desktop",
  "articleSlug": "sync-exclusions",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Desktop-Assistenten, gemeinsame Ausschlusslogik von Scanner und Dateiüberwachung, IPC-Prüfung und Standardmuster am 2026-10-12 geprüft. Screenshot von Advanced aus lokaler macOS-App. Exakte Namen, Suffix- und Präfixplatzhalter sowie am Stamm verankerte absolute Pfade anhand von Quellcode und Unittests geprüft. Kein neuer durchgängiger Ausschluss-Übertragungstest in Produktion. Darstellung und wiederholte Texte anhand bestehender Schritte und Screenshot-Inhalte geprüft; Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilder unverändert.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "Desktop-Synchronisierung Ausschlüsse",
    "Ausschlussmuster",
    "Ordner ausschließen",
    "node_modules ausschließen",
    "Platzhalter",
    "Cache-Dateien"
  ],
  "sourceRevision": 2,
  "sourceHash": "5bb5f72af2aacbc080b990b13f03433ba56528121ed351363775d645d920c30a"
}
---
Legen Sie beim Hinzufügen eines Synchronisierungsordners unter **Erweitert** Ausschlüsse fest. Die Liste wird im Paar gespeichert und gilt für den ersten Scan und spätere Dateiüberwachung. Passende Einträge werden durch dieses Paar nicht hochgeladen, heruntergeladen oder gelöscht.

## Vor dem Start

- Entscheiden Sie, ob das Paar den Eintrag auf beiden Seiten unberücksichtigt lassen darf. Ausschlüsse gelten für das Paar, unabhängig von der sonstigen Übertragungsrichtung des Modus.
- Nutzen Sie zuerst einen entbehrlichen Testordner. Legen Sie eine passende und eine ähnlich benannte, nicht passende Datei an, um die Grenze zu prüfen.
- Prüfen Sie die sichtbaren Vorgaben. Der Assistent beginnt mit gängigen Entwicklungs-, System- und temporären Namen. Jede sichtbare Vorgabe lässt sich entfernen.
- Erhalten oder verwalten Sie eine vorhandene Kopie in dosya separat. Ein neuer Ausschluss entfernt keine Cloud-Datei.

## Schritte: Ausschlüsse beim Einrichten hinzufügen

1. Öffnen Sie **Synchronisierung** und wählen Sie **Synchronisierungsordner hinzufügen**.
2. Wählen Sie Cloud-Ordner und lokalen Ordner, dann **Fortfahren**.
3. Wählen Sie Modus und Konfliktregel und fahren Sie zu **Erweitert** fort.
4. Prüfen Sie jeden Eintrag unter **Ausgeschlossene Dateien und Ordner**.
5. Geben Sie ein unterstütztes Muster ein und wählen Sie **Hinzufügen**. Wiederholen Sie dies für weitere Muster.
6. Entfernen Sie eine Vorgabe nur, um passende Dateien bewusst einzuschließen. **Auf Standardwerte zurücksetzen** stellt die Anfangsliste wieder her.
7. Wählen Sie **Synchronisierung starten**. Prüfen Sie **Aktivität** und beide Ordner anhand der passenden und der ähnlich benannten, nicht passenden Datei.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-advanced-2026-10-10.webp" alt="Advanced im Desktop-Assistenten mit Ausschlussmustern für Dateien und Ordner, Mustereingabe, Reset to defaults und Start syncing." width="512" height="630" loading="lazy" decoding="async" />
  </a>
  <figcaption>Die Ausschlussliste ist vor dem Start des Paars sichtbar. Fügen Sie jeweils ein Muster hinzu. Entfernen Sie einen Eintrag nur, wenn passende Dateien eingeschlossen werden sollen. <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Unterstützte Musterformen

| Muster | Passende Einträge |
| --- | --- |
| `node_modules` | Datei oder Ordner mit genau diesem Namen in beliebiger Tiefe. Ein übersprungener Ordner umfasst seinen Unterbaum. |
| `.env` | Exakter Punktdatei- oder Ordnername in beliebiger Tiefe. |
| `*.log` | Namen mit Endung `.log`. |
| `test_*` | Namen mit Anfang `test_`. |
| `/bin` | Nur dieser exakte absolute Dateisystempfad, kein Projektordner namens `bin`. |

Muster sind einfache Namensregeln, keine vollständige Sprache für reguläre Ausdrücke. Ein Muster mit einem Platzhalter in der Mitte wie `foo*bar` wird an die Dateiüberwachung weitergegeben. Beim ersten Scan werden aber nur exakte Namen, `*.suffix`, `prefix*` und exakte absolute Pfade unterstützt. Nutzen Sie die dokumentierten Formen für gleiches Verhalten bei Scan und Überwachung.

## Ein Muster auf korrekte Wirkung prüfen

Legen Sie für `*.log` im lokalen Testordner `excluded.log` und `included.log.txt` an. Nach dem ersten Abgleich sollte die `.log`-Datei im Cloud-Ziel fehlen, die ähnlich benannte Datei aber erscheinen. Prüfen Sie **Aktivität** auf einen gegebenenfalls erfassten Überspringgrund.

Legen Sie für eine Ordnernamensregel wie `cache` je eine unkritische Datei in `cache/` und `cache-copy/` ab. Der exakte Ordner `cache` samt Unterbaum wird übersprungen. `cache-copy` sollte weiter berücksichtigt werden.

## Grenzen und vorhandene Dateien

Ein Ausschluss bestimmt, was dieses Paar zur Übertragung berücksichtigt. Er löscht keine vorhandene Cloud-Kopie und blendet sie nicht nachträglich unter Dateien aus. Verwalten Sie sie separat, nachdem Sie geprüft haben, dass Sie sie nicht mehr benötigen.

Die aktuelle Übersicht bietet keinen Editor für gespeicherte Ausschlüsse. Pausieren Sie zum Ändern das Paar, notieren Sie Modus und Ziele, entfernen Sie es und erstellen Sie es mit der gewünschten Liste neu. Lokale und Cloud-Dateien bleiben erhalten. Das neue Paar führt einen neuen Vergleich durch.

## Stets übersprungene technische Einträge

Das Modul überspringt stets eigene temporäre Synchronisierungsmarker, kurzlebige Office-/Editor-Sperrdateien, Editor-Sicherungsdateien mit Endung `~`, macOS-AppleDouble-Begleitdateien und die echten virtuellen Dateisystemwurzeln `/proc`, `/sys`, `/dev` und `/run`. Diese Schutzregeln sind keine entfernbaren Vorgaben.

## Erwartetes Ergebnis

Der passende Testeintrag wird nicht übertragen. Die ähnlich benannte Datei wird normal übertragen. Der Ausschluss gilt beim Abschluss nicht als Dateifehler.

## Fehlerbehebung

**Ein Muster schließt zu viel aus.** Vergleichen Sie die unterstützten Formen und testen Sie einen ähnlich benannten, nicht passenden Eintrag. Sichern Sie wichtige Kopien. Entfernen Sie das Paar und erstellen Sie es mit engerem Muster neu.

**Eine passende Datei ist schon in der Cloud.** Der Ausschluss löschte sie nicht. Sie wurde früher oder anders hochgeladen oder gehört zu einem anderen Paar. Prüfen Sie Aktivität und verwalten Sie die Kopie separat.

**Eine Datei wurde nicht übersprungen.** Prüfen Sie, ob das Muster vor **Synchronisierung starten** vorlag und die Datei im lokalen Ordner dieses Paars liegt. Prüfen Sie Groß-/Kleinschreibung und nutzen Sie eine dokumentierte Musterform.

**Trotz entfernter Vorgabe wird der Eintrag übersprungen.** Gewisse temporäre und virtuelle Systemeinträge werden zum sicheren Betrieb stets übersprungen. Prüfen Sie sonst, ob ein weiteres Muster passt.

**Ich muss eine gespeicherte Liste ändern.** Notieren Sie Cloud-Ordner, lokalen Pfad und Modus. Pausieren und entfernen Sie das Paar. Erstellen Sie es mit korrigierten Ausschlüssen neu.

## Häufige Fragen

### Löscht ein Ausschluss vorhandene Dateien in dosya?

Nein. Passende Einträge entfallen bei künftigen Übertragungen dieses Paars. Vorhandene Cloud-Dateien bleiben, bis jemand sie separat verwaltet.

### Lässt sich ein absoluter Systempfad ohne gleichnamige Projektordner ausschließen?

Ja. Der führende Schrägstrich bindet das Muster an den exakten absoluten Pfad. `/bin` passt nicht zum Projektordner `bin`.

### Sind Ausschlüsse eine Sicherungsrichtlinie?

Nein. Sie legen die Übertragungsmenge dieses Paars fest. Sichern Sie wichtige Dateien separat, auch bewusst ausgeschlossene Einträge.

## Weitere Anleitungen

- [Desktop-Synchronisierung einrichten](/desktop/sync-folder)
- [Desktop-Synchronisierungsmodus wählen](/desktop/sync-modes)
- [Synchronisierung mit Probleme und Aktivität prüfen](/desktop/sync-issues)

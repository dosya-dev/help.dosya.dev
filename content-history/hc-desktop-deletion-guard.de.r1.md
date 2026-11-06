---
{
  "articleId": "hc-desktop-deletion-guard",
  "locale": "de",
  "revision": 1,
  "title": "Vor unerwarteter Massenlöschung schützen",
  "summary": "Prüfen Sie eine angehaltene Massenlöschung. Entscheiden Sie, ob Cloud-Kopien bleiben oder in den Papierkorb kommen, und beheben Sie Berechtigungs- oder Netzwerkfehler der Desktop-Synchronisierung.",
  "category": "desktop",
  "articleSlug": "desktop-deletion-guard",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/desktop/src/main/sync/deletion-guard.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/renderer/pages/SyncPage.tsx und apps/desktop/src/main/sync/sync-engine-refusals.test.ts geprüft. Verhalten in Produktion nicht getestet. Keine Aktion in Produktion ausgeführt.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "Desktop-Löschschutz",
    "Erweiterte Desktop-Synchronisierung",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "5fe7a7f47de6cf6a317c7a7d011705131ce5896bd56e44abc101e49ce06f211b"
}
---
Dosya pausiert ein Synchronisierungspaar, wenn lokal verschwundene Dateien eher auf einen unlesbaren oder getrennten Ordner als auf Absicht hindeuten. Der Schutz greift nur bei mehr als 10 erfassten Dateien, wenn ein Paket der Dateiüberwachung sowohl mehr als 5 Dateien als auch mehr als die Hälfte aller erfassten Dateien entfernen würde.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" alt="Desktop-Löschschutz: fehlenden lokalen Ordnerbaum mit Keep the cloud copies und Delete from the cloud too vergleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie das genannte Synchronisierungspaar und Beispielpfade, bevor Sie über die Cloud-Kopien entscheiden. <a class="workflow-map-full" href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Schließen Sie externe Laufwerke erneut an, binden Sie Netzlaufwerke wieder ein oder stellen Sie verschobene lokale Ordner vor der Entscheidung wieder her.
- Öffnen Sie **Synchronisierung**. Erkennen Sie das Paar an Cloud-Ordnername und lokalem Pfad. Die Warnung nennt bis zu fünf fehlende Beispielpfade und die übrige Anzahl.
- Stoppen Sie Änderungen anderer Werkzeuge am selben lokalen Baum, bis das Paar wieder fehlerfrei ist.
- Für selbst hochgeladene Elemente braucht Löschen **delete_own_files**, für Elemente anderer Mitglieder **delete_any_file**. Gemischte Pakete können daher nur teilweise gelingen. Der Schutz gehört zur Desktop-Synchronisierung unterstützter Windows-, macOS- und Linux-Builds und braucht keine eigene Tarifberechtigung.

## Schritte

1. Suchen Sie die Warnung ab **dosya hat diesen Ordner pausiert: _N_ Dateien sind lokal verschwunden.**
2. Vergleichen Sie Cloud-Ordner, lokalen Pfad, Beispielnamen und Gesamtzahl mit dem Gerät. Stellen Sie bei versehentlich getrenntem Laufwerk oder verschobenem Ordner zuerst den Pfad wieder her.
3. Wählen Sie **Cloud-Kopien behalten**, wenn das lokale Verschwinden versehentlich oder unklar war. Dosya verwirft das zurückgehaltene Paket ohne Serveränderung, startet die Dateiüberwachung neu und scannt vollständig.
4. Wählen Sie **Auch aus der Cloud löschen** nur, wenn alle aufgeführten Dateien absichtlich lokal entfernt wurden. Die Schaltfläche zeigt **Wird gelöscht…**, während Dosya die zurückgehaltenen IDs in einem Cloud-Paket sendet.
5. Prüfen Sie Ergebnismeldung und Synchronisierungsaktivität. Vollständiges Löschen meldet **_N_ Dateien aus der Cloud gelöscht**, Behalten **Cloud-Kopien bleiben**.
6. Wurden weniger Objekte gelöscht als angefragt, ermitteln Sie die Differenz im Aktivitätsprotokoll. Dosya behält die übrigen Einträge im erfassten Bestand, statt fälschlich Erfolg zu melden.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Geprüfte Desktop-Ansicht Sync Activity zur Kontrolle, ob das geschützte Paar nach der Löschentscheidung weiterläuft." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie nach der Entscheidung, dass das Paar weiterläuft und das tatsächliche Serverergebnis erfasst. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Auswirkungen der Auswahl

**Cloud-Kopien behalten** löscht keine Serverdaten. Ein erneuter Scan gleicht die Cloud-Kopien gemäß dem Synchronisierungsmodus des Paars ab. Bei aktivierten Downloads können sie daher lokal zurückkehren.

**Auch aus der Cloud löschen** verschiebt akzeptierte Cloud-Dateien in den Cloud-Papierkorb. Dies ändert gemeinsamen Speicher und kann jedes Gerät betreffen, das den Ordner synchronisiert. Eine Wiederherstellung ist nur innerhalb der Papierkorb-Aufbewahrung möglich. Endgültig bereinigte oder nicht mehr aufbewahrte Elemente lassen sich über den Desktop-Schutz nicht zurückholen.

Solange die Frage offen ist, stoppt die Dateiüberwachung. Das Paar meldet **needs-confirmation**. Pro Paar gibt es nur ein zurückgehaltenes Löschpaket. Andere Änderungen warten auf den vollständigen Scan nach der Entscheidung.

## Fehlerbehebung

- **No delete permission** oder ein anderer Fehler mit Status 403 führt dazu, dass dasselbe Löschpaket erneut zurückgehalten wird. Bitten Sie einen Workspace-Inhaber oder Admin um die passende Löschberechtigung. Versuchen Sie es dann erneut.
- **session expired** erfordert erneutes Anmelden vor der Bestätigung. Die ausstehenden Dateien bleiben zurückgehalten.
- Ein Anfragelimit fordert einen neuen Versuch in einer Minute. Die App hält die Bestätigungsfrage offen und meldet keine Löschung.
- **Änderung nicht übernommen. Erneut versuchen.** lässt das Paar pausiert. Beheben Sie die Verbindungsprobleme und nutzen Sie die bestehende Abfrage, statt das Paar neu anzulegen.
- Kann ein Scan einen Ordner nicht lesen, meldet er gegebenenfalls, Dateien **wurden dieses Mal nicht gelöscht**, und Dosya versucht es nach dem nächsten fehlerfreien Scan erneut. Reparieren Sie zuerst den Pfadzugriff.

## Erwartetes Ergebnis

Das Paar läuft erst nach Behalten oder erfolgreicher Verarbeitung des zurückgehaltenen Pakets weiter. Behalten erhält Serverdateien. Bestätigen verschiebt nur vom Server akzeptierte IDs in den Papierkorb. Bei Ablehnung bleibt das Paket zurückgehalten. Erfasste Datensätze bleiben zur Wiederherstellung erhalten, ohne unbemerkten Datenverlust.

## Verwandte Anleitungen

- [Synchronisierung diagnostizieren](/desktop/sync-issues)
- [Modus wählen](/desktop/sync-modes)


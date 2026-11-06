---
{
  "articleId": "hc-desktop-sync-conflicts",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-Synchronisierungskonflikte lösen und beide Kopien behalten",
  "summary": "Erkennen Sie automatische Konfliktkopien. Wählen Sie bei offenem Konflikt Beide behalten und prüfen Sie vor der endgültigen Auswahl beide Versionen.",
  "category": "desktop",
  "articleSlug": "sync-conflicts",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "SQLite-Abgleich, Sicherheit übernommener Verläufe, Konfliktbenennung und Auflösung am 2026-10-11 anhand des Quellcodes geprüft. Echte native macOS-Läufe gegen isoliertes API/D1/R2 bestätigten einen echten Berechtigungsfehler bei Auflösung, manuelles Keep both und automatisches Keep both nach Neustart. Manuelle Beispiele mit 36/46 Bytes und automatische mit 41/56 Bytes entsprachen lokalen und heruntergeladenen Cloud-Kopien: genau eine erhaltene Kopie je Original und drei fehlerfreie angeforderte Zyklen je Wiederherstellung. Destruktive Aktionen, Wiederholen bei aktiver Übertragung, andere Modi, Windows, Linux und Produktionsverhalten nicht manuell erprobt. Die zugehörigen Desktop-Korrekturen müssen vor Veröffentlichung dieser Anleitung ausgeliefert sein.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes",
    "hc-version-history"
  ],
  "keywords": [
    "Synchronisierungskonflikt",
    "beide behalten",
    "Konfliktkopie",
    "lokal behalten",
    "Cloud wählen",
    "beidseitige Synchronisierung",
    "zwei Versionen"
  ],
  "sourceRevision": 1,
  "sourceHash": "0f38f79dba3f89e24141b0d178a1b6bbe7856f1a312dda43500cc8e7c537de6e"
}
---
Bei **Beide Kopien behalten** erhält die Desktop-App Konfliktversionen normalerweise automatisch und meldet dies unter **Synchronisierung → Probleme**. Die lokale Version erhält einen datierten Namen als **Konfliktkopie**. Im nächsten Zyklus kehrt die Cloud-Version unter dem Originalnamen zurück. Bleibt eine Konfliktkarte offen, wählen Sie **Beide behalten**. Warten Sie den Abschluss ab und prüfen Sie vor dem Entfernen einer Version beide Dateien.

## Vor dem Start

- Wählen Sie Workspace und Paar der betroffenen Datei. Prüfen Sie unter **Synchronisierung → Übersicht** Cloud-Ordner, lokalen Pfad und **Modus**.
- Diese Schritte verwenden **Beidseitig**, das Änderungen beidseitig überträgt. [Einwegmodi](/desktop/sync-modes) haben andere Übertragungsregeln. Ändern Sie bei einem Konflikt nicht als Erstes den Modus.
- Schließen Sie die Datei in Apps, die sie weiter speichern könnten. Bitten Sie Mitwirkende, ihre Bearbeitungen vor Wahl einer Endversion abzuschließen.
- Sichern Sie wichtige Versionen separat, bevor Sie eine Aktion zum Ersetzen oder Entfernen wählen. Behalten Sie bei Unsicherheit beide.
- Lassen Sie die Desktop-App mit verbundenem Laufwerk und funktionierendem Netzwerk offen. So kann sie die umbenannte Kopie hochladen und das Original herunterladen.

## Warum ein Konflikt entsteht

Ein Konflikt kann entstehen, wenn dieselbe Datei lokal und in der Cloud geändert wird, bevor die andere Seite die Änderung erhält. Er kann auch entstehen, wenn derselbe Pfad beidseitig ohne gemeinsamen Synchronisierungsverlauf existiert.

Bei einem neuen beidseitigen Paar wählt der Assistent unter **Konfliktlösung** zunächst **Beide Kopien behalten**. Bestehende Paare behalten ihre Regel. **Neueste Version behalten** kann anhand der Änderungszeiten eine Änderung auswählen, ohne eine zweite Kopie. Eine spätere Zeit belegt nicht, welche Version die gewünschte Arbeit enthält.

## Schritte: eine automatische Konfliktkopie finden

1. **Öffnen Sie Synchronisierung → Probleme.** Suchen Sie den Hinweis zum Ordner. Wurden beide Versionen behalten, hat die App den Konflikt gelöst und wartet nicht auf Ihre Wahl. Der Hinweis kann ohne Konfliktkarte mit Schaltflächen erscheinen.
2. **Wählen Sie Beide Versionen anzeigen.** Dies öffnet den lokalen Synchronisierungsordner. Er ist auch über **Übersicht → Dreipunktmenü der Zeile → Ordner öffnen** erreichbar. Suchen Sie neben dem Originalnamen einen Namen mit **conflict copy**, Datum, Uhrzeit und Gerätename.
3. **Warten Sie den nächsten Zyklus ab.** Nach dem Umbenennen der lokalen Version kann der Originalname kurz fehlen. Beidseitig lädt im nächsten Zyklus die Cloud-Version dorthin herunter. Prüfen Sie **Aktivität** oder fordern Sie bei Bedarf über **Jetzt synchronisieren** einen neuen Abgleich an. Prüfen Sie Übersicht auf Dateifehler, wenn eine Übertragung noch offen ist.
4. **Prüfen Sie beide Versionen.** Öffnen Sie Ihre Dateien und prüfen Sie ihre Änderungen. Die datierte Konfliktkopie ist die lokale Version zum Umbenennungszeitpunkt. Der Originalname erhält die Cloud-Version. Prüfen Sie, ob beide auch im richtigen Cloud-Ordner liegen, bevor Sie sich auf die Kopien an diesem Ziel verlassen.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-conflict-copies-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-conflict-copies-verified-2026-10-11.webp" alt="Desktop-Synchronisierungskonflikt mit Originaldatei und separat benannter Konfliktkopie." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Die Beispieldateiliste zeigt <strong>Originalname und datierte Konfliktkopie</strong>. Prüfen Sie vor dem Entfernen einer Kopie beide Versionen und verbleibende Probleme. <a href="/screenshots/desktop-conflict-copies-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-conflict-notice-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-conflict-notice-verified-2026-10-11.webp" alt="Desktop Issues mit dem Hinweis Show both versions nach automatischem Erhalt der Konfliktkopie, ohne Karte für einen offenen Konflikt." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Nach automatischem Erhalt öffnet <strong>Show both versions</strong> den lokalen Ordner. Der Hinweis kann nach der Konfliktlösung bestehen bleiben. Prüfen Sie auch Übersicht und Zielkopien. <a href="/screenshots/desktop-conflict-notice-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: bei offenem Konflikt Beide behalten wählen

1. **Suchen Sie die Konfliktkarte unter Probleme.** Ordnen Sie Dateiname und lokalen Pfad dem Paar zu. Die Karte zeigt **Lokal** und **Cloud** sowie **Lokal behalten**, **Cloud wählen** und **Beide behalten**. Lokal meint diesen Computer, Cloud das Gegenstück in der Cloud.
2. **Prüfen Sie den Zugriff auf den lokalen Ordner.** Verbinden Sie das Laufwerk und beheben Sie Zugriffsfehler. Konnte die automatische Kopie nicht entstehen, beheben Sie vor erneutem Versuch die Ursache. Größen und Zeiten helfen beim Zuordnen, belegen aber nicht die richtige Version.
3. **Wählen Sie Beide behalten.** Die lokale Version erhält einen separaten Namen für die Konfliktkopie und wird hochgeladen. Warten Sie bei Beidseitig den nächsten Zyklus ab, damit die Cloud-Version unter dem Originalnamen zurückkehrt. Wählen Sie Lokal behalten oder Cloud wählen nicht nur, um die Karte zu entfernen.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-conflict-choices-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-conflict-choices-verified-2026-10-11.webp" alt="Offener Desktop-Synchronisierungskonflikt mit Local und Remote sowie den Schaltflächen Keep local, Keep remote und Keep both." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Bei offenem Konflikt erhält <strong>Keep both</strong> eine separate Kopie, statt eine Version durch die andere zu ersetzen. Prüfen Sie danach die entstandenen Dateien. <a href="/screenshots/desktop-conflict-choices-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

4. **Bestätigen Sie das Ergebnis.** Kehren Sie zu Übersicht und Aktivität zurück. Warten Sie die Übertragungen ab und prüfen Sie den lokalen Ordner und den Cloud-Ordner. Nach erfolgreicher Auflösung sollte die Karte verschwinden. Prüfen Sie beide Versionen und deren erwartete Änderungen. Allein die Meldung **Konflikt gelöst** genügt nicht.

## Erwartetes Ergebnis

Nach Abschluss von Beidseitig enthält der Ordner die Cloud-Version unter ihrem Originalnamen und die lokale Version unter einem Namen wie `notes (conflict copy 2026-10-11 09-30-00 from My Computer).txt`. Datum, Zeit und Gerätename variieren. Die Dateiendung bleibt. Ein nummerierter Zusatz unterscheidet gleichzeitig erzeugte Kopien.

Beide Versionen sollten an den gewünschten Zielen liegen. Für ihre Übertragungen sollten weder offene Konflikte noch Dateifehler bestehen. Ein Konfliktkopienhinweis kann nach Verschwinden der Karte bleiben. Öffnen und prüfen Sie Ihre Kopien, bevor Sie die Wiederherstellung als abgeschlossen ansehen.

## Nach Erhalt beider Kopien die endgültige Version wählen

Pausieren Sie zum Vergleichen oder Zusammenführen das Paar in Übersicht, während Sie an Ihren Kopien arbeiten. Sichern Sie beide Originale separat und erstellen Sie in der passenden App die gewünschte Version. Setzen Sie das Paar fort, wenn die Änderungen übertragen werden sollen. Prüfen Sie die Cloud-Kopie erneut.

Sie müssen die Konfliktkopie nicht löschen. Bei Beidseitig kann lokales Löschen die Cloud-Kopie entfernen und Löschen in der Cloud das lokale Gegenstück. Behalten Sie beide, bis Sie die Endversion geprüft haben und die andere Kopie nicht mehr benötigen.

## Wirkung der anderen Schaltflächen

**Lokal behalten** überträgt die aktuelle lokale Version und ersetzt die Cloud-Version. Wählen Sie dies nur, wenn dieser Computer die gewünschte Version enthält. Eine separate Konfliktkopie wird dabei nicht automatisch erhalten.

**Cloud wählen** wählt die Cloud-Version. Die erfasste lokale Datei kann vor dem Download entfernt werden. Die App versucht zuerst, die Datei in den Systempapierkorb zu verschieben. Ist dieser nicht verfügbar, kann sie die Datei endgültig entfernen. Sichern Sie eine benötigte lokale Version vor der Auswahl separat.

Diese Aktionen führen Änderungen nicht zusammen. Wurde eine Version ersetzt, prüfen Sie den [Versionsverlauf](/files/version-history) auf eine frühere Version. Verfügbarkeit und Aufbewahrungsgrenzen gelten. Nicht jede ersetzte Version lässt sich wiederherstellen.

## Einschränkungen

Beide behalten erhält Versionen, entscheidet aber nicht, welche richtig ist. Für die Übertragung müssen genügend Cloud- und lokaler Speicher sowie die passenden Berechtigungen vorhanden sein. Scheitern Kopie oder Upload, kann ein Konflikt bleiben oder zurückkehren.

Größen und relative Zeiten der Karte dienen der Zuordnung. Uhren, Zeitstempelverarbeitung und letzter bekannter Synchronisierungsstand können Zeiten beeinflussen. Verwerfen Sie eine Version nicht allein deshalb.

Der beschriebene Download unter dem Originalnamen gilt für Beidseitig. Einweg-Upload und -Download verhalten sich anders. Beide behalten macht ein Einwegpaar nicht zum beidseitigen Spiegel. Diese Anleitung gilt für gewöhnliche Ordnersynchronisierung, nicht für Vault.

## Fehlerbehebung

**Ich sehe Beide Versionen anzeigen, aber keine Taste Beide behalten.** Die Standardregel kann automatisch auflösen. Öffnen Sie über den Hinweis den Ordner und prüfen Sie die Kopien.

**Nach Beide behalten fehlt der Originalname.** Die lokale Version wurde umbenannt. Lassen Sie die App für den nächsten beidseitigen Zyklus offen. Prüfen Sie Aktivität und Dateifehler in Übersicht. Löschen Sie beim Warten die umbenannte Kopie nicht.

**Nach Erfolgsmeldung kommt der Konflikt zurück.** Prüfen Sie Dateien und Dateifehlerliste. Bewahren Sie eine vorhandene datierte Konfliktkopie auf und prüfen Sie deren Übertragung, bevor Sie erneut Beide behalten wählen. Die Kopie kann vor einem Uploadfehler entstanden sein. Erneute Auswahl kann daher eine andere Datei am Originalpfad betreffen. Beheben Sie Ordnerzugriff, Verbindung oder Speichermangel und schließen Sie die Übertragung über die Dateifehleraktionen ab. Wurde keine Kopie erzeugt und liegt die lokale Originalversion noch vor, versuchen Sie nach dem Beheben der Ursache erneut, den offenen Konflikt zu lösen. Weitere Änderungen beider Seiten können erneut einen Konflikt auslösen.

**Ich finde die Konfliktkopie nicht.** Öffnen Sie den genauen lokalen Pfad des Paars, keinen gleichnamigen anderen Ordner. Suchen Sie im Namen nach **conflict copy** und prüfen Sie das Cloud-Ziel. Prüfen Sie unvollständige Übertragungen mit [Probleme und Aktivität](/desktop/sync-issues).

**Es entstehen immer mehr Konfliktkopien.** Bearbeiten Sie beim Auflösen nicht beide Seiten zugleich. Stimmen Sie sich ab und pausieren Sie das Paar beim Zusammenführen eigener Kopien. Setzen Sie es mit der fertigen Endversion fort. Entstehen ohne weitere Änderungen neue Kopien, pausieren Sie. Melden Sie vor dem Löschen über **Hilfe → Problem melden…** Dateiname, Modus und relevante Meldungen aus Probleme und Aktivität.

**Eine Änderung wurde ohne Kopie ersetzt.** Das Paar nutzt möglicherweise Neueste Version behalten. Prüfen Sie den verfügbaren Versionsverlauf. Sichern Sie die aktuelle Version vor dem Wiederherstellen einer älteren. Das erneute Erstellen des Paars macht nichts rückgängig.

## Häufige Fragen

### Behält die lokale Version den Originalnamen?

Bei Beide behalten benennt das aktuelle Desktop-Modul die lokale Version zur Konfliktkopie um. Beidseitig lädt im folgenden Zyklus die Cloud-Version unter dem Originalnamen zurück.

### Führt Beide behalten Änderungen zusammen?

Nein. Es erhält separate Dateien zum Vergleichen oder Zusammenführen Ihrer Versionen in der passenden App.

### Muss ich die zusätzliche Kopie löschen?

Nein. Sie können beide behalten. Prüfen Sie vor späterem Entfernen die Löschregeln des Modus. Sichern Sie eine weiter benötigte Version separat.

### Hat jeder Konflikt eine Karte mit drei Schaltflächen?

Nein. Beide Kopien behalten löst Konflikte normalerweise automatisch und hinterlässt einen Hinweis. Bleibt der Konflikt offen, bietet die Karte manuelle Aktionen.

## Weitere Anleitungen

- [Desktop-Synchronisierung mit Probleme und Aktivität prüfen](/desktop/sync-issues)
- [Desktop-Synchronisierungsmodus wählen](/desktop/sync-modes)
- [Versionsverlauf nutzen und frühere Version wiederherstellen](/files/version-history)

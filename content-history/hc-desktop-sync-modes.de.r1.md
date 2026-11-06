---
{
  "articleId": "hc-desktop-sync-modes",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-Synchronisierungsmodus wählen",
  "summary": "Vergleichen Sie die fünf Synchronisierungsmodi und deren Löschweitergabe. Wählen Sie vor dem Verknüpfen eines Ordners eine Konfliktregel.",
  "category": "desktop",
  "articleSlug": "sync-modes",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Alle fünf Modusdefinitionen, Richtungs- und Löschregeln am 2026-10-10 anhand des Desktop-Quellcodes geprüft. Echte lokale Assistentenansichten einschließlich Beidseitig-Konfliktregeln aufgenommen. Schützen & hochladen übertrug eine bytegeprüfte Beispieldatei in isoliertem D1/R2. Andere vier Modi, Konflikte und Löschungen nicht manuell durchgängig oder produktiv getestet. Darstellung und wiederholte Texte anhand bestehender Schritte und Screenshot-Inhalte geprüft; Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilder unverändert.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-version-history",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Beidseitig",
    "In die Cloud laden",
    "Schützen & hochladen",
    "Aus der Cloud laden",
    "Auf Gerät speichern",
    "Synchronisierungsmodus",
    "Konflikt",
    "Löschung",
    "Sicherung"
  ],
  "sourceRevision": 3,
  "sourceHash": "d040b6fccf59a6f494651cc993c455630e3707e005a10db26c91fdf30957645a"
}
---
Wählen Sie den Modus unter **Synchronisierung → Synchronisierungsordner hinzufügen → Synchronisierungsmodus**. **Beidseitig** überträgt Änderungen beidseitig. **Schützen & hochladen** lädt lokale Änderungen hoch und erhält Cloud-Kopien nach lokaler Löschung. **Auf Gerät speichern** lädt Cloud-Änderungen herunter und erhält lokale Kopien nach Cloud-Löschung. Die beiden anderen Einwegmodi übertragen auch Löschungen von ihrer Quellseite.

## Vor dem Start

- Entscheiden Sie, wo Änderungen entstehen: an diesem Computer, im Cloud-Ordner oder beidseitig.
- Sichern Sie wichtige Dateien separat beim Test eines neuen Paars. Testen Sie Löschungen und Konflikte mit einem kleinen entbehrlichen Ordner.
- Prüfen Sie Workspace und Cloud-Ziel. Ein falsches Ziel kann bereits vorhandene Dateien betreffen.
- Lesen Sie unten die Löschspalte. Ein Modus, der Zielkopien nach Quelllöschung erhält, kann sie bei Quelländerungen weiter aktualisieren.

## Die fünf Modi vergleichen

<div class="help-table" role="region" aria-label="Desktop sync mode comparison; scroll horizontally on narrow screens" tabindex="0">
<table>
<thead><tr><th scope="col">Modus in der App</th><th scope="col">Änderungsrichtung</th><th scope="col">Löschungen</th><th scope="col">Geeignet, wenn</th></tr></thead>
<tbody>
<tr><th scope="row">Beidseitig</th><td>Lokal ↔ Cloud</td><td>In beide Richtungen übertragen</td><td>Sie beide Seiten bearbeiten und gegenseitig spiegeln möchten.</td></tr>
<tr><th scope="row">In die Cloud laden</th><td>Lokal → Cloud</td><td>Lokales Löschen kann die Cloud-Kopie entfernen</td><td>Dieser Computer die Quelle ist und die Cloud folgen soll.</td></tr>
<tr><th scope="row">Schützen &amp; hochladen</th><td>Lokal → Cloud</td><td>Lokales Löschen entfernt die Cloud-Kopie nicht</td><td>Sie lokale Änderungen hochladen und Cloud-Kopien lokal gelöschter Dateien behalten möchten.</td></tr>
<tr><th scope="row">Aus der Cloud laden</th><td>Cloud → lokal</td><td>Cloud-Löschungen können die lokale Kopie entfernen</td><td>Die Cloud die Quelle ist und dieser Computer folgen soll.</td></tr>
<tr><th scope="row">Auf Gerät speichern</th><td>Cloud → lokal</td><td>Cloud-Löschungen entfernen die lokale Kopie nicht</td><td>Sie Cloud-Änderungen herunterladen und lokale Kopien gelöschter Cloud-Dateien behalten möchten.</td></tr>
</tbody>
</table>
</div>

Bei Einwegmodi gelangen reine Zieländerungen nicht zurück zur Quelle. Spätere Quelländerungen können sie weiter beeinflussen. Wenn Sie eine unter Auf Gerät speichern heruntergeladene Datei bearbeiten, wird diese Änderung etwa nicht hochgeladen.

## Schritte: Modus wählen

1. **Öffnen Sie den Assistenten.** Wählen Sie **Synchronisierung → Synchronisierungsordner hinzufügen**, beide Ordner unter **Ordner** und **Fortfahren**.
2. **Wählen Sie die Richtung.** Wählen Sie den zur gewünschten Quelle passenden Modus. Anfangs ist **Schützen & hochladen** gewählt, nicht Beidseitig.
3. **Prüfen Sie Löschungen.** Lesen Sie die Beschreibung. Soll eine Zielkopie nach Quelllöschung bleiben, wählen Sie den passenden Schutzmodus und testen Sie dies mit entbehrlichen Dateien.
4. **Wählen Sie die Konfliktregel für Beidseitig.** Dieser Modus zeigt **Konfliktlösung**. **Beide Kopien behalten** erhält im Konflikt beide Versionen. **Neueste Version behalten** ersetzt die andere durch die spätere Änderung. Vorgabe ist Beide Kopien behalten.
5. **Prüfen Sie Erweitert.** Wählen Sie **Fortfahren**, prüfen Sie Ausschlüsse und Größenwarnung und wählen Sie **Synchronisierung starten**.
6. **Prüfen Sie die Richtung mit einer Beispieldatei.** Legen Sie eine unkritische Datei an der Quelle an und prüfen Sie die Zielkopie. Testen Sie Beidseitig mit einer zweiten, auf der anderen Seite erstellten Datei. Prüfen Sie auch Probleme, nicht nur den Zeilenstatus.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Fünf Desktop-Synchronisierungsmodi im Assistenten mit gewähltem Protect and Upload und sichtbaren Beschreibungen." width="512" height="676" loading="lazy" decoding="async" />
  </a>
  <figcaption>Jeder Modus beschreibt <strong>Richtung und Löschverhalten</strong>. Wählen Sie das nötige Verhalten vor Continue. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-conflicts-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-conflicts-2026-10-10.webp" alt="Full Sync im Desktop-Assistenten mit Conflict resolution, Last write wins und Keep both copies." width="512" height="752" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Full Sync</strong> zeigt unter der Modusliste die Konfliktregeln. <strong>Keep both copies</strong> ist Vorgabe. Last write wins kann eine Version ersetzen. <a href="/screenshots/desktop-sync-conflicts-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Die Spalte **Modus** entspricht Ihrer Auswahl. Beispieldateien einer Quellseite erreichen das gewünschte Ziel. Bei einem Einwegmodus wird eine nur am Ziel angelegte Datei nicht zur Quelle zurückübertragen.

Prüfen Sie Löschregeln mit einer entbehrlichen Datei, die auf beiden Seiten vorhanden ist. Entfernen Sie sie an der Quelle, warten Sie auf das Ende der Synchronisierung und prüfen Sie beide Ordner. Testen Sie destruktive Regeln nicht mit benötigten Dateien.

## Modus eines gespeicherten Paars ändern

Die App zeigt den gespeicherten Modus, bietet in der Übersicht aber keine Möglichkeit, ihn zu bearbeiten. Notieren Sie lokalen Pfad und Cloud-Ziel, pausieren Sie das Paar, wählen Sie **Entfernen** im Dreipunktmenü und erstellen Sie ein neues Paar mit dem gewünschten Modus. Entfernen stoppt die Verbindung, ohne bestehende Dateien zu löschen.

Prüfen Sie vorhandene Dateien vor dem Neustart. Ein neu erstelltes Paar startet einen neuen Vergleich. Frühere Löschungen oder Ersetzungen werden dadurch nicht rückgängig gemacht. Nutzen Sie gegebenenfalls [Gelöschte Dateien](/files/restore-deleted) oder [Versionsverlauf](/files/version-history) zur Wiederherstellung.

## Einschränkungen

Schutzmodi erhalten Zielkopien nach Quelllöschung. Sie übertragen aber Änderungen weiter und frieren nicht alle früheren Versionen unbegrenzt ein. Wiederherstellung und aufbewahrte Versionen hängen von den jeweiligen Datei- und Kontogrenzen ab.

Konfliktregeln gelten, wenn Beidseitig konkurrierende Änderungen erkennt. Beide Kopien behalten legt nicht automatisch fest, welche Version gelten soll. Es können zusätzliche, von Ihnen abzugleichende Kopien entstehen. Neueste Version behalten heißt nicht, dass Ihre gewünschte Version gewählt wird. Prüfen Sie **Probleme** auf offene Konflikte und übersprungene Dateien.

## Fehlerbehebung

**Eine lokale Änderung fehlt in der Cloud.** Prüfen Sie, ob Aus der Cloud laden oder Auf Gerät speichern gewählt ist. Diese Modi übernehmen Cloud-Änderungen. Lokale Bearbeitung wird darüber nicht hochgeladen.

**Eine Cloud-Änderung fehlt auf diesem Computer.** Prüfen Sie, ob In die Cloud laden oder Schützen & hochladen gewählt ist. Diese Modi laden lokale Änderungen hoch und übernehmen keine Cloud-Bearbeitung.

**Nach Quelllöschung verschwand die Zielkopie.** Prüfen Sie Beidseitig, In die Cloud laden und Aus der Cloud laden. Sie übertragen die jeweiligen Löschungen. Pausieren Sie vor der Wiederherstellung und prüfen Sie den Modus, damit dieselbe Verbindung die Kopie nicht erneut entfernt.

**Konfliktkopien sind doppelt vorhanden.** Prüfen Sie Probleme und Konfliktregel. Vergleichen Sie bei Beide Kopien behalten Ihre Kopien, behalten Sie die gewünschte Version und lösen Sie den Konflikt vor weiterer wichtiger Arbeit.

**Der Modus stimmt, aber eine Beispieldatei fehlt.** Prüfen Sie Pause, Workspace, Ausschlüsse, Speicher und Dateifehler. Nutzen Sie vor dem erneuten Einrichten die Fehlerbehebung zur Ordnereinrichtung.

## Häufige Fragen

### Welcher Modus ist zunächst gewählt?

Der Assistent wählt zunächst Schützen & hochladen.

### Verhindert Einwegsynchronisierung das Bearbeiten am Ziel?

Nein. Sie beschreibt die Übertragungsrichtung, nicht Berechtigungen. Zieländerungen gelangen nicht zurück und können durch spätere Quelländerungen beeinflusst werden.

### Ergibt ein Schutzmodus eine löschsichere Sicherung?

Er verhindert die beschriebene Löschweitergabe. Quelländerungen werden weiter übertragen. Behalten Sie für getrennte Wiederherstellung eine unabhängige Sicherung.

## Weitere Anleitungen

- [Desktop-Synchronisierung einrichten](/desktop/sync-folder)
- [Frühere Version wiederherstellen](/files/version-history)
- [Gelöschte Dateien wiederherstellen](/files/restore-deleted)

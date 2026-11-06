---
{
  "articleId": "hc-desktop-sync-folder",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-Synchronisierungsordner einrichten",
  "summary": "Verknüpfen Sie einen lokalen Ordner mit einem Cloud-Ordner. Prüfen Sie Modus und Ausschlüsse und dann, ob eine Beispieldatei am gewünschten Ziel ankommt.",
  "category": "desktop",
  "articleSlug": "sync-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuellen lokalen macOS-Assistenten, Ordnerverknüpfung und Übertragung mit Schützen & hochladen am 2026-10-10 gegen isoliertes echtes D1/R2 geprüft. Heruntergeladene Beispielbytes entsprachen dem lokalen Original. Signierten Upload-Transport an lokales R2 angepasst; native Ordnerauswahl automatisiert. Andere Modi, Löschverhalten und Ausschlüsse anhand des Quellcodes geprüft, nicht durchgängig produktiv erprobt.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-modes",
    "hc-upload-files"
  ],
  "keywords": [
    "Synchronisierungsordner",
    "Desktop-App",
    "Sicherung",
    "lokaler Ordner",
    "ausgeschlossene Dateien",
    "pausieren",
    "jetzt synchronisieren"
  ],
  "sourceRevision": 1,
  "sourceHash": "cb09987dadbf094a8acdfa7c04f5b49cd9a7a5054de62a22589b94911da64b0b"
}
---
Öffnen Sie **Synchronisierung → Synchronisierungsordner hinzufügen** und wählen Sie Cloud-Ziel und lokalen Ordner. Prüfen Sie **Synchronisierungsmodus** und **Erweitert**, bevor Sie **Synchronisierung starten** wählen. Beginnen Sie mit einer kleinen Beispieldatei und prüfen Sie die Zielkopie, bevor Sie den Arbeitsordner hinzufügen.

## Vor dem Start

- [Installieren Sie die Desktop-App und melden Sie sich an](/desktop/install-and-sign-in). Wählen Sie den gewünschten Workspace in der Seitenleiste.
- Prüfen Sie Upload-Zugriff auf das Cloud-Ziel und freien Speicher.
- Erstellen Sie einen kleinen lokalen Beispielordner mit unkritischer Textdatei. Behalten Sie beim Prüfen von Verknüpfung und Modus eine separate Kopie wichtiger Dateien.
- Schließen Sie Apps, die die Beispieldatei gerade neu schreiben.
- Lesen Sie die [Synchronisierungsmodi](/desktop/sync-modes). Der Assistent wählt zunächst **Schützen & hochladen**. Dieser Modus lädt lokale Änderungen hoch, ohne Cloud-Dateien zu löschen.

## Schritte: Ordner wählen

1. **Öffnen Sie die Synchronisierung.** Wählen Sie **Synchronisierung** in der Seitenleiste und **Synchronisierungsordner hinzufügen** oben rechts. Eine leere Ansicht bietet diese Aktion auch im Hauptbereich.
2. **Wählen Sie den Cloud-Ordner.** Wählen Sie im Schritt **Ordner** unter **Cloud-Ordner** das Ziel. **Gesamter Workspace** verknüpft den lokalen Ordner mit der obersten Workspace-Ebene. Ein bestimmter Ordner begrenzt den Test. Erstellen Sie diesen bei Bedarf zuerst unter Dateien.
3. **Wählen Sie den lokalen Ordner.** Wählen Sie **Auswählen**, den Computerordner und bestätigen Sie den Systemdialog. Im Feld daneben muss der Pfad stehen. **Schnellsicherung:** bietet Desktop, Dokumente, Bilder und Downloads als Abkürzungen. Diese können weit mehr Dateien enthalten als ein kleiner Testordner.
4. **Prüfen Sie beide Angaben.** Prüfen Sie Cloud-Ordner und lokalen Pfad vor **Fortfahren**. Gewähren Sie bei einer Systemabfrage nur Zugriff auf den gewünschten Synchronisierungsordner.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-folders-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-folders-2026-10-10.webp" alt="Add sync folder mit Desktop samples unter Cloud folder und lokalem Beispielpfad neben Browse." width="512" height="562" loading="lazy" decoding="async" />
  </a>
  <figcaption>Wählen Sie das <strong>Cloud-Ziel in der oberen Liste</strong>, dann <strong>Browse neben Local folder</strong>. Continue wird nach Wahl eines lokalen Ordners verfügbar. <a href="/screenshots/desktop-sync-folders-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Modus und Ausschlüsse prüfen

1. **Wählen Sie den Synchronisierungsmodus.** Lesen Sie Richtung und Löschverhalten. Nutzen Sie für diesen Upload-Test **Schützen & hochladen**. Wählen Sie nur bei passendem Verhalten einen anderen Modus und dann **Fortfahren**.
2. **Prüfen Sie die Ausschlüsse.** Unter **Erweitert** stehen Muster für übersprungene Einträge. Vorgaben umfassen Entwicklungs- und temporäre Daten wie node_modules, .git, .env, .DS_Store und *.tmp. Passende Dateien gelangen durch dieses Paar nicht zum Ziel.
3. **Ändern Sie nur Nötiges.** Geben Sie einen Ordnernamen oder ein Platzhaltermuster ein und wählen Sie **Hinzufügen**. So werden passende Einträge ausgeschlossen. Die Entfernen-Aktion am Muster hebt den Ausschluss auf. **Auf Standardwerte zurücksetzen** stellt die Standardliste wieder her. Das Entfernen einer Vorgabe kann unerwünschte Dateien einschließen.
4. **Prüfen Sie gegebenenfalls die Größenwarnung.** Ein sehr großer Ordner erfordert **Trotzdem synchronisieren**. Prüfen Sie, ob Sie diesen Ordner bewusst gewählt haben und planen Sie Zeit, Bandbreite und Speicher ein.
5. **Starten Sie die Verknüpfung.** Wählen Sie **Synchronisierung starten** und verfolgen Sie unter **Übersicht** den Ordnerstatus.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Schritt Sync mode mit Protect and Upload als Auswahl unter den fünf Desktop-Synchronisierungsmodi." width="512" height="676" loading="lazy" decoding="async" />
  </a>
  <figcaption>Der gewählte Modus ist hervorgehoben. Lesen Sie vor dem Fortfahren die Beschreibung. <strong>Protect &amp; Upload</strong> ist die aktuelle Vorgabe. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-advanced-2026-10-10.webp" alt="Advanced im Desktop-Assistenten mit Ausschlussmustern für Dateien und Ordner, Mustereingabe und Start syncing." width="512" height="630" loading="lazy" decoding="async" />
  </a>
  <figcaption>Prüfen Sie die <strong>Ausschlussmarkierungen</strong>, bevor Sie unten rechts <strong>Start syncing</strong> wählen. Add fügt ein Muster hinzu. Die Markierungsaktionen entfernen es. <a href="/screenshots/desktop-sync-advanced-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Das Paar erscheint unter **Übersicht** mit Cloud-Ordner, lokalem Pfad, **Modus**, **Status** und **Zuletzt synchronisiert**. Warten Sie beim Test auf ruhende Aktivität und öffnen Sie denselben Cloud-Ordner unter Dateien oder im Web. Prüfen Sie den Namen, laden Sie die Beispieldatei herunter und vergleichen Sie sie mit dem Original.

Prüfen Sie auch **Probleme** und Dateihinweise. Eine Zeile kann **Synchronisiert** melden und zugleich eine nicht synchronisierte Datei nennen. Das Statuslabel allein belegt nicht, dass jede Datei am Ziel liegt.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-result-2026-10-10.webp">
    <img src="/screenshots/desktop-sync-result-2026-10-10.webp" alt="Desktop Sync Overview mit Desktop samples, Protect and Upload, Synced und aktuellem Last synced." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Das gespeicherte Paar zeigt <strong>Modus, Status und letzten Synchronisierungszeitpunkt</strong>. Diese Beispielübertragung wurde durch Herunterladen der Zielkopie geprüft. Prüfen Sie Ihr erstes Paar ebenso. <a href="/screenshots/desktop-sync-result-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Ein Paar pausieren, fortsetzen oder stoppen

Pausieren oder Fortsetzen in der Ordnerzeile betrifft ein Paar. **Alles pausieren** stoppt Übertragungen über alle Paare. Setzen Sie die Übertragungen bei Bedarf fort. **Jetzt synchronisieren** fordert eine neue Synchronisierung für die Zeile an.

Das Dreipunktmenü der Zeile bietet **Ordner öffnen** und **Entfernen**. Entfernen stoppt das Paar und löscht dessen Synchronisierungskonfiguration. Bestehende lokale und Cloud-Dateien bleiben erhalten. Prüfen Sie den Übertragungsstopp, bevor Sie die Beziehung zwischen den Ordnern ändern.

## Einschränkungen

Der Modus steuert Richtung, Änderungen und Löschungen. Schützen & hochladen erhält Cloud-Dateien bei lokaler Löschung. Geänderte lokale Dateien können aber Cloud-Versionen aktualisieren. Das ist kein unveränderliches Archiv und kein Ersatz für eine separate Sicherung.

Übertragungen laufen, solange Desktop-App und Computer sie ausführen können. Ruhemodus, Netzverlust, unzugängliche externe Laufwerke, Synchronisierungspausen, Speichergrenzen und geänderte Berechtigungen können den Abschluss verzögern. Ausschlüsse und nicht unterstützte virtuelle Systemordner werden übersprungen. Vault ist ein separates Verfahren.

## Fehlerbehebung

**Fortfahren ist deaktiviert.** Wählen Sie über Auswählen einen lokalen Ordner und bestätigen Sie den Dialog. Prüfen Sie den angezeigten Pfad daneben.

**Eine Datei fehlt im Cloud-Ordner.** Prüfen Sie Workspace, Ziel, Modus, Ausschlüsse und Probleme. Die lokale Datei muss im gewählten Ordner liegen, nicht daneben.

**Das neue Paar fehlt oder startet nicht.** Laden Sie die Synchronisierungsansicht neu. Prüfen Sie Workspace und Pausen und starten Sie bei Bedarf die App neu. Bei dieser lokalen Prüfung begann das erste Paar erst nach einem App-Neustart mit der Übertragung. Fügen Sie dasselbe Paar während der Prüfung nicht mehrfach hinzu.

**Übertragungen bleiben stehen.** Prüfen Sie Verbindung, Speicher und lokalen Laufwerkszugriff. Wählen Sie nach dem Beheben der Ursache Jetzt synchronisieren. Teilen Sie dem [Support](https://dosya.dev/contact/) Modus, Fehlertext und Beispieldateinamen mit, keine Zugangsdaten oder privaten Dateiinhalte.

**Ich brauche andere Modi oder Ausschlüsse.** Die aktuelle Übersicht bietet dafür keinen Editor. Pausieren und entfernen Sie das Paar und erstellen Sie es mit den gewünschten Angaben neu. Prüfen Sie zuvor vorhandene Dateien beider Seiten. Ein neues Paar startet einen neuen Vergleich.

## Häufige Fragen

### Löscht Entfernen meine Dateien?

Nur das Synchronisierungspaar wird entfernt. Lokale und Cloud-Dateien bleiben.

### Warum fehlt eine ausgeschlossene Datei?

Ausschlüsse überspringen passende Pfade bewusst. Prüfen Sie sie beim Einrichten unter Erweitert.

### Kann ein ganzer Workspace das Ziel sein?

Ja, über Gesamter Workspace. Ein eigener Ordner lässt sich beim ersten Test leichter prüfen.

## Weitere Anleitungen

- [Desktop-App installieren und anmelden](/desktop/install-and-sign-in)
- [Desktop-Synchronisierungsmodus wählen](/desktop/sync-modes)
- [Dateien und Ordner hochladen](/uploading/files-and-folders)

---
{
  "articleId": "hc-desktop-one-off-upload",
  "locale": "de",
  "revision": 2,
  "title": "Einmalig vom Desktop ohne Synchronisierungspaar hochladen",
  "summary": "Wählen Sie auf der Desktop-Uploadseite einen Workspace-Ordner. Ziehen Sie Dateien oder Ordner hinein oder wählen Sie sie aus. Prüfen Sie anschließend das Ergebnis. Eine dauerhafte Ordnerverknüpfung entsteht dabei nicht.",
  "category": "desktop",
  "articleSlug": "upload-without-sync",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Aktuelle native macOS-Uploadseite am 2026-10-12 mit isolierter lokaler API/D1/R2 geprüft. Eine 31-Byte-Textdatei wurde auf die oberste Workspace-Ebene hochgeladen und erreichte den Status „Fertig“. Zielauswahl, Wiederholen, Pausieren, Abbrechen, Schwellenwert für mehrteilige Uploads und Abbruch bei Workspace-Wechsel anhand des Quellcodes geprüft, der Ordner-Upload am 2026-11-10 anhand von apps/desktop/src/renderer/pages/UploadPage.tsx und apps/desktop/src/renderer/lib/dropped-entries.ts. Windows/Linux und Produktivumgebung nicht erprobt. Die Screenshots stammen vom 2026-10-12 und sind älter als die aktuelle Beschriftung der Ablagezone und ihre Schaltflächen „Dateien auswählen“ und „Ordner auswählen“.",
  "related": [
    "hc-upload-files",
    "hc-desktop-sync-folder",
    "hc-desktop-sync-control",
    "hc-failed-upload"
  ],
  "keywords": [
    "Desktop-Upload",
    "einmaliger Upload",
    "Dateien hineinziehen",
    "Upload ohne Synchronisierung",
    "Desktop-App",
    "Ordner auswählen"
  ],
  "sourceRevision": 4,
  "sourceHash": "ed7ab8e793010cff1e7c818e5c2875608d2d087276686cf6e5e9543cda42115e"
}
---
Öffnen Sie **Hochladen** in der Desktop-Seitenleiste, um Dateien oder Ordner einmalig ohne lokale Ordnerverknüpfung hochzuladen. Wählen Sie das Ziel, bevor Sie sie hinzufügen. Warten Sie, bis jede Zeile der Warteschlange **Fertig** anzeigt, und prüfen Sie die Cloud-Kopie unter Dateien.

## Einmaliger Upload und Synchronisierung im Vergleich

Ein einmaliger Upload überträgt die gewählten Dateien oder Ordner in den gewünschten Workspace-Ordner. Spätere Änderungen an den lokalen Originalen werden weder überwacht noch automatisch hochgeladen.

Ein Synchronisierungspaar verbindet einen lokalen Ordner fortlaufend mit einem Cloud-Ordner. Je nach Modus werden spätere Änderungen und gegebenenfalls Löschungen übertragen. Nutzen Sie den einmaligen Upload für gelegentliche Übertragungen und die Synchronisierung, wenn Ordner fortlaufend abgeglichen werden sollen.

## Vor dem Start

- Wählen Sie in der Seitenleiste den richtigen Workspace.
- Legen Sie fest, welcher Cloud-Ordner die Datei erhalten soll. Die Vorgabe ist **Oberste Ebene**.
- Lassen Sie die App während der Übertragung geöffnet und verhindern Sie, dass der Computer in den Ruhezustand wechselt.
- Prüfen Sie Workspace-Speicher und Ihre Upload-Berechtigung.
- Testen Sie ein neues Ziel oder Konto zuerst mit einer kleinen unkritischen Datei.

## Schritte: Ziel wählen

1. Wählen Sie **Hochladen** in der Seitenleiste oder **Dateien hochladen** in der Übersicht.
2. Wählen Sie unter **Upload-Optionen** die Option **Ordner**.
3. Wählen Sie **Oberste Ebene** oder einen aufgeführten Ordner und dann **Ordner auswählen**. Auf der Uploadseite können Sie auch einen Ordner erstellen.
4. Prüfen Sie den Zielnamen neben der Upload-Überschrift, bevor Sie Dateien hinzufügen.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp">
    <img src="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp" alt="Desktop-Seite Upload mit Ablagezone und Root (top level) unter Upload options." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Wählen Sie zuerst das Ziel unter <strong>Upload options</strong>. Das Beispiel nutzt <strong>Root (top level)</strong>. Sie können Elemente hineinziehen oder die Datei- und Ordnerauswahl nutzen. Aktuelle App-Versionen zeigen in der Ablagezone die Schaltflächen <strong>Dateien auswählen</strong> und <strong>Ordner auswählen</strong>. <a href="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Dateien hochladen

1. Ziehen Sie Dateien oder Ordner aus dem Dateimanager auf **Dateien oder Ordner zum Hochladen hier ablegen** oder wählen Sie mit **Dateien auswählen** oder **Ordner auswählen** Elemente auf dem Computer aus.
2. Verfolgen Sie jeden Eintrag der Warteschlange. Bis zu drei Einträge werden gleichzeitig übertragen.
3. Pausieren Sie die Warteschlange, damit vorübergehend keine wartenden Einträge starten. Beim Abbrechen werden laufende Einträge auf wartend zurückgesetzt und die Warteschlange pausiert.
4. Beheben Sie bei einem Fehler die Ursache und wählen Sie **Wiederholen** am Eintrag oder **Fehlgeschlagene wiederholen**.
5. Warten Sie auf **Fertig** in der Kopfzeile und ein Häkchen bei jedem gewünschten Eintrag.
6. Öffnen Sie **Dateien** und den Zielordner. Öffnen Sie die Beispieldatei oder laden Sie sie zur Prüfung herunter.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp">
    <img src="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp" alt="Desktop-Warteschlange mit Complete und one-off-project-note.txt bei 100 Prozent." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Complete</strong>, ein Häkchen und 100% zeigen den Abschluss dieses Eintrags. Prüfen Sie das gewählte Ziel unter Files, bevor Sie den Eintrag entfernen. <a href="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Während der Übertragung

Dateien über 50 MiB (50 × 1024 × 1024 Byte) nutzen den fortsetzbaren mehrteiligen Upload der Desktop-App. Kleinere Dateien nutzen eine einzelne Anfrage zum Hochladen. Die aktuellen Upload- und Workspace-Grenzen des Dienstes gelten weiterhin.

Wenn Sie einen Ordner hinzufügen, legt die App ihn und seine Unterordner zuerst unter dem gewählten Ziel neu an. Ein vorhandener Ordner mit gleichem Namen wird weiterverwendet. Danach stellt sie jede Datei für den passenden Ordner in die Warteschlange. Sie können bis zu 2.000 Dateien auf einmal hinzufügen. Die App meldet, wie viele sie ausgelassen hat.

Das Ziel wird beim Hinzufügen einer Datei zur Warteschlange gespeichert. Eine spätere Ordnerauswahl ändert bestehende Einträge nicht. Wählen Sie das neue Ziel, bevor Sie weitere Dateien hinzufügen.

Ein Workspace-Wechsel bei gefüllter Warteschlange bricht diese ab, damit Dateien nicht unbemerkt in den alten Workspace hochgeladen werden. Wählen Sie den neuen Workspace, prüfen Sie das Ziel und fügen Sie die Dateien erneut hinzu.

## Erwartetes Ergebnis

Alle gewünschten Einträge zeigen **Fertig**. Die Dateien erscheinen im gewählten Workspace-Ordner, gegebenenfalls in den von Ihnen hinzugefügten Ordnern. Es entsteht kein Synchronisierungspaar. Spätere lokale Änderungen aktualisieren die hochgeladenen Cloud-Kopien nicht automatisch.

## Grenzen und Sicherheitshinweise

- Die Seite kopiert Dateien und ihre Ordnerstruktur einmalig. Sie richtet keine fortlaufende Verknüpfung ein und spiegelt spätere Änderungen an einem Ordnerbaum nicht.
- Beim Verlassen der Seite werden laufende Anfragen abgebrochen. Warten Sie vor dem Seitenwechsel auf den Abschluss.
- Pausieren betrifft diese Upload-Warteschlange, unabhängig von den Pausenschaltern der Desktop-Synchronisierung.
- Wenn Sie einen wartenden oder fehlerhaften Eintrag entfernen, wird er aus der aktuellen Warteschlange entfernt. Eine bereits vollständig hochgeladene Cloud-Datei wird nicht gelöscht.
- **Fertige entfernen** entfernt nur abgeschlossene Einträge aus der Anzeige.
- Uploads nutzen den eingerichteten Speicherort des Workspaces. Auf der Uploadseite wählen Sie den Ordner, nicht die Region.

## Fehlerbehebung

**Die Datei liegt im falschen Ordner.** Prüfen Sie das Ziel, das beim Hinzufügen zur Warteschlange ausgewählt war. Verschieben Sie die fertige Cloud-Datei unter Dateien und wählen Sie das gewünschte Ziel, bevor Sie weitere Dateien hinzufügen.

**Warteschlange pausiert.** Wählen Sie **Fortsetzen**. War die App oder der Computer offline, stellen Sie die Verbindung wieder her.

**Ein Eintrag meldet einen Fehler.** Prüfen Sie Meldung, Netzwerkverbindung, Speicher und Berechtigung. Wählen Sie **Wiederholen**. Testen Sie bei erneutem Fehler eine kleine unkritische Datei auf der obersten Workspace-Ebene.

**Einige Ordner ließen sich nicht erstellen.** Dateien ohne Zielordner werden übersprungen, und die App nennt ihre Zahl. Prüfen Sie Ihre Berechtigung und die Ordnernamen und fügen Sie den Ordner dann erneut hinzu.

**Die Warteschlange ist nach dem Workspace-Wechsel leer.** Das ist beabsichtigt. So werden wartende Dateien nicht in einen inzwischen inaktiven Workspace hochgeladen. Fügen Sie sie im neuen Workspace erneut hinzu.

**Fertig wird angezeigt, doch die Datei fehlt.** Prüfen Sie den Workspace und Ordner, die beim Hinzufügen zur Warteschlange ausgewählt waren. Laden Sie Dateien neu und suchen Sie nach dem genauen Namen. Erstellen Sie kein Synchronisierungspaar, um ein unbekanntes Ziel auszugleichen.

## Häufige Fragen

### Synchronisiert ein einmaliger Upload spätere Änderungen?

Nein. Laden Sie die geänderte Datei als neue Cloud-Version erneut hoch oder richten Sie bewusst ein Synchronisierungspaar ein.

### Kann ich hochladen, ohne die Synchronisierungsseite zu öffnen?

Ja. Über **Hochladen** in der Seitenleiste oder **Dateien hochladen** in der Übersicht.

### Kann ich das Ziel nach dem Einreihen ändern?

Die neue Auswahl gilt für später hinzugefügte Dateien. Jeder vorhandene Eintrag behält den Workspace und Ordner, die beim Hinzufügen ausgewählt waren.

## Weitere Anleitungen

- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [Desktop-Synchronisierung einrichten](/desktop/sync-folder)
- [Desktop-Synchronisierung pausieren, fortsetzen oder stoppen](/desktop/pause-resume-sync)
- [Upload-Fehler beheben](/troubleshooting/failed-upload)

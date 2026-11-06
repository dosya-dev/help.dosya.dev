---
{
  "articleId": "hc-upload-files",
  "locale": "de",
  "revision": 1,
  "title": "Dateien und Ordner zu Dosya hochladen",
  "summary": "Wählen Sie den Cloud-Workspace und den Zielordner. Laden Sie einzelne Dateien oder einen ganzen Ordnerbaum hoch und prüfen Sie jedes fertige Element in Dosya.",
  "category": "uploading",
  "articleSlug": "files-and-folders",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/web/src/pages/uploads.tsx, apps/web/src/pages/role-create.tsx, apps/web/src/lib/dropped-entries.ts, apps/web/src/lib/dropped-entries.test.ts, apps/web/src/lib/folder-upload.ts, apps/web/src/lib/upload-drop.ts, apps/web/src/lib/upload-drop.test.ts, apps/web/src/lib/upload-tree.ts, apps/web/src/lib/upload-concurrency.ts, apps/web/src/lib/upload-runner.ts, apps/api/src/pages/api/folders/batch.ts, apps/api/src/pages/api/workspaces/[id]/upload-limits.ts und apps/api/src/lib/upload/init-gates.ts geprüft. Bestätigt: genaue Ziel- und Auswahlbeschriftungen, Rollenregeln Access Upload, Upload files und Create folders, Auslassen gescheiterter Teilbäume, Erhalt des Quellordnernamens, Wiederaufbau abgelegter leerer Ordner, Erweiterungsgrenze 2.000 Dateien mit genauen Ablehnungstexten, Ersatzweg bei Ziehen und Ablegen, Parallelitätsaktionen, Workspace-Richtlinienprüfungen und Abschlussaktionen. Alle drei Screenshots mit aktueller Oberfläche abgeglichen; keine Datei geändert. Gezielte Quellprüfung am 2026-10-23: apps/web/src/pages/uploads.tsx zeigt upload.action.selectFiles und upload.action.selectFolder im Ablagebereich. Nur die zitierten Auswahlaktionen auf Select files und Select folder geändert; kein produktiver Upload.",
  "related": [
    "hc-create-link",
    "hc-failed-upload"
  ],
  "keywords": [
    "hochladen",
    "Ordner",
    "durchsuchen",
    "Ziehen und Ablegen",
    "Dateien"
  ],
  "sourceRevision": 4,
  "sourceHash": "37f134c0148fd809fcb5b8c8abd69cad4cd30b4fb672f34256598cd97d6d2c92"
}
---
Öffnen Sie **Uploads**, wählen Sie das Ziel unter **Upload-Einstellungen → Ordner** und dann **Dateien auswählen** oder **Ordner auswählen**. Warten Sie in der Upload-Warteschlange auf **Erledigt**, bevor Sie Dateien prüfen oder freigeben.

## Bevor Sie beginnen

- Melden Sie sich in [der Dosya-App](https://app.dosya.dev) an und wählen Sie den empfangenden Workspace.
- Ihre Rolle benötigt **Upload aufrufen** zum Öffnen von `/uploads` und **Dateien hochladen** zur Datenübertragung. Ein Ordnerbaum erfordert auch **Ordner erstellen**, wenn fehlende Ordner neu erstellt werden müssen.
- Der Workspace braucht freien Speicher. Größe und Endung müssen seinen aktuellen Regeln entsprechen.
- Halten Sie Originaldateien auf dem Gerät bereit und den Browser bis zum Abschluss aktiv. Ändern Sie die Quellen während des Uploads nicht.
- Dies gilt für gewöhnlichen Workspace-Speicher. [Vault](https://dosya.dev/vault/) hat einen eigenen Verschlüsselungsweg. Eine Dateiauswahl auf dieser Seite ist nicht automatisch ein Vault-Upload.

## Schritte: Ziel wählen

1. **Uploads öffnen.** Wählen Sie **Uploads** in der Navigation. Die Überschrift ist **Dateien hochladen**. Öffnen Sie alternativ [Uploads](https://app.dosya.dev/uploads) direkt oder wählen Sie **Hochladen** in der Leiste von **Dateien**.
2. **Workspace prüfen.** Prüfen Sie den aktiven Workspace in der Workspace-Auswahl. Dateien landen dort. Wählen Sie ihn vor einem neuen Upload-Paket.
3. **Ordner wählen.** Suchen Sie **Upload-Einstellungen** und dann **Ordner**. Ohne beim Seitenaufruf vorgegebenes Ziel zeigt die Schaltfläche zunächst **Oberste Ebene**: die oberste Workspace-Ebene.
4. **Bei Bedarf anderes Ziel bestätigen.** Öffnen Sie die Ordnerschaltfläche, wählen Sie einen Ordner unter **Ordner auswählen** und bestätigen Sie mit **Ordner auswählen**. Prüfen Sie vor der Dateiauswahl den neuen Namen. Zieländerungen gelten für neue Dateien und verschieben keine bereits eingereihte Gruppe.

<figure class="help-screenshot">
  <a href="/screenshots/files-upload-2026-10-10.webp">
    <img src="/screenshots/files-upload-2026-10-10.webp" alt="Seite Files mit Beispieldateien und Ordner. Markierung 1 zeigt Files in der Navigation, Markierung 2 Upload in der oberen Leiste." width="1440" height="520" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Öffnen Sie Files im gewählten Workspace. <strong>2.</strong> Auch die Schaltfläche Upload öffnet die Upload-Seite. <a href="/screenshots/files-upload-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Dateien oder Ordner hinzufügen

1. **Einzeldateien wählen.** Nutzen Sie **Dateien auswählen** im Ablagebereich, wählen Sie lose Dateien und bestätigen Sie. Sie landen direkt im unter **Ordner** gewählten Ziel.
2. **Oder ganzen Ordner wählen.** Wählen Sie **Ordner auswählen** und bestätigen Sie den Ordner. Der Browser liefert relative Pfade samt gewähltem Ordnernamen. So wird `Photos/a.jpg` als `destination/Photos/a.jpg` gespeichert.
3. **Oder ziehen und ablegen.** Legen Sie Dateien oder einen Ordner auf **Dateien oder Ordner zum Hochladen hier ablegen** ab. Wenn das Ablegen von Ordnern unterstützt wird, bleiben der oberste Name und die verschachtelte Struktur erhalten. Dabei werden auch leere Unterordner und vollständig leere abgelegte Ordner erstellt.
4. **Warteschlange prüfen.** Nach dem Hinzufügen erscheint **Upload-Warteschlange**. Prüfen Sie Dateinamen, Gesamtgröße und Einzelfortschritt. Erst **Erledigt** bestätigt den vollständigen Upload einer gewählten Datei.
5. **Parallelität nur bei Bedarf ändern.** Der Browser nutzt standardmäßig 3 Dateien parallel und bietet 1 bis 5. Eine niedrigere Workspace-Grenze entfernt höhere Werte. Senken Sie die Einstellung, wenn mehrere Übertragungen die Verbindung überlasten.

<figure class="help-screenshot">
  <a href="/screenshots/upload-destination-2026-10-10.webp">
    <img src="/screenshots/upload-destination-2026-10-10.webp" alt="Seite Upload mit Ablagebereich und Upload options. Markierung 1 zeigt Folder, Markierung 2 die Zielschaltfläche Root (top level)." width="1160" height="570" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Suchen Sie Folder unter Upload options. <strong>2.</strong> Prüfen oder ändern Sie vor der Dateiauswahl das Ziel. Root (top level) ist die oberste Workspace-Ebene. <a href="/screenshots/upload-destination-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Abschluss prüfen

1. **Auf Erledigt warten.** Halten Sie den Tab offen, bis alle benötigten Zeilen fertig sind. Bei Navigation innerhalb der App kann das Upload-Dock mit weiterlaufender Warteschlange verfügbar bleiben. Schließen oder Neuladen ist etwas anderes.
2. **Fertiges Ergebnis öffnen.** Nutzen Sie **Datei ansehen** an der fertigen Zeile oder **Speicherort öffnen** für deren Ordner.
3. **Ziel prüfen.** Prüfen Sie unter **Dateien** Namen und Ordnerstruktur im richtigen Workspace. Prüfen Sie einen neuen Dateiablauf mit einer kleinen Testdatei.
4. **Fertige Warteschlange bei Bedarf leeren.** **Fertige entfernen** räumt fertige Einträge auf. Die Dateien bleiben gespeichert.

<figure class="help-screenshot">
  <a href="/screenshots/upload-completed-2026-10-10.webp">
    <img src="/screenshots/upload-completed-2026-10-10.webp" alt="Upload-Warteschlange nach fertiger Beispieldatei. Markierung 1 zeigt Done, Markierung 2 View file." width="1160" height="460" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Done bestätigt den Abschluss dieses Uploads. <strong>2.</strong> Prüfen Sie mit View file das Ergebnis oder öffnen Sie mit Go to location den Ordner. <a href="/screenshots/upload-completed-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Fertige lose Dateien liegen direkt im gewählten Workspace-Ordner. Gewählte oder abgelegte Ordner behalten ihren eigenen obersten Namen und die Unterpfade, statt alle Dateien auf derselben Ebene abzulegen. So ergibt `Photos/a.jpg` unter `Client delivery` den Pfad `Client delivery/Photos/a.jpg`.

Dosya erstellt fehlende Ordnerbäume vor dem Einreihen der Dateien. Wenn das Ablegen von Ordnern unterstützt wird, entstehen anhand der vom Browser gelieferten Ordnereinträge auch leere Ordner. Die Ordnerauswahl liefert nur Dateipfade. Ein vollständig leerer gewählter Ordner kann daher keinen Eintrag zum Wiederaufbau liefern. Aus Gruppen gestartete Upload-Pakete behalten diese Zielordner und fügen fertige Dateien zusätzlich der flachen Sammlung hinzu.

## Fehlerbehebung und Einschränkungen

Bei **Ihre Rolle erlaubt keine Datei-Uploads.** fragen Sie den Workspace-Inhaber oder einen Admin nach der Upload-Berechtigung. Die wiederholte Auswahl derselben Dateien ändert Ihre Rolle nicht.

Bei **Fehler** lesen Sie den Grund daneben. Prüfen Sie Verbindung, Speicher und Zielzugriff. Nutzen Sie **Wiederholen**, falls verfügbar, oder **Fehlgeschlagene wiederholen** erst nach Behebung der gemeinsamen Ursache. Fertige Zeilen starten nicht neu.

Bei **Dieser Ordner ist gesperrt. Geben Sie sein Passwort ein, um ihn zu öffnen.** entsperren Sie vor einer Wiederholung genau dieses Ziel. Ein anderer offener Ordner verschiebt keine bestehende Zeile.

Bei Größen- oder Endungsablehnung behält die Zeile den Grund und beginnt keine Übertragung. Der Inhaber oder ein Admin muss die Workspace-Regel ändern, oder Sie müssen eine passende Quelldatei wählen.

Liefert die Ordnerauswahl keine Dateien, fehlen relative Browser-Dateipfade. Muss der leere Ordner in Dosya existieren, legen Sie ihn in einem Browser mit Ordnereinträgen ab oder erstellen Sie ihn manuell.

Meldet die Ordnererstellung **You don't have permission to create folders**, bitten Sie den Inhaber oder einen Admin um **Ordner erstellen** oder laden Sie lose Dateien in ein bestehendes Ziel hoch. **Einige Ordner ließen sich nicht erstellen.** bedeutet, dass andere Zweige weiterhin nutzbar sind; bei **Ordner ließen sich nicht erstellen** konnte keine Dateizeile eingereiht werden. Dateien unter jedem gescheiterten Ordner werden ausgelassen und entsprechend gemeldet, statt ohne ihre Unterordner direkt im übergeordneten Ordner zu landen.

Auswahl- und Ablageauflösung stoppen nach 2.000 Dateien. Bei Ordnerbäumen zeigt Dosya **Zu viele Dateien auf einmal.** mit Details wie **Only the first 2,000 files were queued - _N_ files left out. Drop the rest separately.** Notieren Sie die ausgelassene Zahl, lassen Sie die Warteschlange abschließen und fügen Sie den Rest separat hinzu. Lose Dateien nehmen den direkten Warteschlangenweg und zeigen eventuell nur **Uploading 2,000 files**. Vergleichen Sie ausgewählte und eingereihte Anzahl und fügen Sie den Rest separat hinzu.

Nach dem Neuladen fehlen eventuell die Dateidaten. Ist **Wiederholen** deaktiviert und verlangt die Meldung erneutes Hinzufügen, wählen Sie das Original auf dem Gerät. Prüfen Sie zuerst fertige Dateien, um nicht unnötig ganze Ordner neu zu senden.

Nutzen Sie bei **Unterbrochen** die [Schritte nach Netzwerkunterbrechung](/uploading/upload-resume-after-network). Prüfen Sie [Upload-Fortschrittsstatus](/uploading/progress-and-states), bevor Sie gemischte Gruppen neu starten.

Browser-Ordnerunterstützung, Dienstgrenzen, Speicherkontingent und Workspace-Regeln beeinflussen Uploads. Beispiele im Ablagebereich versprechen keine Annahme jedes Formats oder jeder Größe. Nach behebbaren Verbindungsfehlern können Sie den Upload wiederholen. Unbeaufsichtigter Abschluss ist nicht garantiert.

- Workspaces können Dateigröße, Mitgliederspeicher, Endungen, Gesamtspeicher und parallele Uploads begrenzen. Die Fehlerzeile oder die angebotene Parallelität zeigt die geltende Regel.
- Datei- und Ordnernamen müssen Serverprüfungen bestehen. Lokales Umbenennen ändert den beim nächsten neuen Versuch gesendeten Namen.
- Ein Auswahl- oder Ablagevorgang reiht höchstens 2.000 Dateien ein. Ordnerbäume melden die ausgelassene Zahl; bei losen Dateien vergleichen Sie Auswahl und Warteschlange selbst.
- Gewählte oder abgelegte Ordner behalten den Quellnamen. Lose Dateien haben keinen relativen Ordnerpfad und landen direkt im gewählten Ziel.
- Beim Ablegen von Ordnern bleiben explizite Einträge leerer Ordner erhalten. Die Ordnerauswahl baut nur Pfade mit gewählten Dateien auf.
- Änderungen an **Ordner** nach dem Einreihen gelten nur für spätere Ergänzungen. Bestehende Zeilen behalten ihre Ziel-IDs.
- **Fertige entfernen** entfernt fertige Warteschlangeneinträge und erhält die Cloud-Dateien.

Bei anhaltenden Fehlern nutzen Sie den [vertraulichen Supportkanal](https://app.dosya.dev/support). Nennen Sie Browser, ungefähre Dateigröße, gescheiterten Schritt und genauen Fehler. Sie müssen die private Datei nicht in einer öffentlichen Frage veröffentlichen.

## Häufige Fragen

### Kann ich Uploads während einer Übertragung verlassen?

Sie können bei weiterlaufender globaler Warteschlange in der App navigieren. Halten Sie den Browser-Tab aktiv und prüfen Sie die Uploadleiste oder **Uploads** auf Abschluss. Schließen oder Neuladen kann die Übertragung unterbrechen.

### Warum warten Dateien, statt gemeinsam hochzuladen?

**Gleichzeitige Uploads** begrenzt die Zahl gleichzeitig übertragener Dateien. Für den Workspace kann eine niedrigere Grenze gelten. Wartende Einträge sind nicht zwingend gescheitert. Prüfen Sie den Fortschritt laufender Einträge.

### Löscht Fertige entfernen meine hochgeladenen Dateien?

Nein. Es entfernt fertige Einträge aus der Anzeige. Prüfen Sie vor dem Leeren mit **Datei ansehen** oder **Speicherort öffnen**, wo die fertige Datei liegt.

## Verwandte Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Bestehendes Upload-Tutorial ansehen](https://dosya.dev/tutorials/upload-files-and-folders/)
- [Warum große Uploads scheitern](https://dosya.dev/blog/why-large-uploads-fail) erklärt allgemeinere Übertragungsfehler.

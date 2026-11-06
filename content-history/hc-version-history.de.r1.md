---
{
  "articleId": "hc-version-history",
  "locale": "de",
  "revision": 1,
  "title": "Versionsverlauf nutzen und ältere Versionen wiederherstellen",
  "summary": "Finden und prüfen Sie gespeicherte Versionen in der Dateivorschau. Stellen Sie ältere Inhalte als aktuelle Version wieder her, ohne die bisher neueste zu verwerfen.",
  "category": "files",
  "articleSlug": "version-history",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Versionsaktionen und Wiederherstellungsmetadaten am 2026-10-10 in der echten Web-App mit isolierter lokaler API geprüft: Wiederherstellen von v1 bei aktueller v2 erzeugte v3. Die Beispielversionen enthielten identische Dateidaten. Die Wiederherstellung unterschiedlicher Inhalte wurde daher nicht getestet. Screenshots zeigen Versionsaktionen und resultierenden Verlauf. Wiederherstellungsverhalten, Aufbewahrung und Berechtigungen anhand des aktuellen Quellcodes geprüft. Vorgang im Produktivbetrieb nicht getestet.",
  "related": [
    "hc-restore-deleted",
    "hc-upload-files"
  ],
  "keywords": [
    "Versionen",
    "Versionsverlauf",
    "wiederherstellen",
    "zurücksetzen",
    "vorherige Version",
    "neue Version hochladen"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e48ae679d5ab9cc3a1cab722e8e20e841b19ba6708e575bec5d00c3e97344c5"
}
---
Klicken Sie unter **Dateien** mit der rechten Maustaste auf die Datei und wählen Sie **Versionsverlauf**. Öffnen Sie bei Bedarf den Detailbereich der Vorschau und wählen Sie **Versionen**. Wählen Sie **Wiederherstellen** neben der älteren Version, die aktuell werden soll.

## Vor dem Start

- Melden Sie sich in [der dosya-App](https://app.dosya.dev) an und wählen Sie den Workspace der Datei.
- Die Datei muss unter Dateien verfügbar sein. Ist sie gelöscht, [stellen Sie zuerst die Datei oder ihren übergeordneten Ordner wieder her](/files/restore-deleted).
- Ob Sie den Verlauf ansehen können, hängt von Ihrem Dateizugriff ab. Für eine Wiederherstellung brauchen Sie zusätzlich die Berechtigung zum Hochladen oder Ändern von Dateien.
- Versionen gesperrter Dateien lassen sich nicht wiederherstellen. Klären Sie Sperre und Zugriff mit dem Workspace-Inhaber, bevor Sie etwas ändern.
- Nur aufbewahrte Versionen sind verfügbar. Fehlt die benötigte Fassung, prüfen Sie die Angaben zur Aufbewahrung weiter unten.

## Versionsverlauf öffnen und Version wiederherstellen

1. Öffnen Sie **Dateien** und suchen Sie die Datei, deren frühere Fassung Sie benötigen.
2. Klicken Sie mit der rechten Maustaste auf die Datei und wählen Sie **Versionsverlauf**. Die vollständige Dateivorschau öffnet sich.
3. Suchen Sie den Detailbereich neben der Vorschau. Ist er geschlossen, nutzen Sie in der Werkzeugleiste **Detailbereich (i)** mit der zugänglichen Bezeichnung **Detailbereich ein-/ausblenden**. Auf kleinen Bildschirmen öffnet er sich als eingeblendete Ansicht statt als Seitenbereich.
4. Wählen Sie **Versionen** neben **Details**. Der Tab zeigt auch die Anzahl verfügbarer Versionen.
5. Vergleichen Sie Versionsnummern, Datum, Uhrzeit und Größe. Die aktuelle Version trägt die Kennzeichnung **Neueste**. Der Name der hochladenden Person erscheint, sofern verfügbar.
6. Wählen Sie die Zeile einer älteren Version, um deren Vorschau zu sehen, sofern der Dateityp dies unterstützt. Das ändert nur die Vorschau. Die Version wird dadurch nicht aktuell.
7. Wählen Sie **Wiederherstellen** in der älteren Zeile, wenn Sie bereit sind. Die Schaltfläche stellt die Version direkt wieder her. Es folgt kein zusätzlicher Bestätigungsdialog.
8. Warten Sie auf **Wiederhergestellt** und prüfen Sie die neu geladene Versionsliste. Der wiederhergestellte Inhalt erscheint als **Neueste** mit neuer Versionsnummer.
9. Schließen und öffnen Sie die Datei erneut oder laden Sie ihre aktuelle Fassung herunter. Prüfen Sie, ob der wiederhergestellte Inhalt der gewünschte ist.

<figure class="help-screenshot">
  <a href="/screenshots/file-versions-2026-10-10.webp">
    <img src="/screenshots/file-versions-2026-10-10.webp" alt="Dateivorschau mit v3 als Latest über den älteren Zeilen v2 und v1. Markierung 1 zeigt den Tab Versions, Markierung 2 die Aktion Restore bei v1." width="400" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Wählen Sie im Detailbereich Versions. <strong>2.</strong> Wählen Sie Restore neben der älteren Version. <a href="/screenshots/file-versions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Gezielt eine neue Version hinzufügen

Um eine vorhandene Datei mit verfügbarem Verlauf zu überarbeiten, klicken Sie unter Dateien mit der rechten Maustaste darauf und wählen Sie **Neue Version hochladen**. Wählen Sie im Dateidialog Ihres Geräts die Ersatzdatei. Verfolgen Sie den Fortschritt in der Uploadleiste und warten Sie auf den Abschluss, bevor Sie den Versionsverlauf erneut öffnen.

Diese Aktion bearbeitet die vorhandene Datei. Nutzen Sie sie, wenn Sie genau diese Datei überarbeiten möchten, und prüfen Sie vor der Auswahl der Ersatzdatei ihren Namen. Hinweise zu Zielauswahl und Upload-Fehlerbehebung finden Sie unter [Dateien und Ordner hochladen](/uploading/files-and-folders).

## Erwartetes Ergebnis

Wiederherstellen erzeugt aus den gespeicherten Daten der gewählten älteren Version eine neue aktuelle Version. Im Beispiel unten erzeugte das Wiederherstellen von v1 bei aktueller v2 den neuen Verlaufseintrag v3. Die vorhandenen Versionen einschließlich v2 bleiben erhalten, solange Aufbewahrung und eingestellte Versionsobergrenze es zulassen.

Die Datei bleibt im selben Workspace-Ordner. Die Wiederherstellung einer Version erstellt keine gesondert benannte Datei in einem anderen Ordner.

<figure class="help-screenshot">
  <a href="/screenshots/version-restored-2026-10-10.webp">
    <img src="/screenshots/version-restored-2026-10-10.webp" alt="Versionsverlauf nach Wiederherstellen von v1: v3 steht als Latest über den erhaltenen Zeilen v2 und v1. Markierung 1 zeigt die neue aktuelle Version." width="400" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Das Wiederherstellen von v1 erstellt die neue aktuelle Version v3. Die älteren Zeilen bleiben im Verlauf. <a href="/screenshots/version-restored-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Einschränkungen

- Im Free-Tarif gilt für ältere Versionen eine Aufbewahrungsfrist von 7 Tagen. Bezahlte Tarife haben keine Altersgrenze. Für beide gilt außerdem die Versionsobergrenze des Workspaces. Standardmäßig bleiben die neuesten 10 Versionen erhalten. Ein Workspace-Admin kann diese Einstellung ändern. Die neueste Version bleibt erhalten. Siehe [Fair-Use- und Aufbewahrungsrichtlinie](https://dosya.dev/fair-use/).
- Gespeicherte Versionen zählen zum Speicherkontingent. Das Hochladen einer Ersatzdatei kann scheitern, wenn im Workspace zu wenig Speicher frei ist oder Uploadregeln die Aktion verhindern.
- Die Vorschau hängt vom Dateityp ab. Ein Versionsverlauf garantiert nicht, dass sich jede ältere Fassung im Browser ansehen lässt.
- Eine Version lässt sich nicht wiederherstellen, wenn ihre gespeicherten Daten nicht mehr verfügbar sind.

## Fehlerbehebung

**Ich sehe nur Details.** Öffnen Sie den Detailbereich und wählen Sie den Tab **Versionen**. **Versionsverlauf** im Kontextmenü öffnet die Vorschau, wählt aber nicht automatisch den Tab Versionen aus.

**Es gibt nur eine Version oder eine ältere fehlt.** Prüfen Sie, ob Sie die richtige Datei geöffnet haben und der Ersatzupload abgeschlossen ist. Eine gesondert hochgeladene Datei gehört nicht zwangsläufig zum Verlauf dieser Datei. Ältere Versionen können außerdem durch die Aufbewahrungsregeln oder die Versionsobergrenze des Workspaces entfernt worden sein.

**Wiederherstellung nicht möglich.** Prüfen Sie, ob die Datei noch verfügbar, ungesperrt und mit Ihrer Rolle änderbar ist. Laden Sie die Vorschau vor einem erneuten Versuch neu. Lässt sich eine gelistete Version wiederholt nicht wiederherstellen, wenden Sie sich an den [privaten Support](https://app.dosya.dev/support). Nennen Sie Versionsnummer, ungefähre Uhrzeit und Fehlermeldung. Veröffentlichen Sie keine privaten Dateien.

## Häufige Fragen

### Ändert die Auswahl einer älteren Version die Datei für alle?

Die Auswahl der Zeile ändert Ihre Vorschau. **Wiederherstellen** ändert die aktuelle Workspace-Datei, indem es eine neue aktuelle Version erstellt.

### Kann ich zur vorher aktuellen Version zurückkehren?

Ja, solange sie im Verlauf erhalten bleibt. Suchen Sie ihre Zeile und wählen Sie erneut **Wiederherstellen**. Jede Wiederherstellung erstellt eine weitere Version. Aufbewahrung und Workspace-Obergrenze gelten weiter.

### Kann ich stattdessen eine gelöschte Datei wiederherstellen?

Stellen Sie die Datei zuerst über [Gelöscht](/files/restore-deleted) wieder her. Der Versionsverlauf stellt eine frühere gespeicherte Fassung einer verfügbaren Datei wieder her.

## Weitere Anleitungen

- [Gelöschte Dateien und Ordner wiederherstellen](/files/restore-deleted)
- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [Vorhandenes Video zum Versionsverlauf ansehen](https://dosya.dev/tutorials/use-version-history/)
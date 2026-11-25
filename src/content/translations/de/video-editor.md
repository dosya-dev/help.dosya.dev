---
{
  "articleId": "hc-video-editor",
  "locale": "de",
  "revision": 1,
  "title": "Video im Browser bearbeiten und speichern",
  "summary": "Öffnen und bearbeiten Sie ein Video im Web-Editor, exportieren Sie eine neue Version und prüfen Sie sie vor dem Teilen.",
  "category": "files",
  "articleSlug": "video-editor",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Deutsche Übersetzung am 08.11.2026 mit englischer Revision 1, deutscher Terminologieliste und deutschem UI-Katalog abgeglichen. Die Produktquellen und Grenzen der Quellprüfung stehen in der englischen Fassung. Kein zusätzlicher Test mit einem echten Konto oder Dienst.",
  "related": [
    "hc-media-preview",
    "hc-version-history",
    "hc-storage-usage"
  ],
  "keywords": [
    "video im browser bearbeiten und speichern"
  ],
  "sourceRevision": 1,
  "sourceHash": "694aab65afb389d2cbd75ad5bfa66ea1d1f25141df98ae68a3f4a1f31ca37d2b"
}
---
Im Videoeditor der Web-App können Sie ein in dosya gespeichertes Video kürzen, stummschalten, zuschneiden und mit Anmerkungen versehen. Beim Abschließen wird das Ergebnis als neue Version derselben Datei gespeichert.

## Schritte: Editor öffnen

1. Öffnen Sie dosya im Browser und wählen Sie den Workspace des Videos.
2. Öffnen Sie **Dateien** und wählen Sie das Video für die [Vorschau](/files/media-preview-controls).
3. Prüfen Sie den Dateinamen und wählen Sie **Bearbeiten** oben in der Vorschau.
4. Warten Sie, bis das Video im Editor geladen ist.

Nutzen Sie hierfür die Web-App. Der Dateibetrachter der Desktop-App enthält keinen Videoeditor. Ein Video kann in dosya gelistet sein, obwohl der Browser es nicht decodieren oder exportieren kann.

Zum Speichern brauchen Sie die Berechtigung zum Hochladen einer neuen Version und genug [freien Speicher](/uploading/storage-usage). Datei- oder Ordnersperren können das Speichern verhindern.

## Video bearbeiten

Wählen Sie **Trim** und verschieben Sie Start- und Endgriff, um den gewünschten Abschnitt festzulegen. Prüfen Sie ihn mit **Play** und **Pause**. Mit **Mute** entfernen Sie den Originalton aus dem Export. Mit **Unmute** stellen Sie ihn vor dem Export wieder her.

Mit **Crop** ändern Sie den Bildausschnitt. Mit **Annotate** fügen Sie Text oder Markierungen hinzu. Prüfen Sie das Video nach jeder Änderung, besonders Anfang und Ende eines gekürzten Abschnitts.

Verfügbare Steuerungen und abspielbare Formate hängen von Browser und Video ab. Wenn die Datei nicht geladen werden kann, nutzen Sie einen Browser mit Unterstützung für das Format oder bearbeiten Sie eine heruntergeladene Kopie in einer anderen Video-App.

## Exportieren und speichern

1. Wählen Sie **Done**, um den Export zu starten.
2. Lassen Sie Editor und Browser-Tab geöffnet, während das Video verarbeitet und hochgeladen wird.
3. Warten Sie auf **Gespeichert** mit **Video als neue Version gespeichert.** Danach schließt sich der Editor.
4. Spielen Sie die neueste Version ab und prüfen Sie Länge, Bild und Ton.
5. Öffnen Sie den Inspektor der Vorschau und wählen Sie **Versionen**, um die neue Version zu bestätigen.

Der Export aktualisiert die bestehende Datei. Es entsteht keine zweite Datei mit eigenem Namen. Dateiname und Ordner bleiben gleich. Die vorherigen Inhalte bleiben im Versionsverlauf, solange die Aufbewahrungsregel das erlaubt.

Nutzen Sie nach dem Speichern **Herunterladen** in der Vorschau, wenn Sie das bearbeitete Video auch auf dem Computer brauchen. Zur Wiederherstellung einer früheren Fassung lesen Sie [Versionsverlauf und Wiederherstellung](/files/version-history).

## Wenn Export oder Speichern scheitern

**Editor nicht verfügbar** bedeutet, dass der Editor nicht geöffnet wurde. Kehren Sie zur Vorschau zurück und versuchen Sie es erneut. Falls das Video weiterhin nicht geladen wird, prüfen Sie, ob es im Browser abgespielt werden kann und die Verbindung funktioniert.

Bei einem Verarbeitungs- oder Browser-Speicherfehler kann das Video für das Gerät zu groß sein. Versuchen Sie eine kürzere oder kleinere Quelldatei oder eine andere Video-App.

Bei **Upload nicht möglich.** oder **Speichern nicht möglich** prüfen Sie Verbindung, Workspace-Berechtigungen und freien Speicher. Lassen Sie den Editor nach Möglichkeit geöffnet. Prüfen Sie vor einem weiteren Versuch unter **Versionen**, ob bereits eine neue Version gespeichert wurde. Eine Wiederholung könnte sonst eine weitere Version erzeugen.

Das Schließen des Editors vor einer erfolgreichen Speicherung bestätigt keine Übernahme Ihrer Änderungen. Prüfen Sie **Gespeichert** und die neue Version, bevor Sie das bearbeitete Video teilen.

## Erwartetes Ergebnis

**Gespeichert** bestätigt den Upload als neue Version. Die aktuelle Vorschau zeigt den gewünschten Ausschnitt, das Bild und den Ton. Unter **Versionen** steht die gespeicherte Änderung.

## Weitere Anleitungen

- [Steuerung für Bild-, Audio- und Videovorschauen nutzen](/files/media-preview-controls)
- [Versionsverlauf nutzen und frühere Version wiederherstellen](/files/version-history)
- [Speichernutzung und Kontingent prüfen](/uploading/storage-usage)

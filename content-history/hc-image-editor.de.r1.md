---
{
  "articleId": "hc-image-editor",
  "locale": "de",
  "revision": 1,
  "title": "Ein Bild in der Web-App bearbeiten",
  "summary": "Öffnen Sie den Bildeditor aus der dosya-Vorschau, schneiden Sie Bilder zu oder ergänzen Sie Anmerkungen. Speichern Sie eine neue Version und beheben Sie Lade- oder Speicherfehler.",
  "category": "files",
  "articleSlug": "edit-image",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-15 anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, dem Upload-Sitzungsablauf und src/pages/image-editor.astro geprüft. Der Editor wurde nicht mit Produktivdateien verwendet.",
  "related": [
    "hc-media-preview",
    "hc-version-history",
    "hc-preview-image-load-failure",
    "hc-web-command-search"
  ],
  "keywords": [
    "Online-Bildeditor",
    "Bild im Cloud-Speicher bearbeiten",
    "Bild online zuschneiden",
    "Bild mit Anmerkungen versehen",
    "Bildversionsverlauf",
    "Fotoeditor im Browser"
  ],
  "sourceRevision": 1,
  "sourceHash": "ab35c273347481f8556fda491eea5892b60adcd3a112fcfc5f27abdbf9fd87fb"
}
---
dosya bearbeitet unterstützte Bilder direkt aus der Web-Vorschau, ohne dass Sie sie herunter- und wieder hochladen müssen. Der Editor bietet Zuschneiden, Drehen, Größenänderung, Anmerkungen, Zeichnen, Filter, Anpassungen, Sticker und Rahmen. Beim Speichern wird das Ergebnis als **neue Version derselben Datei** hochgeladen.

Die Web-Vorschau bietet **Bearbeiten** für PNG, JPG/JPEG, GIF, WebP, AVIF, BMP, SVG, ICO, HEIC und HEIF. Die Dekodierung hängt weiter von Browser und Dateidaten ab. TIFF und DNG öffnen sich über diesen Editorpfad nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/image-editor-workflow-map-2026-10-15.webp" alt="Web-Bildbearbeitung vom Öffnen einer Dateivorschau bis zur Prüfung der neu gespeicherten Version im Infobereich." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie den Dateinamen, ändern Sie gezielt das Bild und prüfen Sie die neue Version, bevor Sie teilen oder ältere Fassungen löschen. <a class="workflow-map-full" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: Bild bearbeiten und speichern

1. Öffnen Sie **Dateien**, wählen Sie Workspace und Ordner und dann das Bild für die Vorschau.
2. Prüfen Sie den vollständigen Dateinamen und die aktuelle Version, bevor Sie oben **Bearbeiten** wählen.
3. Warten Sie, bis das Bild im Editor erscheint. Nutzen Sie die passende Funktion zum Zuschneiden, Drehen, Kommentieren, Filtern, Anpassen oder für Sticker und Rahmen.
4. Prüfen Sie das ganze Bild bei geeigneter Vergrößerung. Machen Sie versehentliche Änderungen vor der Verarbeitung rückgängig.
5. Nutzen Sie die Speicher- oder Verarbeitungsaktion einmal. Warten Sie auf **Gespeichert — Bild als neue Version gespeichert.**
6. Öffnen Sie im Infobereich **Versionen**. Wählen Sie den neuesten Eintrag und vergleichen Sie ihn vor der Weitergabe mit der vorherigen Version.

## Speichern und Aufbewahrung

Beim Speichern wird eine Upload-Sitzung für die vorhandene Datei-ID erstellt. Die gerenderten Bilddaten werden als weitere Version gesendet. Der Name bleibt demselben Dateidatensatz zugeordnet. Links und Workspace-Zuordnung verweisen weiterhin auf diese Datei, während sich die neueste Vorschau ändert.

Speichern löscht frühere Daten nicht sofort. Prüfen Sie ältere Einträge unter **Versionen** oder stellen Sie sie wieder her. Es gilt die Versionsrichtlinie des Kontos: Standardmäßig bleiben die neuesten zehn Versionen erhalten. Free bewahrt den Verlauf sieben Tage auf, aktuell bezahlte Tarife ohne Zeitgrenze. Speicher- und Upload-Limits gelten auch für neu gerenderte Daten.

Wenn Sie vor der Verarbeitung mit X schließen, werden ungespeicherte Änderungen verworfen. Speichern Sie wichtige Änderungen vor dem Schließen oder notieren Sie die gewünschten Einstellungen, um sie wiederholen zu können.

## Fehler anhand genauer Meldungen beheben

**Editor nicht verfügbar — Bildeditor nicht verfügbar.** Aktualisieren Sie einmal die Seite und öffnen Sie die Datei erneut. Bewahren Sie Details zu Ladefehlern oder HTTP-Status für den Support auf. Prüfen Sie unterstützte Dateiendung und Lesezugriff des aktuellen Kontos auf das Original.

**Upload nicht möglich. — Upload ließ sich nicht starten** Die Ausgabe wurde noch nicht gespeichert. Prüfen Sie vor erneutem Versuch Upload-Berechtigung, freien Speicher, Workspace-Richtlinien und Dateisperren.

**Speichern nicht möglich — Nicht gespeichert.** Lassen Sie den Editor möglichst offen. Prüfen Sie Verbindung und freie Speicherkapazität. Vergewissern Sie sich vor einem erneuten Versuch, dass keine neue Version erschienen ist. Erneutes Speichern nach Erfolg kann eine weitere Version erzeugen.

**Die neue Vorschau wirkt unverändert.** Öffnen Sie **Versionen** und vergleichen Sie die Versionsnummer. Ist der neue Eintrag vorhanden, aber das Bild im Cache noch alt, aktualisieren Sie die Vorschau.

## Erwartetes Ergebnis

Die bearbeiteten Pixel erscheinen in der neuesten Vorschau. **Versionen** enthält einen neueren nummerierten Eintrag. Das frühere Bild bleibt zum Vergleich oder Wiederherstellen verfügbar, solange die Aufbewahrung es erlaubt.

## Häufige Fragen

### Entsteht beim Bearbeiten eine separate Datei?

Nein. Das verarbeitete Bild wird als neue Version der bestehenden Datei gespeichert. Kopieren Sie die Datei zuerst, wenn Sie zwei unabhängig benannte Dateien brauchen.

### Kann ich das Originalbild wiederherstellen?

Ja, solange die Version gemäß den Aufbewahrungsregeln des Kontos erhalten bleibt. Prüfen Sie vor dem Wiederherstellen die konkrete Fassung unter **Versionen**.

## Weitere Anleitungen

- [Bild-, Audio- und Videovorschau bedienen](/files/media-preview-controls)
- [Versionsverlauf nutzen und frühere Version wiederherstellen](/files/version-history)
- [Fehler bei einer nicht ladenden Bildvorschau beheben](/files/preview-image-load-failure)
- [Globale Suche mit Command-K oder Ctrl-K öffnen](/files/search-with-command-k)



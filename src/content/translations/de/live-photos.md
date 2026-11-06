---
{
  "articleId": "hc-live-photos",
  "locale": "de",
  "revision": 1,
  "title": "Live Photos und zusammengehörige Medien verwenden",
  "summary": "Erkennen Sie Live-Photo-Paare, spielen Sie ihre Bewegung ab und verschieben oder kopieren Sie beide Dateien. Trennen Sie Standbild und Video beim Löschen oder Herunterladen nicht versehentlich.",
  "category": "files",
  "articleSlug": "live-photos",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/api/src/lib/repo/repo-d1/live-pairs.ts, apps/web/src/components/live-photo-stage.tsx, apps/web/src/lib/live-photos.ts und apps/web/src/pages/files.tsx geprüft. Produktivmedien wurden weder verschoben noch gelöscht; keine Produktivaktion wurde ausgeführt.",
  "related": [
    "hc-preview-files",
    "hc-download-files",
    "hc-move-rename"
  ],
  "keywords": [
    "Live Photos verwenden",
    "Zusammengehörige Medien",
    "HEIC-Video",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "f0d1f9d0a8ef7e0bb96ceea34af02c26f2674dd09e6986f2fa5d45e52779c8f0"
}
---
dosya erkennt ein Live-Photo-Paar, wenn Standbild (HEIC, HEIF, JPG oder JPEG) und Video (MOV oder MP4) im selben Ordner denselben Basisnamen haben. Groß-/Kleinschreibung zählt dabei nicht. Das Video darf höchstens 40 MiB groß sein. Die Zuordnung wird aus der aktuellen Liste neu berechnet und nicht als fester Datensatz gespeichert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-light-href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/live-photos-workflow-map-2026-10-14.webp" alt="Live-Photo-Schritte mit Zuordnung nach Basisnamen, Bewegungswiedergabe, gemeinsamem Verschieben, getrennten Downloads und Video-Löschfeld." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie Namen und Größe des zugeordneten Videos, bevor Sie eine Komponente verschieben, herunterladen oder löschen. <a class="workflow-map-full" href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-light-href="/screenshots/live-photos-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/live-photos-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Behalten Sie beide Dateien im selben Ordner mit gleichem Basisnamen, etwa IMG_0042.HEIC und IMG_0042.MOV. Wenn Sie nur eine Datei umbenennen oder verschieben, wird das Paar bei der nächsten Aktualisierung der Liste aufgelöst.
- Bei mehreren passenden Videos wählt die Abfrage die niedrigste Datei-ID. Ein Video über 41.943.040 Byte bleibt ein normales Video ohne Bewegungszuordnung.
- Ein Paar belegt Speicher als zwei eigenständige Dateien. Beim Herunterladen des Standbilds wird das Video nicht automatisch mitgeladen.

## Schritte

1. Suchen Sie das Standbild mit **Live Photo**. Raster und Vorschaufilmstreifen fassen das Paar zusammen. Die Liste zeigt das Video direkt unter dem Standbild als **Live Photo-Video**.
2. Öffnen Sie das Standbild. Bewegen Sie im Web den Mauszeiger auf das Bild, um die Bewegung einmal stumm abzuspielen, oder wählen Sie **Live Photo abspielen**. Wenn Sie den Mauszeiger entfernen, pausiert das Video und wird zurückgespult. Bei reduzierter Bewegung startet nur die Schaltfläche die Wiedergabe.
3. Halten Sie mobil 400 ms gedrückt, um die Bewegung währenddessen abzuspielen, oder tippen Sie für einen Durchlauf auf **LIVE**. Das Video bleibt stumm und wird nicht wiederholt.
4. Suchen Sie unter **Details** nach **Live Photo-Video**. Prüfen Sie Name und Größe. Nutzen Sie dessen **Herunterladen** und das normale **Herunterladen** des Standbilds, um ein vollständiges lokales Paar zu erhalten.
5. Beim Verschieben oder Kopieren des Standbilds fordert dosya die Videoaktion separat an. Prüfen Sie beide Zielzeilen: Die zweite Anfrage kann nach erfolgreicher Übertragung des Standbilds scheitern.
6. Lassen Sie beim normalen Löschen **Auch löschen _Videoname_** ausgewählt, um beide Dateien in den Papierkorb zu verschieben. Deaktivieren Sie es nur, wenn das Video bewusst erhalten bleiben soll.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="dosya-Bildansicht als Standbildbereich unter der Live-Photo-Videoüberlagerung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Das Standbild bleibt sichtbar, wenn die Bewegung endet oder das zugeordnete Video nicht lädt. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Fehler und endgültige Folgen

Lädt die Bewegung nicht, ist **Live Photo abspielen** mit **Video nicht verfügbar** deaktiviert. Das Standbild bleibt nutzbar. Beim Kopieren kann **Kopiert** mit **Foto kopiert. Video ließ sich nicht kopieren.** erscheinen, beim Löschen **Gelöscht** mit **Foto gelöscht. Video ließ sich nicht löschen.** Prüfen Sie nach beiden Teilergebnissen beide Ordner.

Beim endgültigen Löschen wird ein zuvor zugeordnetes Partnervideo nie automatisch mitgelöscht: Die Papierkorbliste enthält keine Zuordnungsfelder. Löschen Sie jede gewünschte Komponente ausdrücklich endgültig. Das lässt sich nicht rückgängig machen. Normales Löschen belässt die Dateien bis zur Bereinigung im Papierkorb. Dort belegen sie weiter Speicher.

## Erwartetes Ergebnis

Das Standbild ist als Live Photo gekennzeichnet. Die Bewegung stammt aus der zugeordneten Datei. Beide Komponenten erreichen bei entsprechender Wahl den Zielordner oder Papierkorb. Getrennte Downloads bleiben getrennte lokale Dateien.

## Weitere Anleitungen

- [Dateivorschau](/files/preview-files)
- [Dateien herunterladen](/uploading/download-files)
- [Dateien verschieben](/files/move-and-rename)


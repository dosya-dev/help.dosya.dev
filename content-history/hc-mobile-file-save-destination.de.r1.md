---
{
  "articleId": "hc-mobile-file-save-destination",
  "locale": "de",
  "revision": 1,
  "title": "Datei auf dem Mobilgerät im gewünschten Ordner speichern",
  "summary": "Speichern Sie Dosya-Dateien je nach Typ und Plattform am richtigen Speicherort auf dem Gerät. Beachten Sie Androids Grenze von 64 MiB für direktes Schreiben und das Verhalten bei einem Abbruch.",
  "category": "files",
  "articleSlug": "mobile-file-save-destination",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/saveToDevice.ts, apps/mobile/src/files/downloadModel.ts, apps/mobile/src/files/downloadControl.ts geprüft. Produktivverhalten nicht erprobt; Veröffentlichung dieser Fassung steht aus. Gezielte Prüfung der Fußzeilenbeschriftung am 2026-10-23: apps/mobile/src/viewer/ViewerActions.tsx:61 verwendet ringLabel aus apps/mobile/src/files/downloadModel.ts:171; die Aktion im Ruhezustand heißt Download, anders als der Save-Ersatz im Videobereich. Verhalten unverändert.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "mobiler Dateispeicherort",
    "mobile Dateiverwaltung",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "da0773e67259cb3f7d16630dadef373ef5dbb93d974830139ccb27592ddf144d"
}
---
Die Aktion **Herunterladen** in der Vorschau lädt zuerst die ganze Datei in den Dosya-Cache. Anschließend wird je nach Dateityp, Plattform und Größe ein Geräteziel gewählt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" alt="Mobiles Speichern: Downloadfortschritt, fertige Galerie- oder Android-Ordnerkopie, Systemdialog für iOS-Dateien außer Medien oder Android-Dateien über 64 MiB und externe Prüfung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobiles Speichern: Starten Sie **Download**, folgen Sie dem Weg für Ihre Plattform, unterscheiden Sie fertige Galerie- oder Android-Ordnerkopien von der Übergabe an den Systemdialog und prüfen Sie die externe Kopie. <a class="workflow-map-full" href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-save-destination-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Fotos und Videos werden auf beiden Plattformen in der Mediathek gespeichert. Für andere Dateien bis 64 MiB öffnet sich unter Android die Ordnerauswahl. Für größere Android-Dateien und iOS-Dateien außer Medien öffnet sich der Teilen-Dialog des Systems.

## Schritte

1. Öffnen Sie die Datei. Prüfen Sie Namen, Größe, Typ und Sperrkennzeichnung.
2. Tippen Sie in der Aktionszeile auf **Herunterladen**. Bei einer Datei mit reinem Lesezugriff bleibt diese Aktion deaktiviert.
3. Beobachten Sie Vorbereitung, Download und Speichern im Ring. Tippen Sie auf einen aktiven Ring, um den Fortschritt erneut zu öffnen, ohne eine zweite Übertragung zu starten.
4. Erlauben Sie bei Bildern oder Videos den Mediathekszugriff und suchen Sie unter Fotos oder Galerie.
5. Wählen Sie bei anderen Dateien den angebotenen Android-Ordner oder **Save to Files** bzw. ein anderes Ziel im iOS-/Systemdialog.
6. Prüfen Sie fertige Kopien außerhalb von Dosya. Schließen Sie bei **Speicherort auswählen** zuerst den Systemdialog ab und prüfen Sie dann das Ziel.

### Android: Grenze von 64 MiB

Zum Schreiben über Androids Storage Access Framework muss Dosya die Datei als Base64 im JavaScript-Arbeitsspeicher halten. Um einen Absturz durch Speichermangel zu vermeiden, werden Dateien über 64 × 1024 × 1024 Bytes nicht direkt in den Ordner geschrieben. Stattdessen öffnet sich der streamende Teilen-Dialog mit **Die Datei ist zu groß, um sie direkt zu speichern. Speicherort auswählen.**.

Beim Abbrechen der direkten Android-Ordnerauswahl erscheint **Kein Ordner ausgewählt.** und die Übertragungszeile verschwindet. Wird beim Speichern von Medien die Berechtigung verweigert, erscheint **dosya benötigt die Berechtigung, Fotos zur Galerie hinzuzufügen.**

### Übertragung steuern

Ein Abbruch während des Downloads stoppt die registrierte Aufgabe. Das Tippen auf einen Fehlerzustand startet die Übertragung neu. Der Abschlussstatus bleibt kurz sichtbar, dann erscheint wieder **Herunterladen**. Bei einer bereits zwischengespeicherten uneingeschränkten Datei kann ein zweiter Netzwerkabruf entfallen.

Die exportierte Kopie ist vom Workspace-Eintrag unabhängig. Umbenennen, Bearbeiten oder Löschen auf dem Gerät ändert Dosya nicht. Wird die Cloud-Datei in den Papierkorb verschoben, bleibt der Geräteexport bestehen.

## Erwartetes Ergebnis

Gewählte Medien liegen in der Galerie, Android-Dateien bis 64 MiB im gewählten Ordner. Bei iOS-Dateien außer Medien und Android-Dateien über 64 MiB bestätigt Dosya nur die Übergabe an den Systemdialog. Prüfen Sie den Abschluss am externen Ziel. Das Cloud-Original bleibt unverändert und gemäß den Workspace-Berechtigungen verfügbar.

## Weitere Anleitungen

- [Dateien auf dem Mobilgerät durchsuchen](/files/mobile-browse-files)
- [Datei auf dem Mobilgerät herunterladen](/files/mobile-download-file)

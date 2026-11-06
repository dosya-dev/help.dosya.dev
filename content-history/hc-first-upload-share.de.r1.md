---
{
  "articleId": "hc-first-upload-share",
  "locale": "de",
  "revision": 1,
  "title": "Ersten Upload mit Freigabe abschließen",
  "summary": "Laden Sie eine unbedenkliche Beispieldatei hoch, prüfen Sie die fertige Cloud-Kopie, erstellen Sie einen passenden Freigabelink und testen Sie vor dem Senden die Empfängeransicht.",
  "category": "uploading",
  "articleSlug": "first-upload-and-share",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diesen Weg am 2026-10-12 anhand der aktuellen lokal geprüften Upload- und Freigabeabläufe von Anfang bis Ende geprüft. Screenshots stammen aus isolierten Prüfungen abgeschlossener Uploads und erzeugter Links. Gezielte Quellprüfung am 2026-10-23: apps/web/src/pages/uploads.tsx zeigt upload.action.selectFiles und upload.action.selectFolder im Ablagebereich. Nur die zitierten Auswahlaktionen auf Select files und Select folder geändert; kein produktiver Upload.",
  "related": [
    "hc-upload-files",
    "hc-create-link",
    "hc-password-link",
    "hc-unavailable-link"
  ],
  "keywords": [
    "erster Upload",
    "erste Datei freigeben",
    "hochladen und freigeben",
    "Freigabelink testen",
    "Empfängeransicht",
    "Erste Schritte"
  ],
  "sourceRevision": 2,
  "sourceHash": "79b3ae5cabce8b1c871df65217f3bb0a4f27d86f92c820fa9d78cb5d10da50e0"
}
---
Diese kurze Anleitung führt Sie vom Hochladen einer unbedenklichen Beispieldatei bis zum getesteten Empfängerlink. Prüfen Sie so Workspace, Upload-Berechtigung und Freigabeeinstellungen, bevor Sie wichtige Inhalte senden.

## Bevor Sie beginnen

- Nutzen Sie eine kleine, nicht vertrauliche Beispieldatei, die Sie erkennen und öffnen können.
- Wählen Sie den richtigen Workspace und prüfen Sie seinen Namen über der Seitenleiste.
- Ihre Rolle muss Uploads und Freigabelinks erlauben.
- Entscheiden Sie, ob Empfänger die Datei herunterladen dürfen, ob der Link ein Passwort braucht und wann seine Gültigkeit endet.
- Testen Sie den Empfängerzugriff in einem privaten Browserfenster, damit Ihre angemeldete Sitzung keine Zugriffsfehler verdeckt.

## Schritte: Beispiel hochladen und prüfen

1. Öffnen Sie **Uploads**.
2. Prüfen Sie unter **Upload-Einstellungen** den Zielordner. **Oberste Ebene** ist die oberste Workspace-Ebene.
3. Wählen Sie **Dateien auswählen**, wählen Sie das Beispiel und lassen Sie den Browser-Tab offen.
4. Warten Sie in der Upload-Zeile auf **Erledigt**.
5. Wählen Sie **Datei ansehen** oder **Speicherort öffnen**.
6. Prüfen Sie unter **Dateien** den Namen, die Größe und das Ziel. Öffnen Sie das Beispiel, wenn sein Format eine Vorschau erlaubt.

<figure class="help-screenshot"><a href="/screenshots/upload-completed-2026-10-10.webp"><img src="/screenshots/upload-completed-2026-10-10.webp" alt="Dosya-Upload-Warteschlange mit Beispieldatei im Status Done und Aktion View file zur Prüfung der fertigen Cloud-Kopie." width="1160" height="460" loading="lazy" decoding="async" /></a><figcaption>Warten Sie auf **Done**. Prüfen Sie vor der Freigabe mit **View file** oder **Go to location** das gespeicherte Ergebnis. <a href="/screenshots/upload-completed-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: Freigabelink erstellen und testen

1. Wählen Sie bei der geprüften Datei **Teilen** und dann **Per Link**.
2. Prüfen Sie **Gültig für**. Öffnen Sie für Passwort, Nur-ansehen-Modus oder eine Download-Obergrenze **Weitere Einstellungen**.
3. Wählen Sie **Link erstellen**.
4. Kopieren Sie die vollständige URL unter **Freigabelink erstellt**.
5. Fügen Sie die URL in einem privaten Browserfenster ein.
6. Prüfen Sie, ob die Empfängerseite die richtige Datei zeigt und das Passwort oder andere gewählte Zugriffsbeschränkungen durchsetzt.
7. Senden Sie den Link nach erfolgreichem Test. Übermitteln Sie das Passwort nach Möglichkeit separat.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Dosya-Dialog Share link created mit erzeugter Empfänger-URL, Kopieraktion und Schaltfläche Done nach der Linkerstellung." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Kopieren Sie die vollständige erzeugte URL und testen Sie sie abgemeldet in einem privaten Fenster. Wählen Sie nach dem Sichern des Links **Done**. <a href="/screenshots/share-created-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das Beispiel erscheint unter **Dateien** im richtigen Workspace. Die getestete URL öffnet ohne Ihre angemeldete Sitzung die richtige Empfängerseite. Die gewählten Einstellungen für Passwort, Gültigkeit, Nur-ansehen-Modus oder Download-Obergrenze werden eingehalten.

## Einschränkungen und Sicherheitsprüfungen

- **Erledigt** bestätigt den Upload. Dateiauswahl oder Teilfortschritt tun dies nicht.
- Öffentliche Links können weitergegeben werden. Wählen Sie nur für diese Datei passende Zugriffseinstellungen.
- Ein eigener Testdownload kann ein festgelegtes Download-Kontingent verbrauchen.
- Ein Freigabelink-Passwort sichert den Empfängerzugang. Es fügt dem gewöhnlichen Speicher keine Vault-Verschlüsselung hinzu.
- Die Verfügbarkeit hängt weiter von Gültigkeit, Widerruf, Download-Obergrenzen, zugrunde liegender Datei und Workspace-Richtlinien ab.

## Fehlerbehebung

**Der Upload erreicht Erledigt nicht.** Lesen Sie den Fehler in der Warteschlange. Prüfen Sie Verbindung, verfügbaren Speicher, Zielzugriff und Workspace-Richtlinien. Wiederholen Sie nur den gescheiterten Eintrag, falls verfügbar.

**Teilen ist nicht verfügbar.** Prüfen Sie, ob der Upload fertig ist, die Datei im aktiven Workspace liegt und Ihre Rolle Freigabelinks erlaubt. Auch eine Workspace-Richtlinie kann Links deaktivieren.

**Der Test im privaten Fenster fordert unerwarteten Zugriff.** Prüfen Sie in den Linkeinstellungen, ob Sie einen öffentlichen Link, eine Zustellung an benannte Empfänger oder einen passwortgesperrten Link erstellt haben.

**Der Link öffnet die falsche Datei.** Widerrufen Sie die URL unter **Freigabe**, öffnen Sie die richtige Datei und erzeugen Sie einen Ersatz. Senden Sie die falsche URL nicht.

**Der Test klappt, aber der Empfänger kann nicht öffnen.** Kopieren Sie die URL erneut und prüfen Sie, ob sie vollständig ist. Prüfen Sie Status und Gültigkeit unter **Freigabe**. Ist der Link passwortgesperrt, stellen Sie über einen separaten Kanal sicher, dass der Empfänger das richtige Passwort kennt.

## Verwandte Anleitungen

- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [Freigabelink erstellen](/sharing/create-link)
- [Passwort zu einem Freigabelink hinzufügen](/sharing/password-link)
- [Nicht verfügbaren Freigabelink prüfen](/sharing/unavailable-link)

---
{
  "articleId": "hc-mobile-save-device",
  "locale": "de",
  "revision": 1,
  "title": "dosya-Datei auf dem Gerät speichern",
  "summary": "Speichern Sie Cloud-Dateien in Fotos, Dateien, Downloads, einem Android-Ordner oder bei einem anderen Dienst. Cloud-Original und Version bleiben erhalten.",
  "category": "files",
  "articleSlug": "mobile-save-device",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/mobile/src/files/saveToDevice.ts, apps/mobile/src/files/download.ts, apps/mobile/src/files/cachePolicy.ts, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/lock.ts und apps/api/src/lib/files/download-grant-core.ts geprüft. Das Produktivverhalten wurde bei dieser Dokumentationsänderung nicht getestet.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "mobil auf Gerät speichern",
    "mobile Dateiaktionen",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateisicherung"
  ],
  "sourceRevision": 6,
  "sourceHash": "083fd2a3dadc9603da0e7e6351be562478d3e48cc9530440cbd3c0cff499addf"
}
---
Beim Speichern entsteht eine Klartextkopie einer dosya-Cloud-Datei auf dem Gerät. Dateityp, Betriebssystem und Größe bestimmen den Weg zum Ziel. Einen gemeinsamen Downloads-Ordner für alle Plattformen gibt es nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" alt="Plattformübersicht zum Speichern einer dosya-Datei in Galerie, Android-Ordner oder iOS-Teilen-Dialog." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Ziel unterscheidet sich für Medien, Android-Dokumente, iOS-Dokumente und Android-Dateien über 64 MiB. <a class="workflow-map-full" href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-save-device-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-save-device-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Prüfen Sie Datei und Workspace in der Vorschau. Ob Speichern verfügbar ist, hängt von der Sperre ab und nicht von zwischengespeicherten Rollen: **Nur ansehen** deaktiviert die Aktion. Eine vollständig gesperrte Datei braucht ein gültiges Entsperrtoken.
- Nach dem Tippen prüft der Server weiterhin Dateizugriff, Mitgliedschaft, Ordnerbeschränkung und dann `download_files`. Bei einer Ablehnung aufgrund der Rolle erscheint trotz verfügbarer Aktion **You don't have download permission**.
- Halten Sie genug freien Speicher für den vorübergehend oder länger gespeicherten App-Cache und die Exportkopie bereit.
- Das Ziel liegt außerhalb des Schutzes durch dosya. Andere Apps, Gerätesicherungen, Galerie-Synchronisierung oder gewählte Cloud-Dienste können gemäß den Einstellungen des Ziels Zugriff erhalten.

## Schritte

1. Öffnen Sie die Datei und wählen Sie **Herunterladen** in der Aktionszeile. Bei Dateitypen mit Speichern als Hauptaktion startet auch die ausgefüllte Schaltfläche denselben Ablauf.
2. Warten Sie, bis **Wird vorbereitet** und **Wird heruntergeladen** zu **Wird gespeichert** wechseln.
3. Schließen Sie während **Wird gespeichert** den Schritt im Systemdialog ab:
   - Erlauben Sie bei Bildern oder Videos den Mediathekszugriff. dosya speichert sie in Fotos oder Galerie.
   - Wählen Sie für andere Android-Dateien bis 64 MiB einen Ordner. Dort entsteht eine Datei mit dem ursprünglichen Namen und MIME-Typ.
   - Wählen Sie bei iOS-Dateien außer Medien **Save to Files** oder ein anderes Ziel im Teilen-Dialog.
   - Wählen Sie bei Android-Dateien außer Medien über 64 MiB ein Ziel im Teilen-Dialog, das Streaming unterstützt. Direkte Ordnerzugriffe nutzen Base64 im Arbeitsspeicher und werden oberhalb dieser Grenze bewusst vermieden.
4. Lesen Sie **In Ihrer Galerie gespeichert**, **Auf Ihrem Handy gespeichert** oder die Zielabfrage und öffnen Sie die externe Kopie in der gewählten App oder im Ordner.
5. Entfernen Sie sensible Gerätekopien am Ziel, wenn sie nicht mehr benötigt werden. Späteres Löschen in der Cloud entfernt keine exportierten Kopien.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="iPhone- und Android-Clientkarten für die zwei nativen Wege zum Speicherziel." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie das von der Plattformabfrage genannte Ziel. iOS und Android bieten unterschiedliche Steuerelemente. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

**In Ihrer Galerie gespeichert** bestätigt, dass ein Foto oder Video in der Mediathek gespeichert wurde. **Auf Ihrem Handy gespeichert** bestätigt das Speichern in einem Android-Ordner. Bei **Speicherort auswählen** oder **Die Datei ist zu groß, um sie direkt zu speichern. Speicherort auswählen.** müssen Sie das Ziel noch im Systemdialog wählen. Das Cloud-Original bleibt stets unverändert.

## Fehlerbehebung

**Speichern ist nicht verfügbar.** Die Datei ist **Nur ansehen** oder **Full lock** wurde in dieser Vorschau nicht entsperrt. Rollen bestimmen nicht, ob diese Schaltfläche erscheint. Erscheint nach dem Tippen **You don't have download permission**, muss ein Workspace-Inhaber oder Rollenverwalter `download_files` gewähren. Geräteberechtigungen ändern diese Serverentscheidung nicht.

**Galerieberechtigung verweigert.** dosya meldet „dosya benötigt die Berechtigung, Fotos zur Galerie hinzuzufügen.“ Erlauben Sie in den Telefoneinstellungen das Hinzufügen zur Mediathek. Öffnen Sie die Datei wieder und versuchen Sie es erneut.

**Android meldet „Kein Ordner ausgewählt.“** Die Auswahl wurde geschlossen oder der Zugriff verweigert. Starten Sie erneut und wählen Sie einen beschreibbaren Ordner, etwa Downloads, eine SD-Karte oder einen unterstützten Dienst.

**Sie sehen „Teilen ist auf diesem Gerät nicht verfügbar.“** Der iOS-Weg für Dateien außer Medien oder der Android-Ersatz für große Dateien kann kein Systemziel öffnen. Aktualisieren Sie Betriebssystem und Client oder nutzen Sie ein anderes unterstütztes Gerät.

**Die Exportdatei ändert sich später nicht mit.** Sie ist eine unabhängige Momentaufnahme. Eine neuere Dateiversion in dosya erzeugt beim Speichern eine weitere Gerätekopie. Die bestehende externe Datei wird nicht synchronisiert.

## Weitere Anleitungen

- [Dateien auf dem Mobilgerät durchsuchen](/files/mobile-browse-files)
- [Mobile Berechtigungen](/account/mobile-permissions)

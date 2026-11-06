---
{
  "articleId": "hc-mobile-vault-save-device",
  "locale": "de",
  "revision": 1,
  "title": "Vault-Datei auf dem Mobilgerät speichern",
  "summary": "Exportieren Sie entschlüsselte Vault-Dateien an ein vertrauenswürdiges Ziel auf dem Gerät. Beachten Sie Plattform- und Größenregeln und löschen Sie nicht mehr benötigte Klartextkopien.",
  "category": "files",
  "articleSlug": "mobile-vault-save-device",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/mobile/app/(tabs)/vault/file.tsx, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/cache.ts und apps/mobile/src/files/saveToDevice.ts geprüft. Das Produktivverhalten wurde bei dieser Dokumentationsänderung nicht getestet.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "Vault-Datei mobil speichern",
    "Vault in der mobilen App",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "9ff6e189b46c31411257860ce790783ab7788ef79f0499e6ca99c091b32cc97f"
}
---
**Auf Gerät speichern** überschreitet die Schutzgrenze von Vault. dosya entschlüsselt die Datei im Sitzungs-Cache und exportiert Klartext an einen vom Telefon oder einer anderen App kontrollierten Speicherort. Sperren kann diese externe Kopie nicht löschen.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp" alt="Mobiler Vault-Export: verschlüsselte Bereichsdatei an einem vertrauenswürdigen Ziel auf dem Gerät speichern." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie das Ziel, bevor entschlüsselte Vault-Daten den privaten dosya-Cache verlassen. <a href="/screenshots/mobile-vault-save-device-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Entsperren Sie Vault und öffnen Sie die Datei in ihrem Bereich. Jedes aktuelle Bereichsmitglied, das sie entschlüsseln kann, kann mobil exportieren. Die gewöhnliche Workspace-Rollentabelle wird nicht geprüft.
- Prüfen Sie, ob die Richtlinie eine unverschlüsselte Gerätekopie erlaubt. Fotos, Dateien, Downloads, fremde Dienste und Gerätesicherungen können sie unabhängig aufbewahren.
- Halten Sie genug freien Speicher für die entschlüsselte Cache-Datei und die fertige Exportdatei bereit.
- Beachten Sie die Größenregel: Android schreibt Dateien außer Medien nur bei einer gemeldeten Größe bis 64 MiB direkt. Größere Dokumente nutzen den streamenden Teilen-Dialog.

## Schritte

1. Öffnen Sie die Datei im Bereichsordner und warten Sie auf den erfolgreichen Download und die Entschlüsselung der Blöcke.
2. Wählen Sie unten **Auf Gerät speichern**. Nicht darstellbare Dokumente bieten nach der Vorbereitung der lokalen Datei auch **Speichern** im Anzeigebereich.
3. Schließen Sie die native **Zielauswahl** ab:
   - Bilder oder Videos fordern Berechtigung an und werden in Fotos oder Galerie gespeichert.
   - Android-Dokumente bis 64 MiB öffnen die Auswahl eines beschreibbaren Ordners.
   - iOS-Dokumente öffnen den Teilen-Dialog mit **Save to Files**.
   - Android-Dokumente über 64 MiB öffnen den streamenden Teilen-Dialog. Wählen Sie dort den endgültigen Speicherort.
4. Prüfen Sie den Hinweis: **In Ihrer Galerie gespeichert**, **Auf Ihrem Handy gespeichert**, **Speicherort auswählen** oder **Die Datei ist zu groß, um sie direkt zu speichern. Speicherort auswählen.**.
5. Öffnen und prüfen Sie die Exportdatei. Löschen Sie sie am externen Ziel, sobald der Klartext nicht mehr benötigt wird.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vault-Übersicht mit Lock nach Export und Prüfung einer entschlüsselten mobilen Kopie." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Sperren Sie Vault nach dem Export, um den Sitzungs-Cache zu löschen. Entfernen Sie extern gespeicherte Kopien gesondert. <a href="/screenshots/vault-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das Ziel erhält eine eigenständige Klartextdatei. Der verschlüsselte Vault-Eintrag bleibt im Bereich, belegt gleich viel Speicher und bleibt anderen Mitgliedern zugänglich. Späteres Sperren, Widerrufen der Mitgliedschaft oder Löschen von Vault holt exportierte Gerätekopien nicht zurück.

## Fehlerbehebung

**Sie sehen „Dateiname: Download nicht möglich.“** Der Export setzt vollständige lokale Entschlüsselung voraus. Stellen Sie die Verbindung wieder her und sorgen Sie für freien Speicher. Öffnen Sie die Datei erneut. Netzwerk- und 5xx-Blockfehler werden dreimal wiederholt, nach 500 ms, 1,5 Sekunden und 4 Sekunden.

**Die Auswahl schließt ohne gespeicherte Datei.** Abbrechen gilt als bewusste Wahl und zeigt hier keinen Fehler. Starten Sie **Auf Gerät speichern** erneut und schließen Sie die Systemabfrage ab.

**Der Mediathekszugriff ist gesperrt.** Die Speicherfunktion erzeugt **dosya benötigt die Berechtigung, Fotos zur Galerie hinzuzufügen.** Diese Vault-Ansicht behandelt `SaveCancelled` wie eine geschlossene Auswahl und zeigt keinen Hinweis. Fehlt die Kopie ohne Fehlermeldung, erlauben Sie in den Systemeinstellungen das Hinzufügen zur Mediathek und starten Sie **Auf Gerät speichern** erneut.

**Statt Android-Ordnerauswahl erscheint der Teilen-Dialog.** Die Datei ist kein Medium und wird mit über 64 MiB gemeldet. dosya vermeidet damit eine ungefähr um ein Drittel größere Base64-Darstellung im JavaScript-Arbeitsspeicher.

**Sperren entfernt die Exportkopie nicht.** Das ist vorgesehen. Sperren löscht `/vault` im App-Cache und bricht aktuelle Vault-Übertragungen ab. Es kann weder Fotos, Dateien, Downloads, SD-Karten noch andere Dienste kontrollieren.

## Weitere Anleitungen

- [Vault einrichten](/files/vault-setup)
- [Vault-Mitglieder verwalten](/files/vault-member-access)

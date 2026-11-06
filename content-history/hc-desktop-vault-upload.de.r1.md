---
{
  "articleId": "hc-desktop-vault-upload",
  "locale": "de",
  "revision": 1,
  "title": "Eine verschlüsselte Vault-Datei am Desktop hochladen",
  "summary": "Laden Sie Dateien in einen entsperrten Vault-Bereich hoch. Beachten Sie lokale Verschlüsselung und Speichergrenzen und beheben Sie Ordner- oder Kontingentfehler auf dem Desktop.",
  "category": "desktop",
  "articleSlug": "desktop-vault-upload",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, apps/desktop/src/renderer/lib/vault/store.ts, packages/e2ee-core/src/chunker.ts und apps/api/src/pages/api/e2ee/chunk-upload-url.ts geprüft. Produktivverhalten nicht getestet; keine Produktivaktion ausgeführt.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "Desktop-Vault-Upload",
    "Vault in der Desktop-App",
    "dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "7d0ddfbc90654f7ef7cf55f748aad175b35deb8efea9fc8400a4131c131f42a3"
}
---
Vault verschlüsselt gewählte Dateien auf dem Computer, bevor der Chiffretext hochgeladen wird. Der Desktop-Uploader liest jeweils die gesamte Datei in den Arbeitsspeicher. Er teilt sie in inhaltsabhängige Dateiblöcke mit einer angestrebten Mindestgröße von 256 KiB, durchschnittlich etwa 1 MiB und maximal 4 MiB Klartext. Der letzte Block darf kleiner als 256 KiB sein.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp" alt="Vault-Upload am Desktop: entsperrten Bereich wählen und auf die Bestätigung Uploaded warten." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie Dateien im gewünschten Bereich und warten Sie auf die Upload-Bestätigung mit dem Dateinamen. <a href="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Entsperren Sie **Vault**, öffnen Sie einen Bereich und navigieren Sie über die Pfadnavigation zum Zielordner.
- Prüfen Sie den freien Speicher des zugeordneten Speicher-Workspaces. Vault-Daten zählen zum aktiven Tarif des Inhabers und zur Workspace-Speichergrenze in ganzen GB. Bei einer Kontingentüberschreitung verweist die Meldung auf das Leeren des Papierkorbs oder mehr Kapazität.
- Wählen Sie Dateien passend zum freien Arbeitsspeicher. Der Desktop-Renderer puffert jede Datei vor der Verschlüsselung. Sehr große Dateien können daher lokal scheitern, obwohl noch Cloud-Speicher frei ist.
- Sie müssen weiterhin Mitglied des verschlüsselten Bereichs sein. Es gibt keinen separaten Vault-Tarif. Der Ziel-Workspace muss bestehen und freies Kontingent haben.

## Schritte

1. Wählen Sie unter **Vault** den richtigen Bereich und öffnen Sie den Zielordner.
2. Wählen Sie **Hochladen**, wählen Sie eine oder mehrere Dateien aus und bestätigen Sie die Systemauswahl. Das Raster zeigt an, dass die Dateien nacheinander verarbeitet werden.
3. Ziehen Sie alternativ einzelne Dateien auf die gestrichelte Vault-Fläche. Enthält die Auswahl einen Ordner, erscheint **Vault unterstützt noch keine Ordner.** Hochgeladen werden nur einzelne Dateien der obersten Ebene, keine verschachtelten Ordnerinhalte.
4. Lassen Sie die App geöffnet, bis **Hochgeladen** mit Dateinamen oder Anzahl erscheint.
5. Prüfen Sie, ob jede neue verschlüsselte Dateikarte im selben Ordner erscheint. Die angezeigte Dateiendung wird aus dem Namen abgeleitet und ist keine entschlüsselte Vorschau.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Vault-Verschlüsselung: Klartext bleibt auf dem Gerät, verschlüsselte Dateiblöcke werden im Cloud-Speicher abgelegt." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Der Upload sendet verschlüsselte Dateiblöcke und Metadaten statt der ursprünglichen Dateiinhalte. <a href="/screenshots/vault-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Speicher, Verschlüsselung und Wiederherstellung

Jeder verschlüsselte Dateiblock enthält höchstens 4.194.304 Byte Klartext. Die authentifizierte Verschlüsselung fügt bei der Übertragung 16 Byte je Block hinzu. Ein verschlüsseltes Dateimanifest erfasst Blockfolge und Integritätswurzel. Ein separat signiertes Wurzelmanifest bindet die Merkle-Wurzel des Ordnerindex. Die Blockgrenze begrenzt die Dateigröße nicht auf 4 MiB.

Ist ein älterer Bereich keinem aktiven Speicher-Workspace zugeordnet, kann der erste Upload HTTP 412 erhalten. Die Desktop-App ordnet den Bereich dann dem aktiven Speicher-Workspace zu und versucht es einmal erneut. Diese Zuordnung bestimmt, welchem Workspace die Daten angerechnet werden. Prüfen Sie daher den aktiven Workspace vor dem Upload.

## Fehlerbehebung

- **Hochladen nicht möglich.** mit Kontingentmeldung: Leeren Sie den Workspace-Papierkorb, erhöhen Sie dessen administrative Speichergrenze oder wechseln Sie zu einem Tarif mit genug kontoweit verfügbarem Speicher.
- **This Space is not attached to a storage workspace yet - attach it to one of your workspaces before adding files** bedeutet, dass die Daten keinem gültigen Workspace angerechnet werden können. Wählen Sie einen gültigen aktiven Workspace und versuchen Sie es erneut.
- **Hochladen nicht möglich.** Testen Sie eine kleine Datei, um Speicher- oder Verbindungsfehler von einem bestimmten Dateifehler zu unterscheiden. Frühere erfolgreiche Dateien bleiben hochgeladen. Die Mehrfachauswahl wird nicht als unteilbare Einheit verarbeitet.
- Gehen Sie nicht davon aus, dass beim Ablegen eines Ordners dessen Struktur erhalten bleibt. Erstellen Sie die nötige Struktur zuerst über einen unterstützten Client oder laden Sie die Dateien in den aktuellen Vault-Ordner.

## Erwartetes Ergebnis

dosya zeigt **Hochgeladen**, lädt den gewählten Ordner neu und zeigt alle erfolgreich gespeicherten Einträge. Dateiinhalte wurden lokal verschlüsselt. Der Speicher erhält Chiffretextblöcke, ein verschlüsseltes Dateimanifest und verschlüsselte Ordnerindexdaten. Ein separat signiertes Wurzelmanifest bindet die Merkle-Wurzel des Ordnerindex. Eine spätere fehlerhafte Datei macht frühere erfolgreiche Uploads nicht rückgängig.

## Weitere Anleitungen

- [Vault verstehen](/files/vault-overview)
- [Vault wiederherstellen](/files/vault-recovery)

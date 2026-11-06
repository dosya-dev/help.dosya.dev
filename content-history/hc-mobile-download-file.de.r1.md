---
{
  "articleId": "hc-mobile-download-file",
  "locale": "de",
  "revision": 1,
  "title": "dosya-Datei auf dem Mobilgerät herunterladen",
  "summary": "Laden Sie Cloud-Dateien in der mobilen App herunter. Verfolgen oder stoppen Sie große Downloads und beachten Sie Berechtigungen, Cache-Grenzen, Wiederholungen und Speicherziele.",
  "category": "files",
  "articleSlug": "mobile-download-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/ViewerActions.tsx, apps/mobile/src/viewer/ViewerSheet.tsx, apps/mobile/src/files/byteStore.ts, apps/mobile/src/files/saveToDevice.ts, apps/api/src/lib/files/download-grant-core.ts und packages/test-harness/tests/roles-enforcement.int.test.ts geprüft. Bei dieser Dokumentationsänderung wurde das Produktivverhalten nicht getestet. Gezielte Fehlerbeschriftungsprüfung am 2026-10-23: apps/mobile/src/files/byteStore.ts:265,357 formatiert common.error.downloadFailedStatus bei HTTP 403 als Download failed: 403; keine Aussage zum Übertragungsverhalten geändert.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "Datei mobil herunterladen",
    "mobile Dateiaktionen",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateisicherung"
  ],
  "sourceRevision": 7,
  "sourceHash": "0cfccd8c9870543e6bb67c9c02402f0890119f3b29a0db26b291954509d61b93"
}
---
**Herunterladen** lädt die aktuelle Cloud-Version in den lokalen dosya-Cache und übergibt diese Kopie an die Speicherfunktion des Telefons. Die Cloud-Datei wird weder entfernt noch verschoben.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-download-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-download-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" alt="Mobile dosya-Dateivorschau mit Downloadzuständen von Preparing bis Saved." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Vorschau führt pro Datei eine Übertragung aus. Über dieselbe Aktion können Sie den Fortschritt verfolgen, abbrechen oder es erneut versuchen. <a class="workflow-map-full" href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-download-file-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Öffnen Sie die gewünschte Datei unter **Dateien** und prüfen Sie in der Vorschau Workspace und aktuelle Version.
- Ob **Herunterladen** verfügbar ist, hängt in der Vorschau von der Sperre ab: **Nur ansehen** deaktiviert die Aktion und zeigt „Der Inhaber hat Downloads für diese Datei deaktiviert. Sie können sie ansehen und einen Link teilen, aber keine Kopie speichern.“ Bei **Full lock** bleibt die Aktion deaktiviert, bis das Passwort ein gültiges Entsperrtoken liefert.
- Die Workspace-Rolle wird vorher nicht geprüft. Erst nach dem Tippen prüft die Downloadfreigabe-API Dateizugriff, Mitgliedschaft und Ordnerbeschränkung, dann `download_files`. Bei einer Ablehnung aufgrund der Rolle bleibt die Meldung **You don't have download permission** unverändert.
- Halten Sie auf dem Telefon genug Speicher für die Datei und die Zielkopie frei. Der Cache für gewöhnliche Dateien ist auf 1 GiB begrenzt und entfernt die am längsten ungenutzten Einträge. Die exportierte Kopie belegt zusätzlich Speicher.

## Schritte

1. Tippen Sie in der Dateivorschau auf **Herunterladen**. Die Beschriftung wechselt über **Wird vorbereitet**, **Wird heruntergeladen** und **Wird gespeichert** zu **Gespeichert**.
2. Ab 25 MiB zeigt die Fortschrittszeile übertragene Bytes, Durchschnittsgeschwindigkeit und geschätzte Restzeit. Kleinere Dateien zeigen weiterhin den Fortschrittsring.
3. Tippen Sie auf die aktive Downloadaktion, um das Fenster erneut zu öffnen. **Abbrechen** stoppt eine laufende native Übertragung.
4. Schließen Sie beim Speichern die Abfrage des Betriebssystems ab:
   - Bilder und Videos fordern Schreibzugriff auf die Mediathek an und werden in Fotos oder Galerie gespeichert.
   - Andere Android-Dateien bis einschließlich 64 MiB öffnen eine Ordnerauswahl und werden im gewählten Ordner gespeichert.
   - iOS-Dateien außer Medien öffnen den Teilen-Dialog. Wählen Sie **Save to Files**.
   - Android-Dateien außer Medien über 64 MiB nutzen ebenfalls den Teilen-Dialog mit Streaming, statt gepuffert direkt geschrieben zu werden.
5. Öffnen Sie das Ergebnis in Fotos, Galerie, Dateien, Downloads, auf der SD-Karte oder bei dem im Systemdialog gewählten Dienst. Vergleichen Sie Dateinamen und Inhalt mit dem dosya-Eintrag.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Verfügbarkeitskarten der iPhone- und Android-Clients für mobile Downloads mit dosya." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Android und iOS schließen denselben Cloud-Download über unterschiedliche native Zielauswahlen ab. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das Telefon erhält eine Klartextkopie am gewählten externen Ziel. Cloud-Original, Versionsverlauf, Freigabestatus und Workspace-Speicher bleiben unverändert. Der Cache kann eine uneingeschränkte Kopie der aktuellen Version zum schnelleren Öffnen behalten, bis sie verdrängt wird, Sie den Cache leeren oder sich vom Konto abmelden.

## Fehlerbehebung

**Herunterladen ist ausgegraut.** Die Datei ist **Nur ansehen** oder für **Full lock** fehlt ein gültiges Entsperrtoken. Fehlendes `download_files` deaktiviert diese lokale Aktion nicht. Nach dem Tippen erscheint **You don't have download permission**. Bitten Sie einen Workspace-Inhaber oder Rollenverwalter, diese Rollenberechtigung zu ändern.

**Die Fortschrittszeile zeigt „Bei … angehalten · zum Fortsetzen tippen“.** Tippen Sie auf **Erneut versuchen**. Die Anzeige behält die empfangene Bytezahl. Ob die Übertragung fortgesetzt wird, hängt von der nativen fortsetzbaren Aufgabe und der Server-URL ab. Prüfen Sie die fertige Datei. Eine Teilkopie ist kein vollständiger Download.

**Vor der Datenübertragung erscheint eine API-Ablehnung.** Bei der URL-Anfrage werden Servermeldungen wie **You don't have download permission**, **This file is locked. Enter the lock password to access it.** oder **Invalid or expired unlock token. Please re-enter the password.** unverändert angezeigt. Korrigieren Sie zuerst die genannte Rollenberechtigung oder Sperre und versuchen Sie es erneut.

**Sie sehen „Download nicht möglich: 403“.** Die native Dateiübertragung erhielt HTTP 403, nachdem dosya bereits eine URL hatte, etwa weil die vorsignierte URL ungültig oder abgelaufen war. Die Meldung bezieht sich weder auf die Rolle noch auf ein fehlendes Token. Laden Sie die Datei neu, um eine neue URL zu erhalten, und starten Sie den Download erneut.

**Es erscheint kein Ziel.** Ohne Ordnerauswahl meldet Android „Kein Ordner ausgewählt.“ Wird der Mediathekszugriff für Fotos oder Videos verweigert, erscheint „dosya benötigt die Berechtigung, Fotos zur Galerie hinzuzufügen.“ Erteilen Sie die nötige Berechtigung in den Systemeinstellungen oder wählen Sie einen anderen unterstützten Weg.

**Die Übertragung meldet Gespeichert, aber Sie finden die Datei nicht.** Beim Speichern in der Galerie steht **In Ihrer Galerie gespeichert**, nach dem Schreiben in einen Android-Ordner **Auf Ihrem Handy gespeichert**, bei Übergabe an den Teilen-Dialog **Speicherort auswählen**. Letzteres ist erst abgeschlossen, wenn Sie im Systemdialog ein Ziel wählen.

## Weitere Anleitungen

- [Dateien auf dem Mobilgerät durchsuchen](/files/mobile-browse-files)
- [Mobile Berechtigungen](/account/mobile-permissions)

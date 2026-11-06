---
{
  "articleId": "hc-webdav-rename-move",
  "locale": "de",
  "revision": 1,
  "title": "Dateien über WebDAV umbenennen und verschieben",
  "summary": "Benennen oder verschieben Sie dosya-Dateien über WebDAV mit Vollzugriff. Prüfen Sie Rollenberechtigungen und vermeiden Sie versehentliches Überschreiben im Ziel.",
  "category": "integrations",
  "articleSlug": "webdav-rename-move",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/webdav/methods/move.ts, apps/api/src/lib/webdav/utils.ts, apps/api/src/lib/webdav/views.ts, apps/api/src/lib/webdav/listing-cache.ts, apps/api/src/lib/backup-lock.ts und apps/api/src/pages/webdav/[...path].ts quellengeprüft. Keine Produktionsressource umbenannt oder verschoben. Gezielte Quellprüfung am 2026-10-23: apps/api/src/lib/webdav/methods/move.ts samt move.repo.unit.test.ts, apps/api/src/lib/repo/repo-d1/files.ts, apps/api/src/lib/workspace-do/repo/files.ts und Wiederherstellungspfad in apps/api/src/pages/api/files/[id]/index.ts geprüft. MOVE-Überschreiben löscht die verdrängte Datei wiederherstellbar und widerruft Freigaben. Wiederherstellung vor endgültigem Löschen ist nach normalen Zugriffsprüfungen und Behebung eines aktiven Namenskonflikts möglich. Sie reaktiviert keine widerrufenen Freigabelinks. Pauschale Unumkehrbarkeit des Speicherorts dadurch präzisiert. Ursprüngliches Gesamtprüfdatum beibehalten. Kein Produktionsschreibzugriff.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "WebDAV-Umbenennen und Verschieben",
    "WebDAV-Verbindungen zuverlässig nutzen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "04d39591c09db3a644a5f082c7cc69d24c3e0456f7a26bed50a77090dfe2169b"
}
---
WebDAV nutzt eine MOVE-Anfrage zum Umbenennen, Verschieben in einen anderen Ordner oder beidem. dosya braucht einen API-Schlüssel mit **Vollzugriff**. Die Workspace-Rolle muss bei einer Namensänderung das Umbenennen, beim Wechsel des Elternordners den Upload und beim Überschreiben eines bestehenden Ziels das Löschen erlauben.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" alt="Vier Schritte: Vollzugriff und Berechtigungen prüfen, unbelegtes Ziel wählen, einmal WebDAV-MOVE ausführen und Quell-/Zielordner prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Vollzugriff und Berechtigungen prüfen, unbelegtes Ziel wählen, einmal WebDAV-MOVE ausführen und Quell-/Zielordner prüfen. <a class="workflow-map-full" href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-rename-move-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Führen Sie die Aktion unter **All** oder im echten Dateibaum eines gebundenen Mounts aus. Die ungebundenen Ansichten **Documents**, **Videos**, **Images**, **Shared** und **Deleted** sind reine Leseansichten, weder MOVE-Quellen noch Ziele.

## Schritte

1. Prüfen Sie **Vollzugriff**, die WebDAV-Auswahl und den aktuellen Workspace-Zugriff des API-Schlüssels. Die Rolle braucht Umbenennungsberechtigung für eine Namensänderung und Upload-Berechtigung für einen Ordnerwechsel.
2. Prüfen Sie die Quelle in dosyas Dateiansicht. Wählen Sie ein Ziel mit einem noch nicht belegten Namen. Notieren Sie Quell- und Zielordner, Namen, Größe und aktuelle Version.
3. Prüfen Sie Ziel und beide Ordnerbäume auf Sperren an der Datei, an übergeordneten Ordnern, im Vault oder durch eine WordPress-Sicherung. Eine gesperrte Quelle oder ein versiegeltes Ziel ergibt 423 und muss über dosya entsperrt werden.
4. Benennen Sie das Element einmal im WebDAV-Client um oder ziehen Sie es einmal zum Ziel. Warten Sie auf das MOVE-Ergebnis. Das Ziel muss dieselbe dosya-WebDAV-Ursprungsadresse und denselben gemounteten Workspace-/Ordneranker beibehalten.
5. Aktualisieren Sie den alten und den neuen Ordner. Der Quellpfad darf nicht mehr auflösbar sein. Im Ziel muss genau ein Element mit dem gewünschten Namen und der richtigen Größe erscheinen.
6. Öffnen Sie das Ziel in dosyas Dateiansicht und prüfen Sie das Element. Aktualisieren Sie bei 409 oder 412 und gleichen Sie parallele Änderungen vor einem weiteren Verschieben ab.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="dosya-WebDAV-Seite mit Netzlaufwerkverbindung und Browse als Ausgangspunkt für Dateiaktionen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-WebDAV-Seite mit Netzlaufwerkverbindung und Browse als Ausgangspunkt für Dateiaktionen. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

MOVE erlaubt standardmäßig Überschreiben, außer der Client sendet `Overwrite: F`. Wird eine bestehende Zieldatei ersetzt, löscht dosya sie wiederherstellbar, widerruft ihre Freigabelinks und liefert danach 204. Je nachdem, wem die Zieldatei gehört, muss die Rolle das Löschen eigener oder beliebiger Elemente erlauben. Ein neues Ziel ergibt 201. Die verdrängte Datei bleibt bis zum endgültigen Löschen mit normalen Wiederherstellungsberechtigungen aus dem Papierkorb wiederherstellbar. Beheben Sie zuerst einen aktiven Namenskonflikt am ursprünglichen Speicherort. Wiederherstellung erstellt widerrufene Freigabelinks nicht neu. Wählen Sie einen freien Namen, um keine fremde Datei samt Freigaben zu verdrängen.

Verschiedene Ressourcentypen können einander nicht überschreiben. Ungültige oder fehlende Ziele ergeben 400/409, verborgene Quellen 404. Eine parallele Kollision meldet **Conflict: resource was modified concurrently, retry the move**.

## Erwartetes Ergebnis

Ein MOVE legt die Datei mit dem gewünschten Namen im richtigen Ordner ab. Der alte Pfad verschwindet. WebDAV und dosyas Dateiansicht stimmen überein. Kein bestehendes Ziel wurde überschrieben, sofern das Überschreiben und seine Auswirkungen auf Papierkorb und Freigabelinks nicht ausdrücklich beabsichtigt waren.

## Weitere Anleitungen

- [Mit WebDAV verbinden](/integrations/webdav)
- [dosya mit Cyberduck verbinden](/integrations/webdav-cyberduck)

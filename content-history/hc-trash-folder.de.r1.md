---
{
  "articleId": "hc-trash-folder",
  "locale": "de",
  "revision": 1,
  "title": "Ordner in die Ansicht Gelöscht verschieben",
  "summary": "Verschieben Sie einen Ordnerbaum in die Ansicht Gelöscht. Prüfen Sie Berechtigungen, Sperren, widerrufene Links, belegten Speicher und Grenzen der endgültigen Löschung.",
  "category": "files",
  "articleSlug": "trash-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/pages/files.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/folder-trash.ts und Ordner-Papierkorbtests geprüft. Produktionsverhalten bei dieser Dokumentationsänderung nicht getestet. Begrenzte Quellprüfung am 2026-10-23: tarifabhängige Dateibereinigung und leere Ordner von unten nach oben in apps/api/src/pages/api/internal/files/purge-trash.ts samt Unit-Tests geprüft. Veraltete Aussage ohne automatische Frist korrigiert. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Produktionsaktion.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "Ordner in den Papierkorb verschieben",
    "Papierkorb und Wiederherstellung",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 7,
  "sourceHash": "e6c324e9f5148344a870af213f64c5dec2af2b352ae74fddce967043dc348bb1"
}
---
Das Löschen eines aktiven Ordners verschiebt normalerweise den zulässigen Unterbaum in die Ansicht **Gelöscht**. Wiederherstellung ist nur bis zur manuellen oder automatischen endgültigen Löschung möglich. Die tägliche Bereinigung richtet sich nach dem wirksamen Inhabertarif: nach sieben Tagen bei Free, nach 30 Tagen bei bezahlten Tarifen. Zuerst werden die Inhalte entfernt, danach die leeren untersten Ordner. Ein Baum kann daher über mehrere Bereinigungsläufe hinweg entfernt werden.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-folder-workflow-map-2026-10-14.webp" alt="dosya-Ordnerlöschung: Unterbaum prüfen, wiederherstellbaren gelöschten Stammordner sehen und spätere endgültige Löschung unterscheiden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das erste Löschen erfasst einen gelöschten Stammordner für den ganzen zulässigen Unterbaum. Seine Bytes bleiben wiederherstellbar. <a class="workflow-map-full" href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Für selbst erstellte Ordner benötigen Sie `delete_own_files`, für Ordner anderer Mitglieder `delete_any_file`. Für jedes aktive Unterelement gelten Löschberechtigungen entsprechend dem Mitglied, das es erstellt oder hochgeladen hat, sowie Sperrregeln.
- Ein direkt gesetzter Modus `view_only` oder `full_lock`, ein nicht entsperrter übergeordneter Ordner, eine gesperrte untergeordnete Datei oder geschützte WordPress-Sicherung können das Löschen verhindern.
- Bei Ordnerbeschränkung dürfen Mitglieder nur im zugewiesenen Unterbaum löschen.
- Das Löschen widerruft aktive Freigabelinks des Stammordners, seiner Unterordner und Dateien. Das Wiederherstellen aktiviert sie nicht erneut.

## Schritte

1. Öffnen Sie das Ordnermenü und wählen Sie **Löschen**.
2. Lesen Sie **ordner löschen?** und prüfen Sie den Stammordnernamen. Lesen Sie bei Mehrfachauswahl **Ausgewählte Elemente löschen?** und die Warnung zum gesamten Inhalt gewählter Ordner.
3. Wählen Sie einmal **Löschen**. Wiederholen Sie den API-Aufruf nicht außerhalb der Oberfläche: Ein zweites einfaches DELETE gegen einen schon gelöschten Stammordner beginnt die endgültige Löschung.
4. Warten Sie auf **Gelöscht** und öffnen Sie **Gelöscht** aus der Dateinavigation.
5. Suchen Sie den Stammordner anhand seines ursprünglichen Anzeigenamens. Unterelemente gehören zu diesem Stamm und erscheinen möglicherweise nicht einzeln in der flachen Ansicht Gelöscht.
6. Wählen Sie bei Bedarf vor Ende der Aufbewahrungsfrist **Wiederherstellen**. Lassen Sie den Baum andernfalls automatisch nach Tarif bereinigen oder wählen Sie gesondert **Endgültig löschen**, nachdem Sie den Inhalt als entbehrlich bestätigt haben.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="dosya-Ansicht Gelöscht mit gelöschtem Stammordner und den Aktionen Wiederherstellen und Endgültig löschen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Eintrag unter Gelöscht steht für den ganzen erfassten Baum. Endgültiges Löschen betrifft seine Dateien und Ordnerdatensätze. <a href="/screenshots/deleted-items-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Stammordner und zulässige Unterelemente fehlen in aktiven Ansichten und Synchronisierungsabbildern. Die Zuordnung zum übergeordneten Ordner, die Bytes und die Speicherbelegung bleiben für die Wiederherstellung erfasst. Vorhandene Freigabelinks gelten als widerrufen und geben gelöschte Inhalte nicht weiter frei.

## Fehlerbehebung

- **This folder is locked and cannot be deleted.** Heben Sie die direkte Ordnersperre auf oder ändern Sie sie vor dem nächsten Versuch.
- **This folder is inside a locked folder. Unlock the folder to delete it.** Entsperren Sie die übergeordneten Ordner mit demselben Konto.
- **This folder contains a locked file and cannot be deleted.** Suchen Sie diese Datei und klären Sie ihre Sperre. dosya lässt sie nicht unbemerkt zurück.
- **This folder contains items you don’t have permission to delete.** Ein Unterelement gehört einem anderen Mitglied und Ihrer Rolle fehlt `delete_any_file`. Bitten Sie ein berechtigtes Mitglied, den Baum zu löschen.
- **Der Stammordner fehlt unter Gelöscht.** Laden Sie den aktuellen Workspace neu und prüfen Sie den Erfolg der ersten Anfrage. Verborgene oder unzulässige Stammordner können bei Mehrfachauswahl übersprungen werden.
- **Der Speicher sinkt nicht.** Wiederherstellbarer Papierkorbinhalt belegt weiter Speicher. Erst die abgeschlossene endgültige Löschung gibt Bytes frei.

## Weitere Anleitungen

- [Gelöschte Elemente wiederherstellen](/files/restore-deleted)
- [Dateien endgültig löschen](/files/permanently-delete-files)

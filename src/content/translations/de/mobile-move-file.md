---
{
  "articleId": "hc-mobile-move-file",
  "locale": "de",
  "revision": 3,
  "title": "Datei auf dem Mobilgerät verschieben",
  "summary": "Verschieben Sie eine Cloud-Datei in einen sichtbaren Ordner desselben Workspaces. Prüfen Sie Ordnerbeschränkungen und Sperren, beheben Sie Namenskonflikte und kontrollieren Sie, dass sich nur die Metadaten geändert haben.",
  "category": "files",
  "articleSlug": "mobile-move-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/mobile/app/pick-destination.tsx, src/files/FileActionsSheet.tsx, mutations.ts, mutationHooks.ts und apps/api/src/pages/api/files/[id]/move.ts samt Tests der Zugriffsschranken geprüft. Veröffentlichung der überarbeiteten Anleitung steht aus.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "Datei mobil verschieben",
    "mobile Dateiaktionen",
    "Cloud-Datei verschieben",
    "Cloud-Speicher",
    "Dateisicherung"
  ],
  "sourceRevision": 6,
  "sourceHash": "f20737d1b506147608771fee977aec1bd3b829ed443a8eb264d079b0ab65befe"
}
---
Beim Verschieben wechselt eine gespeicherte Datei den Ordner innerhalb ihres aktuellen Workspaces. Dabei ändern sich Cloud-Metadaten. Dateidaten werden weder heruntergeladen noch verdoppelt. Die mobile Auswahl kann kein Objekt in einen anderen Workspace übertragen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" alt="Mobiles Verschieben: vom Aktionsfenster der Quelldatei über reine Ordnernavigation bis zu serverseitigen Zielprüfungen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Navigieren Sie im Ordnerbaum des aktuellen Workspaces, wählen Sie den angezeigten Ordner und lassen Sie Quelle und Ziel von der API prüfen. <a class="workflow-map-full" href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-move-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-move-file-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Dateien**, wählen Sie den richtigen Workspace und suchen Sie das zu verschiebende Objekt.
2. Öffnen Sie seine Aktionen und wählen Sie **Verschieben**. Die Aktion erscheint bei Rollen, deren geladene Berechtigungen `upload_files` enthalten. Die API prüft dies beim Absenden erneut.
3. Öffnen Sie unter **Verschieben nach…** die Ordner, um zum gewünschten Ziel zu gelangen. Die Auswahl zeigt nur Unterordner, nach Namen sortiert. **Keine Unterordner** heißt: Der angezeigte Ordner hat keine sichtbaren Unterordner. Sie können ihn trotzdem wählen.
4. Mit **Hierher verschieben** wählen Sie den angezeigten Ordner. Auf der obersten Ebene ist das der Stammordner des Workspaces.
5. Warten Sie auf **Verschoben**. Dann schließt sich die Auswahl und die Datei-Abfragen werden aktualisiert. Öffnen Sie das Ziel und prüfen Sie, ob die Datei im früheren Ordner fehlt.

Die Auswahl nutzt den aktiven Workspace und bietet kein Ziel in einem anderen Workspace an. Mitglieder mit Ordnerbeschränkung dürfen nur innerhalb ihres zugewiesenen Stammordners navigieren und verschieben. Beim Workspace-Stammordner erscheint **You cannot move a file outside the folder you're confined to**. Liegt die Quelldatei außerhalb des erlaubten Bereichs, erscheint **This file is outside the folder you're confined to**.

Weitere Fehlermeldungen zeigen den Grund der Ablehnung:

- **You don't have permission to move files**: Der Rolle fehlt `upload_files`.
- **This file is locked and cannot be moved**: Die Quelldatei ist gesperrt.
- **This file is inside a locked folder. Unlock the folder to move it.**: Ein übergeordneter Ordner ist gesperrt.
- **Target folder not found**: Das Ziel fehlt oder ist ausgeblendet.
- **Target folder is locked**: In das gesperrte Ziel kann nicht geschrieben werden.
- **File is already in this folder**: Die Datei liegt bereits in diesem Ordner.
- **A file with this name already exists in the target folder**: Es besteht ein Namenskonflikt. Mobil wird die Datei nicht automatisch umbenannt.

Eine aktive WordPress-Aufbewahrungssperre kann das Verschieben an Quelle oder Ziel ebenfalls verhindern. Die Meldung nennt das Ende des Sicherungsschutzes in UTC. Der Fehlerhinweis stammt vom Server. Die Auswahl bleibt offen und es wird keine teilweise Verschiebung gespeichert.

Bei Erfolg ändert die API den Ordnerverweis, macht Quell- und Ziellisten sowie Synchronisierungsabbilder ungültig und protokolliert `file_moved`. Datei-ID, gespeicherte Daten und Versionsverlauf bleiben erhalten. Der gemeinsame Cloud-Zustand ändert sich sofort. Es gibt keine eigene Rückgängig-Schaltfläche. Haben Sie das falsche Ziel gewählt, verschieben Sie die Datei manuell zurück.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="iPhone- und Android-Downloadkarten für die native Zielordnerauswahl von Cloud-Dateien." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie den aktuellen mobilen Client für die oben beschriebene reine Ordnerauswahl **Move to…**. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Nach dem Neuladen erscheint das vorhandene Cloud-Objekt einmal im Zielordner und nicht mehr in der Quellliste. Auf dem Gerät entsteht keine Kopie. Allein durch das Verschieben sollte der Speicherverbrauch des Workspaces nicht steigen.

Beheben Sie bei fortbestehenden Fehlern vor einem erneuten Versuch die genannten Probleme mit Rollenberechtigungen, Ordnerbeschränkungen, Sperren, Ziel oder Namen. Ein Wechsel in der Kopfzeile ändert die Dateiansicht, ermöglicht aber kein Verschieben zwischen Workspaces.

## Weitere Anleitungen

- [Gespeicherte Dateien mobil finden](/files/mobile-browse-files)
- [Mobile Zugriffsregeln verstehen](/account/mobile-permissions)

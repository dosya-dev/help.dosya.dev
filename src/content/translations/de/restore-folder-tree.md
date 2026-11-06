---
{
  "articleId": "hc-restore-folder-tree",
  "locale": "de",
  "revision": 1,
  "title": "Gelöschten Ordnerbaum wiederherstellen",
  "summary": "Stellen Sie einen gelöschten Ordnerbaum im ursprünglichen Ordner oder Workspace-Stamm wieder her. Prüfen Sie automatische Namenszusätze und alle Unterelemente.",
  "category": "files",
  "articleSlug": "restore-folder-tree",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/pages/files.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/lib/folder-trash.unit.test.ts und Ordner-Wiederherstellungstests geprüft. Produktionsverhalten bei dieser Dokumentationsänderung nicht getestet.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "Gelöschten Ordnerbaum wiederherstellen",
    "Papierkorb und Wiederherstellung",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "24f0bcdb938c26e57c9a319f8756ca3a1b0089756635d12839200b08e2b1b5f8"
}
---
Das Wiederherstellen eines gelöschten Stammordners bringt die Ordner und Dateien dieses Löschvorgangs zurück. dosya behält die verschachtelten Beziehungen bei und ermittelt dann den aktuellen Zielordner und Namen des Stammordners.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" alt="dosya-Ordnerwiederherstellung: gelöschten Stammordner wählen, Ziel und Namen klären und verschachtelten Baum zurückbringen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Der ursprüngliche Unterbaum wird als Ganzes wiederhergestellt. Bei Bedarf wird er im Workspace-Stamm wiederhergestellt oder erhält einen Namenszusatz. <a class="workflow-map-full" href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Öffnen Sie **Gelöscht** im Workspace des gelöschten Ordners. Der Papierkorb gilt pro Workspace.
- Für die Wiederherstellung gelten die Löschberechtigungen: Für eigene Ordner brauchen Sie `delete_own_files`, für fremde `delete_any_file`.
- Wählen Sie den gelöschten Stammordner, kein damit erfasstes Unterelement. Eine Unterordneranfrage meldet **This folder was deleted as part of another folder - restore that one instead**.
- Endgültiges Löschen lässt sich nicht rückgängig machen. Fehlt der Stamm nach abgeschlossenem endgültigem Löschen unter Gelöscht, kann dieser Vorgang ihn nicht wiederherstellen.

## Schritte

1. Suchen Sie unter **Gelöscht** den gelöschten Stammordner. Wählen Sie **Wiederherstellen** im Menü oder in der Auswahlleiste.
2. Warten Sie auf **Wiederhergestellt**. Die Webmeldung nennt den gewählten endgültigen Ordnernamen und weist darauf hin, falls der Ordner im Workspace-Stamm wiederhergestellt wurde.
3. Öffnen Sie den ursprünglichen übergeordneten Ordner. Ist er aktiv, finden Sie den wiederhergestellten Stamm dort.
4. Ist er gelöscht oder fehlt, suchen Sie im Workspace-Stamm.
5. War der ursprüngliche Name bereits von einem aktiven Nachbarordner belegt, suchen Sie nach `name (2)`, `name (3)` und weiteren freien Zusätzen.
6. Öffnen Sie den Stamm, prüfen Sie stichprobenartig Unterordner und Dateien und vergleichen Sie deren Anzahlen mit den erwarteten Werten.
7. Erstellen Sie noch benötigte Freigaben neu. Beim Löschen widerrufene Links bleiben nach der Wiederherstellung widerrufen.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="dosya-Ansicht Gelöscht mit Wiederherstellen am Stamm eines Ordnerbaums." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie den Stammeintrag dieses Löschvorgangs. Unterelemente lassen sich aus diesem Baum nicht unabhängig wiederherstellen. <a href="/screenshots/deleted-items-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ordner und alle durch diesen gelöschten Stammordner markierten Datensätze kehren durch eine Wiederherstellung in aktive Ansichten zurück. Die Speicherbelegung steigt nicht, weil die Bytes im Papierkorb weiterhin mitgezählt wurden. Der Ausblendungsstatus und die verschachtelte Zuordnung bleiben erhalten. Nur der Stamm kann einen neuen Zielordner oder konfliktfreien Namen erhalten.

## Fehlerbehebung

- **You don’t have permission to restore this folder.** Nutzen Sie ein Konto, dessen Rolle die nötige Löschberechtigung für eigene oder fremde Elemente hat.
- **Der Ordner liegt im Stamm.** Sein ursprünglicher Zielordner ist nicht aktiv. Die Webmeldung nennt den Workspace-Stamm. Stellen Sie den ursprünglichen Ordner wieder her oder erstellen Sie ihn neu und verschieben Sie dann den Ordner.
- **Der Name ist anders.** Ein Nachbarordner belegte ihn. dosya sucht den ersten freien Zahlenzusatz bis `(99)`, danach bei Bedarf einen Zeitstempelzusatz.
- **Eine WordPress-Sicherungssperre verweigert das Ziel.** Der ursprüngliche aktive Zielordner liegt unter einer Aufbewahrungssperre. Klären Sie den Sicherungszustand vor einem neuen Wiederherstellungsversuch.
- **Erwartete Inhalte fehlen.** Zurück kommen genau die von diesem Stamm erfassten Dateien und Ordner. Früher separat gelöschte Elemente haben eigene Einträge unter Gelöscht und müssen separat wiederhergestellt werden.
- **Der zweite Versuch meldet keinen Papierkorbordner.** Die erste Anfrage hat den Stamm bereits aktiviert. Laden Sie Dateien neu, statt erneut abzusenden.

## Weitere Anleitungen

- [Gelöschte Elemente wiederherstellen](/files/restore-deleted)
- [Dateien endgültig löschen](/files/permanently-delete-files)

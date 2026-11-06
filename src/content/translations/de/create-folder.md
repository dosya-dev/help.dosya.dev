---
{
  "articleId": "hc-create-folder",
  "locale": "de",
  "revision": 1,
  "title": "Ordner im richtigen Workspace erstellen",
  "summary": "Erstellen Sie einen Ordner oder verschachtelten Pfad im richtigen dosya-Workspace. Beachten Sie Namensgrenzen, Sperren, Ausblendungen und Ordnerbeschränkungen.",
  "category": "files",
  "articleSlug": "create-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/pages/files.tsx, apps/mobile/src/files/mutations.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/folders/index.ts und packages/shared/src/validation/policy.ts geprüft. Das Produktivverhalten wurde bei dieser Dokumentationsänderung nicht getestet. Begrenzte Quellprüfung am 2026-10-23: handleCreateFolder in apps/web/src/pages/files.tsx bestätigt: Bei Erfolg wird die aktuelle Liste aktualisiert; ein automatischer Wechsel zum letzten Ordner erfolgt nicht. Auch bei verschachtelten Pfaden nutzt die Gruppenaufnahme die zurückgegebene ID des letzten Ordners. Verschachtelte Erstellung in apps/api/src/pages/api/folders/index.ts bestätigt. Das Datum der ursprünglichen Gesamtprüfung bleibt bestehen. Keine produktive Aktion.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "Ordner erstellen",
    "Ordnerverwaltung",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "a53654e2124088e061e5ce60de52fbdab9087e2511b34ee4391278ecdbe667f8"
}
---
**Neuen Ordner erstellen** erstellt mit einer Anfrage einen Ordner oder mehrere verschachtelte Ebenen. Aktiver Workspace und aktueller Ordner bestimmen, wo der erste fehlende Pfadabschnitt eingefügt wird.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/create-folder-workflow-map-2026-10-14.webp" alt="dosya-Dialog Create new folder mit verschachteltem Pfad Projects Q2 Designs unter der aktuellen Pfadnavigation." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Erstellungsfeld behandelt durch Schrägstriche getrennten Text als Pfad. Es fügt nur noch nicht vorhandene Abschnitte ein. <a class="workflow-map-full" href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/create-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/create-folder-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Wählen Sie den gewünschten Workspace und öffnen Sie den übergeordneten Ordner. Erstellt ein ordnerbeschränktes Mitglied im Stamm, wird es zum zugewiesenen Ausgangsordner umgeleitet.
- Ihre Rolle braucht `create_folders`. Sonst ist **Neuer Ordner** in Web und App ausgeblendet oder die API meldet **You don’t have permission to create folders**.
- Der ganze eingegebene Pfad darf höchstens 500 Zeichen haben. Jeder beibehaltene Abschnitt darf höchstens 100 Zeichen haben. `.`, `..` und Steuerzeichen sind unzulässig. Leere Abschnitte zwischen Trennzeichen werden ignoriert.
- `/` und `\` trennen Ebenen. So erstellt `Projects/Q2/Designs` bis zu drei verschachtelte Ordner.

## Schritte

1. Öffnen Sie **Dateien**. Prüfen Sie die Workspace-Auswahl und die Pfadnavigation. Wählen Sie **Neuer Ordner**.
2. Geben Sie unter **Neuen Ordner erstellen** einen Namen oder verschachtelten Pfad ein. Im Web steht als Platzhalter **z. B. Markenmaterial oder Projects/Q2/Designs**.
3. Wählen Sie **Erstellen** oder drücken Sie Enter. dosya folgt dem Pfad ab dem aktuellen übergeordneten Ordner. Vorhandene aktive Abschnitte werden genutzt, fehlende erstellt.
4. Warten Sie auf **Ordner erstellt**. In einer Gruppe beginnt die Erstellung im Workspace-Stamm. Gelingt die gesonderte Folgeanfrage, wird der zurückgegebene letzte Ordner der Gruppe hinzugefügt. Bei verschachtelten Pfaden kann er mehrere Ebenen unter dem Stamm liegen.
5. Öffnen Sie diesen Ordner und prüfen Sie seine Pfadnavigation. Prüfen Sie bei verschachtelten Pfaden auch jede Zwischenebene einmal.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="dosya-Ordnerhierarchie zur Prüfung von übergeordnetem Ordner und verschachtelten Ebenen nach der Erstellung." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Pfadnavigation und Baum zeigen, wo der erste Pfadabschnitt begann und welcher letzte Ordner zurückgegeben wurde. <a href="/screenshots/move-file-picker-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der letzte Ordner liegt unter dem gewünschten übergeordneten Ordner. Öffnen Sie ihn über die Hierarchie. Vorhandene Abschnitte und Inhalte bleiben unverändert. Neue übergeordnete Abschnitte enthalten die gewünschten Unterordner. Der neue letzte Ordner hat noch keine Dateien. Eine erneute Anfrage für denselben ganzen Pfad kann mit `created_count: 0` gelingen. Sie liefert den vorhandenen letzten Ordner statt eines Duplikats.

## Fehlerbehebung

- **„Der Pfad ist zu lang (max. 500 Zeichen).“** Kürzen Sie den ganzen Pfad samt Trennzeichen.
- **„Der Ordnername „…“ ist zu lang (max. 100 Zeichen).“ oder „Der Ordnername „…“ enthält ungültige Zeichen.“** Korrigieren Sie den genannten Abschnitt und senden Sie die Anfrage erneut.
- **„Parent folder not found.“** Der angezeigte übergeordnete Ordner wurde gelöscht oder ist nicht mehr verfügbar. Kehren Sie zu einem aktiven Pfadabschnitt zurück und öffnen Sie den Dialog erneut.
- **Eine Sperrabfrage oder Ablehnung `folder_locked` erscheint.** Entsperren Sie die übergeordneten Ordner. Ohne gültigen Entsperrstatus lässt sich in einem vollständig gesperrten Ordner nichts erstellen.
- **Der Ordner existiert, fehlt aber in der Gruppe.** Die Erstellung gelang, auch wenn die getrennte Gruppenaufnahme scheiterte. Folgen Sie dem erstellten Pfad vom Workspace-Stamm bis zum zurückgegebenen letzten Ordner. Fügen Sie ihn der Gruppe erneut hinzu.

## Weitere Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Dateien verschieben und umbenennen](/files/move-and-rename)

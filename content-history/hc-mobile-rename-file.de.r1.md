---
{
  "articleId": "hc-mobile-rename-file",
  "locale": "de",
  "revision": 1,
  "title": "Datei auf dem Mobilgerät umbenennen",
  "summary": "Benennen Sie eine Cloud-Datei nach den mobilen Namensregeln um. Beachten Sie Rollen und Sperren und prüfen Sie, dass Inhalt, Dateiidentität und Ordner erhalten bleiben.",
  "category": "files",
  "articleSlug": "mobile-rename-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/mobile/src/files/FileActionsSheet.tsx, mutations.ts, mutationHooks.ts, packages/shared/src/validation/policy.ts und apps/api/src/pages/api/files/[id]/rename.ts samt Routentests geprüft. Fassung 6 wurde noch nicht produktiv veröffentlicht.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "Datei mobil umbenennen",
    "mobile Dateiaktionen",
    "Cloud-Datei umbenennen",
    "Cloud-Speicher",
    "Dateisicherung"
  ],
  "sourceRevision": 6,
  "sourceHash": "9aaef4f4b7f40712746b2094cc548eb81ce4f1e606b654ad415792b9a6012d9e"
}
---
Beim Umbenennen ändert sich der gespeicherte Name einer Cloud-Datei im aktuellen Ordner. Identität und Inhalt bleiben gleich. Ein separates Original in der Fotomediathek des Telefons wird nicht umbenannt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" alt="Mobil umbenennen: Dateiaktionen, Namensprüfung, serverseitige Berechtigungsprüfung und Bestätigung im neu geladenen Ordner." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie das Aktionsfenster der Cloud-Datei, geben Sie einen gültigen, eindeutigen Namen ein und prüfen Sie dieselbe Datei nach dem Neuladen. <a class="workflow-map-full" href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie unter **Dateien** den Workspace und öffnen Sie den Ordner der Datei. Mitglieder mit Ordnerbeschränkung dürfen nur innerhalb ihres zugewiesenen Teilbaums handeln.
2. Wählen Sie im Dateimenü **Umbenennen**. Die mobile Liste blendet die Aktion aus, wenn einer geladenen Rolle ausdrücklich `rename_files` fehlt. Bei fehlenden oder veralteten Berechtigungsdaten entscheidet weiterhin der Server.
3. Ersetzen Sie unter **Datei umbenennen** den vorbelegten Namen und wählen Sie **Umbenennen**. Behalten Sie die Endung, damit das Format weiterhin gleich erkannt wird.
4. Der Name muss nach dem Entfernen führender und nachfolgender Leerzeichen 1 bis 255 Zeichen haben. `/`, `\`, Steuerzeichen sowie `.` oder `..` allein werden abgelehnt. Anführungszeichen, Apostrophe, spitze Klammern und Leerzeichen sind erlaubt.
5. Warten Sie auf **Umbenannt**. Laden Sie den Ordner neu oder suchen Sie nach dem neuen Namen. Öffnen Sie den Treffer, um seinen Inhalt zu prüfen.

Die lokale Prüfung verwendet diese genauen Meldungen:

- **Name fehlt.** bei leerer Eingabe oder nur Leerzeichen.
- **Der Name ist zu lang (max. 255).** oberhalb der Namensgrenze.
- **Der Name enthält ungültige Zeichen.** bei Pfadtrennern, Steuerzeichen, `.` oder `..`.

Die API kann die Anfrage mit **You don't have permission to rename files**, **This file is locked and cannot be renamed** oder **A file with this name already exists in this folder** ablehnen. Bei einem ausgeblendeten oder nicht verfügbaren Objekt erscheint **File not found**. Liegt ein Objekt außerhalb des zugewiesenen Stammordners, erscheint **This file is outside the folder you're confined to**. Für Dateien in einer WordPress-Sicherung mit Aufbewahrungssperre erscheint die Sperrmeldung mit der Freigabezeit.

Mobil erscheinen Anfragefehler als kurzer Hinweis. Der alte Name bleibt bestehen. Die App hält Berechtigungen 60 Sekunden im Cache. Bei kürzlich geänderten Rollen kann sie die Aktion daher kurzzeitig falsch ein- oder ausblenden. Die API verlässt sich nicht auf diesen Cache.

Erfolgreiches Umbenennen ändert die Metadaten und den Änderungszustand des Ordners, macht Pfad- und Listen-Caches ungültig und protokolliert `file_renamed` mit altem und neuem Namen. Es entsteht weder eine zweite Datei noch eine neue hochgeladene Version. Die gemeinsamen Cloud-Metadaten ändern sich. Andere Clients sehen den Namen nach dem Neuladen.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Mobile dosya-Installationskarten für den Zugriff auf das Dateimenü zum Umbenennen von Cloud-Objekten." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Der Umbenennungsdialog gehört zur nativen Dateiansicht unterstützter iPhone- und Android-Builds. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Im neu geladenen Ordner steht dieselbe Datei mit dem gewählten Namen. Die Dateidaten bleiben lesbar, der Ordner unverändert. Unter dem früheren Namen ist die Datei dort nicht mehr zu finden.

Wählen Sie bei Namenskonflikten einen anderen Namen oder benennen Sie zuerst die bestehende gleichnamige Datei um. Bei einer Ablehnung wegen Rollen, Ordnerbeschränkung, Sichtbarkeit oder Sperren muss ein befugter Workspace-Admin die betreffende Einschränkung ändern. Wiederholtes Absenden umgeht sie nicht.

## Weitere Anleitungen

- [Cloud-Objekt auf dem Telefon finden](/files/mobile-browse-files)
- [App- und Rollenberechtigungen prüfen](/account/mobile-permissions)

---
{
  "articleId": "hc-batch-delete-files",
  "locale": "de",
  "revision": 2,
  "title": "Mehrere Elemente gemeinsam löschen",
  "summary": "Löschen Sie Dosya-Dateien und -Ordner sicher. Beachten Sie Abschnittsgrenzen, Sperren und Teilergebnisse. Prüfen Sie danach jedes Element unter Gelöscht.",
  "category": "files",
  "articleSlug": "batch-delete-files",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Lokal am 2026-11-10 anhand von apps/web/src/pages/files.tsx (runBulkDelete), apps/web/src/lib/folder-trash.ts, apps/web/src/lib/folder-purge.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/pages/api/folders/[id].ts, apps/api/src/lib/backup-lock.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts samt Unit-Tests und apps/desktop/src/renderer/pages/FileBrowserPage.tsx geprüft. Die tägliche Papierkorbbereinigung richtet sich nach dem geltenden Tarif des Workspace-Inhabers: 7 Tage Aufbewahrung bei Free, 30 bei allen anderen. Das Verhalten in der Produktivumgebung wurde bei dieser Überarbeitung nicht getestet.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "Mehrere Dateien löschen",
    "Sammelaktionen für Dateien",
    "Dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 8,
  "sourceHash": "5b9d42d8872502b99579448d7213dc34ae308c1594c2cfbb57554f1cc6707ae3"
}
---
Normales Sammellöschen ist rückgängig machbar: Gewählte Dateien und ganze Ordnerunterbäume gelangen nach **Gelöscht**. Ihre Bytes belegen bis zum späteren endgültigen Löschen weiter Workspace-Speicher.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" alt="Dosya-Sammellöschen mit Auswahlzahlen, Bestätigung, Fortschrittsabschnitten und Prüfung unter Deleted." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Beim normalen Löschen bestätigen Sie die sichtbare Auswahl. Die Verarbeitung erfolgt in begrenzten Abschnitten; wiederherstellbare Papierkorb-Stammelemente bleiben zur Prüfung erhalten. <a class="workflow-map-full" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- `delete_any_file` erlaubt Löschen unabhängig vom Ersteller. `delete_own_files` gilt nur für eigene Elemente der angemeldeten Person und Unterbäume, deren Inhalt dieselbe Zuordnungsprüfung besteht.
- Ist eine gewählte Datei gesperrt oder liegt eine aktive Datei in einem gesperrten übergeordneten Ordner, wird ihre ganze Gruppe von bis zu 20 Dateien abgelehnt. Auch die übrigen Dateien dieser Gruppe bleiben dann aktiv. Ausgeblendete Zeilen werden ausgelassen.
- Für aktive WordPress-Aufbewahrungssperren gibt es eine eigene Vorprüfung. Berührt eine Dateigruppe oder ein Ordner den geschützten Baum, lautet die Antwort HTTP 423 mit `error: backup_locked`, und die Gruppe oder der Ordner wird vollständig abgelehnt. Die Desktop-App sendet gewählte Dateien und Ordner in einer einzigen Anfrage. Dort genügt ein geschütztes Element, damit die ganze gemischte Anfrage abgelehnt wird, bevor Dateien oder Ordner geändert werden. Ist diese Prüfung bestanden, überspringt eine solche Anfrage jeden Ordner, der an der Eigentumsprüfung, an einer eigenen oder übergeordneten Sperre oder an der Berechtigung für seinen Teilbaum scheitert. Geeignete Ordner werden weiter verarbeitet.
- Ordnerauswahl erfasst alle aktiven Unterordner und Dateien im autorisierten Bestandsabbild. Die Bestätigung nennt gewählte Stammelemente, nicht jeden Nachfahren.
- Die API erlaubt höchstens 500 Datei-IDs je Anfrage. Die Web-App sendet gewählte Dateien nacheinander in Gruppen von 20 Datei-IDs und verschiebt danach jeden gewählten Ordner einzeln in begrenzten Durchläufen. So geht der Fortschritt auch bei einer großen Auswahl weiter.

## Schritte

1. Wählen Sie unter **Dateien** die Zeilen. Bei Live-Photo-Standbildern ergänzt die Löschanfrage automatisch das Partnervideo. Die Bestätigung nennt die Zahl zusätzlicher Videos.
2. Wählen Sie **Löschen** in der Auswahlleiste.
3. Prüfen Sie **Ausgewählte Elemente löschen?** samt getrennten Datei-/Ordnerzahlen. Bei Ordnern gilt auch der Hinweis, dass ihr gesamter Inhalt gelöscht wird.
4. Drücken Sie **Löschen**. Normales Löschen lässt sich nach dem Start nicht abbrechen. Warten Sie, bis jede Dateigruppe und jeder Ordner abgeschlossen ist.
5. Bei vollem Erfolg erscheint **Gelöscht**, sonst **Einige Elemente ließen sich nicht löschen.** mit der Zahl gelöschter und nicht gelöschter Elemente. Diese Meldung nennt nur Zahlen, nicht den Grund für ein einzelnes Element.
6. Prüfen Sie unter **Gelöscht** alle gewünschten Datei- oder Ordnerstammelemente. Untergeordnete Inhalte bleiben dem Papierkorb-Stammelement zugeordnet und werden mit ihm wiederhergestellt, statt als eigenständige Stammelemente zu erscheinen.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Dosya-Dateiliste mit Zeilenkontrollfeldern und Sammelaktionen vor wiederherstellbarem Löschen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vergleichen Sie die Auswahl nach der Aktion mit Deleted, besonders wenn Ihre Rolle nur eigene Uploads löschen darf. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Erfolgreich gelöschte Elemente verschwinden aus der aktiven Liste und bleiben gemäß dem wirksamen Tarif des Inhabers wiederherstellbar: 7 Tage bei Free, 30 bei anderen Tarifen. Danach löscht eine tägliche Bereinigung geeignete Daten endgültig; Rückstände können die Bereinigung einzelner Elemente verzögern. Bis dahin belegen die Bytes weiter Workspace-Speicher. Datei- und Ordnerfreigabelinks werden beim Verschieben in den Papierkorb widerrufen. **Endgültig löschen** ist früher möglich. Diese separate Aktion entfernt Bytes und lässt sich nicht rückgängig machen.

## Fehlerbehebung

- **Einige Dateien blieben nach einem Teilfehler aktiv.** Eine sichtbare Datei mit `view_only` oder `full_lock` oder eine Datei in einem gesperrten Ordner führt zur Ablehnung aller Dateien ihrer Gruppe von bis zu 20. Wählen Sie die gesperrte Datei ab, lassen Sie den Inhaber die Sperre ändern oder entsperren Sie den übergeordneten Ordner. Wählen Sie danach die übrigen Zeilen erneut. API-Clients erhalten den Grund direkt: „This file is locked and cannot be deleted“ oder „This file is inside a locked folder. Unlock the folder to delete it.“
- **HTTP 423 mit `error: backup_locked`.** Mindestens eine angefragte Datei oder ein Ordner berührt eine aktive geschützte WordPress-Sicherung. Nichts aus dieser Gruppe oder Anfrage wurde gelöscht. Warten Sie bis zur zurückgegebenen Zeit `locked_until`, bevor Sie diese Elemente erneut wählen.
- **Ein Ordner blieb aktiv.** Die Web-App zählt den Ordner als nicht gelöscht, wenn der Rolle die Berechtigung für ein nötiges untergeordnetes Element fehlt, der Baum gesperrt oder der Ordner ausgeblendet ist. Löschen Sie den Ordner einzeln, um den genauen Ablehnungsgrund zu sehen. Eine Anfrage mit Ordnern in `folder_ids`, wie sie die Desktop-App sendet, wird so weit wie möglich ausgeführt: Sie überspringt einen solchen Stammordner, die anderen werden weiter verarbeitet.
- **Ein Teil eines großen Ordners ist noch aktiv.** Die Fehlermeldung nennt die Zahl der bereits entfernten Dateien. Diese Dateien liegen unter **Gelöscht**. Löschen Sie den Ordner erneut, um mit dem Rest fortzufahren.
- **Die Erfolgszahl wirkt höher als die Einträge unter Gelöscht.** Das Web zählt eine erfolgreiche Dateianfrage mit der vollen Größe ihrer Gruppe. Der Endpunkt kann ausgeblendete, fehlende, bereits gelöschte oder unberechtigte Zeilen auslassen. Prüfen Sie die tatsächlichen Papierkorb-Stammelemente. Wiederholen Sie die Aktion nur für sichtbare verbleibende Elemente.
- **Sie brauchen sofort Speicher.** Wählen Sie unter **Gelöscht** geprüfte Papierkorbinhalte und **Endgültig löschen**. Diese separate Aktion ist endgültig. Große Ordner können mehrere begrenzte Bereinigungsdurchläufe erfordern.

## Weitere Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Dateien verschieben und umbenennen](/files/move-and-rename)


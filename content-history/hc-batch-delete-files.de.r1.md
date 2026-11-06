---
{
  "articleId": "hc-batch-delete-files",
  "locale": "de",
  "revision": 1,
  "title": "Mehrere Elemente gemeinsam löschen",
  "summary": "Löschen Sie Dosya-Dateien und -Ordner sicher. Beachten Sie Abschnittsgrenzen, Sperren und Teilergebnisse. Prüfen Sie danach jedes Element unter Gelöscht.",
  "category": "files",
  "articleSlug": "batch-delete-files",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/pages/files.tsx, apps/web/src/lib/bulk-run.ts, apps/api/src/pages/api/files/batch-delete.ts, apps/api/src/lib/backup-lock.ts, apps/api/src/lib/folder-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.ts samt Unit-Tests und apps/desktop/src/renderer/pages/FileBrowserPage.tsx geprüft. Die tägliche Papierkorbbereinigung nutzt den wirksamen Tarif des Workspace-Inhabers: 7 Tage bei Free, 30 bei anderen. Produktivverhalten wurde bei dieser Dokumentationsüberarbeitung nicht getestet.",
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
  "sourceRevision": 7,
  "sourceHash": "a67bef9bf12ae5a6747839871162828a7f4dfce54678f2b713944228d39c1443"
}
---
Normales Sammellöschen ist rückgängig machbar: Gewählte Dateien und ganze Ordnerunterbäume gelangen nach **Gelöscht**. Ihre Bytes belegen bis zum späteren endgültigen Löschen weiter Workspace-Speicher.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" alt="Dosya-Sammellöschen mit Auswahlzahlen, Bestätigung, Fortschrittsabschnitten und Prüfung unter Deleted." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Beim normalen Löschen bestätigen Sie die sichtbare Auswahl. Die Verarbeitung erfolgt in begrenzten Abschnitten; wiederherstellbare Papierkorb-Stammelemente bleiben zur Prüfung erhalten. <a class="workflow-map-full" href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-delete-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-delete-files-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- `delete_any_file` erlaubt Löschen unabhängig vom Ersteller. `delete_own_files` gilt nur für eigene Elemente der angemeldeten Person und Unterbäume, deren Inhalt dieselbe Zuordnungsprüfung besteht.
- Bei einer gewählten gesperrten Datei oder einer aktiven Datei in gesperrten übergeordneten Ordnern wird der ganze API-Abschnitt abgelehnt. Ausgeblendete Zeilen werden ausgelassen.
- Eine aktive WordPress-Aufbewahrungssperre ist eine eigene Vorprüfung. Berührt eine gewählte Datei oder ein Ordner den geschützten Baum, wird die ganze gemischte Anfrage vor jedem Schreiben mit HTTP 423 und `error: backup_locked` abgelehnt. Danach werden Ordner bei fehlender eigener Zuordnung, eigener/übergeordneter Sperre oder fehlender Unterbaumberechtigung übersprungen. Geeignete Ordner laufen weiter.
- Ordnerauswahl erfasst alle aktiven Unterordner und Dateien im autorisierten Bestandsabbild. Die Bestätigung nennt gewählte Stammelemente, nicht jeden Nachfahren.
- Die API erlaubt höchstens 500 Datei-IDs je Anfrage. Das Web teilt die Gesamtauswahl in aufeinanderfolgende Abschnitte mit insgesamt 20 Datei- und Ordner-IDs.

## Schritte

1. Wählen Sie unter **Dateien** die Zeilen. Bei Live-Photo-Standbildern ergänzt die Löschanfrage automatisch das Partnervideo. Die Bestätigung nennt die Zahl zusätzlicher Videos.
2. Wählen Sie **Löschen** in der Auswahlleiste.
3. Prüfen Sie **Ausgewählte Elemente löschen?** samt getrennten Datei-/Ordnerzahlen. Bei Ordnern gilt auch der Hinweis, dass ihr gesamter Inhalt gelöscht wird.
4. Drücken Sie **Löschen**. Normales Löschen lässt sich nach dem Start nicht abbrechen. Warten Sie auf alle Abschnitte.
5. Bei vollem Erfolg erscheint **Gelöscht**, sonst **Einige Elemente ließen sich nicht löschen.** mit abschnittsweise gezählten Löschungen und Fehlern.
6. Prüfen Sie unter **Gelöscht** alle gewünschten Datei- oder Ordnerstammelemente. Untergeordnete Inhalte bleiben dem Papierkorb-Stammelement zugeordnet und werden mit ihm wiederhergestellt, statt als eigenständige Stammelemente zu erscheinen.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Dosya-Dateiliste mit Zeilenkontrollfeldern und Sammelaktionen vor wiederherstellbarem Löschen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Vergleichen Sie die Auswahl nach der Aktion mit Deleted, besonders wenn Ihre Rolle nur eigene Uploads löschen darf. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Erfolgreich gelöschte Elemente verschwinden aus der aktiven Liste und bleiben gemäß dem wirksamen Tarif des Inhabers wiederherstellbar: 7 Tage bei Free, 30 bei anderen Tarifen. Danach löscht eine tägliche Bereinigung geeignete Daten endgültig; Rückstände können die Bereinigung einzelner Elemente verzögern. Bis dahin belegen die Bytes weiter Workspace-Speicher. Datei- und Ordnerfreigabelinks werden beim Verschieben in den Papierkorb widerrufen. **Endgültig löschen** ist früher möglich. Diese separate Aktion entfernt Bytes und lässt sich nicht rückgängig machen.

## Fehlerbehebung

- **„This file is locked and cannot be deleted.“** Eine sichtbare Datei des Abschnitts hat `view_only` oder `full_lock`. Wählen Sie sie ab oder lassen Sie den Inhaber die Sperre ändern.
- **„This file is inside a locked folder. Unlock the folder to delete it.“** Entsperren Sie die übergeordneten Ordner und wählen Sie die übrigen Zeilen erneut.
- **HTTP 423 mit `error: backup_locked`.** Mindestens eine angefragte Datei oder ein Ordner berührt eine aktive geschützte WordPress-Sicherung. Nichts der gemischten Anfrage wurde gelöscht. Warten Sie vor einer neuen Auswahl bis zur zurückgegebenen Zeit `locked_until`.
- **Ein Ordner blieb trotz abgeschlossener Anfrage aktiv.** Sammellöschen überspringt Ordnerstämme bei fehlender Berechtigung für nötige Nachfahren, gesperrtem Baum oder Ausblendung. Löschen Sie den Ordner einzeln für den genauen Ablehnungsgrund.
- **Die Erfolgszahl übersteigt Deleted.** Das Web zählt eine erfolgreiche 20-Elemente-Anfrage als Abschnittsgröße. Der Endpunkt kann ausgeblendete, fehlende, bereits gelöschte oder unberechtigte Zeilen auslassen. Prüfen Sie die tatsächlichen Papierkorb-Stammelemente. Wiederholen Sie die Aktion nur für sichtbare verbleibende Elemente.
- **Sie brauchen sofort Speicher.** Wählen Sie unter **Gelöscht** geprüfte Papierkorbinhalte und **Endgültig löschen**. Diese separate Aktion ist endgültig. Große Ordner können mehrere begrenzte Bereinigungsdurchläufe erfordern.

## Weitere Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Dateien verschieben und umbenennen](/files/move-and-rename)


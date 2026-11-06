---
{
  "articleId": "hc-batch-move-files",
  "locale": "de",
  "revision": 1,
  "title": "Mehrere Dateien gemeinsam verschieben",
  "summary": "Verschieben Sie eine gemischte Auswahl aus Dateien und Ordnern in Dosya. Beachten Sie Teilergebnisse und Live-Photo-Paare und beheben Sie Berechtigungs- oder Zielkonflikte.",
  "category": "files",
  "articleSlug": "batch-move-files",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/pages/files.tsx, apps/web/src/lib/bulk-run.ts, apps/desktop/src/renderer/pages/FileBrowserPage.tsx, apps/api/src/pages/api/files/[id]/move.ts und apps/api/src/pages/api/folders/[id]/move.ts geprüft. Produktivverhalten wurde bei dieser Dokumentationsüberarbeitung nicht getestet.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "Mehrere Dateien verschieben",
    "Sammelaktionen für Dateien",
    "Dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "de32d9ef2c222d99500b7b60d9c1a54c05261c46a87afa24413b19adbbede757"
}
---
Verschieben ändert für jedes Element den übergeordneten Ordner innerhalb eines Workspaces. Dosya kopiert keine Dateidaten. Die Elemente gemischter Auswahlen werden einzeln verarbeitet; die Ablehnung einer Aktion macht bereits erfolgte Verschiebungen nicht rückgängig.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" alt="Mehrere Elemente in Dosya verschieben: gemischte Auswahl, Zielauswahl und Zahl verschobener und übersprungener Elemente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bei einer gemischten Auswahl wird jede Zeile einzeln verschoben. Nach Abschluss aller Anfragen erscheint, wie viele Elemente verschoben oder übersprungen wurden. <a class="workflow-map-full" href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Öffnen Sie **Dateien** im gewünschten Workspace. Die Zielauswahl bleibt darin; dieser Vorgang verschiebt nicht zwischen Workspaces.
- Für Dateien ist `upload_files` erforderlich, für Ordner `rename_folders`. **Verschieben** erscheint bei mindestens einer der Rollenberechtigungen. Eine gemischte Auswahl kann daher Zeilen enthalten, die Sie mit Ihrer Rolle nicht verschieben dürfen.
- Entsperren Sie bei Bedarf Datei, Elternordner und Ziel. In, aus oder innerhalb gesperrter WordPress-Sicherungen lässt sich nichts verschieben.
- Prüfen Sie gleichnamige Ziele. Verschieben führt weder zusammen noch überschreibt es.

## Schritte

1. Markieren Sie Dateien und Ordner. Nutzen Sie **Alle auswählen** erst nach der Prüfung von Ordner, Filtern und Seite.
2. Lesen Sie die Auswahlzahl in der Sammelleiste und wählen Sie **Verschieben**.
3. Öffnen Sie unter **In Ordner verschieben** das Ziel oder belassen Sie den Workspace-Stamm. Ein einzeln verschobener Ordner wird in der Zielauswahl nicht angezeigt; seine Nachfahren lassen sich aber weiter öffnen. Der Server lehnt eine Kreisbildung ab.
4. Wählen Sie **Verschieben**. Das Web hält bis zu sechs Einzelanfragen zugleich offen. Ein gewähltes Live-Photo-Standbild nimmt sein Partnervideo mit, ohne es zur angezeigten Auswahlzahl zu addieren.
5. Lesen Sie die Abschlussmeldung: **Verschoben** bei Erfolg aller gewählten Zeilen, sonst **Verschieben abgeschlossen** mit „Verschoben: N. Übersprungen: M (z. B. beim Verschieben eines Ordners in sich selbst).“. Die Zahlen lassen die zusätzliche Videoanfrage aus. **Verschoben** kann daher trotz gescheiterter Partnervideoaktion erscheinen.
6. Prüfen Sie Ausgang und Ziel. Jedes erwartete Element muss einmal vorhanden sein, jedes gewählte Live-Photo-Standbild mit Video zusammen angekommen und jede übersprungene Zeile im Ausgang geblieben sein.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Dosya-Dateiübersicht zum Vergleich von Ausgangsordner und gewähltem Ziel einer Sammelverschiebung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie den endgültigen Speicherort in der erneuerten Dateiliste. Bereits erfolgte Verschiebungen werden bei übersprungenen anderen Elementen nicht rückgängig gemacht. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Erfolgreich verschobene Dateien behalten ID, Bytes, Versionen und Speicherbelegung; nur ihre Ordnerreferenz ändert sich. Ordner nehmen den ganzen Unterbaum zum neuen Elternordner mit. Links adressieren dieselben IDs. Synchronisierungs- oder WebDAV-Listen werden für alte und neue Ordnerpositionen aktualisiert.

## Fehlerbehebung

- **„File is already in this folder“ oder „Folder is already here.“** Wählen Sie ein anderes Ziel. Das Element bleibt an seiner bisherigen Stelle.
- **Ein gleicher Name blockiert.** Dateien melden **A file with this name already exists in the target folder**, Ordner **A folder with this name already exists in the target folder**. Benennen Sie vor der Wiederholung ein Element um.
- **Ein Ordner wird übersprungen.** Wählen Sie weder ihn selbst noch seine Nachfahren. Kreisfehler lauten **Cannot move a folder into itself** und **Cannot move a folder into its own subfolder**.
- **Nur ein Teil wurde verschoben.** Berechtigungen, Ordnerbeschränkung, Ausblendung, Sperren und Zielkonflikte gelten je Element. Beheben Sie die Ursachen und verschieben Sie nur die im Ausgangsordner verbliebenen Zeilen erneut.
- **Ein Live Photo liegt trotz „Verschoben“ in zwei Ordnern.** Das Web ignoriert die ergänzte Videoanfrage im Ergebnis. Suchen Sie beide Dateien, verschieben Sie die übrige Hälfte zum Ziel und prüfen Sie dort das Paar.
- **Desktop meldet Erfolg nach einzelnen Fehlermeldungen.** Die Desktop-App fängt Einzelaktionsfehler ab und fährt fort. Maßgeblich sind aktualisierte Ausgangs- und Ziellisten.

## Weitere Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Dateien verschieben und umbenennen](/files/move-and-rename)


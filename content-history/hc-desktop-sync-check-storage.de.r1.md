---
{
  "articleId": "hc-desktop-sync-check-storage",
  "locale": "de",
  "revision": 1,
  "title": "Speicher vor der Desktop-Synchronisierung prüfen",
  "summary": "Prüfen Sie vor einer speicherintensiven Synchronisierung Cloud-Kapazität, Warnungen zur Eintragszahl großer Ordner und den Download-Schutz der Desktop-App.",
  "category": "desktop",
  "articleSlug": "desktop-sync-check-storage",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/desktop/src/renderer/pages/DashboardPage.tsx, apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/main/sync/folder-estimate.ts, apps/desktop/src/renderer/pages/SyncPage.tsx und apps/desktop/src/main/sync/index.ts geprüft. Kontingente und Datenträgergrenzen im Produktivbetrieb wurden nicht getestet.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "Speicher für Desktop-Synchronisierung prüfen",
    "Desktop-Synchronisierung vorbereiten",
    "dosya-Hilfe",
    "Cloud-Speicher der Desktop-App"
  ],
  "sourceRevision": 5,
  "sourceHash": "6302dacabf2f6e8889eee72f7bb4e0b464bbcd1b3e33327c11c8b67f3bc10671"
}
---
dosya zeigt Cloud-Belegung und Eintragszahl großer Ordner, erstellt aber keine gemeinsame Prognose für lokale Größe, freien Datenträgerspeicher und freie Workspace-Kapazität. Prüfen Sie vor einem großen Synchronisierungspaar alle verfügbaren Hinweise.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" alt="Vier Ansichten zeigen Cloud-Belegung, reine Eintragszählung beim Hinzufügen, die Warnung ab 50.000 Dateien und alle Downloads samt 256 MiB Reserve." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie Cloud-Kapazität und Schätzgrenzen. Halten Sie vor dem Schreiben die Gesamtgröße aller geplanten Downloads plus 256 MiB frei. <a class="workflow-map-full" href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Bevor Sie beginnen**

- Wählen Sie den Ziel-Workspace und legen Sie fest, ob das Paar hochlädt, herunterlädt oder in beide Richtungen arbeitet.
- Prüfen Sie den freien Speicher des Laufwerks in der Speicheranzeige des Betriebssystems. Beim Hinzufügen der Synchronisierung zeigt dosya diese Zahl nicht.

## Schritte

1. Öffnen Sie **Übersicht**. Prüfen Sie **Belegter Speicher**, den Prozentsatz und `_used_ of _total_`. Zählen Sie angezeigte Papierkorb-Bytes mit: Gelöschte Workspace-Elemente im Papierkorb belegen weiter Cloud-Kapazität.
2. Prüfen Sie die Kapazität auch in der Workspace-Auswahl. Eine Zeile mit Speicherdaten zeigt `_free_ free of _total_`. Fehlt diese Unterzeile, bedeutet das keinen unbegrenzten Speicher.
3. Wählen Sie unter **Synchronisierung** → **Synchronisierungsordner hinzufügen** den Cloud- und lokalen Ordner, dann **Erweitert**. dosya schätzt Datei- und Ordnerzahlen, keine Größen in Byte.
4. Beachten Sie die Schätzgrenzen: Die Breitensuche endet nach fünf Sekunden oder 200.000 Einträgen, überspringt unlesbare Ordner und Symlinks und kennzeichnet das Ergebnis bei ausgeschöpftem Budget als unvollständig.
5. Lesen Sie ab 50.000 Dateien oder bei unvollständiger Schätzung die Warnung zu Zeitaufwand, Arbeitsspeicher und Bandbreite. Aktivieren Sie **Trotzdem synchronisieren** erst nach eigener Prüfung des Ausgangsordners.
6. Vor dem Schreiben summiert dosya die Größe aller neuen oder aktualisierten Cloud-Dateien, die heruntergeladen werden sollen. Auch die Pull-Vorabprüfung summiert alle neuen oder geänderten Dateien im entfernten Bestandsabbild. Halten Sie diese Summe plus 256 MiB frei. Andernfalls protokolliert das Paar `Low disk space: _free_ MB free, need ~_required_ MB. Free up space to continue syncing.`

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Die Moduswahl bestimmt, ob das Synchronisierungspaar Cloud-Speicher, lokalen Datenträgerspeicher oder beides beansprucht." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Die Synchronisierungsrichtung bestimmt, welche Kapazität zählt und ob der lokale Download-Schutz von dosya greift. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das Paar startet erst nach einer erforderlichen Bestätigung für große Ordner. Die sichtbare freie Cloud-Kapazität im Ziel-Workspace reicht für die erwarteten Uploads. Bei reinen Uploads wird kein freier lokaler Speicher geprüft.

Der Schutz prüft einmal alle geplanten Downloads bzw. das Pull-Bestandsabbild, bevor Daten geschrieben werden. Ist `statfs` etwa auf einem Netzlaufwerk nicht verfügbar, lässt dosya den Versuch zu. Eine externe Überwachung des Datenträgers bleibt nötig.

## Weitere Anleitungen

- [Modus wählen](/desktop/sync-modes)
- [Synchronisierungsordner einrichten](/desktop/sync-folder)


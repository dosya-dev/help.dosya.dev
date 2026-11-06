---
{
  "articleId": "hc-mobile-backup-status-ring",
  "locale": "de",
  "revision": 1,
  "title": "Statusring der mobilen Sicherung lesen",
  "summary": "Deuten Sie gesicherte, ausstehende, fehlerhafte, übersprungene, pausierte und gefilterte Sicherungszustände richtig – einschließlich der Ringaktualisierung alle drei Sekunden.",
  "category": "files",
  "articleSlug": "mobile-backup-status-ring",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/app/(tabs)/backup.tsx, apps/mobile/src/backup/coverage.ts, apps/mobile/src/backup/ui/CoverageRing.tsx, apps/mobile/src/backup/ui/CoverageFigures.tsx, apps/mobile/src/backup/ui/coverageScope.ts und apps/mobile/src/backup/ui/engineStatus.ts geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "Statusring der mobilen Sicherung",
    "Status und Widgets der mobilen Sicherung",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "e65e5cb86aca471fde934751d522110aed4e80959a465dcf1ef0eb64833686fd"
}
---
Der Sicherungsring misst geeignete Fotos und Videos im aktuellen Filterumfang. Er misst keinen Speicher und beruht nicht nur auf den beim Scan bereits im Sicherungsregister erfassten Einträgen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" alt="Mobiler Sicherungsstatus mit gesichertem Anteil, Backed up und Pending, Failed und zu großen Elementen, Umfangstext und Ringsteuerung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobiler Sicherungsstatus: Lesen Sie zuerst den gesicherten Anteil und den Umfang, vergleichen Sie die drei Zahlenspalten, öffnen Sie fehlerhafte oder zu große Elemente und deuten Sie Aktion und Pausenzustand des Rings. <a class="workflow-map-full" href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Erlaubt die Fotomediatheksberechtigung eine Zählung, lautet die Überschrift **Geschützt: _uploaded_ von _total_**. Dieser Anteil bestimmt den Bogen. Im laufenden Sicherungslauf werden Registerzahlen alle 3 Sekunden erneuert, die Laufzeit jede Sekunde.

## Schritte

1. Öffnen Sie **Sicherung** und lesen Sie zuerst die Überschrift im Ring, bevor Sie den Bogen deuten.
2. Lesen Sie den Umfang, etwa **Nur Fotos**, **3 Ordner** oder **Ab 17. Sept. 2025**. Antippen öffnet die begrenzende Einstellung.
3. Vergleichen Sie **Gesichert**, **Ausstehend** und **Fehler** unter dem Ring. Unter Fehler kann zusätzlich **_N_ zu groß** stehen.
4. Tippen Sie bei Fehlern oder Größenüberschreitungen auf die Spalte Fehler, um **Problemfälle** mit Dateinamen und Meldungen zu öffnen.
5. Lesen Sie Ringmitte und Unterzeile: **Sicherung starten**, **Sicherung fortsetzen**, **Zum Anhalten tippen**, **Zum Wiederholen tippen** oder **Workspace zur Sicherung auswählen**.
6. Prüfen Sie bei **Geschützt** den Abschluss unter **Dateien** in der Cloud. Der Ring beschreibt die Sicherungsabdeckung der Mediathek, nicht die Lesbarkeit einer bestimmten Cloud-Datei.

### Berechnung der Zahlen

**Gesichert** zählt hochgeladene Registereinträge, begrenzt auf die aktuelle Zahl geeigneter Mediathekselemente. **Ausstehend** ist die Zahl geeigneter Mediathekselemente minus hochgeladene, zu große und fehlerhafte Einträge. Eingereihte Übertragungen bleiben ausstehend; eine große Mediathek wirkt nicht fast fertig, nur weil erst ein kleines Scan-Fenster erfasst ist.

Ohne lesbare Gesamtzahl der Medien in der Mediathek nutzt Dosya Registerzahlen: Die Zahl hochgeladener Elemente bleibt die Abschlusszahl; sowohl `pending` als auch `queued` zählen zu Ausstehend. Eine eingeschränkte Fotoberechtigung kann den Nenner daher unbestimmbar oder kleiner als die ganze Telefonmediathek machen.

### Ringzustände

- **Scan läuft…** heißt: Dosya sucht geeignete Medien.
- **Sicherung läuft** nutzt eine grüne aktive Mitte; die Unterzeile kann Tempo, geschätzte Restzeit und Laufzeit zeigen.
- Bei **Pausiert, bis WLAN verfügbar ist**, **Pausiert bis zum Aufladen** oder **Pausiert (offline)** wird die Sicherung nach Wegfall der Ursache automatisch fortgesetzt.
- **Abkühlphase…** zeigt eine temperaturbedingte Drosselung. Danach wird die Sicherung ebenfalls automatisch fortgesetzt.
- **Pausiert** in der Warnfarbe mit **Zum Wiederholen tippen** bedeutet einen blockierenden Fehler, keine regelbedingte Pause.
- **Geschützt** erscheint bei aktiver automatischer Sicherung ohne blockierende Arbeit; **Bereit** bei ausgeschalteter Automatik.

## Erwartetes Ergebnis

Der gesicherte Anteil entspricht Medientypen, Ordnern und Startdatum. Die Zahl unter Ausstehend sinkt, wenn geeignete Elemente abgeschlossen werden; Fehler und zu große Elemente bleiben getrennt bearbeitbar. Die Ringunterzeile zeigt, ob Antippen startet, stoppt, fortsetzt oder wiederholt.

## Verwandte Anleitungen

- [Mobile Sicherung überwachen](/files/mobile-backup-progress)
- [Pausierte Hintergrundsicherung beheben](/troubleshooting/mobile-background-backup)

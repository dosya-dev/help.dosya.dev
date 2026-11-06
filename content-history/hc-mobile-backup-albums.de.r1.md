---
{
  "articleId": "hc-mobile-backup-albums",
  "locale": "de",
  "revision": 1,
  "title": "Alben für die mobile Sicherung auswählen",
  "summary": "Wählen Sie Android-Ordner oder iPhone-Alben und prüfen Sie, wie sich eingeschränkter Mediathekszugriff auswirkt und welche Gerätemedien künftige Sicherungsscans erfassen.",
  "category": "files",
  "articleSlug": "mobile-backup-albums",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Anhand der lokalen Quelldateien apps/mobile/app/backup-folders.tsx und apps/mobile/src/backup/albumDefaults.ts, scanner.ts, filters.ts, settings.ts und passender Unit-Tests geprüft. Diese Artikelfassung ist noch nicht in der Produktionsumgebung.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "Alben für mobile Sicherung",
    "Geräteordner sichern",
    "Fotoalben auswählen",
    "Cloud-Speicher",
    "Dateisicherung"
  ],
  "sourceRevision": 6,
  "sourceHash": "fb3c1a875098b498fad1ab80db8ae68814f4cdac6fc8d7a4680a8465f61f6c9f"
}
---
**Geräteordner** grenzt ein, welchen Teil der Fotomediathek spätere Scans erfassen. Android stellt Medienordner wie Camera, Screenshots, Downloads und Chat-App-Ordner bereit; auf dem iPhone können sich Alben überschneiden.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" alt="Album- und Geräteordnerauswahl: Sicherungsabdeckung aller Ordner, Einschlussliste und Warnung bei leerer Auswahl." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie die zugänglichen Quellen, deren Fotos und Videos in künftige Sicherungsscans eingehen dürfen. <a class="workflow-map-full" href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Einstellungen → Sicherung → Geräteordner**. Die App liest die Mediathek und zeigt beim Laden der Alben **Mediathek wird geladen…**.
2. Prüfen Sie jeden Ordner- oder Albumnamen und die Zahl **N Elemente**. Leere Quellen fehlen; die größten stehen oben.
3. Aktivieren Sie unter **Geräteordner** nur die gewünschten Quellen. Unten steht die Zahl ausgewählter Elemente im Verhältnis zur zugänglichen Gesamtzahl.
4. Lassen Sie alle Schalter an, um **Alle Ordner** zu nutzen. So werden auch neue Android-Ordner und spätere Alben automatisch erfasst.
5. Schalten Sie alle aus, speichert die App eine leere Einschlussliste und zeigt **Keine Ordner ausgewählt. Es wird nichts gesichert. Aktivieren Sie mindestens einen Ordner.** Aktivieren Sie mindestens eine Quelle, bevor Sie einen weiteren Upload erwarten.
6. Kehren Sie zum Tab Sicherung zurück. Filteränderungen entfernen ausstehende Scan-Einträge und setzen die Scan-Fortschrittsmarke zurück. Der nächste Lauf bewertet die zugängliche Mediathek neu. Bereits eingereihte oder hochgeladene Elemente bleiben unverändert.

Bei einer neuen Android-Installation sucht Dosya Camera- oder DCIM-Ordner und wählt sie standardmäßig aus. Fehlt ein erkennbarer Kameraordner, werden bewusst alle Ordner erfasst und Sie einmalig zur Prüfung aufgefordert, statt Medien unbemerkt auszuschließen. Ältere Installationen aus der Zeit vor den Filtern behalten ihre breite Sicherungsabdeckung bis zu Ihrer Auswahl.

Auf dem iPhone ist die gesamte zugängliche Mediathek voreingestellt. Alben können sich überschneiden; ein Element kann mehreren oder keinem Album angehören. Bei Scans ausgewählter Alben verhindert eine pro Sicherungslauf geführte Liste die doppelte Erfassung. Zwei Alben mit demselben Foto erzeugen daher keine zwei Cloud-Kopien.

Der Betriebssystemzugriff setzt die äußere Grenze. Bei beschränktem Fotozugriff unter iOS oder Zugriff auf ausgewählte Fotos unter Android 14 kann Dosya selbst mit **Alle Ordner** nur freigegebene Elemente auflisten. Der Tab Sicherung zeigt **Eingeschränkter Fotozugriff** und kann die Geräteeinstellungen zum Erweitern öffnen. Kann die App keine Alben lesen, steht hier **Keine Ordner gefunden. Erlauben Sie den Zugriff auf Ihre Fotos, um auszuwählen, was gesichert wird.**

Die Ordnerauswahl bestimmt nicht den Cloud-Pfad. Geeignete Elemente landen weiterhin unter `Mobile Backup/<device name>/Camera Roll/YYYY/MM` in jedem eingerichteten Workspace. Entfernen Sie einen Geräteordner aus der Sicherungsabdeckung, werden weder seine Cloud-Kopien noch die Telefonoriginale gelöscht.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Mobile Installationsmöglichkeiten zum Testen der Ordnerauswahl mit iPhone Photos oder Android MediaStore." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Das Albumverhalten folgt dem Mediatheksmodell der installierten iOS- oder Android-App. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die in der Ansicht Sicherung angezeigte Sicherungsabdeckung entspricht den ausgewählten, vom Betriebssystem zugänglichen Quellen. Ein neues geeignetes Element aus einer aktiven Quelle wird beim nächsten erlaubten Lauf eingereiht; eines nur aus einer inaktiven Quelle bleibt ausgeschlossen.

Prüfen Sie die Auswahl mit zwei neu erstellten, unbedenklichen Elementen statt anhand alter Cloud-Dateien: Legen Sie eines in eine einbezogene Quelle und eines nur in eine ausgeschlossene. Vorhandene Uploads bleiben unabhängig von der aktuellen Auswahl sichtbar.

## Verwandte Anleitungen

- [Mobile Mediathek kopieren](/files/mobile-photo-backup)
- [Medien- und Zielregeln festlegen](/files/mobile-backup-settings)

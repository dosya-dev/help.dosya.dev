---
{
  "articleId": "hc-mobile-backup-setup",
  "locale": "de",
  "revision": 1,
  "title": "Automatische Fotosicherung auf dem Mobilgerät einrichten",
  "summary": "Erlauben Sie den Fotozugriff, wählen Sie den Umfang der Mediathek, starten Sie die automatische Sicherung und prüfen Sie, ob Kopien in voller Auflösung sicher im richtigen Workspace ankommen.",
  "category": "files",
  "articleSlug": "mobile-photo-backup",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/mobile/src/onboarding/OnboardingFlow.tsx sowie steps/PhotoAccessStep.tsx, ChooseStep.tsx, FirstBackupStep.tsx, backup/orchestrator.ts und folders.ts geprüft. Die Produktionsumgebung diente nicht als Nachweis; die Bereitstellung steht aus. Gezielte Beschriftungsprüfung am 2026-10-23: apps/mobile/src/backup/ui/CoverageRing.tsx nutzt common.action.startBackup (Start backup) für den manuellen Start; Verhalten unverändert.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings",
    "hc-storage-usage",
    "hc-mobile-backup-albums",
    "hc-mobile-backup-attention"
  ],
  "keywords": [
    "automatische Fotosicherung",
    "Telefonsicherung",
    "Aufnahmen sichern",
    "Cloud-Speicher",
    "Dateisicherung"
  ],
  "sourceRevision": 7,
  "sourceHash": "f75c4750042baa00b46ef7abc035aed6b9c3cc9b05529777463d325d5e379556"
}
---
Die Ersteinrichtung aktiviert die automatische Sicherung und versucht sofort eine Übertragung in voller Auflösung. Sie benötigen Zugriff auf die Fotomediathek, Workspace-Speicher und eine Rolle, die Dateien hochladen und Ordner erstellen darf.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" alt="Erste mobile Sicherung: von Workspace-Auswahl und Fotoberechtigung bis zum ersten Cloud-Upload." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Erstellen oder wählen Sie den Workspace, erlauben Sie den Mediathekszugriff, wählen Sie den Umfang und beobachten Sie die erste Sicherung. <a class="workflow-map-full" href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Melden Sie sich in der mobilen App an. Hat das Konto keinen Workspace, geben Sie unter **Name für Ihren ersten Workspace** einen Namen ein, wählen Sie den **Speicherort** und tippen Sie auf **Fortfahren**. Dieser Speicherort wird einmalig gewählt.
2. Tippen Sie unter **Fotosicherung aktivieren** auf **Fortfahren**. Erst der nächste Systemdialog ist die eigentliche iOS- oder Android-Berechtigungsanfrage. Dosya kopiert Originale in voller Auflösung, ohne sie für die Sicherung zu verkleinern.
3. Gewähren Sie **Full Access** für den vollständigen Umfang. Beschränkter Zugriff unter iOS und Zugriff auf ausgewählte Fotos unter Android werden unterstützt; gescannt werden nur vom Betriebssystem zugänglich gemachte Elemente.
4. Aktivieren Sie unter **Auswahl für die Sicherung** **Fotos**, **Videos** oder beides. Wählen Sie **Gesamt**, **12 Monate** oder **Ab heute**. Die Ansicht schätzt die Anzahl der Elemente und die Datenmenge in Bytes und warnt mit **Das überschreitet den Speicher Ihres Tarifs**, wenn die Schätzung die Gesamtkapazität des Workspace übersteigt.
5. Tippen Sie auf **Sicherung starten**. Dabei werden die WLAN-Beschränkung ein- und die Ladepflicht ausgeschaltet, die plattformübliche Ordnerauswahl übernommen, die automatische Sicherung aktiviert und die erste Sicherung gestartet.
6. Lassen Sie die Ansicht sichtbar, bis **Sicherung läuft** Fortschritt zeigt oder die Sicherung endet. Tippen Sie auf **Fertig**, um den Rest der App zu nutzen; im Tab Sicherung können Sie weiterhin Fortschritt und Wiederholungen verfolgen.
7. Öffnen Sie **Dateien** im selben Workspace und folgen Sie `Mobile Backup/<device name>/Camera Roll/YYYY/MM`. Jahr und Monat richten sich nach dem Aufnahmezeitpunkt in der lokalen Zeitzone des Telefons.

Bei neuer Android-Einrichtung versucht Dosya, erkennbare Camera- oder DCIM-Ordner auszuwählen. Ist keine sichere Zuordnung möglich, werden alle Ordner erfasst; später werden Sie zur Prüfung aufgefordert. Auf dem iPhone beginnt die Sicherung mit der gesamten zugänglichen Mediathek, da Alben sich überschneiden und manche Elemente keinem Album angehören.

Bei verweigerter Berechtigung erscheint **Fotozugriff aus**. Nutzen Sie **Einstellungen öffnen** oder folgen Sie auf dem iPhone `Settings → dosya.dev → Photos → Full Access`, auf Android `Settings → Apps → dosya.dev → Permissions → Photos and videos`. Mit **Ohne Sicherung fortfahren** bleiben Upload, Durchsuchen, Teilen und Vault verfügbar; die automatische Fotosicherung kann jedoch nicht laufen.

Automatische Sicherungsläufe unterliegen der Zeitplanung des Betriebssystems. Dosya fordert einen Abstand von mindestens 15 Minuten an; Android WorkManager und iOS BGTaskScheduler bestimmen den tatsächlichen Start. Bei aktiver App werden neue Medienereignisse etwa 2 Sekunden gebündelt. iOS-Hintergrundaufgaben sehen rund 120 Sekunden für die Vorbereitung vor; die Verarbeitung großer Mediatheken wird bei späteren Gelegenheiten fortgesetzt.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Installationskarten für iPhone und Android für die zur automatischen Fotosicherung benötigte Dosya-App." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie die mobile Version für Ihre Plattform: Berechtigungen und Hintergrundverhalten unterscheiden sich zwischen iOS und Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Nach dem Speichern der Einstellungen erscheint **Automatische Sicherung an**; geeignete Originale werden in den gewählten Workspace kopiert. Vorhandene Gerätedateien bleiben unverändert, außer Sie aktivieren später **Originale nach der Sicherung löschen** und bestätigen die Löschanfrage des Betriebssystems.

Zeigt die erste Sicherung **Sicherung ließ sich nicht starten.**, beenden Sie die Einführung mit **Fertig**, korrigieren Sie Zugriff, Speicher, Mitgliedschaft oder Berechtigungen der Rolle und nutzen Sie **Sicherung starten** im Tab Sicherung. Die Sicherung merkt sich Dateifingerabdrücke je Workspace und kann später ein bereits hochgeladenes Element verknüpfen, statt dessen Bytes erneut zu senden.

## Verwandte Anleitungen

- [Zugriff auf die Mediathek erlauben](/account/mobile-permissions)
- [Künftiges Sicherungsverhalten anpassen](/files/mobile-backup-settings)
- [Workspace-Speicherverbrauch prüfen](/uploading/storage-usage)
- [Geeignete Gerätealben auswählen](/files/mobile-backup-albums)
- [Hinweise in der Übersicht beheben](/files/mobile-backup-attention)

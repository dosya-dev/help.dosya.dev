---
{
  "articleId": "hc-mobile-backup-widget-ios",
  "locale": "de",
  "revision": 1,
  "title": "Dosya-Sicherungswidget auf dem iPhone hinzufügen",
  "summary": "Fügen Sie das iPhone-Sicherungswidget hinzu, wählen Sie eine unterstützte Größe und prüfen Sie aktuelle und letzte Laufdaten, Erneuerung, Design und Live-Aktivität.",
  "category": "files",
  "articleSlug": "mobile-backup-widget-ios",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/targets/backup-widget/index.swift, apps/mobile/modules/dosya-backup-status/ios/DosyaBackupStatusModule.swift, apps/mobile/src/backup/statusBridge.ts und apps/mobile/app.config.ts geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "Mobiles Sicherungswidget für iOS",
    "Status und Widgets der mobilen Sicherung",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "7f3fd9b4919f8994bf21ff14d6f7b583e1e2fe252950340727cfc2ae0ff9b6f8"
}
---
Dosyas iOS-Erweiterung stellt **Backup status** in den Systemgrößen klein und mittel bereit. Dasselbe Target bietet auf unterstützten iOS-Versionen eine Live-Aktivität für laufende Sicherungen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" alt="iPhone-Widget: Backup status platzieren, Workspace-Namen durch Sicherungslauf setzen und bei abweichendem altem Namen und Speicher des aktiven Workspace in der App prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>iPhone-Widget: Fügen Sie **Backup status** hinzu, setzen Sie seinen Workspace-Namen durch einen Sicherungslauf, prüfen Sie den aktiven Workspace in Dosya und die Live-Aktivität während des Laufs. <a class="workflow-map-full" href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-ios-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Das Widget benötigt einen signierten Produktions- oder Entwicklungs-Build mit dem Target **BackupWidget** und der gemeinsamen App Group. In Expo Go ist es nicht verfügbar.

## Schritte

1. Drücken Sie lange auf den iPhone-Home-Bildschirm, wählen Sie **Edit** und **Add Widget** und suchen Sie Dosya.
2. Wählen Sie **Backup status** in klein oder mittel. Extragroße Größen und Sperrbildschirmwidgets sind nicht vorgesehen.
3. Öffnen Sie Dosya und melden Sie sich an. Die App kann sofort das gemeinsame Statusabbild mit Daten füllen; der Workspace-Name bleibt bis zum Start eines Sicherungsscans leer.
4. Starten Sie eine kleine Sicherung und vergleichen Sie **Backing up** im Widget mit dem Fortschritt in Dosya.
5. Prüfen Sie Sperrbildschirm oder Dynamic Island auf die Live-Aktivität, wenn iOS 16.2 oder neuer Live-Aktivitäten erlaubt.
6. Beenden Sie den Lauf, öffnen Sie das Widget erneut und prüfen Sie die letzten Sicherungsdaten. Prüfen Sie danach den aktiven Workspace in Dosya: Im Ruhezustand bleibt der Name des letzten Scans erhalten.

### Kleine und mittlere Darstellung

Das kleine Widget zeigt **dosya.dev**, freien Speicher im Ring, **Backing up** oder **Protected** und den Zeitpunkt des letzten Laufs. Das mittlere nennt den Workspace und zeigt die prozentuale Belegung, **Free**, **Used** sowie entweder **Progress** mit **Speed now** oder **Last backup** mit **Last speed**.

Bei 90 % Speicherbelegung wechseln Ring und Angabe zum freien Speicher zur Warnfarbe. Fehlende Speicher- oder letzte Laufdaten erscheinen als Strich. Das Widget nutzt die helle oder dunkle Palette des aktiven Dosya-Designs passend zur iPhone-Darstellung.

### Erneuerungszeiten und Live-Aktivität

Bei einem Phasen- oder Designwechsel, beim Wechsel des aktiven Workspace oder beim Abschluss eines Laufs fordert Dosya WidgetKit sofort zum Neuladen auf. Andere Fortschrittsübertragungen sind auf eine Übertragung alle 15 Sekunden begrenzt; die Zeitleiste plant zusätzlich nach 30 Minuten eine Erneuerung. Speicherwerte stammen aus der aktiven Workspace-Abfrage. `workspaceName` wird nur beim Scanstart gesetzt und bleibt nach dem Laufende bestehen. Vor dem ersten Lauf kann der Name leer sein; nach einem Workspace-Wechsel im Ruhezustand kann er veraltet sein und nicht zum angezeigten Speicher passen.

Die Live-Aktivität startet nur bei mehr als null Elementen im Lauf, wird außer bei einem Phasenwechsel höchstens alle 3 Sekunden aktualisiert und endet mit dem Lauf. iOS kann Live-Aktivitäten deaktivieren. Ihr Fehlen bedeutet allein nicht, dass die Sicherung gestoppt ist; prüfen Sie den Status in der App.

## Erwartetes Ergebnis

Das Home-Bildschirmwidget zeigt das neueste gemeinsame Statusabbild in der gewählten Größe und Darstellung. Maßgeblich für den aktiven Ziel-Workspace bleibt Dosya. Bei einem unterstützten aktiven Lauf zeigt die Live-Aktivität getrennten Fortschritt. Nach dem Abschluss wechselt das Widget zum gesicherten Zustand und zu letzten Laufdaten.

## Verwandte Anleitungen

- [Mobile Sicherung überwachen](/files/mobile-backup-progress)
- [Pausierte Hintergrundsicherung beheben](/troubleshooting/mobile-background-backup)

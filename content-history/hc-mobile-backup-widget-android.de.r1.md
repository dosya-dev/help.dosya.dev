---
{
  "articleId": "hc-mobile-backup-widget-android",
  "locale": "de",
  "revision": 1,
  "title": "Dosya-Sicherungswidget unter Android hinzufügen",
  "summary": "Fügen Sie das Android-Sicherungswidget hinzu. Prüfen Sie die kleine und mittlere Darstellung, Erneuerungszeiten, veraltete Statusangaben, Speicherwarnungen und das Verhalten beim Antippen.",
  "category": "files",
  "articleSlug": "mobile-backup-widget-android",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/modules/dosya-backup-status/android/src/main/AndroidManifest.xml, apps/mobile/modules/dosya-backup-status/android/src/main/res/xml/backup_widget_info.xml, apps/mobile/modules/dosya-backup-status/android/src/main/java/dev/dosya/backupstatus/BackupWidgetProvider.kt, apps/mobile/modules/dosya-backup-status/android/src/main/java/dev/dosya/backupstatus/WidgetRenderer.kt und apps/mobile/src/backup/statusBridge.ts geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "Mobiles Sicherungswidget für Android",
    "Status und Widgets der mobilen Sicherung",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "44764af822b2b9e05f5ea6dbf08a6ddc227db2724a17ed26d526a48af9f586c4"
}
---
Das Android-Startbildschirmwidget ist als **dosya backup** registriert und horizontal wie vertikal skalierbar. Ab einer gemeldeten Mindestbreite von 180 dp wird die mittlere Darstellung gewählt, bei schmaleren Platzierungen die kleine.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" alt="Android-Widget: dosya backup auswählen, klein oder mittel platzieren, Workspace-Namen durch Sicherungslauf setzen und bei abweichendem Namen und Speicher in der App prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Android-Widget: Platzieren Sie **dosya backup**, setzen Sie seinen Workspace-Namen durch einen Sicherungslauf, vergleichen Sie die Angaben beider Größen und prüfen Sie den aktuellen Workspace in der App. <a class="workflow-map-full" href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Dieses native Android-Widget erfordert einen Produktions- oder Dev-Client-Build mit dem Modul `dosya-backup-status`. Expo Go kann das native Modul nicht laden.

## Schritte

1. Drücken Sie lange auf eine leere Stelle des Android-Startbildschirms. Öffnen Sie die Auswahl **Widgets** des Launchers.
2. Suchen Sie unter Dosya **dosya backup** und ziehen Sie es auf den Startbildschirm.
3. Wählen Sie eine kleine Karte oder mindestens 180 dp Breite für die mittlere Darstellung.
4. Öffnen Sie Dosya und melden Sie sich an. Die App kann sofort ein Statusabbild bereitstellen; der Workspace-Name bleibt bis zum Start eines Sicherungsscans leer.
5. Starten Sie eine kleine Sicherung. Vergleichen Sie **Backing up**, Fortschritt und aktuelles Tempo mit der Ansicht Sicherung.
6. Tippen Sie zum Öffnen von Dosya auf das Widget. Prüfen Sie dort den aktiven Workspace und die Übertragung; der Widgetname allein bestätigt nicht das Ziel.

### Angaben je Größe

Die kleine Karte zeigt **dosya.dev**, einen Speicherring, **Backing up** oder **Protected** sowie den Zeitpunkt des letzten Laufs, sofern vorhanden. Die mittlere Karte ergänzt den Workspace-Namen, **Free**, **Used** und entweder aktuell **Progress** mit **Speed now** oder im Ruhezustand **Last backup** mit **Last speed**.

Ab 90 % belegtem Speicher wechselt der Ring zur Warnfarbe. Fehlende Speicherdaten erscheinen als Strich, nicht als erfundener Prozentsatz. Ohne Statusabbild steht im Widget **Open dosya to see your backup**.

### Erneuerung und veraltete Daten

Phasenwechsel, Wechsel des aktiven Workspace, Designwechsel und abgeschlossene Läufe werden sofort übertragen. Normale Statusabbilder zum Fortschritt werden höchstens alle 15 Sekunden übertragen. Ein Workspace-Wechsel ändert die Speicherabfrage, setzt aber nicht `workspaceName`. Dieser Name wird nur beim Scanstart geschrieben und bleibt nach dem Laufende erhalten. Vor dem ersten Lauf kann er leer sein; nach einem Workspace-Wechsel im Ruhezustand kann er veraltet sein oder nicht zum Speicher des nun aktiven Workspace passen. Android wertet zudem Statusabbilder, die nicht den Ruhezustand zeigen, nach über 3.600 Sekunden als veraltet und zeigt **Protected**, statt eine über eine Stunde alte Übertragung als laufend auszugeben.

Das Widget folgt dem Hell- oder Dunkelmodus des Telefons mit beiden Paletten des aktiven Dosya-Designs. Das Antippen einer beliebigen Stelle der Karte startet die App. Das Widget hat keine Pausen- oder Wiederholungstaste.

## Erwartetes Ergebnis

Das Widget zeigt das neueste bereitgestellte Sicherungsstatusabbild, Speicher des aktiven Workspace und aktuelle oder letzte Laufdaten. Ist der angezeigte Workspace-Name leer oder abweichend, prüfen Sie das Ziel in Dosya. Relevante App-Ereignisse erneuern die Anzeige; das Design folgt dem System. Antippen öffnet Dosya.

## Verwandte Anleitungen

- [Mobile Sicherung überwachen](/files/mobile-backup-progress)
- [Pausierte Hintergrundsicherung beheben](/troubleshooting/mobile-background-backup)

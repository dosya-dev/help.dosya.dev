---
{
  "articleId": "hc-mobile-backup-retry-large-video",
  "locale": "de",
  "revision": 1,
  "title": "Mobile Sicherung eines großen Videos erneut versuchen",
  "summary": "Prüfen Sie, warum ein großes Video übersprungen wurde, ändern Sie das mobile Sicherungsgrößenlimit und beachten Sie die aktuelle Einschränkung beim Wiederholen.",
  "category": "files",
  "articleSlug": "mobile-backup-retry-large-video",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/app/backup-failed.tsx, apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/orchestrator.ts und apps/mobile/src/backup/ledger.ts geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "Großes Video mobil erneut sichern",
    "Abhilfe bei mobiler Sicherung im Detail",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "25d7c37545a93236697cefb989221e5a2c021ca14d28ceb960e1d7449ed9920f"
}
---
Ein Video über dem eingestellten Limit wird als `skipped_large` erfasst, nicht als Uploadfehler. Die mobile App zeigt den übersprungenen Eintrag und die Größeneinstellung. Ihre aktuelle Registerlogik reiht einen bestehenden übersprungenen Eintrag nach einer Einstellungsänderung aber nicht neu ein.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" alt="Sicherung großer Videos: Größenabschnitt in Failed items, Skip large files ändern, neuer Lauf und aktuell keine Wiederholung eines schon übersprungenen Eintrags." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sicherung großer Videos: Prüfen Sie **Skipped by your size limit**, wählen Sie einen passenden Wert für **Skip large files** und starten Sie erneut. Beachten Sie: Die aktuelle App setzt schon übersprungene Einträge nicht zurück. <a class="workflow-map-full" href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Für **Große Dateien überspringen** stehen **Unbegrenzt**, **Über 200 MB**, **Über 1 GB** und **Über 5 GB** bereit. Ein höheres Limit kann neu entdeckte Videos zulassen; **Alle erneut versuchen** betrifft aber nur Einträge mit Status `error`.

## Schritte

1. Öffnen Sie **Sicherung**, tippen Sie auf die Zahl **Fehler** und suchen Sie das Video unter **Durch Ihr Größenlimit übersprungen**.
2. Prüfen Sie den Dateinamen, die Größe in Bytes und die gespeicherte Meldung, bevor Sie Sicherungsregeln ändern.
3. Öffnen Sie unter **Sicherungseinstellungen** den Punkt **Große Dateien überspringen**. Wählen Sie ein Limit über der Videogröße oder **Unbegrenzt**.
4. Lassen Sie Videos und den Geräteordner ausgewählt. Prüfen Sie vor einem neuen Lauf den Ziel-Workspace.
5. Starten Sie erneut und prüfen Sie **Ausstehend**, den Ring und den Aktivitätsverlauf auf neu geeignete Videos.
6. Bleibt genau dieses Video übersprungen, nutzen Sie **Diese Fehler melden** oder den Support. Die veröffentlichte App hat keine Steuerung zum Zurücksetzen eines `skipped_large`-Registereintrags.

### Warum keine Wiederholung erscheint

Die Fehleransicht bietet für übersprungene Einträge bewusst **Größenlimit ändern** statt **Alle erneut versuchen**. Die Sammelwiederholung setzt nur `error`-Einträge zurück. Auch spätere Scans ignorieren bereits als `skipped_large` markierte Elemente. Ein höheres Limit allein reiht den historischen Eintrag deshalb nicht neu ein.

Löschen Sie beim Testen nicht das Geräteoriginal. Ein übersprungenes Video wurde nicht zu Dosya kopiert; weder eine Erfolgsmeldung noch ein abgeschlossener Eintrag belegen seine Sicherung.

### Weitere Gründe für pausierte große Übertragungen

Das Größenlimit gilt getrennt von Netzwerk- und Stromregeln. Bei aktivem **Nur WLAN** kann **Pausiert, bis WLAN verfügbar ist** erscheinen; mit **Nur beim Aufladen** wartet der Lauf gegebenenfalls auf Strom. Ein manueller Lauf kann trotz Startregeln beginnen. Ändert sich während des Laufs das Netzwerk oder die Stromzufuhr, können Uploads bis zur Wiederherstellung warten.

## Erwartetes Ergebnis

Neue Videos unter dem geänderten Limit können eingereiht werden. Das zuvor übersprungene Video kann als zu groß stehen bleiben, da die aktuelle App den Eintrag nicht zurücksetzt. Behandeln Sie es als ungesichert, bis es unter **Dateien** in der Cloud erscheint und sich korrekt öffnen lässt.

## Verwandte Anleitungen

- [Fehlerhafte Sicherungselemente erneut versuchen](/files/mobile-backup-retry-failed)
- [Hintergrundsicherung prüfen und beheben](/troubleshooting/mobile-background-backup)

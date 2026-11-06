---
{
  "articleId": "hc-mobile-backup-battery-restrictions",
  "locale": "de",
  "revision": 1,
  "title": "Akkubeschränkungen prüfen, die Sicherungen pausieren",
  "summary": "Unterscheiden Sie bei Akkubeschränkungen Dosyas Startbedingungen, Betriebssystem-Zeitplanung, Wartezustände laufender Sicherungen und manuelle Ausnahmen.",
  "category": "files",
  "articleSlug": "mobile-backup-battery-restrictions",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/src/backup/policy.ts, apps/mobile/src/backup/background.ts, apps/mobile/app/(tabs)/backup.tsx und apps/mobile/app/backup-settings.tsx geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht. Gezielte Beschriftungsprüfung am 2026-10-23: apps/mobile/src/backup/ui/CoverageRing.tsx nutzt common.action.startBackup (Start backup) für den manuellen Start; Verhalten unverändert.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "Akkubeschränkungen bei mobiler Sicherung",
    "Abhilfe bei mobiler Sicherung im Detail",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "3234a32dda9b4011bc477ae54bea863dd1f537f2e58eb4c1c5230f5c1baac20c"
}
---
Dosya prüft eigene Stromregeln. Unabhängig davon bestimmen iOS und Android, wann Hintergrundarbeit laufen darf. Prüfen Sie beide Ebenen getrennt; ein einzelner Akkuschalter erzwingt keine sofortige Sicherung.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp" alt="Dunkle Grafik mit vier Schritten: Backup settings, Hintergrundberechtigung, Test bei offener App am Ladegerät und Warteschlangenprüfung." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie Backup settings, erlauben Sie Hintergrundarbeit, lassen Sie die App am Ladegerät geöffnet und prüfen Sie, ob eingereihte Vorgänge fortgesetzt werden. <a href="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Dosyas Strombedingungen**

Ohne Stromanschluss startet kein automatischer Sicherungslauf unter der festen Akkugrenze von 20 %. Diese Grenze ist nicht einstellbar. **Nur beim Aufladen** verlangt zusätzlich Stromzufuhr. Nach dem Start pausiert ein Sinken unter 20 % den Lauf nicht; bei laufender Sicherung werden Verbindung, WLAN- und Ladepflicht-Einstellungen geprüft.

## Schritte

1. Öffnen Sie den Tab **Sicherung** und lesen Sie vor Systemänderungen den Status. Prüfen Sie den aktiven Workspace und ob die App auf Ladegerät, WLAN oder Verbindung wartet.
2. Prüfen Sie unter den mobilen **Sicherungseinstellungen** die Werte von **Automatische Sicherung**, **Nur WLAN**, **Nur beim Aufladen** und **Upload bei gesperrtem Bildschirm**. Notieren Sie die ursprünglichen Werte.
3. Prüfen Sie die Betriebssystemeinstellungen für Dosyas Hintergrundarbeit und Akku. Bezeichnungen variieren nach System und Hersteller. Nutzen Sie die tatsächlichen Systembeschriftungen; es gibt keinen einheitlichen Menüpfad.
4. Lassen Sie für einen kontrollierten Test Dosya offen, schließen Sie das Gerät an die Stromversorgung an und sichern Sie ein nicht sensibles Element. **Sicherung starten** startet manuell: Dieser Lauf umgeht die Ladepflicht. Eine Mobilfunkbestätigung kann einmalig die WLAN-Beschränkung umgehen, ohne gespeicherte Einstellungen zu ändern.
5. Prüfen Sie die Cloud-Kopie unter **Dateien**, bevor Sie etwas vom Telefon löschen. Aktivieren Sie nach dem Test wieder die gewünschten Beschränkungen.


**Hintergrundgrenzen**

Dosya fordert für Hintergrundarbeit einen Abstand von mindestens 15 Minuten an; die tatsächliche Zeit bestimmt das Betriebssystem. iOS gibt der geplanten Aufgabe rund 120 Sekunden zur Vorbereitung. **Upload bei gesperrtem Bildschirm** aktiviert, wo unterstützt, den nativen Transport bei gesperrtem Gerät; in Expo Go fehlt er. Android nutzt bei aktiver Arbeit einen Vordergrunddienst.

Erwarten Sie nach einer Änderung der Akkueinstellungen keinen sofortigen Neustart. Ein erlaubtes Zeitfenster, eine Netzwerkverbindung, Zugriff auf die Fotomediathek und den Workspace sowie Speicher sind weiterhin nötig.

## Erwartetes Ergebnis

Das Testelement wird bei offener App mit Stromanschluss verarbeitet. Spätere automatische Sicherungsläufe werden fortgesetzt, wenn Dosyas gespeicherte Regeln und die Betriebssystem-Zeitplanung es zulassen.

## Verwandte Anleitungen

- [Fehlerhafte Sicherungselemente erneut versuchen](/files/mobile-backup-retry-failed)
- [Hintergrundsicherung prüfen und beheben](/troubleshooting/mobile-background-backup)

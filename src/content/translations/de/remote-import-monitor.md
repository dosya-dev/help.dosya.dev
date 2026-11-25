---
{
  "articleId": "hc-remote-import-monitor",
  "locale": "de",
  "revision": 1,
  "title": "Cloud-Import überwachen oder abbrechen",
  "summary": "Verfolgen Sie Fortschrittsring und Importtabelle, prüfen Sie teilweise kopierte Dateien und stoppen Sie wartende oder laufende Aufträge.",
  "category": "integrations",
  "articleSlug": "remote-import-monitor",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Deutsche Übersetzung am 08.11.2026 mit englischer Revision 1, deutscher Terminologieliste und deutschem UI-Katalog abgeglichen. Die Produktquellen und Grenzen der Quellprüfung stehen in der englischen Fassung. Kein zusätzlicher Test mit einem echten Konto oder Dienst.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-troubleshoot",
    "hc-rclone-copy"
  ],
  "keywords": [
    "cloud-import überwachen oder abbrechen"
  ],
  "sourceRevision": 1,
  "sourceHash": "8e831b4398810ae2cccb58e00021a8347c3d8d3f8a46f3851c294d69204af185"
}
---
Ein Remote-Import läuft auf den Servern von dosya weiter, nachdem Sie die Seite geschlossen haben. Die Terminalausgabe aus den [lokalen rclone-Anleitungen](/integrations/rclone) zeigt diesen Auftrag nicht an.

## Schritte: Fortschritt verfolgen

1. Achten Sie bei einem aktiven Import auf den Fortschrittsring neben **Integrationen** in der Seitenleiste. Zeigen Sie mit der Maus darauf, um die laufenden Importe zu sehen. Solange die Gesamtmenge unbekannt ist, kann statt eines Prozentsatzes ein Ladesymbol erscheinen.
2. Öffnen Sie im selben Workspace **Integrationen → Import aus einer anderen Cloud** und gehen Sie zu **Importe**. Die Tabelle zeigt Ihre Importe mit Quelle, Status, Fortschritt und Startzeit.
3. Prüfen Sie neben dem Status auch die Dateizahl und die übertragene Datenmenge. Ein Prozentsatz allein bestätigt nicht, dass jede Datei angekommen ist.

| Status | Prüfung |
| --- | --- |
| Wartet | Der Auftrag steht in der Warteschlange und überträgt noch keine Dateien. |
| Kopiert | Dateien treffen ein. Der Fortschrittsbalken kann ohne bekannte Gesamtmenge unbestimmt bleiben. |
| Fertig | Öffnen Sie den Zielordner und prüfen Sie die kopierten Dateien. |
| Fertig mit Fehlern | Einige Dateien wurden nicht kopiert. Prüfen Sie die Fehlerzahl und gegebenenfalls **Details**. |
| Fehler | Lesen Sie den Grund und **Details**, bevor Sie einen neuen Import starten. Bereits kopierte Dateien können im Ziel bleiben. |
| Abgebrochen | Der Auftrag ist gestoppt. Prüfen Sie, welche Dateien vor dem Abbruch angekommen sind. |

Bei **Fertig** oder **Fertig mit Fehlern** erscheint **Ordner öffnen**, wenn Dateien kopiert wurden. Öffnen Sie damit das Ziel. Bei anderen Status öffnen Sie den gewählten Zielordner unter **Dateien**.

## Kopiervorgang abbrechen

Wählen Sie **Abbrechen** beim wartenden oder laufenden Auftrag. Während ein laufender Auftrag beendet wird, kann **Abbruch läuft…** erscheinen. Warten Sie auf den endgültigen Status.

Der Abbruch macht fertige Kopien nicht rückgängig und entfernt keine bereits angekommenen Dateien. Auch die Quelldateien werden nicht gelöscht. Prüfen Sie den Zielordner, bevor Sie selbst Dateien entfernen.

## Unvollständiges Ergebnis behandeln

Lassen Sie erfolgreich kopierte Dateien zunächst bestehen und prüfen Sie den Fehler. Kontrollieren Sie Quellpfad, Zugangsdaten und verfügbares Kontingent. Folgen Sie dann [Fehlgeschlagenen Cloud-Import beheben](/integrations/remote-import-troubleshoot). **Fertig mit Fehlern** bedeutet nicht, dass die gesamte Quelle importiert wurde.

## Erwartetes Ergebnis

Der Eintrag unter **Importe** erreicht einen endgültigen Status und meldet, was kopiert wurde. Nach einem Abbruch werden keine weiteren Dateien kopiert. Fertige Dateien bleiben im Ziel.

## Weitere Anleitungen

- [Cloud-Import starten](/integrations/remote-import-start)
- [Fehlgeschlagenen Cloud-Import beheben](/integrations/remote-import-troubleshoot)
- [rclone auf Ihrem Computer ausführen](/integrations/rclone)

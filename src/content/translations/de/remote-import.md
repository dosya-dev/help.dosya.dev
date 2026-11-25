---
{
  "articleId": "hc-remote-import",
  "locale": "de",
  "revision": 1,
  "title": "Import aus einer anderen Cloud",
  "summary": "Kopieren Sie Dateien aus einer anderen Cloud in einen dosya-Workspace. Prüfen Sie den Zugang und wählen Sie zwischen Server-Import und lokalem rclone.",
  "category": "integrations",
  "articleSlug": "remote-import",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Deutsche Übersetzung am 08.11.2026 mit englischer Revision 1, deutscher Terminologieliste und deutschem UI-Katalog abgeglichen. Die Produktquellen und Grenzen der Quellprüfung stehen in der englischen Fassung. Kein zusätzlicher Test mit einem echten Konto oder Dienst.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-services",
    "hc-remote-import-plans",
    "hc-rclone-copy"
  ],
  "keywords": [
    "import aus einer anderen cloud"
  ],
  "sourceRevision": 1,
  "sourceHash": "dc01dbb6eff4ed29edb0b4cf3fb72f0919b5d6d3890e45127cba67fc64b60c95"
}
---
**Import aus einer anderen Cloud** kopiert Dateien von einem unterstützten Dienst in einen Ordner Ihres dosya-Workspaces. Der Kopiervorgang läuft auf den Servern von dosya. Nach dem Start können Sie die Seite schließen und Ihren Computer ausschalten. Fertige Dateien erscheinen nach und nach im Zielordner.

## Den passenden Weg wählen

Nutzen Sie [Import aus einer anderen Cloud](https://app.dosya.dev/integrations/remote-rclone), wenn die Dateien bereits bei einem anderen Cloud-Dienst oder auf einem erreichbaren Dateiserver liegen. Für den Kopiervorgang müssen Sie keine Übertragungssoftware installieren. Bei einigen Diensten ist zuvor eine [einmalige Token-Autorisierung](/integrations/remote-import-tokens) mit rclone auf Ihrem Computer erforderlich.

Nutzen Sie [rclone auf Ihrem Computer](/integrations/rclone), wenn Sie selbst einen Kopiervorgang, Download oder zeitgesteuerten Auftrag ausführen möchten. Bei diesen Anleitungen muss Ihr Computer rclone ausführen und während der Übertragung verfügbar bleiben. Das ist ein anderer Ablauf als der Import auf den Servern von dosya.

Der Remote-Import kopiert Dateien. Er ist weder eine zeitgesteuerte Sicherung noch eine laufende Synchronisierung in beide Richtungen. Die Quelldateien werden nicht gelöscht.

## Wer den Import nutzen kann

Der Remote-Import ist in bezahlten Tarifen enthalten. Für Testphasen gilt ein kleines Kontingent. Maßgeblich ist der Tarif des Inhabers des Ziel-Workspaces, auch wenn ein anderes Mitglied den Import startet. Ihre Rolle muss das Hinzufügen von Dateien und den S3-Zugriff erlauben. Fragen Sie einen Workspace-Admin, wenn eine dieser Berechtigungen fehlt.

Wenn die Seite meldet, dass der Import für Ihr Konto noch nicht verfügbar ist, können Sie keinen Import starten. Bei einer Aufforderung zum Upgrade oder zur Aktualisierung der Zahlung beheben Sie dieses Problem zuerst. Weitere Informationen finden Sie unter [Tarife und Kontingente](/integrations/remote-import-plans).

## Schritte: Import auswählen und starten

1. Prüfen Sie die [unterstützten Dienste](/integrations/remote-import-services) und halten Sie die Zugangsdaten der Quelle bereit.
2. Folgen Sie der Anleitung [Cloud-Import starten](/integrations/remote-import-start). Testen Sie die Verbindung und wählen Sie Quell- und Zielordner.
3. Prüfen Sie das Ergebnis unter [Import überwachen oder abbrechen](/integrations/remote-import-monitor). Falls Dateien nicht kopiert wurden, lesen Sie [Fehlgeschlagenen Cloud-Import beheben](/integrations/remote-import-troubleshoot).

## Erwartetes Ergebnis

Ein gestarteter Auftrag erscheint unter **Importe** und läuft auf den Servern von dosya weiter. Prüfen Sie den endgültigen Status und den Zielordner, bevor Sie die Quelle als kopiert betrachten.

## Weitere Anleitungen

- [Cloud-Import starten](/integrations/remote-import-start)
- [Unterstützten Dienst für einen Cloud-Import wählen](/integrations/remote-import-services)
- [Tarife und Kontingente für Cloud-Importe prüfen](/integrations/remote-import-plans)

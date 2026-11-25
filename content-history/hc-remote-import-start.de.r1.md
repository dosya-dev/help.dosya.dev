---
{
  "articleId": "hc-remote-import-start",
  "locale": "de",
  "revision": 1,
  "title": "Cloud-Import starten",
  "summary": "Testen Sie die Quellverbindung, wählen Sie Quell- und Zielordner und starten Sie einen Import, der nach dem Schließen der Seite weiterläuft.",
  "category": "integrations",
  "articleSlug": "remote-import-start",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Deutsche Übersetzung am 08.11.2026 mit englischer Revision 1, deutscher Terminologieliste und deutschem UI-Katalog abgeglichen. Die Produktquellen und Grenzen der Quellprüfung stehen in der englischen Fassung. Kein zusätzlicher Test mit einem echten Konto oder Dienst.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-monitor",
    "hc-rclone-copy"
  ],
  "keywords": [
    "cloud-import starten"
  ],
  "sourceRevision": 1,
  "sourceHash": "52b5fab64fbdfed80b7ba3449832e3a046ef4b203e6eb03eda2584bc5c939ef4"
}
---
Dieser Assistent kopiert Dateien auf den Servern von dosya. Anders als bei der [lokalen rclone-Anleitung](/integrations/rclone) führt Ihr Computer die Übertragung nicht aus. Wenn der Dienst mit **Token** gekennzeichnet ist, führen Sie zuerst die [Token-Autorisierung](/integrations/remote-import-tokens) durch.

## Schritte: Quelle verbinden

1. Wechseln Sie in den Workspace, in dem die Dateien ankommen sollen.
2. Öffnen Sie **Integrationen → Import aus einer anderen Cloud**. Suchen Sie unter **Neuer Import** nach dem Quelldienst oder nutzen Sie einen Kategoriefilter.
3. Wählen Sie den Dienst und füllen Sie dessen Verbindungsfelder aus. Mit einem Stern markierte Felder sind Pflichtfelder. Wählen Sie bei S3-kompatiblem Speicher zuerst **Provider**, damit die passenden Felder erscheinen.
4. Geben Sie unter **Quellordner** bei Bedarf einen Quellpfad ein, etwa einen Bucket und Ordner. Lassen Sie das Feld leer, wenn der Dienst einen Start im Stammverzeichnis erlaubt.
5. Wählen Sie **Verbindung testen**. Warten Sie auf die Dateiliste und die Bestätigung, dass die Verbindung funktioniert. Korrigieren Sie bei einem Fehler Zugangsdaten oder Pfad, bevor Sie fortfahren.
6. Öffnen Sie in der Liste einen Ordner, um dessen Inhalt zu importieren. Mit **Eine Ebene hoch** gelangen Sie zurück. Prüfen Sie vor dem Fortfahren den Pfad über der Liste.

## Ziel wählen und Import starten

1. Wählen Sie die Ordnerschaltfläche neben **Zielordner**. Standardmäßig ist der Workspace-Stamm ausgewählt. Wählen Sie den gewünschten Ordner in diesem Workspace. Wenn Ihr Zugriff auf einen Ordner begrenzt ist, muss das Ziel innerhalb dieses Bereichs liegen.
2. Prüfen Sie Quellpfad und Ziel erneut. Wählen Sie zunächst einen eigenen Zielordner, wenn Sie das Ergebnis vor dem Zusammenführen mit vorhandenen Dateien prüfen möchten.
3. Wählen Sie **Import starten**. Die Schaltfläche wird nach einem erfolgreichen Verbindungstest verfügbar, sofern Ihr Tarif einen weiteren Import erlaubt.
4. Warten Sie auf **Import gestartet** und den neuen Eintrag unter **Importe**. Danach können Sie die Seite schließen. Wenn Sie die Seite vor dieser Bestätigung verlassen, ist der Start nicht bestätigt.

Der Import übernimmt den Inhalt des gewählten Quellordners einschließlich seiner Unterordner. Fertige Dateien erscheinen während der Übertragung im Ziel. Wenn Sie einen Quellordner zur Ansicht öffnen, ändert sich zugleich der Ordner, der importiert wird. Prüfen Sie deshalb nach dem Durchsuchen den angezeigten Pfad.

Unter [Import überwachen oder abbrechen](/integrations/remote-import-monitor) erfahren Sie, ob alle oder nur einige Dateien angekommen sind. Bei abgelehntem Start oder Fehlern hilft [Fehlgeschlagenen Cloud-Import beheben](/integrations/remote-import-troubleshoot).

## Erwartetes Ergebnis

Die Bestätigung **Import gestartet** erscheint. Der Auftrag steht mit Quelle und Ziel unter **Importe**. Fertige Dateien erscheinen im gewählten Zielordner.

## Weitere Anleitungen

- [Import aus einer anderen Cloud](/integrations/remote-import)
- [Cloud-Import überwachen oder abbrechen](/integrations/remote-import-monitor)
- [rclone auf Ihrem Computer ausführen](/integrations/rclone)

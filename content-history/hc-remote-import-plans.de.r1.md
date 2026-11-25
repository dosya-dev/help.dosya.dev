---
{
  "articleId": "hc-remote-import-plans",
  "locale": "de",
  "revision": 1,
  "title": "Tarife und Kontingente für Cloud-Importe prüfen",
  "summary": "Prüfen Sie, welcher Workspace-Tarif Remote-Import erlaubt, wie Monats- und Testkontingente gelten und warum ein Start gesperrt sein kann.",
  "category": "integrations",
  "articleSlug": "remote-import-plans",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Deutsche Übersetzung am 08.11.2026 mit englischer Revision 1, deutscher Terminologieliste und deutschem UI-Katalog abgeglichen. Die Produktquellen und Grenzen der Quellprüfung stehen in der englischen Fassung. Kein zusätzlicher Test mit einem echten Konto oder Dienst.",
  "related": [
    "hc-remote-import",
    "hc-remote-import-troubleshoot",
    "hc-rclone-copy"
  ],
  "keywords": [
    "tarife und kontingente für cloud-importe prüfen"
  ],
  "sourceRevision": 1,
  "sourceHash": "5d4b874801a739609ef1b78dbcf95949dbd7374b2b67485f484944dde033b10b"
}
---
Der Remote-Import ist mit bezahlten Tarifen verfügbar. Maßgeblich ist der Tarif des Inhabers des Ziel-Workspaces. Ein Tarif für ein anderes Workspace-Mitglied ändert das Importkontingent des Inhabers nicht.

Diese Kontingente gelten für Kopiervorgänge auf den Servern von dosya. [Übertragungen mit rclone auf Ihrem Computer](/integrations/rclone) sind ein eigener Ablauf mit den jeweils geltenden Speicher- und Übertragungsgrenzen.

## Schritte: monatliches Kontingent prüfen

Öffnen Sie **Import aus einer anderen Cloud** im Ziel-Workspace. Unter **Dieser Monat** sehen Sie die bisherige Importnutzung und die Zahl gleichzeitig erlaubter Importe.

Das reguläre Importkontingent wird zu Beginn jedes Kalendermonats nach UTC zurückgesetzt. Es ist unabhängig von dem Speicherplatz, den die importierten Dateien anschließend belegen. Nutzung und laufende Importe zählen über alle Workspaces desselben Inhabers hinweg. Ein Import in einem anderen Workspace kann deshalb das hier verfügbare Kontingent oder einen freien Platz beeinflussen.

Wenn das Kontingent aufgebraucht ist, warten Sie bis zum nächsten Monat, bevor Sie einen weiteren Import starten. Bereits kopierte Dateien bleiben im Ziel. Prüfen Sie diese vor einer Wiederholung.

## Testphasen

Für die gesamte Testphase gilt ein kleines **Testkontingent**. Es wird während der Testphase nicht monatlich erneuert. Wenn es aufgebraucht ist, prüfen Sie den Zahlungsstatus des Workspace-Inhabers, bevor Sie einen neuen Import versuchen.

## Gesperrter Start

- **Upgrade** bedeutet, dass der Workspace-Inhaber einen geeigneten bezahlten Tarif benötigt.
- **Zahlungsart ändern** bedeutet, dass die Zahlung des Inhabers geprüft werden muss, bevor neue Importe beginnen können.
- Eine Meldung über einen bereits laufenden Import bedeutet, dass Sie auf einen freien Platz warten müssen. Währenddessen können Sie die nächste Verbindung vorbereiten und testen.
- Wenn der Tarif nicht geprüft werden konnte, versuchen Sie es später erneut. Diese Meldung belegt nicht, dass ein Upgrade nötig ist.

Unter [Fehlerbehebung](/integrations/remote-import-troubleshoot) finden Sie den nächsten Schritt zu jeder Ablehnung. Wenn der Zugriff wieder möglich ist, folgen Sie [Cloud-Import starten](/integrations/remote-import-start).

## Erwartetes Ergebnis

Die Importseite zeigt, ob der Inhaber einen weiteren Kopiervorgang starten kann und welcher Nutzungszeitraum gilt. Ein gesperrter Start bleibt gesperrt, bis das Problem mit Tarif, Zahlung, Kontingent oder laufenden Aufträgen behoben ist.

## Weitere Anleitungen

- [Import aus einer anderen Cloud](/integrations/remote-import)
- [Fehlgeschlagenen Cloud-Import beheben](/integrations/remote-import-troubleshoot)
- [rclone auf Ihrem Computer ausführen](/integrations/rclone)

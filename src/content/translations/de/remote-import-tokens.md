---
{
  "articleId": "hc-remote-import-tokens",
  "locale": "de",
  "revision": 1,
  "title": "Cloud-Dienst für Remote-Import autorisieren",
  "summary": "Erzeugen Sie das erforderliche Token für pCloud, Box und andere Dienste, fügen Sie es im Formular ein und testen Sie die Verbindung.",
  "category": "integrations",
  "articleSlug": "remote-import-tokens",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Deutsche Übersetzung am 08.11.2026 mit englischer Revision 1, deutscher Terminologieliste und deutschem UI-Katalog abgeglichen. Die Produktquellen und Grenzen der Quellprüfung stehen in der englischen Fassung. Kein zusätzlicher Test mit einem echten Konto oder Dienst.",
  "related": [
    "hc-remote-import-start",
    "hc-remote-import-services",
    "hc-rclone-copy"
  ],
  "keywords": [
    "cloud-dienst für remote-import autorisieren"
  ],
  "sourceRevision": 1,
  "sourceHash": "da3e520a4989d4b53831999914af4eb3436b5ba2156dc764a79efa5a90f71847"
}
---
Bei einigen Quellen müssen Sie einmal **rclone authorize** auf Ihrem Computer ausführen. So melden Sie sich beim Dienst an und erhalten ein Token. Der anschließende Kopiervorgang läuft trotzdem auf den Servern von dosya. Während des Imports muss rclone auf Ihrem Computer nicht geöffnet bleiben.

Dieser Autorisierungsschritt unterscheidet sich von einer [Übertragung mit rclone auf Ihrem Computer](/integrations/rclone). Dort führt Ihr Computer den Kopiervorgang aus.

## Dienste, die ein Token benötigen

Das Importformular zeigt den genauen Befehl für den gewählten Dienst.

| Dienst | Befehl |
| --- | --- |
| pCloud | `rclone authorize "pcloud"` |
| Box | `rclone authorize "box"` |
| Citrix ShareFile | `rclone authorize "sharefile"` |
| Yandex Disk | `rclone authorize "yandex"` |
| Zoho WorkDrive | `rclone authorize "zoho"` |
| put.io | `rclone authorize "putio"` |
| premiumize.me | `rclone authorize "premiumizeme"` |
| HiDrive | `rclone authorize "hidrive"` |
| Huawei Drive | `rclone authorize "huaweidrive"` |

## Schritte: Token abrufen und verwenden

1. Öffnen Sie **Import aus einer anderen Cloud** und wählen Sie einen Dienst mit dem Hinweis **Token**.
2. Installieren Sie rclone bei Bedarf über den Installationslink in der [rclone-Anleitung](/integrations/rclone).
3. Wählen Sie **Kopieren** neben dem Autorisierungsbefehl. Führen Sie den Befehl in einem Terminal auf Ihrem Computer aus.
4. Folgen Sie den Anmeldeschritten des Quelldienstes. Prüfen Sie, dass Sie sich mit dem Konto anmelden, dessen Dateien Sie importieren möchten.
5. Kopieren Sie das vollständige JSON-Token, das rclone ausgibt, in das Feld **Token**. Fügen Sie weder die umgebenden Terminalhinweise noch nur den Wert des Zugriffstokens ein.
6. Füllen Sie weitere Pflichtfelder aus und wählen Sie **Verbindung testen**. Prüfen Sie, dass die angezeigten Dateien zum erwarteten Konto gehören.
7. Fahren Sie mit [Cloud-Import starten](/integrations/remote-import-start) fort.

Halten Sie das Token geheim. Zeigen Sie es nicht in Screenshots oder Support-Nachrichten. Wenn der Dienst das Token ablehnt, autorisieren Sie sich erneut und ersetzen Sie den Feldinhalt, bevor Sie die Verbindung testen. Das Token ersetzt keine weiteren Angaben wie Hostname oder Region, die der Dienst verlangt.

## Erwartetes Ergebnis

Nach **Verbindung testen** erscheinen Dateien des autorisierten Kontos. Danach können Sie ein Ziel wählen und die Kopie auf den Servern von dosya starten, ohne rclone lokal weiterlaufen zu lassen.

## Weitere Anleitungen

- [Cloud-Import starten](/integrations/remote-import-start)
- [Unterstützten Dienst für einen Cloud-Import wählen](/integrations/remote-import-services)
- [rclone auf Ihrem Computer ausführen](/integrations/rclone)

---
{
  "articleId": "hc-share-recipient-download-file",
  "locale": "de",
  "revision": 1,
  "title": "Erlaubte Datei aus einer Freigabe herunterladen",
  "summary": "Erfüllen Sie die Zugriffsprüfungen und nutzen Sie die passende Download-Aktion. Erkennen Sie Ansichtsfreigaben, Download- und Archivgrenzen sowie unterbrochene Übertragungen.",
  "category": "sharing",
  "articleSlug": "share-recipient-download-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelles Quellverhalten am 2026-10-14 lokal geprüft; Produktionsbereitstellung nicht verifiziert. Quellen: apps/api/src/lib/share/access.ts, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/lib/share/downloads.ts. Begrenzte Korrektur am 2026-10-23 anhand von src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/lib/share/apply-update.ts: aktuelle Bündel-ZIP-Auslieferung und Netzfehlerbehandlung abgeglichen. Fehlende Antworten belegen keine unbearbeiteten Anfragen; Passwortänderung setzt den unabhängigen Token/IP-Zähler nicht zurück. Vollständiges Prüfdatum und Aufnahmeumfang beibehalten. Keine Empfängeraktion in Produktion ausgeführt.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "Freigegebene Datei als Empfänger herunterladen",
    "Empfängerzugriff auf Freigabelinks",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d1bcb396bb183aaa934d54842b8c4e7589d45fd6e677e6510429ab6d5e2b7e7"
}
---
Nach der Zugriffsfreigabe zeigt ein herunterladbares Element **Download · size**. Ordner und Bündel mehrerer Dateien bieten über **Download all · size** eine ZIP-Datei, soweit Zugriffs- und Download-Regeln dies erlauben.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" alt="Vier Schritte: Zugriff bestätigen, Datei oder Ordner herunterladen, reine Ansichtsfreigabe erkennen und lokalen Namen samt Bytezahl prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nutzen Sie nur die angebotene Empfängeraktion. Beachten Sie Archiv- und Richtliniengrenzen und vergleichen Sie die fertige lokale Datei mit dem angezeigten Element. <a class="workflow-map-full" href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie die vollständige Freigabe-URL. Bestätigen Sie bei privater Freigabe den Code der eingeladenen E-Mail und geben Sie bei Passwortsperre das Passwort des Absenders ein. Ein dosya-Konto ist unnötig.
2. Prüfen Sie Name, Größe und Dateityp oben. Öffnen Sie im Ordner oder Bündel zuerst die gewünschte Kachel, wenn Sie nur eine Datei brauchen.
3. Wählen Sie **Download · size** für ein Element. **Download all · size** erstellt für Ordner oder Bündel eine ZIP-Datei der sichtbaren freigegebenen Dateien, mit höchstens 10.000 Einträgen und 5 GiB. Für eine einzelne Datei öffnen Sie zuerst deren Kachel.
4. Bei **View only** bietet die Leiste keinen Download. Empfänger können das nicht umgehen. Bitten Sie um einen neuen Link mit Download-Freigabe. Bildschirmaufnahmen bleiben möglich, liefern aber nicht die Originaldatei.
5. Bei **This link has reached the number of downloads its sender allowed.** stoppen Sie weitere Versuche. Der Absender muss die Obergrenze mobil erhöhen oder aufheben oder einen anderen Link senden.
6. Warten Sie auf das Download-Ende und vergleichen Sie lokalen Dateinamen und Bytezahl mit der Seite. Wiederholen Sie bei Netzunterbrechung über denselben noch aktiven Link.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Zugriffsprüfung vor den Download-Aktionen einer gesperrten oder empfängerbeschränkten Freigabe." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Erfüllen Sie zuerst die angezeigte Zugriffsprüfung. Die Empfängerleiste zeigt dann die genaue Download-Aktion oder den Hinweis auf die reine Ansicht. <a href="/screenshots/password-recipient-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Einzelne erlaubte Dateien laden Sie über die Download-Aktion herunter; Ordner und Bündel als ZIP-Datei. Prüfen Sie die gespeicherten Dateien. Die angezeigte Gesamtgröße der Quelldateien ist nicht die komprimierte ZIP-Größe. Richtlinienablehnungen bleiben sichtbar.

Ein abgelehntes Archiv meldet **Too many files to archive at once (max 10000)** oder **Archive too large (max 5 GiB)**.
**Löschen, Widerruf, Ende der Gültigkeit oder regionale Beschränkung der Quelle können eine zuvor gültige URL unbrauchbar machen.**

## Weitere Anleitungen

- [Nicht verfügbaren Link prüfen](/sharing/unavailable-link)
- [Empfängerbestätigung verwenden](/sharing/share-recipient-verification)

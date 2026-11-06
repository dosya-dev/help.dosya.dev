---
{
  "articleId": "hc-request-remove-uploader",
  "locale": "de",
  "revision": 1,
  "title": "Uploadzugriff über eine Dateianfrage-Einladung beenden",
  "summary": "Stoppen Sie weitere Einladungs-E-Mails. Prüfen Sie die Folgen einer Empfängerentfernung und widerrufen Sie die Anfrage, wenn bestehende Upload-URLs nicht mehr funktionieren sollen.",
  "category": "sharing",
  "articleSlug": "request-remove-uploader",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand des aktuellen Quellverhaltens geprüft; Produktionsbereitstellung nicht verifiziert. Quellen: apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/[id]/recipients.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "hochladende Person aus Dateianfrage entfernen",
    "Steuerung durch Dateianfrage-Ersteller",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "d9722cb9c8e90564f759438dcb8c12557c35560cb105cff79e70025e8b25458a"
}
---
Wenn Sie eine Adresse entfernen, verschwindet sie aus **Empfänger**. Eine bereits zugestellte URL wird dadurch nicht ungültig. Widerrufen Sie die gesamte Anfrage, wenn diese Zugangs-URL keine Uploads mehr annehmen soll.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" alt="Vier Schritte: Empfängerzeile finden, Eintrag entfernen, weiterhin nutzbare Zugangs-URL erkennen und bei nötigem Zugriffsstopp die Anfrage widerrufen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Entfernen Sie den richtigen Empfängereintrag. Widerrufen Sie danach die gesamte Anfrage, wenn die alte Zugangs-URL keine Dateien mehr annehmen soll. <a class="workflow-map-full" href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Melden Sie sich im Web an, öffnen Sie **Dateianfragen** und wählen Sie die Anfrage. Sie benötigen `view_all_shares` oder, für eine von Ihnen erstellte Anfrage, `view_own_shares`. Ordnerbeschränkte Mitglieder verwalten nur Anfragen im erlaubten Unterbaum.
2. Öffnen Sie **Empfänger**, suchen Sie die genaue E-Mail-Adresse und notieren Sie **Ausstehend** oder **Hochgeladen**. Das Entfernen der Zeile löscht keine empfangenen Dateien.
3. Nutzen Sie das rote Papierkorbsymbol dieser Zeile. Der Eintrag verschwindet sofort, ohne Bestätigungsdialog. Die API meldet auch dann Erfolg, wenn eine andere Sitzung die Zeile bereits entfernt hat.
4. Das Entfernen widerruft den Uploadzugriff dieser Person nicht. Das per E-Mail gesendete `?r=`-Token identifiziert die Adresse nicht mehr. Das Basistoken bleibt eine Zugangs-URL und kann anonyme Uploads annehmen.
5. Soll die alte Einladung nicht mehr funktionieren, wählen Sie an der Anfragezeile **Widerrufen**. Die gesamte Anfrage wird für alle Empfänger und künftigen Besucher geschlossen. Die öffentliche Seite meldet **This request was closed**.
6. Öffnen Sie die alte Einladung privat. Entfernte Empfänger können aktive Anfragen weiterhin öffnen; widerrufene Anfragen zeigen den geschlossenen Zustand. Erstellen Sie eine neue Anfrage für alle, die weiter Zugriff brauchen.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Dateianfragen mit Anfragezeilen und Empfängeraktion zur Verwaltung von Einladungen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie **Dateianfragen** und verwalten Sie Einladungen über **Empfänger**. Deaktivieren Sie die Zugangs-URL mit **Widerrufen** auf Anfrageebene. <a href="/screenshots/file-request-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Entfernen löscht nur die erfasste Einladung. Widerruf schließt die Anfrage für alle hochladenden Personen, erhält bereits empfangene Dateien und lässt sich nicht rückgängig machen.

**Empfängerentfernung erzeugt `file_request_recipient_removed` nur, wenn eine Zeile bestand.**
**Die öffentliche Anfrage weist ausdrücklich darauf hin, dass gesendete Dateien nach Widerruf beim Anfragenden bleiben.**

## Weitere Anleitungen

- [Dateianfrage erstellen](/sharing/file-request)
- [Dateianfrage verwalten](/sharing/manage-file-request)

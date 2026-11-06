---
{
  "articleId": "hc-request-resend-invitation",
  "locale": "de",
  "revision": 1,
  "title": "Nicht erhaltene Dateianfrage-Einladung erneut zustellen",
  "summary": "Senden Sie eine offene Dateianfrage-Einladung erneut. Prüfen Sie Gesendet und unterscheiden Sie eine zugestellte Erinnerung von Adress- oder Postfachfehlern.",
  "category": "sharing",
  "articleSlug": "request-resend-invitation",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelles Quellverhalten am 2026-10-14 lokal geprüft; Produktionsbereitstellung nicht verifiziert. Quellen: apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/recipients.ts. Zeitstempel und Ausnahmen am 2026-10-22 anhand von apps/api/src/lib/email/send.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/resend.repo.unit.test.ts, apps/api/src/lib/email/send.unit.test.ts und apps/api/src/lib/email/send.retry.unit.test.ts geprüft. Unterdrückte oder mit behandeltem Fehler beendete Sendungen können vor dem Eintrag in sent_at zurückkehren. Erfasstes sent_at belegt weder Annahme durch den E-Mail-Anbieter noch Zustellung im Postfach.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "Dateianfrage-Einladung erneut senden",
    "Steuerung durch Dateianfrage-Ersteller",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 7,
  "sourceHash": "beb70c9be9206cca1491426ff62482b792efd5d24e31eec64f6f808d07812286"
}
---
Nutzen Sie **Erneut senden** nur, solange die Empfängerzeile **Ausstehend** zeigt. Die Erinnerung behält Anfrage und persönliche URL bei. Es entsteht kein Anfrage-Duplikat.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" alt="Vier Schritte: Empfänger öffnen, ausstehende Adresse finden, vorhandene Einladung erneut senden und Sendezeit sowie Postfachzustellung prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Senden Sie nur ausstehende Einladungen erneut. Prüfen Sie den neuen Gesendet-Eintrag in dosya und die neueste Nachricht beim Empfänger. <a class="workflow-map-full" href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Dateianfragen** im Web, wählen Sie die aktive Anfrage und **Empfänger**. Es gelten dieselben Freigabeverwaltungs- und Ordnergrenzen wie beim Entfernen eines Empfängers.
2. Suchen Sie die richtige E-Mail-Zeile. **Erneut senden** erscheint nur bei **Ausstehend**; bei **Hochgeladen** entfällt die Aktion.
3. Prüfen Sie die Adresse. Entfernen Sie eine falsche Zeile und nutzen Sie **E-Mail-Adresse hinzufügen …** mit **Hinzufügen und senden**. Ist die Adresse bereits erfasst, erscheint **This email is already a recipient**.
4. Wählen Sie **Erneut senden** für eine Adresse oder **Alle erneut senden** für alle offenen Adressen nacheinander. Die Erinnerung behält persönliche URL und aktuelle Gültigkeit.
5. Öffnen Sie **Empfänger** erneut und prüfen Sie **Gesendet** mit neuer relativer Zeit. Der Server schreibt den Zeitstempel nach Rückkehr des E-Mail-Helfers, auch bei unterdrückten Adressen und behandelten E-Mail-Anbieter- oder Netzfehlern. Das belegt weder Annahme noch Postfachzustellung.
6. Bitten Sie den Empfänger, den Spamordner zu prüfen und die neueste Nachricht zu öffnen. Prüfen Sie auch bei Erfolg von **Alle erneut senden** jede Zeile und das Postfach: Die Sammelaktion fährt nach Fehlern fort und meldet die Zahl der Versuche.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Dateianfragenübersicht zum Öffnen der Empfänger einer aktiven Anfrage." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie **Empfänger** aus der Übersicht. Ausstehende Zeilen bieten **Erneut senden**; **Alle erneut senden** versucht jede ausstehende Einladung. <a href="/screenshots/file-request-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der ausstehende Empfänger erhält eine weitere Erinnerung zur bestehenden Anfrage. Bei erfolgreichem Versand wird die Versandzeit dieser Zeile aktualisiert, ohne eine weitere Anfrage anzulegen.

Die API kann bei einzelnem erneutem Senden **Failed to send email** melden.
Widerrufene Anfragen melden **Request not found or revoked** und erlauben keine Erinnerung.

## Weitere Anleitungen

- [Dateianfrage erstellen](/sharing/file-request)
- [Dateianfrage verwalten](/sharing/manage-file-request)

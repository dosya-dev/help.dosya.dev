---
{
  "articleId": "hc-remote-download-quota-locked",
  "locale": "de",
  "revision": 1,
  "title": "Speicher- oder Zielsperrfehler beim Download per URL beheben",
  "summary": "Beheben Sie Speichergrenzen und gesperrte Sicherungsziele. Beachten Sie die erneute Kontingentprüfung beim Abschluss und starten Sie sicher in einen beschreibbaren Ordner neu.",
  "category": "integrations",
  "articleSlug": "remote-download-quota-locked",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal mit der veröffentlichten Implementierung abgeglichen: apps/web/src/pages/integrations/remote-download.tsx, apps/api/src/pages/api/remote-downloads/index.ts, apps/api/src/lib/remote-download/durable-object.ts, apps/api/src/lib/ingest/register.ts. Die Produktionsansicht wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Die Anleitung beschreibt keine unveröffentlichten Funktionen.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "Download per URL Kontingent Zielsperre",
    "Download per URL Fehlerdetails",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "c65cbcfde3b99dffc9e34324e1bb05e0fd7fe909b86be0e549c1575270e2165c"
}
---
Ein Download per URL prüft den verfügbaren Speicher vor dem Start und erneut bei **Finalizing**. Beim Anlegen der Datei wird der Speicher atomar reserviert. Verbrauchen andere Vorgänge während der Übertragung Kapazität, kann am Ende **Nicht genug Speicher** erscheinen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" alt="Vergleichen Sie freien Zielspeicher mit der Dateigröße und lassen Sie Platz für parallele Uploads. Wählen Sie ein Ziel außerhalb aktiver Sicherungssperren. Starten Sie nach der Korrektur neu, da gescheiterte Downloads nicht fortsetzen. Warten Sie den Abschluss ab und prüfen Sie die vollständig gespeicherte Bytezahl." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vergleichen Sie freien Zielspeicher mit der Dateigröße und lassen Sie Platz für parallele Uploads. Wählen Sie ein Ziel außerhalb aktiver Sicherungssperren. Starten Sie nach der Korrektur neu, da gescheiterte Downloads nicht fortsetzen. Warten Sie den Abschluss ab und prüfen Sie die vollständig gespeicherte Bytezahl. <a class="workflow-map-full" href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Eine weitere endgültige Prüfung schützt WordPress-Sicherungsbäume. Liegt der Zielordner unter einer aktiven Sicherungssperre, meldet die Zeile **Ziel ist eine gesperrte Sicherung**. Dort wird keine Datei angelegt.

## Vor dem Start

Notieren Sie Ziel-Workspace, Ordner, Quellgröße und genaue Fehlermeldung. Inhabertarif, Workspace-Grenze, Dateigröße, Endungen oder Upload-Rolle können die Anfrage blockieren. Die Tabelle fasst Speichergrenzen unter **Nicht genug Speicher** zusammen.

## Schritte

1. Öffnen Sie die Speicheransicht des Ziel-Workspaces. Vergleichen Sie freie Kapazität mit den Gesamtbytes des gescheiterten Downloads. Lassen Sie Platz für andere aktive Uploads.
2. Löschen Sie unnötige Daten oder erhöhen Sie die geltende Kapazität. Laden Sie die Anzeige neu, bis der neue freie Speicher sichtbar ist.
3. Wählen Sie bei **Ziel ist eine gesperrte Sicherung** einen Ordner außerhalb dieses Sicherungsbaums oder warten Sie auf das Ende der Sperre. Neue Downloads in denselben gesperrten Ordner scheitern erneut.
4. Kehren Sie zu **Integrationen → Direktdownload** zurück. Wählen Sie den aktiven Workspace und den geprüft beschreibbaren Ordner erneut.
5. Senden Sie die direkte URL als neuen Download. Gescheiterte Downloads lassen sich weder fortsetzen noch umleiten. Ihr X blendet nur die Zeile aus.
6. Warten Sie über **Finalizing** hinaus auf **Fertig**. Prüfen Sie die vollständige Bytezahl im Zielordner, bevor Sie den Fehler ausblenden.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referenz zu Speicher- und Zielsperrfehlern beim Download per URL: Übersichtsseite der dosya-Downloads per URL." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu Speicher- und Zielsperrfehlern beim Download per URL: Übersichtsseite der dosya-Downloads per URL. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Ersatzdownload besteht die Anfangs- und Abschlussprüfung; anschließend wird der Speicher atomar reserviert. Die Datei wird einmal im ungesperrten Ziel angelegt. Der gescheiterte Download bleibt nur als ausblendbarer Verlauf.

Scheint ausreichend Speicher frei zu sein, prüfen Sie die Größen- und Endungsrichtlinien des Workspaces sowie die Upload-Berechtigung Ihrer Mitgliedschaft. Die erste API-Startmeldung enthält den ausführlichen Kontingenttext. Eine Endzeile verwendet den kürzeren Speicherhinweis.

## Weitere Anleitungen

- [Fehler bei Downloads per URL beheben](/integrations/remote-download-errors)
- [Einen Download per URL starten](/integrations/remote-download-start)

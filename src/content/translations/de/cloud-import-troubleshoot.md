---
{
  "articleId": "hc-cloud-import-troubleshoot",
  "locale": "de",
  "revision": 1,
  "title": "Fehler bei Cloud-Importen beheben",
  "summary": "Grenzen Sie Fehler bei Cloud-Importen anhand eines unterstützten Elements, des genauen Ziels und des Auftragsergebnisses ein. Beheben Sie Verbindungs-, Kontingent- oder Teilabschlussfehler sicher.",
  "category": "troubleshooting",
  "articleSlug": "cloud-imports",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/components/cloud-import/import-progress-card.tsx, apps/web/src/stores/cloud-imports.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/pages/api/cloud/imports/[id]/index.ts, apps/api/src/pages/api/cloud/imports/[id]/cancel.ts, apps/api/src/lib/cloud-import/transfer.ts und apps/api/src/lib/cloud-import/sweep.ts quellengeprüft. Produktionsverhalten von „Fehler bei Cloud-Importen beheben“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-destination",
    "hc-cloud-import-progress",
    "hc-storage-usage"
  ],
  "keywords": [
    "Cloud-Import gescheitert",
    "Google Drive Importfehler",
    "OneDrive Importfehler",
    "Dropbox Importfehler",
    "teilweiser Import",
    "Import-Fehlerbehebung",
    "Cloud-Speicher-Fehlerbehebung",
    "dosya-Hilfe"
  ],
  "sourceRevision": 5,
  "sourceHash": "e325398a238fc93f2916c83952976a3a4b4b8f583d551acba0678995763cb5da"
}
---
Bei Cloud-Importen lassen sich das Durchsuchen des Dienstes, die Zielautorisierung, die Dateiermittlung und der Transfer getrennt prüfen. Testen Sie ein unterstütztes Element, um die fehlerhafte Stufe zu erkennen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" alt="Vier Felder: Dienstkonto bestätigen, Importziel prüfen, Zähler laufender Aufträge verfolgen und nur eine eng begrenzte Quellauswahl erneut versuchen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nutzen Sie einen kontrollierten Import, die aktiven Zähler und die Abschlussmeldung, um Konto-, Ziel-, Kontingent- oder Transferfehler einzugrenzen. <a class="workflow-map-full" href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie den Import für Google Drive, OneDrive oder Dropbox. Prüfen Sie die verbundene E-Mail-Adresse. Nutzen Sie **Konto verbinden** bei **Noch kein Konto verbunden.** und **Erneut verbinden** nur, wenn Sie zur Neuverbindung aufgefordert werden.
2. Wählen Sie unter **Stammordner** eine gewöhnliche, unterstützte Datei aus. Zeilen mit **Import nicht möglich** sind deaktiviert. Dokumente des jeweiligen Dienstes können **Import als `.ext`** zeigen. Bei Anfragelimits zeigt die Auswahl einen Countdown an und versucht es automatisch erneut.
3. Lesen Sie vor **Importieren** die Fußzeile **X ausgewählt · Import nach Ziel**. Für das außerhalb des Dienstbrowsers gewählte Ziel sind eine Workspace-Mitgliedschaft und `upload_files` erforderlich.
4. Starten Sie den Test. Beachten Sie **Select at least one file or folder** und die Obergrenze von 500 ausgewählten Wurzelelementen. Falls kein Auftrag erstellt wird, sichern Sie **Import ließ sich nicht starten** und die genaue API-Meldung.
5. Beobachten Sie die aktive Karte, die alle fünf Sekunden aktualisiert wird: **Import wird vorbereitet.** und **Importierte Dateien: X von Y**. Nach Erreichen eines Endzustands wird sie ausgeblendet. **Abgeschlossener Import** nennt die Anzahl fertiger, übersprungener und gescheiterter Elemente; **Import nicht möglich** zeigt den Auftragsfehler; **Abgebrochener Import** nennt das Dienst- oder Quellkonto. Ohne gültige Dienstvorgabe dauert der Anfragelimit-Countdown 30 Sekunden.
6. Prüfen Sie fertige dosya-Dateien, bevor Sie die Originale im Quelldienst entfernen. Wählen Sie fehlerhafte oder übersprungene Elemente gezielt erneut aus Ihrem Quellbestand aus. Die Web-UI zeigt ihre Namen aus den Auftragsdetails nicht an.

<figure class="help-screenshot"><a href="/screenshots/import-google-picker-selected-2026-10-11.webp"><img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Auswahl in Google Drive mit kontrollierten Dateien und dosya-Ziel in der Fußzeile." width="1429" height="799" loading="lazy" decoding="async" /></a><figcaption>Die Fußzeile bestätigt Anzahl und Ziel vor Erstellung des Importauftrags. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Testimport erreicht das Ziel oder der Auftrag meldet eine erforderliche Neuverbindung, einen nicht unterstützten Typ, fehlende Mitgliedschaft, **No upload permission**, **Destination folder not found**, ein Kontingent- oder ein Transferergebnis.

Importe werden in 10-MiB-Blöcken übertragen. Je Datenstrom werden bis zu 32 MiB gepuffert; pro Element sind drei Versuche möglich. Ein Dienst-Anfragelimit verbraucht keinen Versuch. Auch fertige Aufträge können gescheiterte oder übersprungene Elemente enthalten.

Beim Abbruch werden wartende oder gerade verarbeitete Elemente übersprungen und ein aktiver Multipart-Zustand wird beendet. Fertige Dateien bleiben erhalten. Endzustände lehnen den Abbruch mit **Job is already `<status>`** ab. Bereits importierte Dateien werden durch den Abbruch nicht zurückgenommen.

## Weitere Anleitungen

- [Cloud-Konto verbinden](/integrations/connect-cloud-account)
- [Importziel wählen](/integrations/import-destination)
- [Import verfolgen und prüfen](/integrations/import-progress)
- [Speichernutzung verstehen](/uploading/storage-usage)

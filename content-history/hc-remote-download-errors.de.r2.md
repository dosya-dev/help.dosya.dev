---
{
  "articleId": "hc-remote-download-errors",
  "locale": "de",
  "revision": 2,
  "title": "Fehler bei einem Download per URL beheben",
  "summary": "Nutzen Sie die genaue Startmeldung oder den Fehlergrund der Zeile. Trennen Sie URL-, Größen-, Kontingent-, Sperr-, Quell-, HTTP- und Netzwerkfehler vor einem neuen Download.",
  "category": "integrations",
  "articleSlug": "remote-download-errors",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-10-14 lokal mit der veröffentlichten Implementierung abgeglichen: apps/web/src/pages/integrations/remote-download.tsx, apps/api/src/pages/api/remote-downloads/index.ts, apps/api/src/lib/remote-download/types.ts, apps/api/src/lib/remote-download/durable-object.ts. Die Produktionsansicht wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Die Anleitung beschreibt keine unveröffentlichten Funktionen. Am 2026-12-18 für die tarifabhängigen Grenzen für Downloads per URL in apps/api/src/lib/remote-download/daily-cap.ts überarbeitet.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "Download per URL Fehler",
    "Download per URL verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "ce576076e0adbd17aa26e23f6617e03a7135591906f6053a0521198b56482025"
}
---
Fehler beim Download per URL treten vor dem Start oder bei einem bereits angelegten Download auf. Die Meldung **Der Download ließ sich nicht starten.** kennzeichnet Startablehnungen. Übertragungsfehler bleiben als Zeile mit **Fehler** und konkretem Grund sichtbar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" alt="Unterscheiden Sie eine Ablehnung beim Start von einem gescheiterten Download mit eigener Zeile. Prüfen Sie Größe, Teilabrufe und starken ETag für eine fortsetzbare Quelle. Beheben Sie Quell- oder Netzwerkfehler und starten Sie neu. Prüfen Sie Abschluss und Zieldatei, bevor Sie alte Zeilen ausblenden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Unterscheiden Sie eine Ablehnung beim Start von einem gescheiterten Download mit eigener Zeile. Prüfen Sie Größe, Teilabrufe und starken ETag für eine fortsetzbare Quelle. Beheben Sie Quell- oder Netzwerkfehler und starten Sie neu. Prüfen Sie Abschluss und Zieldatei, bevor Sie alte Zeilen ausblenden. <a class="workflow-map-full" href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

| Angezeigte Meldung | Bedeutung |
| --- | --- |
| **Diese Adresse ist nicht zulässig.** | URL oder Weiterleitung verletzt die Regeln für öffentliche HTTPS-Adressen. |
| **Kein direkter Dateilink** | Die Prüfung erhielt HTML oder XHTML. |
| **Dateigröße unbekannt** | `Content-Range` oder `Content-Length` lieferte keine positive, sicher nutzbare Gesamtgröße. |
| **Datei zu groß** | Die Quelle überschreitet 1 TB für fortsetzbare Teilabrufe oder 10 GiB für einen Datenstrom. |
| **Nicht genug Speicher** | Beim Start oder Abschluss ließ sich kein Zielkontingent reservieren. |
| **Datei auf dem Quellserver geändert** | Validator oder Bytezahl änderten sich nach der Prüfung. |
| **Die Verbindung zur Quelle ließ sich nicht herstellen.** | Die Netzwerkwiederholungen sind erschöpft. |
| **Ziel ist eine gesperrte Sicherung** | Die Datei sollte in einem gesperrten WordPress-Sicherungsbaum angelegt werden. |
| **Quelle meldet HTTP N** | Die Quelle lieferte diesen endgültigen HTTP-Status. |

## Vor dem Start

Lassen Sie die gescheiterte Zeile sichtbar. Notieren Sie Dateinamen, Startzeit, Bytefortschritt und genauen Grund. Die Tabelle zeigt höchstens die neuesten 50 nicht ausgeblendeten Downloads.

## Schritte

1. Prüfen Sie, ob der Fehler in der Startmeldung oder einer angelegten Zeile steht. Davon hängt ab, ob es eine Übertragung und einen gezählten Tagesstart gibt.
2. Prüfen Sie bei URL-Fehlern direkten HTTPS-Zugriff, öffentliches DNS, Weiterleitungen, Inhaltstyp und verlässliche positive Größe.
3. Nutzen Sie bei **Datei zu groß** eine Quelle mit Teilabrufen und starkem ETag für Dateien bis 1 TB. Sonst gilt 10 GiB für den einmaligen Datenstrom.
4. Schaffen Sie bei Kontingent- oder Sperrfehlern freie Kapazität oder wählen Sie einen ungesperrten Ordner. Der gescheiterte Download hat keine Wiederholungsaktion.
5. Beheben Sie bei Netzwerk- oder HTTP-Fehlern zuerst die Quelle. Wiederholbare Antworten `429` und `5xx` warten 5, 10, 20, 40 und 80 Sekunden. Der sechste Fehler ist endgültig.
6. Starten Sie einen Ersatzdownload. Verfolgen Sie die Seitenabfragen alle drei Sekunden. Prüfen Sie **Fertig** und die Zieldatei, bevor Sie die alte Zeile ausblenden.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referenz zu Fehlern bei Downloads per URL: Übersichtsseite der dosya-Downloads per URL." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu Fehlern bei Downloads per URL: Übersichtsseite der dosya-Downloads per URL. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die korrigierte Anfrage startet einen neuen Download oder zeigt mit genauer Meldung die verbleibende Grenze. Gescheiterte Downloads lassen sich nicht fortsetzen. Für die Wiederherstellung ist eine neue Anfrage nötig.

Die Grenzen richten sich nach dem Tarif des Workspace-Inhabers. Im Tarif Kostenlos oder in einem bezahlten Tarif mit ausstehender Zahlung kann ein Workspace drei Downloads gleichzeitig ausführen und 20 Downloads in rollierenden 24 Stunden anlegen. Bezahlte Tarife und Testphasen erlauben 30 gleichzeitige Downloads pro Workspace und haben keinen Tageszähler pro Workspace. In jedem Tarif kann ein Konto in rollierenden 24 Stunden bis zu 1.000 Downloads über alle eigenen Workspaces anlegen. Brauchen Sie mehr, können wir einen anderen Wert mit Ihnen vereinbaren. Die Leiste unter dem Linkfeld zeigt, welcher Zähler gilt und wie viel davon verbraucht ist. Ausblenden versteckt eine Endzeile, entfernt sie aber nicht aus diesen Zählern.

## Weitere Anleitungen

- [Eine Datei per URL herunterladen](/integrations/remote-download)
- [Speichergrenzen verstehen](/uploading/storage-usage)

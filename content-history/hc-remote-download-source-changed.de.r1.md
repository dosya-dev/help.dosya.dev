---
{
  "articleId": "hc-remote-download-source-changed",
  "locale": "de",
  "revision": 1,
  "title": "Nach geänderter Quelldatei einen neuen Download starten",
  "summary": "Ersetzen Sie eine veränderliche Quell-URL nach abweichender Länge oder Validatorprüfung. Starten Sie einen neuen Download und prüfen Sie die neue Datei ab Byte null.",
  "category": "integrations",
  "articleSlug": "remote-download-source-changed",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal mit der veröffentlichten Implementierung abgeglichen: apps/web/src/pages/integrations/remote-download.tsx, apps/api/src/lib/remote-download/chunks.ts, apps/api/src/lib/remote-download/durable-object.ts. Die Produktionsansicht wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Die Anleitung beschreibt keine unveröffentlichten Funktionen.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "Download per URL Quelldatei geändert",
    "Download per URL Fehlerdetails",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "4655b68664fc2589958d315d03eb0868d03d65fe8c8bb493955f2e2d965cd455"
}
---
dosya prüft die Quelle vor der Übertragung und erwartet bis zum Abschluss dasselbe Objekt. Teilabrufe senden den starken ETag über `If-Range`. Eine Antwort `200` statt `206` zeigt, dass der Validator nicht mehr passt. Der Datenstrommodus vergleicht ebenfalls empfangene Bytes mit der geprüften Größe.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" alt="Notieren Sie erwartete Größe und Fortschritt und behalten Sie die gescheiterte Zeile als Beleg. Besorgen Sie eine URL für eine unveränderliche Fassung statt eines wechselnden Links zur neuesten Datei. Starten Sie bei Byte null neu. Räumen Sie erst auf, wenn die gespeicherte Bytezahl mit der endgültigen Quelle übereinstimmt." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Notieren Sie erwartete Größe und Fortschritt und behalten Sie die gescheiterte Zeile als Beleg. Besorgen Sie eine URL für eine unveränderliche Fassung statt eines wechselnden Links zur neuesten Datei. Starten Sie bei Byte null neu. Räumen Sie erst auf, wenn die gespeicherte Bytezahl mit der endgültigen Quelle übereinstimmt. <a class="workflow-map-full" href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-source-changed-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Behandeln Sie **Datei auf dem Quellserver geändert** als endgültigen Fehler. dosya bereinigt das Teilobjekt und setzt nicht mit gemischten Bytes aus zwei Fassungen fort.

Auch eine signierte URL kann veränderlich sein, wenn der Speicherdienst hinter derselben Adresse neue Inhalte erzeugt. Nutzen Sie eine unveränderliche Versions-URL oder einen frischen Export, dessen Inhalt während der gesamten Übertragung gleich bleibt.

## Schritte

1. Notieren Sie Dateinamen, erwartete Gesamtgröße und Fortschritt der gescheiterten Zeile. Lassen Sie sie bei der Quellprüfung sichtbar.
2. Fragen Sie den Quellinhaber, ob die Datei nach dem dosya-Start ersetzt, neu erzeugt, gekürzt oder noch hochgeladen wurde.
3. Stellen Sie die Quelldatei fertig. Besorgen Sie eine neue öffentliche HTTPS-URL zur endgültigen Version statt eines veränderlichen Endpunkts.
4. Testen Sie die URL privat. Die gemeldete Gesamtgröße muss über zwei Anfragen gleich bleiben. Eine Quelle mit Teilabrufen sollte `206` mit Gesamtgröße und starkem ETag liefern.
5. Starten Sie einen neuen Download per URL in den gewünschten Ordner. Die gescheiterte Zeile bietet keine Fortsetzung ab den Teildaten.
6. Bestätigen Sie **Fertig** und vergleichen Sie gespeicherte Bytezahl und endgültige Quelle. Blenden Sie erst dann die alte Zeile über ihr X aus.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referenz zu geänderten Quelldateien beim Download per URL: Übersichtsseite der dosya-Downloads per URL." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu geänderten Quelldateien beim Download per URL: Übersichtsseite der dosya-Downloads per URL. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die neue Übertragung beginnt bei Byte null und stammt vollständig aus einer Quellfassung. Aus Teildaten des geänderten Downloads wird keine dosya-Datei erstellt.

Schreibt der Speicherdienst dieselbe URL laufend neu, laden Sie das fertige Objekt lokal herunter und danach zu dosya hoch. Ein neuer Serverabruf derselben instabilen Adresse kann denselben endgültigen Fehler auslösen.

## Weitere Anleitungen

- [Fehler bei Downloads per URL beheben](/integrations/remote-download-errors)
- [Einen Download per URL starten](/integrations/remote-download-start)

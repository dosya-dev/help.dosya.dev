---
{
  "articleId": "hc-remote-download-unknown-size",
  "locale": "de",
  "revision": 1,
  "title": "Einen Download per URL mit unbekannter Größe beheben",
  "summary": "Nutzen Sie eine Quelle mit positivem Content-Length oder Gesamtwert in Content-Range. Laden Sie lokal herunter, wenn dosya keine unbekannte Bytezahl reservieren kann.",
  "category": "integrations",
  "articleSlug": "remote-download-unknown-size",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal mit der veröffentlichten Implementierung abgeglichen: apps/web/src/pages/integrations/remote-download.tsx, apps/api/src/lib/remote-download/probe.ts, apps/api/src/lib/remote-download/chunks.ts, apps/api/src/lib/remote-download/types.ts. Die Produktionsansicht wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Beschreibt keine unveröffentlichten Funktionen.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "Download per URL unbekannte Dateigröße",
    "Download per URL Fehlerdetails",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "20a21c43d191fdb75d3431cf213eb070d545124c0008f7991d469fbceb987628"
}
---
dosya benötigt die vollständige Bytezahl, um die Übertragungsart zu wählen und das Kontingent zu prüfen. Die Prüfung fordert `bytes=0-0` an. Bei `206` muss `Content-Range` eine numerische Gesamtgröße enthalten. Ohne Teilantwort braucht es einen numerischen `Content-Length`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" alt="Prüfen Sie nach den Weiterleitungen Status und Größen-Header der endgültigen Antwort. Bei 206 muss Content-Range eine positive Gesamtgröße statt eines Sterns melden. Bei 200 braucht es einen positiven Content-Length. Senden Sie einmal ab und prüfen Sie die echte Gesamtbytezahl der eingereihten Zeile." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie nach den Weiterleitungen Status und Größen-Header der endgültigen Antwort. Bei 206 muss Content-Range eine positive Gesamtgröße statt eines Sterns melden. Bei 200 braucht es einen positiven Content-Length. Senden Sie einmal ab und prüfen Sie die echte Gesamtbytezahl der eingereihten Zeile. <a class="workflow-map-full" href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Die Startmeldung lautet **The server didn’t report a file size, so this link can’t be fetched**. Die Prüfung scheitert, bevor ein Datensatz angelegt wird. Es gibt daher keine gescheiterte Zeile, und der Versuch verbraucht keinen täglichen Downloadplatz.

Null, negative, fehlende, ungültige oder in JavaScript nicht sicher darstellbare Gesamtwerte werden abgelehnt. `Transfer-Encoding: chunked` allein liefert nicht die Größe, die dosya für die Reservierung braucht.

## Schritte

1. Testen Sie den direkten HTTPS-Link ohne Ihre angemeldete Browsersitzung. Bestimmen Sie die endgültige Antwort nach allen Weiterleitungen.
2. Prüfen Sie die Antwort auf die Teilabfrage. Akzeptieren Sie `206` nur, wenn `Content-Range` mit einer positiven Gesamtgröße wie `/1048576` endet.
3. Bei `200` ist ein positiver dezimaler `Content-Length` erforderlich. Eine geschätzte Größe im Seitentext zählt nicht.
4. Erzeugen Sie beim Speicherdienst einen anderen Export- oder Download-Endpunkt, der einen dieser exakten Header meldet und Dateidaten statt HTML liefert.
5. Fügen Sie die Ersatz-URL im Downloadformular ein, wählen Sie den Zielordner und wählen Sie einmal **Datei abrufen**.
6. Bestätigen Sie **Download gestartet**. Prüfen Sie danach, ob die eingereihte Zeile eine echte Gesamtgröße statt `-` zeigt; erst dann können Sie sich auf die Übertragung verlassen.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referenz zu unbekannten Dateigrößen beim Download: Übersichtsseite der dosya-Downloads per URL." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu unbekannten Dateigrößen beim Download: Übersichtsseite der dosya-Downloads per URL. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Prüfung ermittelt eine positive bekannte Größe. dosya prüft Richtlinien und Kontingent und legt den Download an. Mit Teilabrufen sind bis zu 1 TB möglich, wenn zusätzlich ein starker ETag vorliegt. Der alternative Datenstrom ist auf 10 GiB begrenzt.

Kann die Quelle keine stabile Länge melden, laden Sie die Datei lokal herunter und anschließend normal zu dosya hoch. Die veröffentlichte API unterstützt keinen Download-Datenstrom mit unbekannter Länge.

## Weitere Anleitungen

- [Fehler bei Downloads per URL beheben](/integrations/remote-download-errors)
- [Einen Download per URL starten](/integrations/remote-download-start)

---
{
  "articleId": "hc-remote-download-direct-url",
  "locale": "de",
  "revision": 1,
  "title": "Eine direkte Datei-URL von einer Freigabeseite unterscheiden",
  "summary": "Prüfen Sie sicher, ob eine HTTPS-URL Dateidaten mit verlässlicher Größe liefert statt einer HTML-Freigabeseite, Anmeldeseite oder gesperrten Weiterleitungskette.",
  "category": "integrations",
  "articleSlug": "remote-download-direct-url",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal mit der veröffentlichten Implementierung abgeglichen: apps/web/src/pages/integrations/remote-download.tsx, apps/api/src/lib/remote-download/probe.ts, apps/api/src/lib/ssrf-guard.ts. Die Produktionsansicht wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Beschreibt keine unveröffentlichten Funktionen.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "Download per URL direkter Dateilink",
    "Download per URL Fehlerdetails",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "1150e8134b1169e54fdcb73030e26cce571049899607e0416e456b8648279960"
}
---
Das Downloadformular erwartet eine URL, die direkt Dateidaten liefert. dosya prüft sie mit `GET` und `Range: bytes=0-0`. HTML- und XHTML-Antworten gelten als Freigabeseiten, auch wenn der Browser eine Download-Schaltfläche zeigt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" alt="Öffnen Sie den Link ohne Cookies des Speicherdienstes und prüfen Sie die Dateidaten. Kontrollieren Sie jede Weiterleitung auf öffentliches HTTPS mit Port 443. Verlangen Sie eine Gesamtgröße in Content-Range oder Content-Length. Vergleichen Sie Namen und Größe des eingereihten Downloads mit der Originaldatei." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie den Link ohne Cookies des Speicherdienstes und prüfen Sie die Dateidaten. Kontrollieren Sie jede Weiterleitung auf öffentliches HTTPS mit Port 443. Verlangen Sie eine Gesamtgröße in Content-Range oder Content-Length. Vergleichen Sie Namen und Größe des eingereihten Downloads mit der Originaldatei. <a class="workflow-map-full" href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Verwenden Sie eine öffentliche HTTPS-URL auf Port 443, die Sie abrufen dürfen. Sie muss ohne Ihre Browsersitzung funktionieren. dosya übermittelt weder Cookies noch den interaktiven Anmeldestatus oder eigene Anfrage-Header.

Eine nutzbare Antwort meldet eine positive Gesamtgröße: bei `206` über `Content-Range`, sonst über einen numerischen `Content-Length`. dosya folgt höchstens fünf Weiterleitungen und prüft jede Zieladresse auf öffentlichen Zugriff.

## Schritte

1. Öffnen Sie den Link in einem privaten Browserfenster, in dem Sie beim Speicherdienst abgemeldet sind.
2. Verwerfen Sie Seiten, die eine Anmeldung verlangen, Freigabebedienelemente zeigen oder HTML statt der eigentlichen Dateiantwort liefern.
3. Prüfen Sie die endgültige HTTPS-Adresse nach allen Weiterleitungen. Sie darf weder lokalen Hostnamen noch private IP oder Port außer 443 verwenden.
4. Die Antwort muss eine positive Bytezahl melden. Ein in Blöcken übertragener Datenstrom ohne Gesamtgröße lässt sich für diesen Download nicht reservieren.
5. Fügen Sie die endgültige direkte URL unter **Integrationen → Direktdownload** ein. Wählen Sie das Ziel und **Datei abrufen**.
6. Bestätigen Sie **Download gestartet**. Vergleichen Sie vor dem Verlassen der Seite Dateinamen und Gesamtbytes der eingereihten Zeile mit der Datei des Speicherdienstes.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referenz zu direkten Datei-URLs und Freigabeseiten: Übersichtsseite der dosya-Downloads per URL." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu direkten Datei-URLs und Freigabeseiten: Übersichtsseite der dosya-Downloads per URL. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Prüfung nimmt die Antwort an, leitet den Namen aus `Content-Disposition` oder der endgültigen URL ab und erstellt einen Download mit bekannter Bytezahl. Der gespeicherte Name wird bereinigt und auf 200 Zeichen begrenzt.

**Kein direkter Dateilink** bedeutet, dass die Quelle HTML geliefert hat. **Quelle meldet HTTP N** bezeichnet einen HTTP-Fehlerstatus der endgültigen Antwort. Erzeugen Sie beim Speicherdienst eine Download-URL, statt die Freigabeseite des Dienstes erneut zu verwenden.

## Weitere Anleitungen

- [Fehler bei Downloads per URL beheben](/integrations/remote-download-errors)
- [Einen Download per URL starten](/integrations/remote-download-start)

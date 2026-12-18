---
{
  "articleId": "hc-remote-download-address-not-allowed",
  "locale": "de",
  "revision": 2,
  "title": "Eine unzulässige Adresse beim Download per URL beheben",
  "summary": "Ersetzen Sie lokale, private, umgeleitete oder unverschlüsselte Adressen durch eine öffentliche HTTPS-Datei-URL. Prüfen Sie, ob dosya den neuen Download annimmt.",
  "category": "integrations",
  "articleSlug": "remote-download-address-not-allowed",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-10-14 lokal mit der veröffentlichten Implementierung abgeglichen: apps/web/src/pages/integrations/remote-download.tsx, apps/api/src/lib/ssrf-guard.ts, apps/api/src/lib/remote-download/probe.ts, apps/api/src/pages/api/remote-downloads/index.ts. Die Produktionsansicht wird weiterhin über apps/web/src/router.tsx und die zugehörigen API-Handler bereitgestellt. Beschreibt keine unveröffentlichten Funktionen. Am 2026-12-18 für die tarifabhängigen Grenzen für Downloads per URL in apps/api/src/lib/remote-download/daily-cap.ts überarbeitet.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "Download per URL Adresse nicht zulässig",
    "Download per URL Fehlerdetails",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "6353497320193fd96ba56c6f91a1b8885fc28249782a2796204ab307bf00a845"
}
---
dosya nimmt für serverseitige Downloads nur öffentliche HTTPS-Quellen an. Die Adressprüfung lehnt unsichere Eingaben ab, bevor eine Zeile angelegt wird. Der Hinweis **This address isn’t allowed** erscheint daher unter **Der Download ließ sich nicht starten.**, ohne gescheiterten Tabelleneintrag.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" alt="Prüfen Sie Schema, Host, Port und Ziel jeder Weiterleitung. Verwenden Sie öffentliches HTTPS auf Port 443 statt lokaler oder privater Ziele. Senden Sie die Datei-URL einmal ab. Bestätigen Sie die Erfolgsmeldung und eine neue eingereihte Zeile." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie Schema, Host, Port und Ziel jeder Weiterleitung. Verwenden Sie öffentliches HTTPS auf Port 443 statt lokaler oder privater Ziele. Senden Sie die Datei-URL einmal ab. Bestätigen Sie die Erfolgsmeldung und eine neue eingereihte Zeile. <a class="workflow-map-full" href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-address-not-allowed-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Öffnen Sie **Integrationen → Direktdownload** im gewünschten Workspace. Sie benötigen eine Mitgliedschaft und die Rollenberechtigung, Dateien hinzuzufügen. Verwenden Sie eine Quell-URL, deren Inhaber den Abruf durch den dosya-Server zulässt.

Die Prüfung lehnt andere Protokolle als HTTPS, ausdrücklich angegebene Ports außer `443` und Hosts mit `localhost`, `.local` oder `.internal` ab. Bei IPv4 sind Loopback, private und Link-Local-Adressen, Carrier-Grade-NAT, der dosya-Ursprungsserver sowie der Multicast- und reservierte Bereich `224.0.0.0/3` gesperrt. Bei IPv6 gilt dies für `::`, `::1`, `fc00::/7`, `fe80::/10` und eingebettete gesperrte IPv4-Adressen in gemappten oder kompatiblen Formen. DNS-Antworten und jedes Weiterleitungsziel werden ebenfalls geprüft. Bis zu fünf Weiterleitungen sind erlaubt.

## Schritte

1. Kopieren Sie die abgelehnte Adresse in eine private Notiz. Bestimmen Sie Schema, Hostname, gegebenenfalls Port und Weiterleitungsziel, ohne enthaltene Token offenzulegen.
2. Ersetzen Sie `http://` durch eine echte, vom Dienst ausgestellte `https://`-Download-URL. Bloßes Ändern des Texts hilft nicht, wenn das HTTPS-Ziel weiter zu einer gesperrten Adresse aufgelöst wird.
3. Entfernen Sie Ports außer 443. Vermeiden Sie lokale Rechnernamen, Routeradressen, private Cloud-Endpunkte und Weiterleitungen ins interne Netz.
4. Testen Sie die Ersatzadresse in einem privaten Browserfenster. Sie muss ohne VPN, lokales DNS, Cookies oder interaktive Anmeldung eine öffentliche Datei liefern.
5. Fügen Sie die neue Adresse im Downloadformular ein. Behalten Sie das gewünschte Ziel und wählen Sie **Datei abrufen** einmal.
6. Bestätigen Sie **Download gestartet** und eine neue **Queued**-Zeile. Prüfen Sie bei derselben Ablehnung alle Weiterleitungen, statt die ursprüngliche URL wiederholt abzusenden.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Referenz zu einer unzulässigen Downloadadresse: Übersichtsseite der dosya-Downloads per URL." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zu einer unzulässigen Downloadadresse: Übersichtsseite der dosya-Downloads per URL. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

dosya nimmt die öffentliche HTTPS-Quelle an und legt den Download in die Warteschlange. Nach der Erfolgsmeldung können Sie den Browser schließen. Die Übertragung läuft auf den dosya-Servern.

Scheitert die DNS-Auflösung, erscheint **Couldn’t reach that URL**. Eine öffentliche URL mit Weiterleitung zu einem privaten Ziel bleibt dagegen unzulässig. Da kein Datensatz angelegt wurde, belegt ein blockierter Versuch weder einen aktiven Platz noch einen Platz in einem der 24-Stunden-Zähler für Downloads per URL.

## Weitere Anleitungen

- [Fehler bei Downloads per URL beheben](/integrations/remote-download-errors)
- [Einen Download per URL starten](/integrations/remote-download-start)

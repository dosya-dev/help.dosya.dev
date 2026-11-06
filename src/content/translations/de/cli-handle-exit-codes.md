---
{
  "articleId": "hc-cli-handle-exit-codes",
  "locale": "de",
  "revision": 1,
  "title": "Exit-Codes der dosya-CLI behandeln",
  "summary": "Steuern Sie Skripte nach CLI-Exit-Codes und bewahren Sie stderr auf. Unterscheiden Sie Nutzungs-, Anmelde-, Netzwerk-, Berechtigungs- und Wartungsfehler.",
  "category": "developers",
  "articleSlug": "cli-handle-exit-codes",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/cli/src/index.ts; apps/cli/src/output.ts; apps/cli/src/errors.ts; apps/cli/src/client.ts; apps/cli/src/commands/rm.ts; apps/cli/src/commands/mv.ts; apps/cli/src/commands/download.ts; apps/cli/src/commands/sync.ts geprüft. Keine Produktionsbefehle ausgeführt.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "CLI-Exit-Codes behandeln",
    "dosya-CLI-Automatisierung",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b7330c2bfd19550370d46d3a48f6924867223838f6b151ec34d2cf6544cde19"
}
---
Die dosya-CLI nutzt feste Prozessstatus für Automatisierung: 0 Erfolg, 1 allgemeiner Fehler, 2 Nutzung, 3 Anmeldung, 4 Netzwerk, 5 verboten und 75 Wartung. Bei Signalen gelten 130 für SIGINT und 143 für SIGTERM.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" alt="Vier Schritte: Ausgaben und Status erfassen, JSON-Ergebnisse eines --json-Aufrufs mit Exit 1 auswerten, Nutzungs- oder Anmeldefehler einordnen und Wartung neu einplanen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Erfassen Sie Ausgaben und Status. Werten Sie befehlsspezifisches JSON aus einem `--json`-Aufruf aus, der bei Teilfehlern mit 1 endet. Ordnen Sie Nutzungs- und Anmeldefehler ein und planen Sie Wartung neu ein. <a class="workflow-map-full" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Erfassen Sie stdout, stderr und `$?` getrennt. Normaler Text und JSON nutzen stdout. Diagnose, Warnungen, Debug-Ausgabe und Fortschritt nutzen stderr.
- Legen Sie wiederholbare Fehlerklassen fest. Anmelde- und Berechtigungsfehler brauchen Korrektur statt enger Wiederholungsschleifen.
- Eine 503-Antwort mit Code `surface_disabled` führt direkt zu Wartungs-Exit 75.

## Schritte

1. Leiten Sie stdout nicht direkt an einen anderen Prozess weiter. Sichern Sie zuerst beide Ausgaben und den ursprünglichen Exit-Code.
2. Werten Sie den Status 0 als Erfolg. Bei Sammelbefehlen mit `--json` liefern fehlgeschlagene Elemente normalerweise ein befehlsspezifisches JSON-Ergebnis und Exit 1. Lesen Sie das Ergebnis, um Erfolgszahlen und Fehlerdetails zu behalten.
3. Ordnen Sie 2 falscher Syntax oder Argumenten zu, 3 fehlenden oder abgelehnten Zugangsdaten und 5 angemeldeten Aufrufenden ohne Berechtigung.
4. Ordnen Sie 4 Transport- oder Verbindungsfehlern zu. Wiederholen Sie begrenzt nur sicher wiederholbare Befehle.
5. Ordnen Sie 75 vorübergehender Wartung zu, auch `surface_disabled`. Planen Sie nach einer betrieblich freigegebenen Wartezeit neu, statt einen endgültigen Konfigurationsfehler anzunehmen.
6. Erfassen Sie stderr und numerischen Status. Behalten Sie 130 und 143 als Abbrüche, damit die Zeitsteuerung unterbrochene Jobs nicht als Anwendungsfehler einordnet.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="dosya-CLI-Übersicht mit Installations- und Befehlsreferenzen zur Behandlung von Exit-Codes." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>dosya-CLI-Übersicht mit Installations- und Befehlsreferenzen zur Behandlung von Exit-Codes. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Automatisierung verzweigt nach dem ursprünglichen numerischen Status und bewahrt lesbare Diagnosen aus stderr auf. Sie errät Nutzung, Anmeldung, Netzwerk, Verbot oder Wartung nie aus dem Meldungstext.

## Fehlerbehebung

**Eine Pipeline meldet den Parserstatus.** Sichern Sie den dosya-Prozessstatus vor `jq` oder aktivieren Sie bewusst die Statusbehandlung der Shell-Pipeline.

**Exit 1 liefert wenig Details.** Prüfen Sie stderr. Das ist die allgemeine Klasse für Fehler ohne genauere Statuszuordnung.

**Eine Wiederholung könnte Daten doppelt ändern.** Prüfen Sie zuerst den entfernten Zustand. Der Exit-Code nennt die Fehlerklasse, nicht ob der Server vor Verbindungsende bereits gespeichert hat.

## Weitere Anleitungen

- [Die dosya-CLI anmelden](/developers/cli-authenticate)
- [CLI-JSON-Ausgabe nutzen](/developers/cli-json-output)

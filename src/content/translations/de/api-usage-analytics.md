---
{
  "articleId": "hc-api-usage-analytics",
  "locale": "de",
  "revision": 1,
  "title": "dosya-API-Nutzungsanalysen prüfen",
  "summary": "Filtern Sie kontoweite API-Analysen nach API-Schlüssel und Zeitraum. Prüfen Sie Anfrage- und Fehlerzahlen sowie REST- und S3-Protokolle in Seiten zu 50 Zeilen.",
  "category": "developers",
  "articleSlug": "api-usage-analytics",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal anhand von apps/web/src/pages/api-analytics.tsx, apps/api/src/pages/api/me/api-analytics/series.ts, apps/api/src/pages/api/me/api-analytics/logs.ts, apps/api/src/lib/api-analytics.ts quellengeprüft. Der beschriebene Vorgang wurde für diese Fassung noch nicht in Produktion geprüft.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "API-Nutzungsanalyse",
    "Entwicklerbetrieb",
    "dosya-Hilfe",
    "Cloud-Speicher-API"
  ],
  "sourceRevision": 5,
  "sourceHash": "339b2dfc32758b730c5c8875a7410c25cfb5a295e33b5d8beeb4e2081eca1898"
}
---
API-Analysen gelten für das Konto, nicht nur für den aktiven Workspace. Öffnen Sie Analyse über eine API-Schlüsselkarte im Profil. Wählen Sie alle eigenen oder einen eigenen API-Schlüssel.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" alt="Vier Schritte: API-Analyse öffnen, einen kontoeigenen API-Schlüssel wählen, Zeitraum und Gesamtzahlen prüfen und letzte Anfragen seitenweise lesen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: API-Analyse öffnen, einen kontoeigenen API-Schlüssel wählen, Zeitraum und Gesamtzahlen prüfen und letzte Anfragen seitenweise lesen. <a class="workflow-map-full" href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Melden Sie sich im Browser an. Die Seite nutzt die Websitzung, keinen API-Schlüssel in der Anfrage.
- Neue Aktivität kann ein bis zwei Minuten verzögert erscheinen.
- Wählen Sie den Zeitraum: 24 Stunden nutzen Stundenblöcke, 7 Tage Sechsstundenblöcke und 30 Tage Tagesblöcke.

## Schritte

1. Öffnen Sie **Profil**, suchen Sie die passende API-Schlüsselkarte und wählen Sie **Analyse**. Für einen API-Schlüssel enthält die Route `?key=`.
2. Wählen Sie **Alle Schlüssel** für das Konto oder einen eigenen API-Schlüssel. Workspace-Wechsel verändern diesen Kontofilter nicht.
3. Wählen Sie **24 Std.**, **7 Tage** oder **30 Tage** und lesen Sie **Anfragen** und **Fehler**. Als Fehler zählen Antworten ab Status 400.
4. Prüfen Sie **Anfragen im Zeitverlauf** mit der Blockgröße des Zeitraums. Vergleichen Sie eine Spitze mit dem Bereitstellungszeitpunkt, bevor Sie sie einer Route zuordnen.
5. Lesen Sie **Letzte Anfragen**: Zeit, optional API-Schlüssel, Aktion, Quelle, Status, IP-Adresse, Land und Client. Geben Sie IP-Angaben nicht in öffentlichen Tickets weiter.
6. **Mehr laden** ruft weitere 50 Zeilen ab. Sichern Sie gewählten API-Schlüssel, Zeitraum, Zeitpunkte, Status und Aktionen als Untersuchungsnachweis.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="dosya-Entwicklerübersicht mit API- und SDK-Einstiegen zur API-Nutzungsanalyse." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Entwicklerübersicht liefert die in dieser Anleitung erwähnten API- und SDK-Einstiege. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Gesamtzahlen, Zeitreihe und Anfrageseiten entsprechen dem gewählten Kontofilter und Zeitraum. Neue Aufrufe können mit der üblichen Verzögerung von ein bis zwei Minuten erscheinen.

## Fehlerbehebung

**Die Seite meldet `Analytics temporarily unavailable`.** Die Anfrage lieferte 502. Versuchen Sie später erneut, ohne funktionierende Zugangsdaten zu ersetzen.

**Eine Anfrage fehlt.** Warten Sie zwei Minuten. Prüfen Sie, ob das Konto den API-Schlüssel hält, erweitern Sie den Zeitraum und laden Sie mehr Zeilen.

**Die Zahlen weichen von einem Workspace ab.** Die Übersicht folgt kontoeigenen API-Schlüsseln über Workspace-Grenzen hinweg. Filtern Sie nach dem dort genutzten API-Schlüssel.

## Weitere Anleitungen

- [REST-API-Schnellstart](/developers/rest-api-quickstart)
- [Webhook-Zustellungen prüfen](/developers/webhook-deliveries)

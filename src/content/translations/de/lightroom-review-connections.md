---
{
  "articleId": "hc-lightroom-review-connections",
  "locale": "de",
  "revision": 1,
  "title": "Verbundene Lightroom-Kataloge prüfen",
  "summary": "Prüfen Sie Computer, Verbindungsalter und letzte Nutzung jedes Lightroom-Katalogs. Erkennen Sie veraltete Einträge, bevor Sie den passenden Katalog-API-Schlüssel widerrufen.",
  "category": "integrations",
  "articleSlug": "lightroom-review-connections",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand folgender Quellen geprüft: apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/me/api-keys/index.ts, apps/api/src/lib/lightroom/connect.ts. Die Tabelle für das gesamte Konto wurde nicht in der Produktionsumgebung geöffnet.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroom Verbindungen prüfen",
    "Lightroom Classic einrichten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "d1e765aee5ed6e5d02514c59d39f5a6823dea1c30831ea15c851731e84b4cd8c"
}
---
Die Webseite **Integrationen → Lightroom Classic** listet Katalog-Zugangsdaten aus dem Verbindungsablauf des Plugins auf. Die Tabelle gilt für das ganze Konto. Ein aktiver Workspace-Wechsel betrifft die Galerietabelle darunter und ändert nicht die angezeigten Lightroom-Verbindungen.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" alt="Vier Schritte: Lightroom-Computer zuordnen, Verbindungsalter und Zuletzt verwendet lesen und die genaue veraltete Katalogzeile notieren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Lightroom-Computer zuordnen, Verbindungsalter und Zuletzt verwendet lesen und die genaue veraltete Katalogzeile notieren. <a class="workflow-map-full" href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-connections-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Melden Sie sich bei dem dosya-Konto an, das Lightroom freigegeben hat. Öffnen Sie **Integrationen → Lightroom Classic**.
2. Ordnen Sie unter **Ihre Lightroom-Verbindungen** jeden **Computer**-Namen einer Lightroom-Classic-Installation zu, die Sie noch kontrollieren. Angezeigt wird der API-Schlüssel-Name nach `Lightroom Classic:`.
3. Lesen Sie die relative Altersangabe der Verbindung unter dem Computernamen. Unterscheiden Sie zwischen dem Erstellungszeitpunkt des API-Schlüssels und der Katalognutzung. Die Angabe bezieht sich auf die Erstellung des API-Schlüssels, nicht auf das Datum der Katalogdatei.
4. Vergleichen Sie **Zuletzt verwendet** mit jüngsten Veröffentlichungen. **Nie** bedeutet, dass für diese gespeicherte Verbindung noch keine authentifizierte Nutzung erfasst ist.
5. Zeigt die Tabelle **Noch kein Katalog verbunden. Folgen Sie den Schritten unten, um einen zu verbinden.**, prüfen Sie vor einer weiteren Verbindung, ob Sie das richtige dosya-Konto geöffnet haben.
6. Notieren Sie vor Öffnen des Aktionsmenüs die genaue veraltete Computerzeile. Mehrere Katalogverbindungen können ähnliche Gerätenamen haben. Der Widerruf wirkt sofort.

Eine neue Lightroom-Verbindung erfordert eine Workspace-Mitgliedschaft ohne Ordnerbeschränkung mit `upload_files`, `create_share_links` und `create_folders`. Die Zustimmung erstellt außerdem einen API-Schlüssel und unterliegt daher der API-Schlüssel-Grenze des Kontos.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referenz zum Prüfen verbundener Lightroom-Kataloge: Titelkarte der Lightroom Classic-Integration mit Blendenillustration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Prüfen verbundener Lightroom-Kataloge: Titelkarte der Lightroom Classic-Integration mit Blendenillustration. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Jede aktive Lightroom-Installation hat eine erkennbare Computerzeile mit plausiblen Verbindungs- und Nutzungszeiten. Unbekannte, doppelte oder veraltete Zeilen wurden für einen gezielten Widerruf identifiziert und werden nicht mit Galerien im aktiven Workspace verwechselt.

**Ihre Verbindungen ließen sich nicht laden. Versuchen Sie es erneut.** bedeutet, dass die API-Schlüssel-Liste nicht abgerufen werden konnte. Es beweist nicht, dass alle Kataloge getrennt sind. Laden Sie angemeldet neu und sichern Sie die Zeilennamen vor Änderungen.

## Weitere Anleitungen

- [API-Schlüssel erstellen und verwalten](/developers/api-key)
- [Eine dosya-App wählen](/account/choose-app)

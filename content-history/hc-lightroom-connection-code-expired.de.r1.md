---
{
  "articleId": "hc-lightroom-connection-code-expired",
  "locale": "de",
  "revision": 1,
  "title": "Einen ungültigen Lightroom-Verbindungscode ersetzen",
  "summary": "Ersetzen Sie eine ungültige Lightroom-Zustimmungsanfrage durch einen neuen Zehn-Minuten-Code. Stimmen Sie einmal zu und prüfen Sie die neue Workspace-Verbindung.",
  "category": "integrations",
  "articleSlug": "lightroom-connection-code-expired",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung: Am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/api/src/lib/lightroom/connect.ts, apps/api/src/pages/api/lightroom/connect/poll.ts, apps/web/src/pages/connect/lightroom.tsx quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom Verbindungscode ungültig",
    "Lightroom Fehlerbehebung bei Verbindung und Veröffentlichung",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "2a1d888e83da4c5690a8d44eab3a99736dd346805f908f6cbd30ff8dc4d3e128"
}
---
Jede Lightroom-Verbindungsanfrage gilt 600 Sekunden. Eine ungültige, abgelehnte oder bereits verbrauchte Anfrage ist endgültig beendet. Das Plugin kann sie nicht verlängern und der Browser fordert zum Neustart auf.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" alt="Vier Schritte: Die ungültige Lightroom-Anfrage schließen; ihr alter Code ist nicht mehr nutzbar. Den neuen Browser-Code vergleichen und ältere Tabs ignorieren. Auf Connected to dosya warten; eine verbrauchte Anfrage nicht erneut nutzen. Mit Check connection den neuen Workspace-API-Schlüssel prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Die ungültige Anfrage schließen; ihr alter Code ist nicht mehr nutzbar“ und endet mit „Nach Zustimmung Check connection ausführen und den neuen Workspace-API-Schlüssel prüfen“. <a class="workflow-map-full" href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Schließen Sie den erfolglosen Fortschrittsdialog, nachdem Lightroom `The connection request expired. Start again.` meldet. Ein alter Browser-Tab kann stattdessen **Diese Anfrage ist nicht mehr gültig.** zeigen.
2. Öffnen Sie erneut **File > Plug-in Manager > dosya.dev** und wählen Sie **Connect...**. So entstehen ein anderer Anfragetoken und achtstelliger Code.
3. Warten Sie auf den neuen Browser-Tab. Sein Code muss genau zum neuen Lightroom-Dialog passen. Stimmen Sie im älteren Tab auch dann nicht zu, wenn er noch offen ist.
4. Wählen Sie den gewünschten Wert für **Galerien im Workspace veröffentlichen** und dann **Zulassen**, bevor das neue Zeitfenster von 10 Minuten endet.
5. Lassen Sie Lightroom weiter abfragen, bis **Connected to dosya** erscheint. `This connection request was already used. Start again.` bedeutet, dass eine andere Abfrage die Anfrage bereits verbraucht hat.
6. Führen Sie **Check connection** aus und prüfen Sie Konto und Workspace. Verhindert die API-Schlüssel-Grenze die Freigabe, widerrufen Sie einen ungenutzten API-Schlüssel unter **Settings > API keys** und starten Sie eine weitere Anfrage.

**Weitere endgültige Meldungen.** `The connection was declined in the browser.` folgt auf **Ablehnen**. `Canceled.` bedeutet, dass der Lightroom-Fortschrittsdialog abgebrochen wurde. Keines dieser Ergebnisse speichert einen nutzbaren API-Schlüssel.

**Vorübergehende Fehler.** Ein Netzwerk- oder Serverfehler bei der Abfrage verwirft die Anfrage nicht sofort. Die Abfragen laufen bis zur Frist weiter. Wiederholtes **Connect...** erstellt weitere laufende Anfragen und erhöht die Gefahr, dem falschen Code zuzustimmen.

## Erwartetes Ergebnis

Nur die neue Anfrage wird freigegeben und verbraucht. Lightroom speichert ihren ausgestellten API-Schlüssel. **Check connection** meldet den gewählten Workspace ohne Gültigkeitsfehler.

## Weitere Anleitungen

- [Lightroom verbinden](/integrations/lightroom-connect-catalog)
- [Eine Lightroom-Galerie veröffentlichen](/integrations/lightroom-publish-gallery)

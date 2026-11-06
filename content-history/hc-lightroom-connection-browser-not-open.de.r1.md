---
{
  "articleId": "hc-lightroom-connection-browser-not-open",
  "locale": "de",
  "revision": 1,
  "title": "Eine nicht öffnende Lightroom-Verbindungsseite aufrufen",
  "summary": "Öffnen Sie die offizielle Code-URL selbst, wenn Lightroom den Browser nicht starten kann. Stimmen Sie zu und lassen Sie den Abfragedialog geöffnet.",
  "category": "integrations",
  "articleSlug": "lightroom-connection-browser-not-open",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung: Am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaHttp.lua, apps/api/src/lib/lightroom/connect.ts, apps/web/src/pages/connect/lightroom.tsx quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom-Browser für Verbindung öffnet sich nicht",
    "Lightroom Fehlerbehebung bei Verbindung und Veröffentlichung",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "96c1700a94fcbed6450973fe3cd5ccc67410a57633f5a3f6363029773ba5e5ca"
}
---
Lightroom bittet das Betriebssystem, die Zustimmungs-URL zu öffnen. Misslingt der Start, zeigt das Plugin weder die URL noch eine Kopierschaltfläche. Der Dialog zeigt aber den Code. Damit können Sie die offizielle Route zusammensetzen, ohne die laufende Anfrage abzubrechen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" alt="Vier Schritte: Lightroom-Verbindungsdialog offen lassen und XXXX-XXXX von Hand abschreiben. Die offizielle Route öffnen, anmelden und den Abfragewert des Parameters code beibehalten. Zum Abfragedialog zurückkehren und auf Connected to dosya warten. Nach zehn Minuten eine neue Anfrage starten und nie den alten Code wiederverwenden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Verbindungsdialog offen lassen und XXXX-XXXX von Hand abschreiben“ und endet mit „Nach zehn Minuten eine neue Anfrage starten und nie den alten Code wiederverwenden“. <a class="workflow-map-full" href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Lassen Sie **Connect to dosya** offen und schreiben Sie den angezeigten Code `XXXX-XXXX` von Hand ab. Abbrechen beendet die lokalen Abfragen, obwohl die Serveranfrage noch ausstehen kann.
2. Öffnen Sie selbst einen aktuellen Browser. Geben Sie `https://app.dosya.dev/connect/lightroom?code=XXXX-XXXX` ein und ersetzen Sie den Platzhalter durch den genauen Lightroom-Code.
3. Melden Sie sich mit einer normalen Kontoinhaber-Sitzung an. Meldet die Seite eine unvollständige Anfrage, prüfen Sie den Abfragewert `code=`. Behalten Sie den Bindestrich bei oder geben Sie dieselben acht Zeichen ein.
4. Vergleichen Sie den großen Browser-Code mit Lightroom und wählen Sie den gewünschten Workspace. Wählen Sie **Zulassen** nur, wenn der Gerätename zu Ihrem Lightroom Classic-Computer gehört.
5. Kehren Sie zu Lightroom zurück und lassen Sie den Fortschrittsdialog offen. Es fragt alle 3 Sekunden ab und sollte nach Empfang des einmaligen API-Schlüssels **Connected to dosya** zeigen.
6. Starten Sie nach 10 Minuten erneut **Connect...**. Eine ungültige URL lässt sich nicht reaktivieren. Verwenden Sie ihren Code nicht erneut.

**Warum der Browser geschlossen bleiben kann.** Das Plugin übergibt direkt an Lightrooms `LrHttp.openUrlInBrowser`. Es gibt weder einen Browser im Plugin noch einen Callback zu Lightroom. Fehler bei Standardbrowser und URL-Handler des Betriebssystems liegen daher außerhalb des Zustimmungsdienstes.

**Geben Sie die URL nicht weiter.** Die Seite warnt, dass Empfänger eines zugesandten Links **Ablehnen** wählen sollen. Der Codevergleich auf beiden Oberflächen verbindet Ihre bewusste lokale Aktion mit der Zustimmung im Browser.

## Erwartetes Ergebnis

Die von Hand geöffnete Zustimmungsseite akzeptiert den noch gültigen Code. Lightroom erhält die Freigabe vor Gültigkeitsende und nennt im Kontobereich den gewählten Workspace.

## Weitere Anleitungen

- [Lightroom verbinden](/integrations/lightroom-connect-catalog)
- [Eine Lightroom-Galerie veröffentlichen](/integrations/lightroom-publish-gallery)

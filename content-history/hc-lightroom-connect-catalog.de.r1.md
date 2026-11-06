---
{
  "articleId": "hc-lightroom-connect-catalog",
  "locale": "de",
  "revision": 1,
  "title": "Einen Lightroom-Katalog mit dosya verbinden",
  "summary": "Verbinden Sie Lightroom Classic per Browser-Zustimmung innerhalb von zehn Minuten. Prüfen Sie den achtstelligen Code, wählen Sie einen Workspace und bestätigen Sie das gespeicherte Konto.",
  "category": "integrations",
  "articleSlug": "lightroom-connect-catalog",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/api/src/lib/lightroom/connect.ts, apps/web/src/pages/connect/lightroom.tsx, apps/api/src/pages/api/lightroom/connect/decide.ts quellengeprüft. Das Produktionsverhalten wurde nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroom-Katalog verbinden",
    "Lightroom Classic einrichten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "72158d6b91ddce90cdd97338383e5c21bf679d00ca98be42aaaee5e340d15b9e"
}
---
Das Plugin nutzt ein Gerätecode-Verfahren, da Lightroom Classic keine Browser-Weiterleitung empfangen kann. Eine Anfrage gilt 600 Sekunden. Das Plugin fragt alle 3 Sekunden ab. Die Web-Zustimmung erstellt einen separaten API-Schlüssel mit Vollzugriff für den gewählten Workspace.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" alt="Vier Schritte: Connect in Plug-in Manager wählen und eine Zehn-Minuten-Anfrage starten. Als Kontoinhaber anmelden; keine Sitzung mit fremder Identität und keine Anmeldung per API-Schlüssel. Lightroom im Abstand von drei Sekunden weiter abfragen lassen. Connected as und Workspace ablesen, Check connection einmal ausführen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Connect in Plug-in Manager wählen und eine Zehn-Minuten-Anfrage starten“ und endet mit „Connected as und Workspace lesen, Check connection einmal ausführen“. <a class="workflow-map-full" href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie in Lightroom Classic **File > Plug-in Manager**. Wählen Sie **dosya.dev** und im Bereich **dosya account** **Connect...**.
2. Lassen Sie **Connect to dosya** offen. Nach Erstellen der Anfrage zeigt der Dialog `Waiting for approval in your browser, code XXXX-XXXX`.
3. Melden Sie sich im geöffneten Browser als Kontoinhaber an. Impersonierte Sitzungen, API-Schlüssel-Authentifizierung und ordnerbeschränkte Mitgliedschaften können diese Verbindung nicht freigeben.
4. Der achtstellige Browser-Code muss genau zu Lightroom passen. Wählen Sie **Galerien im Workspace veröffentlichen** und **Zulassen**. Wählen Sie **Ablehnen**, wenn die Anfrage nicht von Ihnen stammt.
5. Warten Sie auf die Lightroom-Abfragen. Vorübergehende Netzwerk- oder Serverfehler werden bis zur 10-Minuten-Frist wiederholt. Eine Anfragelimit-Antwort erhöht den Abstand um 2 Sekunden, auf höchstens 30 Sekunden.
6. Bestätigen Sie **Connected to dosya** und lesen Sie `Connected as <user>, workspace <name>`. Nutzen Sie **Check connection** einmal, falls Sie Server- und Speicherstatus frisch prüfen möchten.

**Erforderliche Berechtigungen.** Die Zustimmung braucht eine uneingeschränkte Workspace-Mitgliedschaft mit `upload_files`, `create_folders` und `create_share_links`. Bei erreichter API-Schlüssel-Grenze des Kontos lehnt die Seite ab und verweist auf **Settings > API keys**.

**Sicherheitsnachweis.** Die erste Abfrage nach Zustimmung erhält den Klartext-API-Schlüssel einmal, speichert ihn im Passwortspeicher von Lightroom und verbraucht die Anfrage. dosya erfasst die API-Schlüssel-Erstellung und sendet dieselbe verpflichtende Integrationsmitteilung wie bei anderen neuen API-Schlüsseln.

## Erwartetes Ergebnis

Lightroom meldet die gewünschte Identität und den Workspace als verbunden. **Check connection** gelingt. Der Browser fordert zur Rückkehr zu Lightroom Classic und zum Schließen des Tabs auf.

## Weitere Anleitungen

- [API-Schlüssel erstellen und verwalten](/developers/api-key)
- [Eine dosya-App wählen](/account/choose-app)

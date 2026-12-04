---
{
  "articleId": "hc-lightroom-revoke-connection",
  "locale": "de",
  "revision": 2,
  "title": "Eine Lightroom-Katalogverbindung widerrufen",
  "summary": "Widerrufen Sie den API-Schlüssel eines Lightroom-Katalogs. Prüfen Sie die sofortige Abmeldung des Computers und warum zuvor veröffentlichte Galerien online bleiben.",
  "category": "integrations",
  "articleSlug": "lightroom-revoke-connection",
  "status": "published",
  "lastReviewed": "2026-12-03",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/pages/api/lightroom/connection.ts, apps/api/src/lib/lightroom/connect.ts quellengeprüft. Das Verhalten in Produktion wurde nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroom Verbindung widerrufen",
    "Lightroom Classic einrichten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "1c713ec390378722bf50a4eaa7a188ff2c9c5fb976375519621bf347e31d1b97"
}
---
Der Widerruf einer Lightroom-Verbindung löscht den für diesen Computer erstellten API-Schlüssel. Nach der Cache-Invalidierung wird der Katalog sofort abgemeldet. Galerielinks werden nicht widerrufen und bereits veröffentlichte Dateien nicht entfernt.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" alt="Vier Schritte: Lightroom-Katalogzeile zuordnen, Widerrufen wählen, die Warnung lesen und Verbindung widerrufen bestätigen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Lightroom-Katalogzeile zuordnen, Widerrufen wählen, die Warnung lesen und Verbindung widerrufen bestätigen. <a class="workflow-map-full" href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-revoke-connection-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Integrationen → Lightroom Classic** im dosya-Konto, das den Katalog freigegeben hat.
2. Ordnen Sie unter **Ihre Lightroom-Verbindungen** die Werte **Computer**, **Verbunden** und **Zuletzt verwendet** der Installation zu, die nicht mehr veröffentlichen soll.
3. Öffnen Sie deren Aktionsmenü und wählen Sie **Widerrufen**.
4. Lesen Sie **Verbindung zu _Computer_ widerrufen?** und die Warnung: **Nach der Bestätigung wird Lightroom Classic auf diesem Computer abgemeldet und kann nicht mehr veröffentlichen. Bereits veröffentlichte Galerien bleiben online.**
5. Wählen Sie einmal die löschende Schaltfläche **Widerrufen**. Warten Sie auf **Verbindung widerrufen — Dieser Katalog ist nicht mehr mit dosya verbunden.**. Die Zeile sollte ohne Neuladen verschwinden.
6. Aktualisieren Sie auf dem betroffenen Computer den Status mit einer harmlosen Abfrage. Soll der Katalog wieder veröffentlichen, verbinden Sie ihn erneut über die Browser-Zustimmung. Der widerrufene API-Schlüssel lässt sich nicht wiederherstellen.

Diese Aktion entfernt einen API-Schlüssel, nicht Lightroom-Katalog, Sammlung, Galerie, Freigabe-URL oder gespeichertes Foto. Erneutes Verbinden erstellt neue Zugangsdaten und erfordert weiterhin die Workspace-Berechtigungen für Uploads, Ordner und Freigabelinks.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Referenz zum Widerrufen einer Lightroom-Katalogverbindung: Titelkarte der Lightroom Classic-Integration mit Blendenillustration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Widerrufen einer Lightroom-Katalogverbindung: Titelkarte der Lightroom Classic-Integration mit Blendenillustration. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die gewählte Verbindungszeile verschwindet und diese Lightroom-Installation kann sich nicht mehr authentifizieren. Zuvor veröffentlichte Galerien bleiben nach ihren eigenen Regeln für Linkgültigkeit, Passwort und Widerruf erreichbar.

Die Meldung **Widerruf nicht möglich.** lässt die Zeile stehen und enthält die Servermeldung. Sehen Sie den Zugriff erst dann als beendet an, wenn die Erfolgsmeldung erscheint oder der API-Schlüssel unter **Profil → API-Schlüssel** fehlt.

## Weitere Anleitungen

- [API-Schlüssel erstellen und verwalten](/developers/api-key)
- [Eine dosya-App wählen](/account/choose-app)

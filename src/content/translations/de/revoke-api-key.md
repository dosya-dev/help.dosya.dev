---
{
  "articleId": "hc-api-key-revoke",
  "locale": "de",
  "revision": 1,
  "title": "Einen API-Schlüssel widerrufen und ersetzen",
  "summary": "Erkennen Sie den API-Schlüssel an Name und Präfix. Wählen Sie je nach Vorfall eine Reihenfolge für den Ersatz und prüfen Sie nach dem Widerruf, ob das alte Geheimnis abgelehnt wird.",
  "category": "developers",
  "articleSlug": "revoke-api-key",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts quellengeprüft. Der API-Schlüsselvorgang wurde für diese Fassung noch nicht in Produktion geprüft.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "API-Schlüssel widerrufen",
    "API-Schlüssel rotieren",
    "Zugangsdaten ersetzen",
    "offengelegter Token",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "5a31bf75dcd441e7a00a5ba1a6d47d1884c4c4350cc4dc495d7a4d115b54c2ae"
}
---
Widerruf eines API-Schlüssels entzieht diese Zugangsdaten, ohne Kontopasswort, Browsersitzungen oder andere API-Schlüssel zu ändern. Wählen Sie die Ersatzreihenfolge danach, ob unterbrechungsfreier Betrieb oder sofortige Eindämmung wichtiger ist.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" alt="Vier Schritte: API-Schlüssel zuordnen, Ersatz vorbereiten, endgültig widerrufen und nach bis zu fünf Minuten die Ablehnung prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: API-Schlüssel zuordnen, Ersatz vorbereiten, endgültig widerrufen und nach bis zu fünf Minuten die Ablehnung prüfen. <a class="workflow-map-full" href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Suchen Sie unter **Profil → API-Schlüssel** nach Clientnamen oder sichtbarem Präfix `dos_····`. Klappen Sie die genaue Zeile auf. Prüfen Sie **Berechtigung**, **Protokolle**, **Bereich**, **Erstellt**, **Gültig bis** und **Zuletzt verwendet**.
2. Stoppen Sie Client oder Zeitplanjob. Für einen Nicht-WordPress-Eintrag wählen Sie **Einstellungen duplizieren**, erstellen engen Ersatz, kopieren das einmalige Geheimnis und stellen den Client um. Prüfen Sie erlaubte und verweigerte Aktion vor dem Widerruf. `wp_site` hat kein **Einstellungen duplizieren**. Verbinden Sie die Website über ihr WordPress-Plugin erneut.
3. Bei vermuteter Offenlegung widerrufen Sie zuerst und nehmen vorübergehenden Ausfall hin. Ersatz kann **Nur lesbar**, **Nur Upload** oder **Vollzugriff** samt Protokoll-, Workspace-/Ordner-, IP-, Zeit- und Gültigkeitsregeln nutzen.
4. Wählen Sie an der genauen Zeile **Widerrufen**. Lesen Sie in **_name_ widerrufen?** den Hinweis **Alles, was diesen Schlüssel noch nutzt, funktioniert sofort nicht mehr. Das ist nicht rückgängig zu machen.** und bestätigen Sie **Widerrufen**. Die Zeile wird endgültig gelöscht. Cache-Autorisierung kann die Erfolgsmeldung kurz überdauern.
5. Prüfen Sie **Schlüssel widerrufen** und **Anfragen mit diesen Schlüsseln werden ab jetzt abgewiesen.** dosya startet die Leerung des API-Schlüssel-Caches und zugehörigen S3-Zugriffsschlüssel-Caches. Andere Worker-Isolate oder Edge-Caches können bis zur Gültigkeitsgrenze weiter autorisieren.
6. Senden Sie harmlose Anfragen mit dem alten Geheimnis bis zur Ablehnung. Rechnen Sie mit bis zu fünf Minuten für den längsten Cache. Halten Sie den alten Client gestoppt. Starten Sie danach nur mit geprüftem Ersatz.

Ein Free-Konto darf drei API-Schlüssel haben, jedes Konto höchstens 20. Nach Erstellung sind sie unveränderlich. Widerruf von `wp_site` trennt auch die WordPress-Website, da dies ihre einzigen Zugangsdaten sind.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="dosya-API-Schlüsselliste mit benannten Zugangsdaten und Verwaltungsfunktionen zur gezielten Auswahl vor dem Widerruf." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Benennen Sie Clients aussagekräftig, damit sich kompromittierte oder stillgelegte Zugangsdaten gezielt widerrufen lassen. <a href="/screenshots/api-key-listed-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die alte Zeile fehlt unter **API-Schlüssel**. Cache-Invalidierung beginnt und das alte Geheimnis wird binnen fünf Minuten abgelehnt. Normaler Ersatz behält nur übernommene Einschränkungen und besteht den Grenztest. Beim Notfall bleibt der alte Client bis zur bestätigten Ablehnung gestoppt.

**Widerruf nicht möglich.** lässt das Ergebnis offen. Laden Sie neu: Bleibt die Zeile, stoppen Sie den Client und versuchen erneut. Fehlt sie, prüfen Sie das alte Geheimnis, statt doppelte Ersatzschlüssel zu erstellen.

**Der Ersatz lässt sich nicht erstellen.** Entfernen Sie ungenutzte Zugangsdaten oder wählen Sie ein Upgrade bei `The free plan allows 3 API keys. Delete one or upgrade for more.` Die globale Ablehnung lautet `Maximum of 20 API keys reached`.

## Weitere Anleitungen

- [Einen API-Schlüssel erstellen und verwalten](/developers/api-key)
- [API-Schlüsselberechtigung wählen](/developers/api-key-scopes)
- [Auf verdächtige Aktivität reagieren](/account/suspicious-activity)

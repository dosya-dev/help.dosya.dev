---
{
  "articleId": "hc-extension-page-permission-denied",
  "locale": "de",
  "revision": 1,
  "title": "Verweigerte Seitenberechtigung beheben",
  "summary": "Unterscheiden Sie nicht unterstützte Seiten von blockierten Bildhosts. Prüfen Sie jede Ursprungsadresse im Berechtigungsbanner und wiederholen Sie passende Fehlerzeilen sicher.",
  "category": "extension",
  "articleSlug": "extension-page-permission-denied",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/extension/src/lib/permissions.ts, apps/extension/src/lib/capture/capture.ts, apps/extension/src/entrypoints/page.content.ts, apps/extension/src/entrypoints/popup/components/PermissionBanner.tsx, apps/extension/src/entrypoints/background.ts, apps/extension/wxt.config.ts geprüft. Produktivverhalten zu „Verweigerte Seitenberechtigung beheben“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "Seitenberechtigung der Erweiterung verweigert",
    "Fehlerbehebungsdetails der Browser-Erweiterung",
    "Dosya-Hilfe",
    "Datei im Browser hochladen"
  ],
  "sourceRevision": 5,
  "sourceHash": "04326dc9061845992692949a72280339dd169a5510dbbe2bad4d57259afeb918"
}
---
Eine gescheiterte Seitenaufnahme und ein blockierter Bildzugriff sind verschiedene Fälle. Nur für blockierte HTTP- oder HTTPS-Bilder gibt es eine Berechtigungsanfrage zur Ursprungsadresse.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" alt="Vier Felder: Fehler lesen, jeden blockierten Host im Banner prüfen, vollständige Hostliste zulassen und erneut übertragene Bilder prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Unterscheiden Sie nicht unterstützte Seiten von blockierten Bildern. Prüfen Sie alle Hosts, bevor das Popup die Berechtigungen für alle angezeigten HTTP-Ursprungsadressen gemeinsam anfragt. <a class="workflow-map-full" href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-page-permission-denied-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Lesen Sie die Fehlerzeile oder Benachrichtigung. **This page cannot be captured** bedeutet, dass der Browser oder die interne Seite keine Inhalte an die Erweiterung liefern kann.
2. Wechseln Sie bei dieser Meldung nach Möglichkeit auf eine normale HTTP- oder HTTPS-Seite. Allgemeine Website-Zugriffseinstellungen machen browsereigene Seiten nicht aufnehmbar.
3. Wird Bildspeichern per Rechtsklick blockiert, öffnen Sie das Popup erneut und suchen Sie nach **A site blocked saving an image. Allow dosya to read images from `<hosts>`?** Das Banner kann mehrere gespeicherte Hosts mit Kommas trennen.
4. Prüfen Sie, ob jeder Host zu einem beabsichtigten Bild gehört. **Allow** fragt mit einer Browser-Berechtigungsaktion Zugriff auf alle aktuell genannten Ursprungsadressen an. **Not now** verwirft die ganze gespeicherte Liste und belässt die zugehörigen Zeilen im Fehlerstatus.
5. Warten Sie nach der Freigabe auf die Wiederholung der passenden blockierten Bildzeilen. Laden Sie die Seite nicht neu und gewähren Sie nicht manuell Zugriff auf alle Websites, sofern der Browser dies nicht ausdrücklich zur Wiederherstellung verlangt.
6. Öffnen Sie die fertige Zeile und prüfen Sie das erwartete Bild. URLs mit `data:`, `blob:` oder Erweiterungsschema erhalten diese HTTP-Ursprungsanfrage nicht.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Dosya-Autorisierungsseite mit Speicherfunktionen und ausgeschlossenen Kontoaktionen." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Kontoautorisierung ist von der optionalen Berechtigung für die Website-Ursprungsadresse nach blockiertem Bildabruf getrennt. <a href="/screenshots/extension-consent-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Zugriff auf die angezeigte Liste der HTTP(S)-Ursprungsadressen wird erst nach Auswahl von **Allow** angefragt. Passende Zeilen können erneut ausgeführt werden. Nicht unterstützte Browserseiten bleiben durch **This page cannot be captured** erkennbar.

Die installierte Erweiterung hat bereits `activeTab`, scripting sowie Zugriff auf Dosya-API und -App. Optionaler Zugriff auf alle Websites wird bei der Installation nicht angefragt.

## Verwandte Anleitungen

- [Browser-Erweiterung neu verbinden](/extension/extension-reconnect)
- [Erweiterungsberechtigungen prüfen](/extension/extension-permissions)

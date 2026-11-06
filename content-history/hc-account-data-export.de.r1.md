---
{
  "articleId": "hc-account-data-export",
  "locale": "de",
  "revision": 1,
  "title": "Export Ihrer Kontodaten anfordern",
  "summary": "Fordern Sie eine Datenkopie an und bestätigen Sie dies. Laden Sie Bericht und ZIP-Teile binnen sieben Tagen herunter. Beachten Sie Grenzen für Codes, Archive, Aufbewahrung und erneute Versuche.",
  "category": "account",
  "articleSlug": "account-data-export",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/account/privacy-section.tsx, apps/web/src/lib/data-rights.ts, apps/api/src/pages/api/me/data/index.ts, apps/api/src/pages/api/me/data/verify.ts und apps/api/src/lib/account/export/constants.ts geprüft. Die produktive Benutzeroberfläche wurde nicht bedient.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "Kontodatenexport",
    "Kontodatenschutz und Datenzugriff",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "8b36e26367ecb04636699785d4f2bc355a988a52ad829717934434e049a5b0bd"
}
---
Öffnen Sie **Profil → Datenschutz → Kopie Ihrer Daten** in einer angemeldeten Browsersitzung. Ein API-Schlüssel kann diese Anfrage auf Kontoebene weder lesen noch starten.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/account-data-export-workflow-map-2026-10-14.webp" alt="Privacy mit Request it, Bestätigung per sechsstelligem Code, Exportvorbereitung und sieben Tage gültigen Bericht- und ZIP-Downloads." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Unter Privacy gelangen Sie von Request it über Confirm zu Bericht, Manifest und nummerierten Archiven. Diese sind sieben Tage gültig. <a class="workflow-map-full" href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie **Anfordern**. Dosya erfasst ein Auskunftsersuchen mit 30-tägiger Antwortfrist und sendet einen sechsstelligen Bestätigungscode per E-Mail.
2. Geben Sie unter **Code per E-Mail gesendet** den Code ein und wählen Sie **Bestätigen**. Er gilt 15 Minuten. Ein erneuter Versand ist alle 60 Sekunden möglich. Fünf falsche Versuche machen ihn ungültig.
3. Lassen Sie die Seite offen, während **Your code was accepted and we are putting your copy together** erscheint. Kommt die Erstellung 15 Minuten lang nicht voran, wird sie als gescheitert markiert und **Wiederholen** verfügbar.
4. Laden Sie den lesbaren Bericht, das Manifest und jedes angezeigte nummerierte ZIP-Archiv herunter. Die Downloads sind ab Erstellung sieben Tage gültig.
5. Bei erneuter Anfrage binnen einer Stunde liefert Dosya dieselbe aktuelle Kopie, statt die Kontodaten erneut zu verarbeiten.

Der Bericht enthält Konto- und Workspace-Datensätze sowie strukturierte JSON/CSV-Daten. Archive enthalten Ihre hochgeladenen Dateien, soweit Download-Berechtigungen dies zulassen. Die Archivplanung endet bei 50.000 Dateien; bei 5.000 Einträgen oder 4 GiB wird aufgeteilt. Höchstens 10.000 neuere Aktivitätsdatensätze bleiben erhalten. Bei einer Teillieferung bleibt die Anfrage offen und zeigt, was noch aussteht.


<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Identitätsfelder im Profil zur Prüfung, welchem angemeldeten Konto die Anfrage zu personenbezogenen Daten gehört." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie vor der Anfrage die E-Mail im Profil. Der fertige Export gehört diesem authentifizierten Konto. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Im Bereich **Datenschutz** sind die Anfrage und die Frist verzeichnet. Die fertige Antwort stellt den Bericht und alle verfügbaren Archivteile bis zum Ende ihrer Gültigkeit bereit. Die Anfrage verändert weder Dateien noch Einstellungen oder Sitzungen.

Wenn **That code is not correct** erscheint, geben Sie den aktuellen Code vor dem fünften Fehlversuch erneut ein. Wenn **That code has expired. Request a new one.** erscheint, wählen Sie nach dem Countdown **Code an mich senden**. Bewahren Sie den angezeigten Anfragenachweis auf, wenn ein Export abgelaufen ist. Der rechtliche Nachweis bleibt bestehen, auch wenn die Download-Links verschwinden.

## Verwandte Anleitungen

- [Aktive Sitzungen prüfen](/account/sessions)
- [Konto löschen](/account/delete-account)

---
{
  "articleId": "hc-plan-choose",
  "locale": "de",
  "revision": 4,
  "title": "Tarif für Ihren Speicherbedarf wählen",
  "summary": "Vergleichen Sie aktuelle dosya-Tarife nach Kapazität, Preis und Nutzungsgrenzen. Wählen Sie vor dem Kauf das Abrechnungsintervall anhand des aktuellen Katalogs.",
  "category": "account",
  "articleSlug": "choose-plan",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/lib/plans.ts und apps/api/src/lib/addons.ts geprüft. Produktiver Katalog und Kaufabschluss wurden nicht erprobt. Preise, Tarifgrößen und das Ende des Verkaufs von Speichererweiterungen an Neukunden wurden am 2026-11-02 anhand von apps/api/src/lib/plans.ts und apps/api/migrations/0495_pricing_2026_11.sql quelltextgeprüft.",
  "related": [
    "hc-free-plan",
    "hc-storage-usage",
    "hc-plan-upgrade-storage",
    "hc-plan-cancel-downgrade"
  ],
  "keywords": [
    "Tarif wählen",
    "Speichertarif",
    "Abrechnungstarif",
    "Speicherreserve",
    "Tarifvergleich",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "e8874c33cafacf0f33ddd6f60e57b3b260b9594ddb5d28a10a244d6eea68885d"
}
---
Nutzen Sie die aktuelle Tarifauswahl: dosya lädt aktive Tarife und Preise aus dem Abrechnungskatalog. Als statische Ersatzwerte für die Kapazität gelten Free 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB, Business 2 TB sowie 4 TB, 6 TB, 8 TB, 10 TB und 20 TB.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/choose-plan-workflow-map-2026-10-14.webp" alt="Tarifauswahl mit aktiven Tarifen, Monats-/Jahresintervall, enthaltenem Speicher und Warenkorbprüfung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vergleichen Sie aktuelle Tarife und Nutzungsgrenzen. Prüfen Sie vor der Stripe-Autorisierung das gewählte Intervall und den Betrag. <a class="workflow-map-full" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie unter **Abrechnung** die Nutzung eigener Workspaces und den Wert **Gesamte Obergrenze**.
2. Wählen Sie ohne Abonnement **Tarif wählen**, mit Abonnement **Tarif wechseln**. Vergleichen Sie die Tarife und den enthaltenen Speicher.
3. Wechseln Sie nur zwischen monatlich und jährlich, wenn die Katalogposition das Intervall unterstützt. Das gezeigte Intervall gilt für Tarif und Erweiterungen.
4. Beachten Sie neben dem Speicher auch tarifabhängige Nutzungsgrenzen. Die Ersatzwerte erlauben von Free bis Business 1/3/10/25/unbegrenzt WordPress-Websites und höchstens 7/30/90/180/365 Tage Sicherungsaufbewahrung. Die Größen von 4 TB bis 20 TB haben dieselben Grenzen wie Business.
5. Prüfen Sie den Warenkorb, das Aktionsergebnis und den aktuellen Betrag, bevor Sie zu Stripe wechseln oder ein bestehendes Abonnement ändern.

Aktuelle Ersatzwerte für die Monatspreise: Starter 1,49 $, Plus 2,49 $, Pro 4,49 $, Business 6,99 $, 4 TB 12,99 $, 6 TB 19,49 $, 8 TB 25,99 $, 10 TB 32,49 $, 20 TB 64,99 $. Jährlich: 14,99 $, 24,99 $, 44,99 $, 64,99 $, 129,99 $, 194,99 $, 259,99 $, 324,99 $, 649,99 $. In der EU wird in Euro abgerechnet: monatlich 1,49 €, 2,49 €, 3,99 €, 6,49 €, 11,99 €, 17,99 €, 23,99 €, 29,99 € und 59,99 €, jährlich 14,99 €, 24,99 €, 39,99 €, 59,99 €, 119,99 €, 179,99 €, 239,99 €, 299,99 € und 599,99 €. Die jährliche Abrechnung spart gegenüber monatlicher Zahlung 16 %, bei Business 22 %. Bestehende Abonnements wechseln mit der nächsten Verlängerung ohne anteilige Verrechnung zum neuen, niedrigeren Preis. Maßgeblich ist die Tarifauswahl, da Admins aktive Katalogwerte ändern können.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Speicheraufteilung mit Basistarif, Extras, Empfehlungsbonus und Total limit zur Kapazitätsplanung." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Berechnen Sie mit der Speicheraufstellung die nötige Basiskapazität des neuen Tarifs, nachdem alle gesonderten Beiträge berücksichtigt sind. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der gewählte Tarif deckt die aktuelle Nutzung und das erwartete Wachstum ab. Der Kaufabschluss nennt das Intervall und den Betrag klar vor der Zahlungsautorisierung.

Ein Tarif mit weniger Kapazität als aktuell genutzt entfernt keine Daten. Ein Konto über der Obergrenze kann aber keine neuen Uploads annehmen. Speichererweiterungen werden an Neukunden nicht mehr verkauft. Wählen Sie für mehr Speicher einen Tarif mit höherer Kapazität.

## Weitere Anleitungen

- [Speicher vor einem Upgrade schätzen](/account/plan-estimate-storage-upgrade)
- [Tarif erweitern oder Speicher hinzufügen](/account/upgrade-storage)

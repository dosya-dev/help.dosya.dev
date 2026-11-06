---
{
  "articleId": "hc-plan-choose",
  "locale": "de",
  "revision": 1,
  "title": "Tarif für Ihren Speicherbedarf wählen",
  "summary": "Vergleichen Sie aktuelle Dosya-Tarife nach Kapazität, Preis und Nutzungsgrenzen. Wählen Sie vor dem Kauf das Abrechnungsintervall anhand des aktuellen Katalogs.",
  "category": "account",
  "articleSlug": "choose-plan",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/catalog.ts, apps/api/src/lib/plans.ts und apps/api/src/lib/addons.ts geprüft. Produktiver Katalog und Kaufabschluss wurden nicht erprobt.",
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
  "sourceRevision": 6,
  "sourceHash": "4d68ecc389eb481623b34ab46dbb4e0328229ad767a8c39f18d36582fea52960"
}
---
Nutzen Sie die aktuelle Tarifauswahl: Dosya lädt aktive Tarife und Preise aus dem Abrechnungskatalog. Als statische Ersatzwerte für die Kapazität gelten Free 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB und Business 2 TB.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/choose-plan-workflow-map-2026-10-14.webp" alt="Tarifauswahl mit aktiven Tarifen, Monats-/Jahresintervall, enthaltenem Speicher und Warenkorbprüfung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vergleichen Sie aktuelle Tarife und Nutzungsgrenzen. Prüfen Sie vor der Stripe-Autorisierung das gewählte Intervall und den Betrag. <a class="workflow-map-full" href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-light-href="/screenshots/choose-plan-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/choose-plan-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie unter **Abrechnung** die Nutzung eigener Workspaces und den Wert **Gesamte Obergrenze**.
2. Wählen Sie ohne Abonnement **Tarif wählen**, mit Abonnement **Tarif wechseln**. Vergleichen Sie die Tarife und den enthaltenen Speicher.
3. Wechseln Sie nur zwischen monatlich und jährlich, wenn die Katalogposition das Intervall unterstützt. Das gezeigte Intervall gilt für Tarif und Erweiterungen.
4. Beachten Sie neben dem Speicher auch tarifabhängige Nutzungsgrenzen. Die Ersatzwerte erlauben von Free bis Business 1/3/10/25/unbegrenzt WordPress-Websites und höchstens 7/30/90/180/365 Tage Sicherungsaufbewahrung.
5. Prüfen Sie den Warenkorb, das Aktionsergebnis und den aktuellen Betrag, bevor Sie zu Stripe wechseln oder ein bestehendes Abonnement ändern.

Aktuelle Ersatzwerte für die Monatspreise: Starter 3,99 $, Plus 9,99 $, Pro 19,99 $, Business 39,99 $. Jährlich: 39,90 $, 99,90 $, 199,90 $, 399,90 $. Maßgeblich ist die Tarifauswahl, da Admins aktive Katalogwerte ändern können.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Speicheraufteilung mit Basistarif, Extras, Empfehlungsbonus und Total limit zur Kapazitätsplanung." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Berechnen Sie mit der Speicheraufstellung die nötige Basiskapazität des neuen Tarifs, nachdem alle gesonderten Beiträge berücksichtigt sind. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der gewählte Tarif deckt die aktuelle Nutzung und das erwartete Wachstum ab. Der Kaufabschluss nennt das Intervall und den Betrag klar vor der Zahlungsautorisierung.

Ein Tarif mit weniger Kapazität als aktuell genutzt entfernt keine Daten. Ein Konto über der Obergrenze kann aber keine neuen Uploads annehmen. Wählen Sie **Speicher hinzufügen**, wenn die Basisfunktionen gleich bleiben sollen.

## Weitere Anleitungen

- [Speicher vor einem Upgrade schätzen](/account/plan-estimate-storage-upgrade)
- [Tarif erweitern oder Speicher hinzufügen](/account/upgrade-storage)

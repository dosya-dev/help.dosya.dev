---
{
  "articleId": "hc-plan-estimate-storage-upgrade",
  "locale": "de",
  "revision": 2,
  "title": "Speicherbedarf vor einem Upgrade schätzen",
  "summary": "Berechnen Sie die Kapazität aus Nutzung eigener Workspaces, Basistarif, Erweiterungen, Lizenzen und Empfehlungen genau, bevor Sie Tarif oder Speichermenge wählen.",
  "category": "account",
  "articleSlug": "plan-estimate-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/billing.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/addons.ts und apps/api/migrations/0062_billing_v2_seed.sql geprüft. Produktive Kapazität wurde nicht geändert. Preise, Tarifgrößen und das Ende des Verkaufs von Speichererweiterungen an Neukunden wurden am 2026-11-02 anhand von apps/api/src/lib/plans.ts und apps/api/migrations/0495_pricing_2026_11.sql quelltextgeprüft.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "Speicherbedarf vor Tarif-Upgrade schätzen",
    "Details zu Tarif- und Speicheränderungen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "fed3c3aedea16ecd361ec8657a4d6af2e9270db5b9b1c2c8a0f215e19f6686ca"
}
---
Schätzen Sie anhand der kontoweiten Nutzung eigener Workspaces. Der Nutzungszähler unter **Abrechnung** summiert den Speicher aller Workspaces, deren Inhaber Sie sind.


<figure class="help-screenshot"><a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp" alt="Kapazitätsschätzung mit belegtem Speicher, Total limit, erwartetem Wachstum und Add storage aus dem Katalog." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ziehen Sie die aktuelle Obergrenze von der Nutzungsprognose ab. Rechnen Sie Reserve ein und vergleichen Sie die Tarifgrößen im aktuellen Katalog. <a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Notieren Sie unter **Abrechnung** die Werte **[used] belegt** und **Gesamte Obergrenze**. Ziehen Sie die Grenze von belegten Bytes ab, um ein bestehendes Defizit zu finden.
2. Addieren Sie erwartete Uploads und Reserve zur Nutzung. Geteilte Workspaces fremder Inhaber zählen für diese, nicht für Ihre Kontosumme.
3. Erfassen Sie Basistarif, jede Erweiterungsmenge, aktive eingelöste Speicherpakete und Empfehlungsbonus.
4. Vergleichen Sie Prognose und aktuelle Katalogkapazitäten. Statische Basiswerte: Free 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB, Business 2 TB sowie 4 TB, 6 TB, 8 TB, 10 TB und 20 TB.
5. Fehlt nur Kapazität, wählen Sie unter **Tarif wechseln** die kleinste Größe, die Prognose und Reserve abdeckt. Speichererweiterungen werden an Neukunden nicht mehr verkauft. Eine bereits vorhandene bleibt Ihnen erhalten.

Die Auswahl rechnet mit binären Gigabytes (1 GB = 1.073.741.824 Bytes). Der angezeigte Katalog bestimmt Verfügbarkeit und Preise. Planen Sie Reserve für aktive Uploads und Sicherungsaufbewahrung ein, statt nur die heute gerundet angezeigte Summe zu wählen.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Speicheraufteilung: Basistarif, Erweiterungsmengen, eingelöste Speicherpakete, Empfehlungen und wirksame Summe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Erfassen Sie jede Position der Speicheraufstellung, bevor Sie den Zusatzbedarf aller eigenen Workspaces des Kontos berechnen. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Kapazität von Tarif und Erweiterungen übersteigt Ihre aktuelle Nutzung und Prognose. Eine dokumentierte Reserve verhindert das sofortige Erreichen der Obergrenze.

Weicht die Summe der sichtbaren Zeilen kurz von **Gesamte Obergrenze** ab, nutzen Sie die Gesamtsumme als wirksame Grenze. Laden Sie die Seite nach der Synchronisierung neu. Prüfen Sie Workspace-Obergrenzen gesondert.

## Weitere Anleitungen

- [Tarif wählen](/account/choose-plan)
- [Upgrade-Kaufabschluss prüfen](/account/plan-review-upgrade-checkout)

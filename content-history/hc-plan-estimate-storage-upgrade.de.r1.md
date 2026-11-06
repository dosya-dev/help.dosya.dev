---
{
  "articleId": "hc-plan-estimate-storage-upgrade",
  "locale": "de",
  "revision": 1,
  "title": "Speicherbedarf vor einem Upgrade schätzen",
  "summary": "Berechnen Sie die Kapazität aus Nutzung eigener Workspaces, Basistarif, Erweiterungen, Lizenzen und Empfehlungen genau, bevor Sie Tarif oder Speichermenge wählen.",
  "category": "account",
  "articleSlug": "plan-estimate-storage-upgrade",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/billing.tsx, apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/addons.ts und apps/api/migrations/0062_billing_v2_seed.sql geprüft. Produktive Kapazität wurde nicht geändert.",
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
  "sourceRevision": 5,
  "sourceHash": "fff1a24f275138e466698ba8a290ff23d38e51dd203f11c47665bb46590d895c"
}
---
Schätzen Sie anhand der kontoweiten Nutzung eigener Workspaces. Der Nutzungszähler unter **Abrechnung** summiert den Speicher aller Workspaces, deren Inhaber Sie sind.


<figure class="help-screenshot"><a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp" alt="Kapazitätsschätzung mit belegtem Speicher, Total limit, erwartetem Wachstum und Add storage aus dem Katalog." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ziehen Sie die aktuelle Obergrenze von der Nutzungsprognose ab. Rechnen Sie Reserve ein und modellieren Sie die aktuellen Angebote mit 100 GB, 1 TB oder 5 TB. <a href="/screenshots/plan-estimate-storage-upgrade-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Notieren Sie unter **Abrechnung** die Werte **[used] belegt** und **Gesamte Obergrenze**. Ziehen Sie die Grenze von belegten Bytes ab, um ein bestehendes Defizit zu finden.
2. Addieren Sie erwartete Uploads und Reserve zur Nutzung. Geteilte Workspaces fremder Inhaber zählen für diese, nicht für Ihre Kontosumme.
3. Erfassen Sie Basistarif, jede Erweiterungsmenge, aktive eingelöste Speicherpakete und Empfehlungsbonus.
4. Vergleichen Sie Prognose und aktuelle Katalogkapazitäten. Statische Basiswerte: Free 5 GB, Starter 100 GB, Plus 500 GB, Pro 1 TB und Business 2 TB.
5. Fehlt nur Kapazität, vergleichen Sie aktuelle Angebote unter **Speicher hinzufügen**. Der Ausgangskatalog definiert `+100 GB` mit höchstens 50 Einheiten, `+1 TB` mit 20 und `+5 TB` mit 10. Wählen Sie **Tarif wechseln**, wenn Tariffunktionen oder Basisspeicher geändert werden müssen.

Die Auswahl rechnet mit binären Gigabytes (1 GB = 1.073.741.824 Bytes). Aktive Erweiterungen werden aus der Datenbank geladen und fünf Minuten im Cache gehalten. Der angezeigte Katalog bestimmt Verfügbarkeit und Preise. Statische Ersatzwerte für Erweiterungen gibt es nicht. Planen Sie Reserve für aktive Uploads und Sicherungsaufbewahrung ein, statt nur die heute gerundet angezeigte Summe zu wählen.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Speicheraufteilung: Basistarif, Erweiterungsmengen, eingelöste Speicherpakete, Empfehlungen und wirksame Summe." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Erfassen Sie jede Position der Speicheraufstellung, bevor Sie den Zusatzbedarf aller eigenen Workspaces des Kontos berechnen. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Kapazität von Tarif und Erweiterungen übersteigt Ihre aktuelle Nutzung und Prognose. Eine dokumentierte Reserve verhindert das sofortige Erreichen der Obergrenze.

Weicht die Summe der sichtbaren Zeilen kurz von **Gesamte Obergrenze** ab, nutzen Sie die Gesamtsumme als wirksame Grenze. Laden Sie die Seite nach der Synchronisierung neu. Prüfen Sie Workspace-Obergrenzen gesondert.

## Weitere Anleitungen

- [Tarif wählen](/account/choose-plan)
- [Upgrade-Kaufabschluss prüfen](/account/plan-review-upgrade-checkout)

---
{
  "articleId": "hc-license-manage",
  "locale": "de",
  "revision": 1,
  "title": "Eingelöste Speicherpakete verwalten",
  "summary": "Prüfen Sie je Speicherpaket Bezugsquelle, Speicherbeitrag und Ende oder Verlängerung. Gleichen Sie dann seine genaue Wirkung auf die gesamte Speicherobergrenze des Kontos ab.",
  "category": "account",
  "articleSlug": "manage-license-storage",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/billing.tsx, apps/web/src/lib/license-timeline.ts, apps/api/src/pages/api/billing/status.ts und apps/api/src/lib/billing/provider-entitlement.ts geprüft. Produktive Mitgliedschaften bei Zahlungsdiensten wurden nicht geändert.",
  "related": [
    "hc-license-redeem",
    "hc-storage-usage",
    "hc-plan-cancel-downgrade",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "eingelöstes Speicherpaket",
    "Lizenzspeicher",
    "Gumroad-Speicher",
    "Gültigkeitsende eines Speicherpakets",
    "Speicheranspruch",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "11dd01d24a9ad704eeb1c79aaa6a72aed4dbc629cb86b1407949be282392fde0"
}
---
**Abrechnung** führt per Gumroad-Lizenz oder Dosya-Gutschein aktivierten Speicher getrennt vom Stripe-Abonnement auf.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" alt="Eingelöste Speicherpakete: Bezugsquelle, Laufzeitstatus, Adds-Betrag und Beitrag unter Storage ledger." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Zählen Sie aktive Speicherpakete und vergleichen Sie Adds mit der Aufstellung. Externe Mitgliedschaften verwalten Sie über Manage on Gumroad. <a class="workflow-map-full" href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/manage-license-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/manage-license-storage-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Abrechnung → Eingelöste Speicherpakete**. Jede Zeile zeigt den Paketnamen, die Bezugsquelle, das bekannte Intervall, das Einlösedatum, den Laufzeitstatus und **Zusätzlich [size]**.
2. Zählen Sie nur aktive Ansprüche. Beendete oder widerrufene bleiben im Verlauf sichtbar, liefern aber null Bytes.
3. Vergleichen Sie den aktiven Beitrag mit der Zeile unter **Speicheraufstellung** und dem fettgedruckten Wert **Gesamte Obergrenze**.
4. Wählen Sie für Gumroad-Pakete **Auf Gumroad verwalten**, um die externe Mitgliedschaft zu verwalten. Die nächste Verlängerung wird aus dem Kaufdatum geschätzt. Das genaue Belastungsdatum bestimmt Gumroad.
5. Notieren Sie bei befristeten Gutscheinen das Enddatum. Dann zählt ihr Speicher nicht mehr. Bestehende Dateien werden nicht gelöscht.

Eingelöste Kapazität kommt zu Basistarif, Stripe-Erweiterungen und Empfehlungsbonus hinzu. Übersteigt die Nutzung nach Wegfall eines Speicheranspruchs die neue Summe, pausieren Uploads. Gespeicherte Dateien bleiben intakt.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Speicheraufteilung mit aktiven Speicherpaketen zusätzlich zu Basistarif, Erweiterungen, Empfehlungen und Total limit." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Nur aktive Speicheransprüche erhöhen die Summe. Beendete oder widerrufene Speicherpakete bleiben im Verlauf und liefern null Bytes. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Bei jedem Speicherpaket ist klar erkennbar, ob es aktiv ist, ausläuft oder beendet ist. Nur aktive Beiträge zählen zur wirksamen Speicherobergrenze des Kontos.

Ist die externe Mitgliedschaft aktiv, die Zeile aber veraltet, prüfen Sie sie in Gumroad und laden Sie **Abrechnung** neu. Lösen Sie denselben Code nicht wiederholt ein. Endgültige Einlösemeldungen markieren Link oder Code als verwendet, nicht mehr gültig oder nicht verfügbar.

## Weitere Anleitungen

- [Speicherlizenz einlösen](/account/redeem-license)
- [Speicher nach einem Upgrade prüfen](/account/plan-verify-storage-upgrade)

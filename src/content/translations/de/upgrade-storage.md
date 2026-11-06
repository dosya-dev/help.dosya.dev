---
{
  "articleId": "hc-plan-upgrade-storage",
  "locale": "de",
  "revision": 2,
  "title": "Tarif erweitern oder Speicher hinzufügen",
  "summary": "Wählen Sie eine größere Tarifgröße bis 20 TB. Prüfen Sie aktuelle Preise und nach Zahlungsabschluss bei Stripe die neue Kontokapazität. Speichererweiterungen gibt es nicht mehr.",
  "category": "account",
  "articleSlug": "upgrade-storage",
  "status": "published",
  "lastReviewed": "2026-11-02",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/lib/addons.ts, apps/api/migrations/0062_billing_v2_seed.sql, apps/api/src/pages/api/billing/checkout.ts und apps/api/src/pages/api/billing/subscription.ts geprüft. Der produktive Zahlungsvorgang wurde nicht durchlaufen. Preise, Tarifgrößen und das Ende des Verkaufs von Speichererweiterungen an Neukunden wurden am 2026-11-02 anhand von apps/api/src/lib/plans.ts und apps/api/migrations/0495_pricing_2026_11.sql quelltextgeprüft.",
  "related": [
    "hc-plan-choose",
    "hc-storage-usage",
    "hc-billing-invoices",
    "hc-billing-troubleshoot"
  ],
  "keywords": [
    "Tarifupgrade",
    "Speicher hinzufügen",
    "Speichererweiterung",
    "Abrechnung und Zahlung",
    "Kontingent erhöhen",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "a3fb3d0842e6f2aaaf225e091521d998361152a76925be8b6f7ad2b90bd69de3"
}
---
Brauchen Sie mehr Speicher, wählen Sie unter **Tarif wechseln** eine größere Tarifgröße bis 20 TB. Speichererweiterungen werden an Neukunden nicht mehr verkauft. Wer bereits eine bezahlt, behält sie, und sie wird wie bisher abgerechnet.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" alt="Schritte in Billing: Change plan, Add storage, aktuelle Katalogmenge, Stripe-Prüfung und synchronisiertes Total limit." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie die größere Tarifgröße. Autorisieren Sie den Kauf einmal und warten Sie auf den zugehörigen Eintrag in der Speicheraufstellung. <a class="workflow-map-full" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Notieren Sie unter **Abrechnung** die genutzte Menge, die Basistarifzeile, die Zusatzkapazität und **Gesamte Obergrenze**.
2. Wählen Sie **Tarif wechseln** für eine neue Basiskapazität oder Funktionsobergrenze. **Speicher hinzufügen** bietet keine Speichererweiterungen mehr an.
3. Wählen Sie das Abrechnungsintervall und die Größe aus dem aktuellen Katalog. Die Größen reichen von 100 GB, 500 GB, 1 TB und 2 TB bis zu 4 TB, 6 TB, 8 TB, 10 TB und 20 TB.
4. Prüfen Sie Stripe-Betrag oder anteilige Verrechnung bei bestehendem Abonnement. Senden Sie die Aktion einmal ab.
5. Warten Sie auf **Kauf abgeschlossen** oder **Tarif aktualisiert**. Prüfen Sie die neue Aufstellungszeile und den Gesamtwert, bevor Sie große Uploads fortsetzen.

Die Auswahl zeigt den aktuellen Tarifkatalog und die Preise. Aktive individuelle Speicherpakete bleiben bei einem Tarifwechsel erhalten. Ist der gewählte Tarif kleiner als der aktuelle, verlangt Dosya eine gesonderte Bestätigung der Abstufung.


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Fehler zur Speichergrenze, wenn der angeforderte Upload die aktuell verfügbare Konto- oder Workspace-Kapazität überschreitet." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Versuchen Sie den Upload nach dem Upgrade erst erneut, wenn Billing unter Total limit genug Kapazität anzeigt und auch die Workspace-spezifische Obergrenze eingehalten wird. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

**Abrechnung** zeigt den gewünschten Basistarif. Die wirksame Speichergrenze steigt um den erwarteten Betrag.

Steht auf der Erfolgsseite noch **Ihr Speicher wird hinzugefügt**, warten Sie die acht Statusabfragen im Abstand von 2,5 Sekunden ab. Wählen Sie danach **Erneut prüfen**, falls angeboten. Melden Sie eine abgeschlossene Kartenzahlung mit veralteten Abrechnungsdaten samt Rechnungsreferenz. Kaufen Sie nicht erneut.

## Weitere Anleitungen

- [Tarif wählen](/account/choose-plan)
- [Tarifwechsel prüfen](/account/verify-plan-change)

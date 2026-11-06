---
{
  "articleId": "hc-plan-upgrade-storage",
  "locale": "de",
  "revision": 1,
  "title": "Tarif erweitern oder Speicher hinzufügen",
  "summary": "Wählen Sie einen Tarif oder Speichererweiterungen um 100 GB, 1 TB oder 5 TB. Prüfen Sie aktuelle Preise und nach Zahlungsabschluss bei Stripe die neue Kontokapazität.",
  "category": "account",
  "articleSlug": "upgrade-storage",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/pages/checkout-success.tsx, apps/api/src/lib/addons.ts, apps/api/migrations/0062_billing_v2_seed.sql, apps/api/src/pages/api/billing/checkout.ts und apps/api/src/pages/api/billing/subscription.ts geprüft. Der produktive Zahlungsvorgang wurde nicht durchlaufen.",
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
  "sourceRevision": 6,
  "sourceHash": "017bfbc1c727d4894710c777712f82855a2c6f29347227e56c96a48270992604"
}
---
Mit **Tarif wechseln** ersetzen Sie den Basistarif. Mit **Speicher hinzufügen** behalten Sie ihn bei und ändern einzelne zusätzliche Kapazitätsposten.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" alt="Schritte in Billing: Change plan, Add storage, aktuelle Katalogmenge, Stripe-Prüfung und synchronisiertes Total limit." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie einen neuen Basistarif oder eine Erweiterung aus der Datenbank. Autorisieren Sie den Kauf einmal und warten Sie auf den zugehörigen Eintrag in der Speicheraufstellung. <a class="workflow-map-full" href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upgrade-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upgrade-storage-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Notieren Sie unter **Abrechnung** die genutzte Menge, die Basistarifzeile, die Zusatzkapazität und **Gesamte Obergrenze**.
2. Wählen Sie **Tarif wechseln** für eine neue Basiskapazität oder Funktionsobergrenze. **Speicher hinzufügen** öffnet die eigene Auswahl nur für Erweiterungen.
3. Wählen Sie das Abrechnungsintervall und die Menge aus dem aktuellen Katalog. Vorbelegt sind `+100 GB` mit bis zu 50 Einheiten, `+1 TB` mit bis zu 20 und `+5 TB` mit bis zu 10.
4. Prüfen Sie Stripe-Betrag oder anteilige Verrechnung bei bestehendem Abonnement. Senden Sie die Aktion einmal ab.
5. Warten Sie auf **Kauf abgeschlossen** oder **Tarif aktualisiert**. Prüfen Sie die neue Aufstellungszeile und den Gesamtwert, bevor Sie große Uploads fortsetzen.

Definitionen und Preise der Erweiterungen werden aus der Datenbank geladen und fünf Minuten im Cache gehalten. Es gibt keine statischen Ersatzwerte. Aktive individuelle Speicherpakete bleiben bei einem Tarifwechsel erhalten. Erweiterungen werden durch die Mengen des abgesendeten Warenkorbs ersetzt. Ist der gewählte Tarif kleiner als der aktuelle, verlangt Dosya eine gesonderte Bestätigung der Abstufung.


<figure class="help-screenshot"><a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Fehler zur Speichergrenze, wenn der angeforderte Upload die aktuell verfügbare Konto- oder Workspace-Kapazität überschreitet." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Versuchen Sie den Upload nach dem Upgrade erst erneut, wenn Billing unter Total limit genug Kapazität anzeigt und auch die Workspace-spezifische Obergrenze eingehalten wird. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

**Abrechnung** zeigt den gewünschten Basistarif oder die Erweiterungsmenge. Die wirksame Speichergrenze steigt um den erwarteten Betrag.

Steht auf der Erfolgsseite noch **Ihr Speicher wird hinzugefügt**, warten Sie die acht Statusabfragen im Abstand von 2,5 Sekunden ab. Wählen Sie danach **Erneut prüfen**, falls angeboten. Melden Sie eine abgeschlossene Kartenzahlung mit veralteten Abrechnungsdaten samt Rechnungsreferenz. Kaufen Sie nicht erneut.

## Weitere Anleitungen

- [Tarif wählen](/account/choose-plan)
- [Tarifwechsel prüfen](/account/verify-plan-change)

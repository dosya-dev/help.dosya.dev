---
{
  "articleId": "hc-plan-prepare-over-quota",
  "locale": "de",
  "revision": 1,
  "title": "Konto über der Speicherobergrenze auf Tarifwechsel vorbereiten",
  "summary": "Bereiten Sie ein Konto über der künftigen Obergrenze vor: Fehlmenge berechnen, Kapazität oder Bereinigung wählen und alle bestehenden Dateien vor Datenverlust schützen.",
  "category": "account",
  "articleSlug": "plan-prepare-over-quota",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/billing.tsx, apps/web/src/components/billing/cancel-dialog.tsx, apps/api/src/pages/api/billing/status.ts, apps/api/src/pages/api/billing/subscription.ts und apps/api/src/pages/api/billing/cron.ts geprüft. Die produktive Speicherobergrenze wurde nicht geändert.",
  "related": [
    "hc-plan-upgrade-storage",
    "hc-checkout-verify"
  ],
  "keywords": [
    "Tarifwechsel bei Konto über Speicherobergrenze",
    "Details zu Tarif- und Speicheränderungen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "0713a3cb32a893b2bad856473413d98aad122e5796da1c726bc82c4e3829f5e3"
}
---
Die Warnung unter **Abrechnung** bedeutet, dass eigene Workspaces die wirksame Speicherobergrenze des Kontos überschreiten. Dosya pausiert Uploads in allen Workspaces, löscht aber keine gespeicherten Dateien.


<figure class="help-screenshot"><a href="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp"><img src="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp" alt="Over the limit mit belegtem Speicher, aktueller Grenze, Fehlmenge sowie Add storage und Free up space." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Beheben Sie die Fehlmenge durch mehr Kapazität oder weniger Dateien, die zur Nutzung zählen. Warten Sie, bis der belegte Speicher innerhalb von Total limit liegt. <a href="/screenshots/plan-prepare-over-quota-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Lesen Sie in der Warnung die belegte Speichermenge, die Grenze und **[size] zu viel**.
2. Wählen Sie **Speicher hinzufügen** oder **Speicher freigeben**. Die Zusatzkapazität muss die Fehlmenge und den nächsten geplanten Upload decken. Die Bereinigung muss die gezählte Datenmenge eigener Workspaces unter die Grenze senken.
3. Berechnen Sie vor Abstufung oder Paketende die künftige Grenze aus dem Zielbasistarif und weiterhin aktiven Zusatzbeiträgen.
4. Beenden oder stoppen Sie aktive Uploads vor der Abrechnungsänderung. Behalten Sie lokale Originale bis zur Bestätigung der neuen Grenze.
5. Laden Sie nach Bereinigung oder Kauf **Abrechnung** neu. Warten Sie, bis die Nutzung nicht über dem Wert **Gesamte Obergrenze** liegt, bevor Sie einen kleinen Upload erneut versuchen.

Bei einer Kündigung bleibt der bezahlte Speicher bis zum Periodenende und dann für 14 Tage Übergangsfrist erhalten. Eine bestätigte Tarifabstufung kann per Abonnementänderung wirksam werden und anteilige Verrechnungen auslösen. Nehmen Sie nicht an, dass diese Übergangsfrist auch für einen bewussten Tarifwechsel gilt.


<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Speicheraufteilung zur Prognose, welche Tarif-, Erweiterungs-, Lizenz- und Empfehlungszeilen nach der Änderung bleiben." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Berechnen Sie die künftige Obergrenze aus weiterhin aktiven Beiträgen, damit Uploads nach Abrechnungsänderungen nicht pausiert bleiben. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die rote Anzeige **Limit überschritten** verschwindet nach einer Kapazitätserhöhung oder Reduzierung der gezählten Daten. Bestehende Cloud-Dateien bleiben während der Einschränkung vorhanden.

Pausieren Uploads weiter, prüfen Sie neben der Kontosumme die Workspace-Grenzen und die Upload-Berechtigung der Rolle. Vermeiden Sie einen doppelten Kaufabschluss, solange Stripe noch synchronisiert.

## Weitere Anleitungen

- [Kündigen oder Tarif reduzieren](/account/cancel-or-downgrade)
- [Speicher-Upgrade prüfen](/account/plan-verify-storage-upgrade)

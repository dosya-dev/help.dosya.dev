---
{
  "articleId": "hc-referrals-earn",
  "locale": "de",
  "revision": 1,
  "title": "Zusatzspeicher durch Empfehlungen erhalten und prüfen",
  "summary": "Erhalten Sie je 5 GB für bis zu fünf anrechenbare Freunde. Beachten Sie sieben Tage und 50 MiB als Voraussetzungen und verfolgen Sie die sichtbaren Statuswerte.",
  "category": "account",
  "articleSlug": "referral-storage",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/referrals.tsx, apps/api/src/lib/referral-bonus.ts, apps/api/src/lib/referral-rules.ts und apps/api/src/lib/referrals.ts geprüft. Produktive Empfehlungsanrechnung wurde nicht erprobt. Sichtbare Statuswerte und Größenschwellenwortlaut am 2026-10-22 anhand von apps/web/src/api/referrals.ts, apps/web/src/pages/referrals.tsx, apps/api/src/lib/referral-rules.ts, apps/api/src/lib/constants.ts und packages/i18n/web/en.catalog.json quelltextgeprüft. Die Seite nennt derzeit 50 MB. Durchgesetzt werden 50 MiB.",
  "related": [
    "hc-referrals-troubleshoot",
    "hc-free-plan",
    "hc-storage-usage",
    "hc-plan-choose"
  ],
  "keywords": [
    "Empfehlungsspeicher",
    "Freund einladen",
    "Empfehlungslink",
    "Bonusspeicher",
    "Empfehlungsstatus",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "21cdcf41f889bd518b1bd65375a8a9847e6f68e3e434dc2d7a40fe0e16a0401a"
}
---
Das Empfehlungsprogramm fügt je qualifiziertem Freund 5 GB hinzu, höchstens für fünf angerechnete Freunde. So kann das Konto bis zu 25 GB erhalten.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/referral-storage-workflow-map-2026-10-14.webp" alt="Empfehlungsseite mit Your invite link, Copy, Copied, Freundqualifikation und Fortschritt beim Zusatzspeicher." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verfolgen Sie anhand der maskierten E-Mail-Adresse den Fortschritt jeder eingeladenen Person bis zur Anrechnung von 5 GB. Prüfen Sie den Fortschritt zur Grenze von fünf Freunden. <a class="workflow-map-full" href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-storage-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-storage-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Freunde einladen**. Wählen Sie **Kopieren** neben **Ihr Einladungslink**. Für zwei Sekunden erscheint **Kopiert**.
2. Bitten Sie den Freund, über den Link ein eigenes Konto zu erstellen, die E-Mail zu verifizieren, das Konto mindestens sieben Tage zu behalten und mindestens 50 MiB eigene gespeicherte Daten zu besitzen. Die Seite nennt derzeit 50 MB. Tatsächlich gelten 50 MiB.
3. Kehren Sie zu **Eingeladene Freunde** zurück. Dosya prüft täglich und zeigt eine maskierte E-Mail-Adresse sowie **Wartet auf Aktivität**, **In Prüfung**, **Angerechnet** oder **Nicht anrechenbar**. Interne Statusnamen sind nicht sichtbar.
4. Prüfen Sie **Angerechnete Freunde: [count] von 5** und **+[size] erhalten**.
5. Öffnen Sie **Abrechnung**. **Empfehlungsbonus** unter **Speicheraufstellung** zählt zur fettgedruckten Summe.

Nicht qualifizierte Empfehlungen werden nach 30 Tagen ungültig. Empfehlungen im selben Netzwerk können gesperrt, drei Registrierungen in einer Stunde zur Prüfung zurückgehalten werden. Ein Bonus kann widerrufen werden, wenn die eingeladene Person binnen 30 Tagen nach Anrechnung gesperrt wird oder die Löschung beantragt.


<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Speicheransicht im kostenlosen Tarif: Ein angerechneter Referral bonus erhöht die Kontosumme, ohne ein bezahltes Abonnement zu erstellen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Der Empfehlungsbeitrag steht als eigene Zeile in der Aufstellung und kommt nach erfüllter Qualifikation zum Basiskontingent hinzu. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Jeder anrechenbare Freund bringt genau 5 GB, bis die Grenze von fünf Boni erreicht ist. Die Summe unter **Abrechnung** enthält den angerechneten Bonus.

**Ihre Empfehlungen ließen sich nicht laden. Versuchen Sie es erneut.** bedeutet, dass die Übersichtsabfrage scheiterte. **Wartet auf Aktivität** ist zu erwarten, solange sieben Tage oder 50 MiB noch nicht erreicht sind. **In Prüfung** bedeutet eine ausstehende Prüfung. **Nicht anrechenbar** nennt nicht den vertraulichen Grund für die fehlende Anrechnung. Wiederholte Einladungen beheben keinen der beiden Zustände.

## Weitere Anleitungen

- [Speichernutzung verstehen](/uploading/storage-usage)
- [Tarif wählen](/account/choose-plan)

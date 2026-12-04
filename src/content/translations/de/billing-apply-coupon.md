---
{
  "articleId": "hc-billing-apply-coupon",
  "locale": "de",
  "revision": 2,
  "title": "Aktions- oder Gutscheincode anwenden",
  "summary": "Prüfen Sie, ob der Gutscheincode für Ihr Abrechnungsintervall gilt und noch Einlösungen verfügbar sind. Kontrollieren Sie vor dem Kauf Laufzeit, Rabatt und Endsumme.",
  "category": "account",
  "articleSlug": "billing-apply-coupon",
  "status": "published",
  "lastReviewed": "2026-12-02",
  "verification": "Geprüft anhand von apps/web/src/components/billing/plan-chooser.tsx, apps/api/src/pages/api/billing/coupon/validate.ts, apps/api/src/lib/billing/promo-interval.ts und apps/api/src/lib/billing/promo-seats.ts. Kein echter Code wurde eingelöst. Weder Produktionssystem noch Stripe wurden abgefragt.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "Dosya-Gutscheincode anwenden",
    "Cloud-Speicher-Gutschein",
    "Abrechnungsrabatt",
    "Gutscheincode für jährliche Abrechnung"
  ],
  "sourceRevision": 7,
  "sourceHash": "a92a1437342e368bce0badbac3e060a8976732c66c8616d7093bae4b113dcf5d"
}
---
Ein Aktionscode wird vor der Zahlung oder Abonnementänderung für den aktiven Warenkorb mit **Monatlich** oder **Jährlich** geprüft. Ist der Code gültig, erscheint **Code [CODE] angewendet**, eine Zeile **Rabatt** kommt hinzu und **Gesamt** wird neu berechnet. Die Prüfung allein belastet das Konto nicht und verbraucht den Code nicht.

Für Codes können Vorgaben zu Abrechnungsintervallen, Gültigkeit, Aktivierungsstatus, Einlösekontingent, Rabattdauer, Währung oder Produkten gelten. Wenn Sie den Kauf oder die Änderung eines bestehenden Abonnements bestätigen, prüft der Server erneut. Verlassen Sie sich nicht auf einen selbst berechneten Rabatt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" alt="Tarifauswahl: Abrechnungsintervall wählen, Promo code anwenden und die Zeilen Discount sowie Total prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie vor der Anwendung des Codes das Abrechnungsintervall. Prüfen Sie dann die Rabattdauer und die neu berechnete Summe. <a class="workflow-map-full" href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-apply-coupon-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Abrechnung** und wählen Sie **Tarif wählen** oder **Tarif wechseln**.
2. Wählen Sie zuerst **Monatlich** oder **Jährlich**. Intervallgebundene Codes werden für diese Auswahl geprüft.
3. Wählen Sie den Tarif und die Erweiterungen für den beabsichtigten Kauf.
4. Geben Sie den Code unter **Gutscheincode** ein und wählen Sie **Anwenden**.
5. Lesen Sie die Bestätigung. Ein einmaliger Rabatt meldet **Rabatt nur auf Ihre erste Zahlung**. Bei wiederkehrenden Aktionen steht dort die Zahl der Monate.
6. Prüfen Sie die grüne Zeile **Rabatt** und das erwartete Intervall `/mo` oder `/yr` unter **Gesamt**.
7. Prüfen Sie bei einem bestehenden Abonnement auch die Zeile zur anteiligen Verrechnung: **Heute berechnet (anteilig)**, wenn die Änderung teurer ist, oder **Geschätzte nächste Rechnung mit anteiliger Verrechnung**, wenn sie günstiger ist. Aktionsrabatt und anteilige Verrechnung werden getrennt berechnet.
8. Fahren Sie erst fort, wenn die Kauf- oder Änderungsübersicht weiterhin den gewünschten Tarif, das Intervall, den Speicher und den rabattierten Betrag zeigt.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Tarifübersicht zur Wahl des gewünschten Speicherabonnements vor Anwendung eines Aktionscodes." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie zuerst den Zieltarif. Ein Gutschein ändert die Preiskonditionen und wechselt nicht unbemerkt den gewählten Speichertarif. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Fehler und Einschränkungen

- **Enter a promo code**: Das abgesendete Feld war nach dem Entfernen von Leerzeichen am Anfang und Ende leer.
- **That promo code is invalid or expired**: Der Code ist unbekannt oder nicht verfügbar.
- **This code is for yearly billing only.** oder die monatliche Entsprechung: Der Warenkorb nutzt das falsche Intervall.
- **This code cannot be used with this billing period.**: Die konfigurierte Intervallliste erlaubt die Auswahl nicht.
- **This code has no seats left.**: Stripe-Einlösungen und erfasste manuelle Einlösungen haben die Aktionsobergrenze erreicht.
- **Too many promo code attempts. Try again in [n] minutes.**: Wiederholtes Raten unbekannter Codes sperrt das Konto. Zusätzlich sind je IP höchstens 30 Abfragen pro Minute erlaubt.

Beim Wechsel von **Jährlich** zu **Monatlich** oder umgekehrt wird ein auf das andere Intervall beschränkter Code automatisch entfernt und der Grund angezeigt. Nutzen Sie einen anderen zulässigen Code oder stellen Sie das zulässige Intervall wieder ein.

## Erwartetes Ergebnis

Der Code bleibt dem gewählten Intervall zugeordnet. Seine Laufzeit ist klar. Die Angaben unter **Rabatt** und **Gesamt** passen vor der Zahlung oder Abonnementänderung zusammen.

## Weitere Anleitungen

- [Rechnungen und Zahlungen prüfen](/account/invoices-and-payment)
- [Tarif wählen oder wechseln](/account/choose-plan)

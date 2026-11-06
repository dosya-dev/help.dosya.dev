---
{
  "articleId": "hc-billing-request-refund",
  "locale": "de",
  "revision": 1,
  "title": "Erstattung anfordern und Folgen verstehen",
  "summary": "Fordern Sie unter Abrechnung eine zulässige Dosya-Erstattung an. Prüfen Sie alle Zahlungen und bereiten Sie sich auf die sofort geltenden Speicherregeln des kostenlosen Tarifs vor.",
  "category": "account",
  "articleSlug": "request-refund",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-15 anhand von apps/web/src/pages/billing.tsx, apps/web/src/components/billing/refund-dialog.tsx, apps/api/src/pages/api/billing/refund.ts und src/pages/terms-of-service.astro geprüft. Keine Zahlung, Erstattung, Abonnementkündigung oder Änderung eines Produktivkontos wurde ausgeführt.",
  "related": [
    "hc-plan-cancel-downgrade",
    "hc-free-plan",
    "hc-contact-support",
    "hc-family-plan"
  ],
  "keywords": [
    "Dosya-Erstattung",
    "Cloud-Speicher-Erstattung",
    "Erstattung anfordern",
    "Erstattung innerhalb von 14 Tagen",
    "Abonnementerstattung",
    "Abrechnungserstattung"
  ],
  "sourceRevision": 1,
  "sourceHash": "577837f0cdb2fa35b73b144df89d1f6172955ba170364e2030f3e780b514a918"
}
---
Dosya erstattet Zahlungen für bezahlte Tarife oder Speicherpakete innerhalb von **14 Tagen nach der Zahlung** vollständig, auch nach Verlängerungszahlungen. Berechtigte Konten können dies unter **Abrechnung** ohne auf den Support zu warten anfordern. Die Erstattung beendet den bezahlten Tarif sofort. Lesen Sie vor der Bestätigung die Folgenübersicht.

Erstattet werden die im Bestätigungsdialog gezeigten berechtigten jüngsten Zahlungen. Die Rückzahlung erfolgt innerhalb von **5 bis 10 Werktagen über die ursprüngliche Zahlungsart**. Erstattungen für Käufe bei Wiederverkäufern wie Gumroad müssen Sie dort anfordern.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-light-href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/billing-request-refund-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-request-refund-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" alt="Vier Schritte: Erstattungsberechtigung unter Abrechnung, Zahlungen prüfen, Tarif sofort beenden und Geldrückzahlung abwarten." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie die Zahlungen und die sofort geltenden Folgen des kostenlosen Tarifs, bevor Sie die Erstattung endgültig bestätigen. <a class="workflow-map-full" href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-light-href="/screenshots/billing-request-refund-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/billing-request-refund-workflow-map-2026-10-15-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: Erstattung anfordern

1. Melden Sie sich im Konto an, das den Tarif bezahlt hat, und öffnen Sie **Abrechnung**.
2. Wählen Sie im aktuellen Abonnement **Erstattung anfordern**. Steht dort stattdessen **Erstattung beim Support anfragen**, nutzen Sie diesen Link. Die direkte Erstattungsanforderung ist dann nicht verfügbar.
3. Gleichen Sie in **[total] erstatten und Ihren Tarif beenden?** Datum, Beschreibung und Betrag jeder Zahlung mit den erwarteten Erstattungen ab.
4. Lesen Sie die Hinweise zu Speicher, Papierkorb, Familie und Rückzahlungsdauer. Wählen Sie **Meinen Tarif beibehalten**, wenn Sie die Folgen noch prüfen müssen.
5. Wählen Sie einmal **[total] erstatten**. Halten Sie den Dialog während der Verarbeitung offen. Bei einem Teilergebnis ist ein weiterer Klick gesperrt.
6. Laden Sie **Abrechnung** danach neu und prüfen Sie, ob der bezahlte Tarif beendet ist. Kontrollieren Sie die ursprüngliche Zahlungsart im genannten Zeitraum von 5 bis 10 Werktagen.

## Was sich sofort ändert

Ihr Konto kehrt zum kostenlosen Tarif mit **5 GB** Speicher zurück. Bestehende Dateien werden nicht allein wegen des Tarifendes gelöscht. Bei mehr als 5 GB pausieren Uploads, bis Sie genügend Daten entfernen oder wieder Kapazität kaufen. Bereits im Papierkorb liegende Elemente unterliegen der kostenlosen Regel und werden entfernt, sobald sie älter als **7 Tage** sind.

Aktive Familienmitglieder kehren zu eigenen kostenlosen Tarifen zurück, wenn die zahlende Person das gemeinsame Abonnement erstatten lässt. Ihre Dateien bleiben in ihren Konten. Alle müssen aber die kostenlosen 5 GB einhalten. Zahlt das Konto auch für andere Personen, prüfen Sie vor der Erstattung, [wie der Familientarif funktioniert](/account/family-plan).

Sie können **einmal** selbstständig eine Erstattung anfordern. Nach 14 Tagen sind Zahlungen grundsätzlich nicht erstattbar, außer wenn gesetzlich vorgeschrieben. Laut veröffentlichten Bedingungen gewährt Dosya keine anteiligen Gutschriften für ungenutzte Zeit.

## Fehler behandeln

Werden nur einige Zahlungen erstattet, kann die Meldung erscheinen: **„Part of your refund could not be processed. We have been notified and will finish it within one business day.“** Fordern Sie keine zweite Erstattung an. Sichern Sie die Meldung und die Zahlungsliste, laden Sie **Abrechnung** neu und kontaktieren Sie den Support, falls der Zustand nach dieser Frist ungeklärt bleibt.

Wird das Geld erstattet, das Abonnement aber nicht automatisch beendet, lädt die Seite den Abrechnungsstatus neu und verweist an den Support. Nennen Sie die Konto-E-Mail, das angezeigte Datum und den Betrag sowie den genauen Fehler. Senden Sie nie vollständige Kartendaten.

## Erwartetes Ergebnis

**Abrechnung** zeigt das Ende des bezahlten Abonnements. Für das Konto gilt der aktuelle kostenlose Speicheranspruch. Die Summe der berechtigten Zahlungen wird über die ursprüngliche Zahlungsart erstattet.

## Häufige Fragen

### Löst eine Abonnementkündigung eine Erstattung aus?

Nein. Bei vorgemerkter Kündigung bleibt der Tarif bis zum Ende des bezahlten Zeitraums aktiv. **Erstattung anfordern** ist eine eigene Aktion: Sie erstattet berechtigte jüngste Zahlungen und beendet den Tarif sofort.

### Kann der Support eine andere Karte für die Erstattung nutzen?

Die reguläre Erstattung erfolgt über die ursprüngliche Zahlungsart. Die Bankverarbeitung bestimmt, wann sie innerhalb der genannten Frist erscheint.

## Weitere Anleitungen

- [Kündigen oder Tarif reduzieren und Dateien im Blick behalten](/account/cancel-or-downgrade)
- [Leistungen des kostenlosen Tarifs verstehen](/account/free-plan-allowances)
- [Support mit hilfreichen Angaben kontaktieren](/troubleshooting/contact-support)
- [Familientarif einrichten und verwalten](/account/family-plan)



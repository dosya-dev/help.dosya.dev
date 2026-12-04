---
{
  "articleId": "hc-billing-intervals",
  "locale": "de",
  "revision": 5,
  "title": "Monatliche und jährliche Abrechnung vergleichen",
  "summary": "Vergleichen Sie Warenkörbe für monatliche und jährliche Abrechnung: genaue Summe, verfügbare Tarife, Erweiterungen, Aktionsregeln und anteilige Verrechnung bei bestehenden Abonnements.",
  "category": "account",
  "articleSlug": "billing-intervals",
  "status": "published",
  "lastReviewed": "2026-12-02",
  "verification": "apps/web/src/components/billing/plan-chooser.tsx, apps/web/src/components/billing/plan-selector.tsx, apps/web/src/lib/billing/cart-math.ts und apps/api/src/lib/billing/cart.ts geprüft. Der Vergleich nutzte nur Repository-Daten. Nichts wurde an Produktionssystem oder Stripe gesendet. Der Hinweis zur jährlichen Abrechnung wurde am 2026-11-02 anhand von apps/web/src/components/billing/plan-chooser.tsx und apps/api/migrations/0495_pricing_2026_11.sql quelltextgeprüft.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "monatliche oder jährliche Abrechnung",
    "dosya-Jahrestarif",
    "Cloud-Speicher-Tarifpreis",
    "Abrechnungsintervall"
  ],
  "sourceRevision": 8,
  "sourceHash": "9f93dfed1bfc5be5d71ff17494f923d84666c923252439d79c66845cf014a6dc"
}
---
**Monatlich** und **Jährlich** bestimmen den gesamten Warenkorb für einen Tarifwechsel: Basistarif, Erweiterungen, Aktionsberechtigung und Summe. Gibt es Jahrespreise, zeigt **Jährlich** in Prozent, wie viel günstiger ein Jahr für die gewählte Größe ist: 16 % bei den meisten Größen, 22 % bei Business. Vergleichen Sie trotzdem die genaue Warenkorbsumme.

Tarife oder Erweiterungen können nur für ein Intervall erhältlich sein. Ein Wechsel kann nicht verfügbare Erweiterungen entfernen, einen intervallgebundenen Gutscheincode ungültig machen oder den gewählten Tarif ausschließen. Prüfen Sie vor dem Absenden jede Meldung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" alt="Tarifauswahl: Vergleich von Monthly und Annual bei Summe, Speicher, verfügbaren Erweiterungen und anteiliger Verrechnung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wechseln Sie das Abrechnungsintervall, ohne den Tarif zu ändern. Vergleichen Sie <strong>Gesamt</strong>, <strong>Neuer Speicher</strong> und Warnungen zu Erweiterungen oder Aktionen. <a class="workflow-map-full" href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-intervals-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-intervals-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Abrechnung** und wählen Sie **Tarif wählen** oder **Tarif wechseln**.
2. Wählen Sie **Monatlich** und den gewünschten Tarif.
3. Notieren Sie die Einzelpreise, gegebenenfalls **Rabatt**, **Gesamt …/Mon.** und **Neuer Speicher**. Bei einem bestehenden Abonnement kommt die Zeile zur anteiligen Verrechnung hinzu: **Heute berechnet (anteilig)**, wenn die Änderung teurer ist oder das Intervall zwischen Monatlich und Jährlich wechselt, oder **Geschätzte nächste Rechnung mit anteiliger Verrechnung**, wenn sie günstiger ist.
4. Wählen Sie **Jährlich**, ohne den Tarif zu wechseln. Notieren Sie **Gesamt …/Jahr** und die Angaben aus denselben weiteren Zeilen.
5. Prüfen Sie jede Erweiterung. Ist sie nicht verfügbar, meldet die Auswahl **nicht erhältlich im Abrechnungsintervall jährlich** oder **nicht erhältlich im Abrechnungsintervall monatlich** und schließt sie aus.
6. Wenn beim Intervallwechsel ein Gutscheincode entfernt wird, wenden Sie ihn erneut an oder prüfen Sie seine Bedingungen erneut.
7. Vergleichen Sie bei einem bestehenden Abonnement den anteiligen Betrag mit dem Betrag, den Sie regulär pro Intervall zahlen. Bei einem Wechsel zwischen Monatlich und Jährlich wird heute abgerechnet: Sie zahlen den Preis des neuen Zeitraums abzüglich einer Gutschrift für den ungenutzten Teil des laufenden. Dieser Betrag entspricht also nicht dem regulären Jahres- oder Monatspreis.
8. Bestätigen Sie die Auswahl erst, wenn das Intervall, der Gesamtspeicher und der endgültige Warenkorb Ihrer Entscheidung entsprechen.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Tarifübersicht vor dem Öffnen des Warenkorbs zum Vergleich monatlicher und jährlicher Abonnementpreise." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Beginnen Sie beim aktuellen Tarif unter **Abrechnung**. Vergleichen Sie dann die verfügbaren Intervallpreise in der tatsächlichen Tarifauswahl. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Preise auf gleicher Grundlage vergleichen

Jahrespreise werden pro Jahr, Monatspreise pro Monat berechnet. Teilen Sie die Jahressumme durch 12 für durchschnittliche Monatskosten oder multiplizieren Sie die Monatssumme mit 12 für eine Jahresprognose. Steuern und vom Zahlungsdienst berechnete Anpassungen können die tatsächliche Belastung ändern. Maßgeblich sind Warenkorb und Kaufübersicht.

Ein kleinerer Basistarif ersetzt den aktuellen Tarif, auch wenn Erweiterungen weiterhin für viel Gesamtspeicher sorgen. Dafür müssen Sie das Kontrollkästchen **Ja, ich wechsle zu [plan]** aktivieren. Erweiterungen und eingelöste Speicherpakete bleiben erhalten, sofern die Auswahl eine Erweiterung nicht ausdrücklich als im neuen Intervall unverfügbar meldet.

## Fehlerbehebung

Meldet ein Tarif **mit jährlicher Abrechnung nicht verfügbar** oder die monatliche Entsprechung, wechseln Sie zurück oder wählen Sie einen anderen Tarif. Entfernt der Intervallwechsel einen Code, nennt die Meldung Code und zulässigen Zeitraum. **Invalid billing interval** vom Server bedeutet, dass das abgesendete Abrechnungsintervall weder Monat noch Jahr war.

## Erwartetes Ergebnis

Sie kennen für das gewählte Intervall die genaue wiederkehrende Summe, den Speicheranspruch, die enthaltenen Erweiterungen, den Aktionsstatus und die sofortige anteilige Verrechnung.

## Weitere Anleitungen

- [Rechnungen und Zahlungen prüfen](/account/invoices-and-payment)
- [Tarif wählen oder wechseln](/account/choose-plan)

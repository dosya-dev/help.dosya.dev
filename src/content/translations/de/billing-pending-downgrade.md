---
{
  "articleId": "hc-billing-pending-downgrade",
  "locale": "de",
  "revision": 1,
  "title": "Bevorstehenden Wechsel in einen niedrigeren Tarif verstehen",
  "summary": "Prüfen Sie unter Abrechnung den Kündigungsstatus, das Ende des bezahlten Zeitraums und die 14-tägige Speicherübergangsfrist. Erfahren Sie, wann die kostenlose Obergrenze im Konto gilt.",
  "category": "account",
  "articleSlug": "billing-pending-downgrade",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/web/src/pages/billing.tsx, apps/web/src/components/billing/cancel-dialog.tsx, apps/api/src/pages/api/billing/cancel.ts und apps/api/src/pages/api/billing/status.ts geprüft. Keine Stripe-Sitzung, kein produktives Abonnement und keine externe Anfrage wurden erstellt.",
  "related": [
    "hc-billing-invoices",
    "hc-plan-choose"
  ],
  "keywords": [
    "bevorstehender Wechsel in einen niedrigeren Tarif",
    "Dosya-Abonnement wird gekündigt",
    "Speicherobergrenze des kostenlosen Tarifs",
    "Cloud-Speicher-Abrechnung"
  ],
  "sourceRevision": 6,
  "sourceHash": "95481dab64a8b1c664e820199f31731ba52dece08cf551acd147488a5dcaefb5"
}
---
Unter **Abrechnung** bedeutet der bevorstehende Wechsel in einen niedrigeren Tarif, dass das Abonnement zum Ende seines bezahlten Zeitraums endet. Dort erscheinen **Wird gekündigt** und **Endet am [date]**. Tarif und alle Abonnementerweiterungen bleiben bis dahin aktiv. Der Tarif wird nicht sofort reduziert.

Nach dem bezahlten Zeitraum gilt die alte Speicherobergrenze für eine **14-tägige Übergangsfrist** weiter. Danach gelten die **5 GB** des kostenlosen Tarifs. Dateien werden nicht automatisch gelöscht. Übersteigt die Nutzung den verfügbaren Speicher, sind neue Uploads gesperrt, bis Speicher freigegeben oder bezahlte Kapazität wiederhergestellt wurde.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" alt="Abrechnung: vom Ende des bezahlten Tarifs über die 14-tägige Speicherübergangsfrist zur Obergrenze des kostenlosen Tarifs." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lesen Sie zuerst das Datum unter <strong>Ends</strong>. Planen Sie dann die gesonderte Speicherübergangsfrist von 14 Tagen ein, bevor die kostenlose Obergrenze gilt. <a class="workflow-map-full" href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-light-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/billing-pending-downgrade-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Abrechnung** im Konto des Abonnementinhabers. Abrechnung gilt pro Konto. Ein Workspace-Wechsel wählt keinen anderen Abrechnungskunden.
2. Prüfen Sie im bernsteinfarbenen Statusbereich **Endet am [date]** und die Abonnementmarkierung **Wird gekündigt**.
3. Vergleichen Sie den Speicherwert unter dem Enddatum mit **Speicheraufstellung → Gesamte Obergrenze** und der belegten Menge.
4. Notieren Sie das Ende des bezahlten Zeitraums. Bis dahin bleiben Tarif, Erweiterungen und Speicheranspruch aktiv.
5. Planen Sie ab diesem Datum 14 Tage für die Speicherübergangsfrist ein. Maßgeblich ist das angezeigte Anfangsdatum, da Abrechnungsintervalle und Verlängerungsdaten je Konto variieren.
6. Möchten Sie das Abonnement behalten, wählen Sie vor dem Enddatum **Abonnement fortsetzen**. **Abrechnung** sollte wieder **Aktiv** und ein Verlängerungsdatum zeigen.
7. Möchten Sie zum kostenlosen Tarif wechseln, senken Sie die Nutzung in Richtung 5 GB und leeren Sie nötigenfalls den Papierkorb vor dem Ende der Übergangsfrist.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="Kostenloser Tarif als Referenz zum Vergleich der künftigen 5 GB Speicher mit der aktuellen Kontonutzung." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Künftig umfasst der kostenlose Tarif <strong>5 GB</strong>. Vergleichen Sie dies vor dem geplanten Abonnementende mit der gesamten Kontonutzung. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was bleibt und was sich ändert

Die vorgemerkte Kündigung umfasst Tarif, Abonnementerweiterungen und individuelle Speicherpakete desselben Abonnements. Gespeicherte Dateien werden nicht gelöscht. Eingelöste externe Speicherpakete und andere Speicheransprüche stehen gesondert in der Speicheraufstellung. Abhängig von ihrem jeweiligen Status können sie weitergelten.

**Nächste Rechnung** erscheint nur, wenn eine kommende Rechnung existiert und keine Kündigung vorgemerkt ist. Dass die Zeile bei **Wird gekündigt** fehlt, ist zu erwarten.

## Fehlerbehebung

Lässt sich **Abonnement fortsetzen** nicht ausführen, erscheint der zurückgegebene Abrechnungsfehler. Laden Sie **Abrechnung** vor einem erneuten Versuch neu, damit der lokale Zustand zum Stripe-Datensatz passt. Zeigt Ihr Konto **Kein Abonnement**, gibt es keine Kündigung zum Periodenende, die aufgehoben werden könnte.

Übersteigt die Nutzung die spätere Obergrenze, gibt das Herunterladen allein keinen Cloud-Speicher frei. Löschen Sie unnötige Cloud-Elemente und leeren Sie den Papierkorb oder stellen Sie bezahlten Speicher vor neuen Uploads wieder her.

## Erwartetes Ergebnis

Sie kennen das letzte Datum des bezahlten Tarifs, die anschließende Übergangsfrist von 14 Tagen, die künftigen 5 GB Speicher und die verbleibende Möglichkeit zur Fortsetzung.

## Weitere Anleitungen

- [Rechnungen und Zahlungen prüfen](/account/invoices-and-payment)
- [Tarif wählen oder wechseln](/account/choose-plan)

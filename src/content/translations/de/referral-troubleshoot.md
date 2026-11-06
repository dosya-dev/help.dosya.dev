---
{
  "articleId": "hc-referrals-troubleshoot",
  "locale": "de",
  "revision": 1,
  "title": "Fehlenden Empfehlungsbonus prüfen",
  "summary": "Prüfen Sie fehlende Empfehlungsboni anhand von Status, mindestens sieben Tagen Kontoalter, mindestens 50 MiB an Dateien im eigenen Speicher, täglicher Abrechnung und 25-GB-Obergrenze.",
  "category": "troubleshooting",
  "articleSlug": "referral-rewards",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/referrals.tsx, apps/web/src/api/referrals.ts, apps/api/src/pages/api/referrals.ts, apps/api/src/lib/referrals.ts, apps/api/src/lib/referral-rules.ts, apps/api/src/lib/referral-bonus.ts und apps/cron/src/index.ts quellengeprüft. Produktionsverhalten von „Fehlenden Empfehlungsbonus prüfen“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-referrals-earn",
    "hc-free-plan",
    "hc-billing-troubleshoot",
    "hc-contact-support"
  ],
  "keywords": [
    "fehlender Empfehlungsbonus",
    "Empfehlung ausstehend",
    "Bonus nicht gutgeschrieben",
    "Fehlerbehebung bei Empfehlungsboni",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "b06320d4f0cc1013e3b03fedc6f20a3097f0478ad6dce00852fe462fbb7f4499"
}
---
Empfehlungsboni hängen von Registrierungszuordnung, Kontoalter, bestätigter E-Mail, eigenem Dateispeicher, täglicher Abrechnung und Missbrauchsprüfung ab. Die öffentliche Zeile verbirgt interne Regeldetails absichtlich.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" alt="Vier Felder: maskierte eingeladene Adresse finden, öffentlichen Status lesen, Tagesprüfung abwarten und Angerechnet mit Empfehlungsbonus abgleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie Registrierungszuordnung und veröffentlichte Fristen für die Qualifikation, bevor Sie Bonusspeicher abgleichen oder privat nachfragen. <a class="workflow-map-full" href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-light-href="/screenshots/referral-rewards-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/referral-rewards-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Freunde einladen**. Suchen Sie unter **Eingeladene Freunde** nach der maskierten E-Mail-Adresse der eingeladenen Person. Fehlt sie, klären Sie privat, ob die vollständige Einladungs-URL bei der ursprünglichen Registrierung genutzt wurde.
2. Lesen Sie **Wartet auf Aktivität**, **In Prüfung**, **Angerechnet** oder **Nicht anrechenbar**. Interne Namen für ausstehende oder gutgeschriebene Zustände sind für Einladende unsichtbar.
3. Bei **Wartet auf Aktivität** muss die Person ihre E-Mail bestätigen, das Konto muss sieben Tage alt sein und mindestens 50 MiB gespeicherte Dateien müssen ihrem eigenen Speicher zugeordnet sein. Fragen Sie nicht nach Passwort oder privaten Dateilinks.
4. Warten Sie die einmal tägliche Prüfung ab. Die Empfehlungsantwort kann bis zu 30 Sekunden im privaten Cache verbleiben. Wiederholtes sofortiges Neuladen erzwingt keine Abrechnung.
5. Bei **Angerechnet** vergleichen Sie den Status mit **Empfehlungsbonus** in der Speicheraufstellung unter Abrechnung. Je qualifiziertem Freund gibt es 5 GB, für bis zu fünf Freunde und insgesamt 25 GB.
6. Bleibt eine Unstimmigkeit, nennen Sie dem privaten Support die maskierte E-Mail, ungefähre Registrierungszeit, genutzte Einladungs-URL und den sichtbaren Status. Missbrauchsgründe bleiben auch bei möglicher Mitarbeiterprüfung privat.

<figure class="help-screenshot"><a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp"><img src="/screenshots/free-plan-at-a-glance-2026-10-12.webp" alt="dosya-Kontokontingent nach dem Empfehlungsstatus Angerechnet prüfen." width="704" height="657" loading="lazy" decoding="async" /></a><figcaption>Bestätigen Sie die Kapazität erst nach dem öffentlichen Empfehlungsstatus Angerechnet und der täglichen Abrechnung. <a href="/screenshots/free-plan-at-a-glance-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der fehlende Bonus erklärt sich durch fehlende Registrierungszuordnung, **Wartet auf Aktivität**, **In Prüfung**, **Nicht anrechenbar**, Tagesprüfung, Bonusgrenze oder eine Abweichung in der Speicheraufstellung. Ein angerechneter Bonus erscheint als **Empfehlungsbonus**.

Eine nie qualifizierte Empfehlung wird nach 30 Tagen ungültig. Ein angerechneter Bonus kann während des 30-tägigen Rücknahmefensters widerrufen werden, wenn das eingeladene Konto gesperrt oder seine Löschung beantragt wird.

Unbekannte Codes, Selbstempfehlungen und doppelte eingeladene Konten bleiben bei der Registrierung ohne Wirkung und werden nicht gemeldet. Ein Linkbesuch nach Kontoerstellung kann die Registrierung nicht nachträglich zuordnen.

## Weitere Anleitungen

- [Speicher durch Empfehlungen erhalten](/account/referral-storage)
- [Free-Kontingente verstehen](/account/free-plan-allowances)
- [Abrechnungsfehler beheben](/troubleshooting/billing)
- [Support kontaktieren](/troubleshooting/contact-support)

---
{
  "articleId": "hc-account-inactivity-ended-plan",
  "locale": "de",
  "revision": 2,
  "title": "Was mit einem inaktiven Konto oder einem beendeten Tarif passiert",
  "summary": "Ihr Konto bleibt bestehen, auch wenn Sie sich nicht anmelden. Was passiert, wenn ein bezahlter Tarif endet oder eine Zahlung fehlschlägt, und wie Sie eine Kopie Ihrer Dateien behalten.",
  "category": "account",
  "articleSlug": "inactive-account-ended-plan",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-11-27 lokal anhand des Quellcodes geprüft: src/pages/terms-of-service.astro (Abschnitte 5.2, 5.3, 5.4, 16.4), src/pages/privacy-policy.astro (Abschnitt 6), src/lib/faq-data.ts, src/pages/lifetime.astro, apps/api/src/lib/plans.ts (getEffectivePlan), apps/api/src/pages/api/billing/webhook.ts, apps/api/src/pages/api/billing/cron.ts und apps/api/src/lib/account/preview.ts. Für diese Anleitung wurde keine echte Kündigung, gescheiterte Zahlung, Erstattung oder Herabstufung durchgeführt, und das Ende von Tarifen aus dem App Store oder von Google Play wurde nicht geprüft.",
  "related": [
    "hc-plan-cancel-downgrade",
    "hc-account-data-export",
    "hc-account-deletion"
  ],
  "keywords": [
    "inaktives Konto",
    "Konto gelöscht, wenn ich mich nicht anmelde",
    "nicht mehr bezahlen",
    "Tarif beendet",
    "gescheiterte Zahlung",
    "lebenslanger Tarif",
    "Datenaufbewahrung"
  ],
  "sourceRevision": 2,
  "sourceHash": "d07b3850a7a62a97c09fcfbf2d511ec8c5c54a25511062b31fb0ef04d9d07869"
}
---
Ihr Konto verfällt nicht, wenn Sie sich nicht mehr anmelden. Endet ein bezahlter Tarif, gelten für das Konto wieder die Limits des Tarifs Kostenlos, und Ihre Dateien bleiben, wo sie sind.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-light-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" alt="Vier Felder: Inaktivität löscht kein Konto, ein beendeter Tarif fällt auf Kostenlos zurück, Uploads über dem Limit pausieren, und Ihre Daten lassen sich exportieren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wenn ein Tarif endet, wird nichts gelöscht. Eine Kopie exportieren Sie jederzeit unter <strong>Datenschutz</strong>. <a class="workflow-map-full" href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-light-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/account-inactivity-ended-plan-help-workflow-2026-11-27-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wenn Sie sich lange nicht anmelden

Wir löschen keine Konten oder Dateien, nur weil sich niemand angemeldet hat. Das gilt für kostenlose und bezahlte Konten gleichermaßen. Unsere Nutzungsbedingungen sichern zu, dass wir Sie mindestens 30 Tage vorher per E-Mail informieren, falls wir das je ändern.

Der Tarif Kostenlos hat kein Enddatum. Die 5 GB bleiben Ihnen, solange Sie das Konto behalten möchten.

## Wenn Sie einen bezahlten Tarif kündigen

1. Öffnen Sie **Abrechnung**, wählen Sie **Abonnement kündigen** und bestätigen Sie.
2. Tarif und Speicher bleiben bis zu dem Enddatum aktiv, das unter **Abrechnung** angezeigt wird.
3. Nach diesem Datum bleibt Ihre alte Speichergrenze weitere 14 Tage bestehen.
4. Nach diesen 14 Tagen gelten für das Konto die Limits des Tarifs Kostenlos.

Sie haben es sich anders überlegt? Wählen Sie vor dem Enddatum **Abonnement fortsetzen**, dann ändert sich nichts.

Eine Erstattung funktioniert anders. Erstatten wir eine Zahlung, endet der damit bezahlte Tarif sofort, und für das Konto gelten die Limits des Tarifs Kostenlos. Ihre Dateien bleiben trotzdem erhalten.

## Wenn eine Zahlung scheitert

Scheitert eine Verlängerungszahlung, zeigt **Abrechnung** das Abonnement als überfällig an. Wählen Sie **Zahlungsmethode verwalten** und hinterlegen Sie eine funktionierende Karte. Kaufen Sie den Tarif nicht erneut: Solange eine Rechnung offen ist, ist der Kauf gesperrt.

Wird die Zahlung nie beglichen, endet das Abonnement. Auch dann bleibt Ihre alte Grenze noch 14 Tage bestehen, danach gelten die Limits des Tarifs Kostenlos.

Eine Ausnahme: Scheitert die erste Zahlung nach einer kostenlosen Testphase, endet der Tarif sofort. Es wurde kein Geld abgebucht, daher gibt es keine 14-tägige Frist.

## Dateien über dem Limit des Tarifs Kostenlos

Es wird nichts gelöscht, wenn Sie mehr belegen, als der Tarif Kostenlos erlaubt. Sie können weiterhin jede Datei öffnen und herunterladen. Nur das Hochladen stoppt: Neue Uploads pausieren in allen Workspaces, deren Inhaber Sie sind, und **Abrechnung** zeigt **Limit überschritten**.

Uploads laufen wieder, sobald Sie Speicher freigeben oder hinzubuchen. Die [Anleitung für Konten über der Obergrenze](/account/plan-prepare-over-quota) erklärt beide Wege.

## Wann Dateien gelöscht werden können

Dateien werden nur in diesen Fällen entfernt:

- **Sie löschen sie.** Zuerst bleiben sie im Papierkorb: 7 Tage im Tarif Kostenlos, 30 Tage in bezahlten Tarifen. Danach sind sie endgültig weg. Siehe [Aufbewahrung im Papierkorb](/files/trash-retention).
- **Sie löschen Ihr Konto.** Wir entfernen seine Dateien innerhalb von 30 Tagen, und während dieser Wartezeit können Sie die Löschung abbrechen. Siehe [Konto löschen](/account/delete-account).
- **Wir schließen ein Konto wegen Verstoßes gegen unsere Nutzungsbedingungen.** Wir bewahren die Daten zuerst 14 Tage auf. In dieser Zeit können Sie per E-Mail eine Kopie anfordern oder Widerspruch einlegen.

Ältere Versionen einer Datei richten sich nach dem Versionszeitraum Ihres Tarifs. Die aktuelle Version jeder Datei ist davon nicht betroffen.

## Schritte: eigene Kopie behalten

Auch wenn nichts gefährdet ist, empfiehlt sich eine Kopie auf Ihrem eigenen Datenträger.

1. Einzelne Dateien laden Sie in der Web-App herunter. Siehe [Dateien herunterladen](/uploading/download-files).
2. Für alle Dateien auf einmal öffnen Sie **Profil** und gehen zu **Datenschutz**.
3. Wählen Sie **Kopie Ihrer Daten** und dann **Anfordern**.
4. Geben Sie den Code ein, den wir Ihnen per E-Mail senden. Wir erstellen dann einen Bericht und ZIP-Archive Ihrer Dateien.
5. Laden Sie jeden Teil herunter. Die Links gelten 7 Tage. Details stehen in der [Anleitung zum Datenexport](/account/account-data-export).

## Erwartetes Ergebnis

Ihr Konto bleibt bestehen, ob Sie sich anmelden oder nicht. Endet ein Tarif, behalten Sie jede Datei und können sie weiterhin herunterladen. Nur Uploads pausieren, solange Sie über dem Limit des Tarifs Kostenlos liegen.

## Gibt es einen lebenslangen Tarif?

Derzeit nicht. Unsere Tarife werden monatlich oder jährlich bezahlt. Bevor wir entscheiden, messen wir, ob Interesse an einem Tarif mit Einmalzahlung besteht. Würden Sie einen kaufen, tragen Sie sich unter [dosya.dev/lifetime](https://dosya.dev/lifetime/) ein. Der Eintrag ist kostenlos, braucht kein Konto und ist kein Kauf.

## Weitere Anleitungen

- [Kündigen oder Tarif reduzieren](/account/cancel-or-downgrade)
- [Export Ihrer Kontodaten anfordern](/account/account-data-export)
- [Ihr Dosya-Konto löschen](/account/delete-account)
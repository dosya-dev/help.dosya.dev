---
{
  "articleId": "hc-family-plan",
  "locale": "de",
  "revision": 1,
  "title": "Familientarif einrichten und verwalten",
  "summary": "Teilen Sie bezahlten Speicher mit Familienmitgliedern. Verwalten Sie fünf enthaltene Plätze und Einladungen, prüfen Sie die Nutzung und die Folgen beim Verlassen.",
  "category": "account",
  "articleSlug": "family-plan",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-15 anhand der aktuellen Familientarifkarte unter Abrechnung, Familien-API-Routen und Tests, Speicherlogik, Kaufprüfung sowie Migrationen 0401 und 0402 geprüft. Keine Einladung, Entfernung, kein Kauf und keine produktive Familienänderung wurden ausgeführt.",
  "related": [
    "hc-plan-choose",
    "hc-plan-upgrade-storage",
    "hc-free-plan",
    "hc-billing-request-refund"
  ],
  "keywords": [
    "Dosya-Familientarif",
    "Cloud-Speicher für Familien",
    "Speicher mit Familie teilen",
    "Familien-Speichertarif",
    "Familienmitglied einladen",
    "gemeinsamer Cloud-Speicher"
  ],
  "sourceRevision": 1,
  "sourceHash": "87e4bdb765bcd76af044142f763f165aca8ac3b0625a8985c9629a1b05713cdf"
}
---
Jeder bezahlte Dosya-Tarif kann Speicherkontingent und Rechnung mit Familienmitgliedern teilen. Das zahlende Konto erhält **fünf enthaltene** Familienplätze und belegt selbst keinen davon. Unterstützt das Abonnement Zusatzplätze, können Sie unter **Abrechnung** bis zur im Kaufdialog gezeigten Grenze weitere kaufen.

Alle behalten ein eigenes Dosya-Konto. Die Familienkarte erklärt die Privatsphäre: **„Ihre Dateien bleiben privat. Nur Speicher und Abrechnung werden gemeinsam genutzt.“** Die Mitgliedschaft gewährt Angehörigen keinen Zugriff auf fremde Workspaces oder Dateien.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-light-href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/family-plan-workflow-map-2026-10-15.webp" alt="Familientarif: Berechtigung des zahlenden Kontos, Einladung, gemeinsame Nutzung prüfen und Mitglieder sicher entfernen oder den Tarif verlassen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie Plätze und Einladungen unter Members, danach Usage, bevor Sie jemanden zum gemeinsamen Speicher hinzufügen oder daraus entfernen. <a class="workflow-map-full" href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-light-href="/screenshots/family-plan-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/family-plan-workflow-map-2026-10-15-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: Mitglied einladen und prüfen

1. Melden Sie sich im zahlenden Konto an. Öffnen Sie **Abrechnung** und die Karte **Familientarif**.
2. Öffnen Sie **Mitglieder** und prüfen Sie die belegten Plätze. Offene Einladungen zählen bei der verfügbaren Obergrenze mit.
3. Geben Sie die Konto-E-Mail des Empfängers ein und wählen Sie **Einladen**. Die Einladung gilt sieben Tage.
4. Bitten Sie den Empfänger, sich mit der passenden verifizierten E-Mail-Adresse anzumelden und die Einladung zu öffnen und anzunehmen.
5. Prüfen Sie unter **Mitglieder**, ob die Zeile als aktiv statt als **Eingeladen** angezeigt wird. **Nutzung** zeigt den Beitrag jeder Person zur Gesamtnutzung.
6. Prüfen Sie, ob beide Konten denselben gemeinsamen Speicher zeigen. Jede Person darf nur Inhalte sehen, die ihre eigenen Workspace-Berechtigungen erlauben.

## Steuerung durch das zahlende Konto

Das zahlende Konto kann offene Einladungen erneut senden oder widerrufen und aktive Mitglieder entfernen. Offene Einladungen belegen weiter einen Platz. Sind alle enthaltenen Plätze belegt, entfernen Sie vor dem Hinzufügen einer Person ein Mitglied oder widerrufen Sie eine ungenutzte Einladung.

Bei Berechtigung öffnet **Weitere Familienplätze kaufen** den Erweiterungsdialog. Der Katalog erlaubt bis zu zehn Zusatzplätze. Die Familienkarte zeigt enthaltene und zusätzliche Plätze getrennt. Endet ein Abonnement bei zu großer Familie, wird niemand automatisch entfernt. Neue Einladungen sind erst wieder möglich, wenn die Zahl zur aktuellen Grenze passt oder die Kapazität wiederhergestellt ist.

Das Entfernen eines aktiven Mitglieds setzt dessen Konto auf den kostenlosen Tarif zurück. Seine Dateien werden weder ans zahlende Konto übertragen noch beim Entfernen gelöscht. Prüfen Sie vorher **Nutzung**, damit die Person weiß, ob ihr eigener Speicher die kostenlose Obergrenze überschreitet.

## Aktionen für Mitglieder und ihre Folgen

Mitglieder sehen **Mit Ihnen geteilt** und können **Familientarif verlassen** wählen. Laut Bestätigung kehrt das Konto zum kostenlosen Tarif mit **5 GB** zurück. Beim Verlassen wird nichts gelöscht. Bei mehr als 5 GB pausieren Uploads, bis die Person die Nutzung senkt oder einen bezahlten Tarif wählt.

Ein Mitglied kann erst nach dem Verlassen einen eigenen Tarif kaufen. Ist die Mitgliedschaft noch mit dem gemeinsamen Speicher verknüpft, meldet der Kauf **„Leave the family plan before buying a plan of your own“**.

Endet das Abonnement des zahlenden Kontos oder wird es erstattet, gelten auch für aktive Mitglieder wieder die Regeln des kostenlosen Tarifs. Lesen Sie [die Erstattungsfolgen](/account/request-refund), bevor Sie eine kürzliche Zahlung des Familientarifs erstatten lassen.

## Erwartetes Ergebnis

Das zahlende Konto sieht unter **Mitglieder** das beigetretene Konto als aktiv. Beide sehen die gemeinsame Speichersumme. Keines erhält Zugriff auf die privaten Dateien des anderen.

## Fehlerbehebung

**Die Einladung ist laut Meldung nicht mehr gültig.** Bitten Sie als Empfänger das zahlende Konto um erneutes Senden. Der neue Link gilt wieder sieben Tage.

**Die Person ist laut Formular schon in einer Familie.** Ein Konto kann nur einem gemeinsamen Familienspeicher angehören. Vor einem neuen Beitritt muss es die bisherige Familie verlassen.

**Einladen ist deaktiviert.** Prüfen Sie belegte Plätze, offene Einladungen, eine zu große Familie oder einen beendeten bezahlten Tarif des zahlenden Kontos.

**Nutzung übersteigt die Dateien des zahlenden Kontos.** Die Zahl umfasst gespeicherte Daten des zahlenden Kontos und aller aktiven Familienmitglieder.

## Weitere Anleitungen

- [Tarif für Ihren Speicherbedarf wählen](/account/choose-plan)
- [Tarif erweitern oder Speicher hinzufügen](/account/upgrade-storage)
- [Leistungen des kostenlosen Tarifs verstehen](/account/free-plan-allowances)
- [Erstattung anfordern und Folgen verstehen](/account/request-refund)



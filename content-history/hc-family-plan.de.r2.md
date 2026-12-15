---
{
  "articleId": "hc-family-plan",
  "locale": "de",
  "revision": 2,
  "title": "Familientarif einrichten und verwalten",
  "summary": "Teilen Sie bezahlten Speicher mit Familienmitgliedern. Verwalten Sie fünf enthaltene Plätze und Einladungen, reservieren Sie Speicher für einzelne Personen, prüfen Sie die Nutzung und die Folgen beim Verlassen.",
  "category": "account",
  "articleSlug": "family-plan",
  "status": "published",
  "lastReviewed": "2026-12-13",
  "verification": "Quelltext am 2026-10-15 anhand der aktuellen Familientarifkarte unter Abrechnung, Familien-API-Routen und Tests, Speicherlogik, Kaufprüfung sowie Migrationen 0401 und 0402 geprüft. Keine Einladung, Entfernung, kein Kauf und keine produktive Familienänderung wurden ausgeführt. Abschnitt zur Reservierung am 2026-12-13 anhand von family-card.tsx, family-reservation-dialog.tsx, den family.*-Texten sowie reservation.ts und setFamilyReservation geprüft. In der Produktion wurde keine Reservierung gesetzt.",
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
    "gemeinsamer Cloud-Speicher",
    "Familienspeicher reservieren",
    "Speichergrenze Familie"
  ],
  "sourceRevision": 2,
  "sourceHash": "1786ff10de5836db7bfb66ae967342ea4db9d5c84ed983f1e6f5ace36d09d474"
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

## Speicher für eine Person reservieren

Standardmäßig teilen sich alle in der Familie einen gemeinsamen Speicher. Eine Person kann also Platz belegen, mit dem andere gerechnet haben. Das zahlende Konto kann für ein aktives Mitglied Speicher **reservieren**. Eine Reservierung wirkt doppelt: Der Speicher wird für diese Person zurückgehalten und gilt zugleich als ihre Obergrenze. Der Dialog sagt es direkt: **„Dieser Speicher ist für [Name] reserviert und gilt zugleich als Obergrenze. Niemand sonst in der Familie kann ihn nutzen.“**

1. Melden Sie sich im zahlenden Konto an. Öffnen Sie **Abrechnung** und die Karte **Familientarif**.
2. Wählen Sie neben einem aktiven Mitglied **Reservieren**. Offene Einladungen lassen sich erst nach der Annahme mit einer Reservierung versehen.
3. Legen Sie die Menge in ganzen GB mit den Minus- und Plus-Schaltflächen fest oder geben Sie sie ein. Der Dialog zeigt die aktuelle Nutzung der Person und die höchste mögliche Reservierung. **Max.** übernimmt diesen Wert.
4. Wählen Sie **[Größe] reservieren**. Danach zeigt die Schaltfläche neben dem Mitglied statt **Reservieren** die reservierte Größe. Um die Menge zu ändern, wählen Sie diese Schaltfläche und dann **[Größe] speichern**.

Für eine Person lässt sich höchstens der Speicher des Tarifs abzüglich der Reservierungen aller anderen reservieren. Passt die Menge nicht, zeigt der Dialog: **„Für [Name] sind nur noch [Größe] reservierbar. Verringern Sie eine andere Reservierung, um mehr freizugeben.“** Eine Reservierung zu verringern ist immer möglich, auch wenn der gemeinsame Speicher überbucht ist.

Reservieren Sie weniger, als die Person bereits belegt, wird nichts gelöscht. Neue Uploads stoppen, bis ihre Nutzung unter der neuen Menge liegt. Der Dialog warnt vor dem Speichern.

Das Mitglied sieht **Von [zahlendes Konto] für Sie reserviert** und **„Dieser Speicher gehört nur Ihnen. Uploads stoppen bei [Größe].“** Personen ohne Reservierung teilen sich den Rest, angezeigt als **Frei für alle**. Zurückgehaltener, noch ungenutzter Speicher erscheint als **Reserviert, ungenutzt**.

Um eine Reservierung zu beenden, wählen Sie **Reservierung entfernen**. Die Dateien der Person bleiben erhalten, und die Person teilt sich wieder den freien gemeinsamen Speicher. Reservierungen setzen einen bezahlten Tarif voraus: Endet der Tarif des zahlenden Kontos, entfallen sie zusammen mit dem übrigen Familientarif.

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

**Ein Mitglied kann trotz freiem Speicher nicht hochladen.** Möglicherweise ist seine Reservierung ausgeschöpft. Das zahlende Konto kann sie über die reservierte Größe neben dem Mitglied erhöhen oder entfernen.

**Die Familienkarte meldet „Die Reservierungen übersteigen Ihren Tarif.“** Der Speicher des Tarifs liegt unter der reservierten Menge, etwa nach einem Tarifwechsel. Verringern Sie die Reservierungen, bis sie passen, damit alle hochladen können.

## Weitere Anleitungen

- [Tarif für Ihren Speicherbedarf wählen](/account/choose-plan)
- [Tarif erweitern oder Speicher hinzufügen](/account/upgrade-storage)
- [Leistungen des kostenlosen Tarifs verstehen](/account/free-plan-allowances)
- [Erstattung anfordern und Folgen verstehen](/account/request-refund)



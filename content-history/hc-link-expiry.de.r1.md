---
{
  "articleId": "hc-link-expiry",
  "locale": "de",
  "revision": 1,
  "title": "Linkgültigkeit festlegen und tatsächliches Ende prüfen",
  "summary": "Wählen Sie eine vorgegebene oder eigene Gültigkeit. Prüfen Sie Tarif- und Workspace-Grenzen sowie den Zeitpunkt, ab dem der fertige Freigabelink nicht mehr funktioniert.",
  "category": "sharing",
  "articleSlug": "link-expiry",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-12 geprüft: aktueller englischer Share-Dialog, öffentliche Seite für ungültige Links, Shared- und Analyseansichten, Web-/API-Quellcode und gezielte Gültigkeitstests. Screenshots nutzen isolierte lokale Testdaten der aktuellen API und eine fiktive Datei. Bestätigt: Vorgaben, eigenes Datum und Never; mindestens eine Minute Vorlauf; höchstens zehn Jahre; Standard- und Maximalgültigkeit im Workspace; Begrenzung auf sieben Tage im Free-Tarif; Antwort 410 für Empfänger nach Gültigkeitsende; Erhalt der Originaldatei im Workspace. Kein produktiver Link wurde während der Prüfung ungültig.",
  "related": [
    "hc-create-link",
    "hc-named-recipients",
    "hc-link-activity",
    "hc-revoke-link"
  ],
  "keywords": [
    "Gültigkeit Freigabelink",
    "eigene Gültigkeit",
    "Link nicht mehr gültig",
    "tatsächliches Gültigkeitsende",
    "Freigabegrenze Free-Tarif",
    "maximale Gültigkeit Workspace",
    "unbegrenzt gültig"
  ],
  "sourceRevision": 1,
  "sourceHash": "dafc7f986fb155c857e7bb725bc2a674d3172dc0f02ec7d25a88ff941f053712"
}
---
Wählen Sie beim Erstellen eines Freigabelinks **Gültig für**. Prüfen Sie den fertigen Link in **Freigabe**. Die gewählte Gültigkeit kann durch Workspace-Grenzen oder die siebentägige Grenze im Free-Tarif verkürzt werden. Maßgeblich ist das nach der Erstellung gespeicherte Datum.

Nach Gültigkeitsende ist kein neuer Zugriff über diese URL möglich. Die Originaldatei bleibt im Workspace. Bereits heruntergeladene Kopien lassen sich dadurch nicht entfernen.

## Bevor Sie beginnen

- Laden Sie die Datei vollständig hoch und prüfen Sie Ihre Berechtigung, Freigabelinks zu erstellen.
- Legen Sie fest, wann neue Zugriffe nicht mehr möglich sein sollen. Berücksichtigen Sie die Zeitzone und Arbeitszeiten der Empfänger.
- Verwenden Sie für den Empfängertest einen neuen Browser. Bereits angezeigte oder heruntergeladene Inhalte belegen nicht, dass spätere Anfragen noch funktionieren.
- Prüfen Sie die Workspace-Richtlinie gemeinsam mit einem Inhaber, wenn Links wiederholt früher als erwartet ungültig werden.

## Schritte: Gültigkeit wählen

1. Öffnen Sie **Dateien**, suchen Sie den Eintrag und wählen Sie **Teilen**.
2. Wählen Sie **Per Link** für eine normale URL oder bleiben Sie für benannte Empfänger bei **Per E-Mail**. Beide Varianten nutzen **Gültig für**.
3. Wählen Sie **1 Stunde**, **24 Stunden**, **7 Tage**, **30 Tage**, **90 Tage**, **Eigenes Datum …** oder **Nie**.
4. Geben Sie für **Eigenes Datum …** ein lokales Datum mit Uhrzeit ein, das mindestens eine Minute in der Zukunft liegt. Die App speichert den entsprechenden genauen Zeitstempel.
5. Prüfen Sie Passwort, Nur ansehen und Download-Obergrenze separat. Erstellen oder senden Sie dann den Link.

<figure class="help-screenshot">
  <a href="/screenshots/share-custom-expiry-2026-10-12.webp"><img src="/screenshots/share-custom-expiry-2026-10-12.webp" alt="dosya-Dialog Share für das fiktive Launch review PDF: By link und Custom date unter Expires in ausgewählt, Datums- und Zeiteingabe sichtbar." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Wählen Sie Custom date, wenn keine Vorgabe passt. Die Eingabe nutzt die lokale Zeit Ihres Browsers. Der Zugriff richtet sich nach dem gespeicherten Zeitpunkt. <a href="/screenshots/share-custom-expiry-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Tatsächliches Gültigkeitsende prüfen

1. Öffnen Sie nach der Linkerstellung **Freigabe**.
2. Suchen Sie den Eintrag. Lesen Sie **Gültigkeit** und **Status**. Endet die Gültigkeit bald, erscheint **Läuft bald ab**.
3. Öffnen Sie die Linkdetails. Unter **Link-Einstellungen** steht die verbleibende Zeit oder **Nie**.
4. Liegt das Datum vor Ihrem Wunschdatum, gilt das angezeigte Ergebnis. Sagen Sie Empfängern keinen längeren Zeitraum zu.
5. Kopieren und testen Sie die fertige URL erst nach dieser Prüfung.

Die App erlaubt eigene Gültigkeitsdaten bis zehn Jahre nach der Erstellung. Im Workspace kann eine kürzere Höchstdauer gelten. Im Free-Tarif gilt jeder neue Link höchstens sieben Tage, auch bei **30 Tage**, **90 Tage** oder **Nie**. Die strengere Grenze hat Vorrang.

## Grenzen und Verhalten am Gültigkeitsende

Die API vergleicht den gespeicherten Zeitstempel mit der aktuellen Zeit. Nach dem Gültigkeitsende werden Anfragen an die Freigabe-URL entsprechend abgewiesen. Die öffentliche Seite zeigt **Link nicht mehr gültig**. Wer die Datei noch nicht gespeichert hat, kann über den Link weder eine neue Ansicht noch einen Download starten.

<figure class="help-screenshot">
  <a href="/screenshots/share-link-expired-2026-10-12.webp"><img src="/screenshots/share-link-expired-2026-10-12.webp" alt="Öffentliche dosya-Freigabeseite mit Link expired und dem Hinweis, dass der Link nicht mehr verfügbar ist." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Eine ungültige URL liefert den freigegebenen Eintrag nicht mehr aus. Die Originaldatei im Workspace bleibt unverändert. <a href="/screenshots/share-link-expired-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

Gespeichert wird ein genauer Zeitpunkt. Deshalb können Personen in verschiedenen Zeitzonen dafür unterschiedliche Uhrzeiten sehen. Berücksichtigen Sie bei der Frist die Zeitzone der Empfänger.

## Erwartetes Ergebnis

Der Link funktioniert bis zum gespeicherten Gültigkeitsende, sofern alle anderen Zugangseinstellungen es erlauben. Danach sieht der Empfänger **Link nicht mehr gültig**, der Inhaber den ungültigen Link in **Freigabe**. Datei, Versionen, Kommentare und andere Freigabelinks bleiben im Workspace.

## Fehlerbehebung

**Die Gültigkeit endet vor dem gewählten Datum.** Prüfen Sie den fertigen Link unter **Freigabe**. Workspace-Grenzen oder die siebentägige Grenze im Free-Tarif können eine längere Auswahl ohne Hinweis verkürzen, auch **Nie**.

**Custom date wird abgelehnt.** Wählen Sie ein gültiges lokales Datum mindestens eine Minute im Voraus. Die API lehnt ein Datum ab, das mehr als 3.650 Tage nach der Erstellung liegt.

**Der Link wurde laut Empfänger früher als erwartet ungültig.** Vergleichen Sie das gespeicherte Gültigkeitsende, die Zeitzone des Empfängers und die vollständige URL. Prüfen Sie, ob ein älterer Link zur selben Datei geöffnet wurde.

**Die Seite meldet einen Widerruf statt beendeter Gültigkeit.** Eine berechtigte Person hat den Link manuell beendet. Ein Widerruf ist ein eigener endgültiger Zustand und kann vor dem geplanten Ende eintreten.

**Der Empfänger hat noch eine Kopie.** Die Gültigkeit steuert nur die künftige Auslieferung durch dosya. Bereits geladene Daten oder während der Gültigkeit erstellte Screenshots bleiben erhalten.

## Häufige Fragen

### Warum endet die Gültigkeit vor meinem Wunschdatum?

Workspace-Grenzen oder die sieben Tage im Free-Tarif haben die gewünschte Gültigkeit verkürzt. Prüfen Sie das Ergebnis in **Freigabe**.

### Wird durch einen ungültigen Link die Originaldatei gelöscht?

Nein. Nur diese URL funktioniert nicht mehr. Workspace-Datei und andere Links bleiben erhalten, bis sie separat geändert oder gelöscht werden.

### Was bedeutet Nie?

Damit fordern Sie einen Link ohne festes Gültigkeitsende an. Workspace- oder Free-Richtlinien können dennoch ein Enddatum festlegen. Der Inhaber kann den Link jederzeit widerrufen.

## Verwandte Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Für benannte E-Mail-Empfänger freigeben](/sharing/named-recipients)
- [Linkaufrufe und Downloads prüfen](/sharing/link-activity)
- [Freigabelink widerrufen](/sharing/revoke-link)

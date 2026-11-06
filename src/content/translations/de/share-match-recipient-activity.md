---
{
  "articleId": "hc-share-match-recipient-activity",
  "locale": "de",
  "revision": 1,
  "title": "Empfänger und Freigabeaktivität abgleichen",
  "summary": "Nutzen Sie Empfängerbestätigung und anonymes Zugriffsprotokoll richtig. Ordnen Sie einzelne Aufrufe oder Downloads ohne Beleg keiner benannten Person zu.",
  "category": "sharing",
  "articleSlug": "share-match-recipient-activity",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/lib/repo/repo-d1/shares.unit.test.ts geprüft. Keine Empfängeraktivität in Produktion erzeugt.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "Empfängeraktivität einer Freigabe",
    "Zugriffsprotokoll eines Dateilinks",
    "Analyse der Empfängerbestätigung",
    "Datenschutz bei Freigaben"
  ],
  "sourceRevision": 5,
  "sourceHash": "8a88cdddc0413e10b2db6fc0c55d5f956dde8042e329a6259610ce4b01b267db"
}
---
dosya zeigt, welche eingeladenen Adressen bestätigt wurden, und getrennt davon anonyme Linkereignisse. Damit ist nicht belegt, dass eine bestimmte **Geöffnet**- oder **Heruntergeladen**-Zeile zu einem benannten Empfänger gehört. Lesen Sie beide Bereiche zusammen, ohne Fakten zu verknüpfen, die das Produkt nicht speichert.

<figure class="help-screenshot"><a href="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp"><img src="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp" alt="Analyse verstehen: Bestätigung benannter Empfänger von anonymen Aufruf- und Download-Ereigniszeilen trennen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie unter Eingeladen, wer den Postfachzugriff bestätigt hat. Behandeln Sie Zeilen im Zugriffsprotokoll als anonyme Aktivität, nicht als personenbezogenen Beleg. <a href="/screenshots/share-match-recipient-activity-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bedeutung der Daten

Bei beschränktem Link listet **Eingeladen** jede E-Mail als **Verifiziert** oder **Ungeöffnet**. Der Bestätigungszeitpunkt wird beim erfolgreichen Einmalcode dieser Adresse gespeichert. Er belegt Zugriff aufs Postfach und Erreichen der Freigabeprüfung, nicht den Zeitpunkt jedes späteren Aufrufs.

Das **Zugriffsprotokoll** speichert Ereigniszeit, **Geöffnet** oder **Heruntergeladen**, acht Zeichen des Hashs einer Netzwerkadresse, verfügbares Edge-Land und ermittelte Geräteangaben. Eine Spalte für Empfänger-E-Mail fehlt. Auch das 30-Minuten-Empfängerfreigabe-Cookie benennt die bestätigte Adresse nicht in einem Ereignis. Selbst beschränkte Zugriffe bleiben zeilenweise ohne Personenzuordnung.

Bei öffentlichem Link gibt es keine Einladungsliste. Jede Person mit der URL darf ihn nutzen. Die Analyseüberschrift weist richtig darauf hin, dass der Inhaber die Identität dieser Personen nicht kennt.

## Schritte

1. Öffnen Sie **Freigabe**, wählen Sie den betreffenden Link und öffnen Sie seine Analyse.
2. Prüfen Sie, ob **Zugriff** **Eingeladene Personen: N** oder **Jede Person mit dem Link** nennt. Nur die erste Zugriffsart enthält benannte Bestätigungsdaten.
3. Prüfen Sie bei beschränktem Link **Eingeladen**. Halten Sie je Adresse nur **Verifiziert** oder **Ungeöffnet** fest.
4. Prüfen Sie die Überschrift zur Zahl bestätigter eingeladener Personen. Sie ist keine Gesamtbesuchszahl.
5. Prüfen Sie mit **7 T.**, **30 T.** oder **90 T.** erste Aufrufe und Downloads im gewählten Diagrammzeitraum.
6. Filtern Sie unter **Zugriffsprotokoll** mit **Alle**, **Aufrufe** oder **Downloads**. Lesen Sie undurchsichtige Besucherkennung, Land und Gerät als Ereigniskontext.
7. Fragt ein Empfänger nach erfolgreichem Download, nutzen Sie seine Bestätigung oder einen getrennten kontrollierten Link. Ordnen Sie ihm keine anonyme Zeile allein anhand von Zeit, geografischer Angabe oder Gerät zu.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="dosya-Linkanalyse mit Eingeladen-Bereich neben anonymem Zugriffsprotokoll aus Aufruf- und Download-Ereignissen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Der Seitenbereich nennt bestätigte Adressen. Die Ereignistabelle zeigt, was wann unter welcher undurchsichtigen Besucherkennung geschah. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Zählregeln und Datenschutzgrenzen

Aufrufe werden nach gespeichertem Adresshash dedupliziert. Das Diagramm zählt daher erste Aufrufe statt Wiederholungsbesuche. Downloads werden nicht dedupliziert. Reichweitenaufteilungen lesen höchstens 5.000 Besucher und zeigen bei Kürzung **Gezählt werden die ersten 5.000 Besucher.** Die Zugriffsprotokoll-API liefert je 25 Zeilen. Die Ansicht nennt geladene und insgesamt vorhandene Ereignisse.

Land kann `-` sein, wenn das Edge ein Ereignis nicht zuordnen konnte oder die Zeile vor der Landerfassung entstand. Browser- und Gerätebezeichnungen stammen aus dem erfassten User-Agent. Kein Feld ist zuverlässig genug, um aus der anonymen Besucherkennung eine Personenidentität abzuleiten.

Die Seite erfordert **Eigene Freigabelinks ansehen** für den Eintrag des Erstellers, sonst **Alle Freigabelinks ansehen**, sowie Workspace- und Zielzugriff. Ein ausgeblendetes Ziel liefert dieselbe Nicht-gefunden-Antwort wie ein unbekannter Link.

## Erwartetes Ergebnis

Die Prüfung trennt bestätigte Eingeladene von anonymen Zugriffsereignissen. Berichte dürfen nennen, wer die E-Mail bestätigte und wie der Link genutzt wurde. Sie ordnen keinen einzelnen Aufruf oder Download einer benannten Person zu.

## Weitere Anleitungen

- [Freigabeanalyse lesen](/sharing/analytics)
- [Linkaktivität lesen](/sharing/link-activity)

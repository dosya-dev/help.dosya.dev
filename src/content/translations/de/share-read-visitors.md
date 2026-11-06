---
{
  "articleId": "hc-share-read-visitors",
  "locale": "de",
  "revision": 1,
  "title": "Besucherzahlen von Freigabelinks lesen",
  "summary": "Unterscheiden Sie die gesamte hashbasierte Reichweite, bestätigte Empfänger und erste Aufrufe über 7, 30 oder 90 Tage, um die Nutzung eines Dateilinks einzuordnen.",
  "category": "sharing",
  "articleSlug": "share-read-visitors",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/lib/repo/repo-d1/shares.ts, apps/api/src/lib/repo/contract/shares.contract.unit.test.ts geprüft. Lokale Reichweiten-, Diagramm- und Empfängerimplementierung sowie Analyseverträge geprüft. Keine Besucherzahlen in Produktion eingesehen.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "Besucherzahlen von Freigabelinks lesen",
    "eindeutige Freigabebesucher",
    "bestätigte Empfänger",
    "Dateifreigabe"
  ],
  "sourceRevision": 5,
  "sourceHash": "ca7e12017977c324bfdde539aa7b754214b6371e35f9da7a3bc8b00355c783fa"
}
---
dosya zeigt drei verschiedene Messgrößen: alle eindeutigen öffentlichen Besucher, bestätigte eingeladene Adressen und erste Aufrufe im gewählten Diagrammzeitraum. Sie beantworten verschiedene Fragen. Addieren Sie sie nicht.

<figure class="help-screenshot"><a href="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp"><img src="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp" alt="Besucherzahlen verstehen: öffentliche Hash-Reichweite, Bestätigung beschränkter Empfänger und erste Aufrufe im Zeitraum trennen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie die Zugriffsart des Links, bevor Sie gesamte Reichweite, bestätigte Empfänger oder erste Aufrufe eines Zeitraums wählen. <a href="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie im Browser **Freigabe → Von mir** und wählen Sie den Link. Bestätigen Sie Anzeigenamen und URL, damit kein anderer Link zur selben Datei den Vergleich verfälscht.
2. Lesen Sie die URL-Leiste. **Für alle mit der URL zugänglich** kennzeichnet eine öffentliche Freigabe, **Auf N eingeladene Adressen beschränkt** einen benannten Empfängerkreis. Ein unbrauchbarer Link zeigt stattdessen **Dieser Link funktioniert nicht mehr**. Frühere Belege bleiben zugänglich.
3. Nutzen Sie bei öffentlichem Link die Reichweitenüberschrift für die gesamte eindeutige Reichweite. dosya zählt einen Besucher anhand seines nicht umkehrbaren IP-Hashs über die gesamte Linklebenszeit nur einmal. Derselbe Hash zählt bei Rückkehr nicht als weitere Person. Gemeinsame Netze können mehrere Personen zusammenfassen, Netzwechsel eine Person aufteilen. Der Zähler belegt Reichweite, keine Identität.
4. Nutzen Sie bei beschränktem Link die Aussage zu bestätigten Empfängern und **Eingeladen**. **Verifiziert** bedeutet, dass eine E-Mail-Adresse vor Auslieferung von Bytes einen Einmalcode bestätigte. **Ungeöffnet** bedeutet, dass kein Bestätigungszeitpunkt gespeichert ist. Dieser Bestätigungsstand gilt über die ganze Linklebenszeit und identifiziert keine Person hinter einer späteren Ereigniszeile.
5. Wählen Sie unter **Zugriffe im Verlauf** **7 T.**, **30 T.** oder **90 T.** für jüngste Aktivität. Der Standardzeitraum beträgt 30 Tage. Der Zähler **Erste Aufrufe** erfasst den jeweils ersten Aufruf eines gespeicherten Hashs, sofern er im gewählten Zeitraum liegt. Die Auswahl berechnet weder die Reichweitenüberschrift, die Zahl bestätigter Empfänger, die Protokoll-Gesamtzahl noch die erreichten Besucher neu.
6. Lesen Sie **Downloads** getrennt von Besuchern. Downloads werden im gewählten Zeitraum einzeln gezählt, ohne Deduplizierung nach ersten Aufrufen. Den Download-Gesamtzähler des Links finden Sie in seiner Zeile unter **Freigabe → Von mir**. Die Analysedetails zeigen ihn nicht.
7. Prüfen Sie **Erreichte Personen** für Geräte- und Browseranteile eindeutiger Besucher. Das Backend liest höchstens 5.000 Besucherzeilen. Bei Kürzung meldet die Seite **Gezählt werden die ersten 5.000 Besucher.**
8. Die Länderaufteilung basiert auf einer Momentaufnahme geladener Zugriffsereignisse, nicht auf allen Besuchern. Sie nutzt höchstens die neuesten 25 Ereignisse. Fehlende Länder zählen als unbekannt.
9. Notieren Sie Messgröße und Umfang, etwa „insgesamt 12 Besucher nach Hash“, „4 von 7 eingeladenen Adressen bestätigt“ oder „8 erste Aufrufe in den letzten 30 Tagen“. Halten Sie Linkkennung und Beobachtungszeit fest.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Analyseübersicht mit unterschiedlichen Zählregeln für Reichweite, Zeitraum, Empfängerbestätigung und erreichte Besucher." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Eine korrekte Aussage zum Empfängerkreis nennt Zugriffsart, Zeitumfang und Deduplizierungsregel des betreffenden Bereichs. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Leere und nicht verfügbare Ansichten

Ohne Verkehr zeigt das Diagramm **Noch nichts aufgezeichnet** und kündigt den ersten Aufruf binnen einer Minute an. Liegen alle erfassten Aufrufe vor dem gewählten Zeitraum, erscheint **Keine Aufrufe in den letzten N Tagen. Wählen Sie einen größeren Zeitraum.** Wählen Sie einen größeren Zeitraum, bevor Sie schließen, dass der Link nie besucht wurde.

Der Zugriff richtet sich nach der Workspace-Zugriffsgrenze. Ein eigener Analysetarif ist nicht nötig. Für eigene Links brauchen Sie **view_own_shares**, für andere **view_all_shares**. Ausgeblendete, entfernte oder außerhalb der Grenze liegende Ziele können als **Dieser Freigabelink ist nicht verfügbar.** erscheinen.

## Erwartetes Ergebnis

Nennen Sie bei Aussagen zum Empfängerkreis die passende Messgröße: die gesamte Reichweite oder einen Zeitraumwert. Leiten Sie aus Hash, Gerät oder Ereignis keine Personenidentität ab. Das Lesen kontaktiert keine Empfänger und ändert den Link nicht.

## Weitere Anleitungen

- [Freigabelink-Analyse lesen](/sharing/analytics)
- [Freigabe-Zugriffsereignis prüfen](/sharing/share-access-event)
- [Datei-Download-Ereignisse prüfen](/sharing/share-review-download-events)

---
{
  "articleId": "hc-share-access-event",
  "locale": "de",
  "revision": 1,
  "title": "Details eines Freigabe-Zugriffsereignisses prüfen",
  "summary": "Lesen Sie Zeit, Ereignis, undurchsichtige Besucherkennung, Land und Gerät einer Zugriffszeile. Verwechseln Sie anonyme Messdaten nicht mit der Identität des Empfängers.",
  "category": "sharing",
  "articleSlug": "share-access-event",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/pages/share-analytics.tsx, apps/web/src/pages/share-analytics.test.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/lib/repo/repo-d1/shares.ts geprüft. Ereignistabelle, Kommentare der Analyseantwort, Repository-Sortierung und Seitentests geprüft. Kein Produktionsereignis geöffnet oder erzeugt.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "Zugriffsereignis einer Freigabe",
    "Zugriffsprotokoll einer Freigabe",
    "Besucher- und Gerätedetails",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "6d45f49fcc9e396812fff557dbd1fca3e5c229bbcca2393ccff1f143a02d526b"
}
---
Ein Freigabe-Zugriffsereignis ist eine Zeile im **Zugriffsprotokoll** des Links. Zeilen sind nicht anklickbar. dosya hat keinen Ereignis-Detailbereich. Alle verfügbaren Details stehen bereits in der Tabelle.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-access-event-workflow-map-2026-10-14.webp" alt="Zugriffsereignis lesen: sichtbare Spalten Zeitpunkt, Ereignis, Besucher, Land und Gerät mit ihren Datenschutzgrenzen prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie eine sichtbare Protokollzeile im Kontext. Es gibt keinen verborgenen Bereich mit ungekürzter Adresse, Empfänger-E-Mail oder weiteren Anfragedaten. <a class="workflow-map-full" href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie in der Web-App **Freigabe → Von mir** und wählen Sie den Link. Sie brauchen Mitgliedschaft und Sichtbarkeit des Ziels. **view_own_shares** erlaubt den eigenen Link. Für den Link eines Teammitglieds ist **view_all_shares** nötig.
2. Scrollen Sie zu **Zugriffsprotokoll — Alle Aufrufe und Downloads, neueste zuerst**. dosya liefert die neuesten 25 Ereignisse. Ist bei **Angezeigte Ereignisse: X von Y** der Wert `Y` größer, gibt es ältere Zeilen. Diese Ansicht bietet weder Seitennavigation noch eine Schaltfläche zum Nachladen.
3. Wählen Sie **Alle**, **Aufrufe** oder **Downloads**. Die Wahl filtert nur die bereits geladenen Browserzeilen. Sie ruft keine älteren passenden Einträge ab und ändert keine Link-Gesamtzähler.
4. **Zeitpunkt** zeigt den gespeicherten Ereigniszeitpunkt. Neueste Ereignisse stehen zuerst. Vergleichen Sie diesen Zeitpunkt mit einem kontrollierten Test oder einem Vorfallsverlauf, statt sich allein auf die Zeilenposition zu verlassen.
5. Lesen Sie **Ereignis** als **Geöffnet** oder **Heruntergeladen**. Für den Analysezähler zählt nur der erste Aufruf je gespeichertem Hash. Wiederkehrende Besuche mit demselben Hash zählen nicht erneut. Downloads werden ohne diese Deduplizierung erfasst.
6. Behandeln Sie **Besucher** als undurchsichtige Zuordnungskennung. Sie enthält die ersten acht Zeichen eines nicht umkehrbaren IP-Hashs, bei Fehlen `unknown`. Weder ungekürzte IP-Adresse noch vollständiger Hash werden an die Seite gesendet. Der Kurzwert ist keine Personenidentität.
7. Lesen Sie **Land** als zweistelligen Ländercode des Netzwerk-Edges zum Ereigniszeitpunkt. Bewegen Sie bei fehlendem Wert den Zeiger darüber, um **Für dieses Ereignis unbekannt** zu sehen. Bei älterem oder nicht zuordenbarem Datenverkehr kann die Länderangabe fehlen. Ergänzen Sie kein geratenes Land.
8. Lesen Sie **Gerät** als verständliche Bezeichnung aus der gespeicherten User-Agent-Zeichenfolge. Sie beschreibt Browser- oder Gerätesoftware, kann ungenau sein oder von mehreren Personen gemeinsam genutzt werden und authentifiziert die handelnde Person nicht.
9. Nutzen Sie **Eingeladen** nur zum Abgleich mit dem benannten Empfängerkreis. **Verifiziert** belegt die Einmalcode-Prüfung einer E-Mail-Adresse. Freigabe-Cookie und Ereigniszeile enthalten diese Adresse nicht. Diese Seite ordnet keinen einzelnen Aufruf oder Download einem Empfänger zu.
10. Prüfen Sie bei einer unerwarteten Zeile die Freigabe-URL, Zugriffsart, Passwort, Gültigkeit und Download-Regeln, bevor Sie über Widerruf entscheiden. Lesen und Filtern ändern keine Daten und senden keine Benachrichtigung.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Freigabe-Aktivitätstabelle mit den fünf Feldern jeder anonymen Aufruf- oder Download-Zeile." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Zugriffstabelle liefert Kontext für einen Link, beschränkt auf die neuesten 25 Zeilen und anonyme Besucher. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Fehlende Zeilen oder Seitenfehler

Ein kontrollierter erster Aufruf sollte binnen einer Minute im Diagramm erscheinen. Laden Sie danach neu und prüfen Sie, ob es derselbe Link war. Bei 25 sichtbaren Zeilen kann ein späteres Ereignis ein älteres verdrängen. Die Gesamtzahl enthält es weiterhin.

Zeigt die Route **Dieser Freigabelink ist nicht verfügbar.**, kehren Sie über **Zurück zu Freigaben** zurück. Prüfen Sie Zugriffsgrenze und wer den Link erstellt hat. Genaue API-Meldungen sind **Share link not found**, **Associated resource not found**, **You don't have permission to view share links** oder **You don't have permission to view this share link**.

## Erwartetes Ergebnis

Zu einem sichtbaren Ereignis können Sie den gespeicherten Zeitpunkt, die Aktion, die kurze Besucherkennung sowie das verfügbare Land und das ermittelte Gerät erläutern. Beachten Sie die Grenzen der Vollständigkeit und Zuordnung. Die Zeile lässt sich nicht auswählen, um weitere Details zu öffnen.

## Weitere Anleitungen

- [Freigabelink-Analyse lesen](/sharing/analytics)
- [Besucherzahlen von Freigabelinks lesen](/sharing/share-read-visitors)
- [Datei-Download-Ereignisse prüfen](/sharing/share-review-download-events)
- [Vertrauliche Zustellung prüfen](/sharing/audit-delivery)

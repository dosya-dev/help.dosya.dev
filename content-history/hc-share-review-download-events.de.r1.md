---
{
  "articleId": "hc-share-review-download-events",
  "locale": "de",
  "revision": 1,
  "title": "Datei-Download-Ereignisse einer Freigabe prüfen",
  "summary": "Filtern Sie Downloads aus den neuesten 25 Zugriffszeilen. Vergleichen Sie das Zeitraumdiagramm mit den Zählern unter Freigabe und ordnen Sie anonyme Belege richtig ein.",
  "category": "sharing",
  "articleSlug": "share-review-download-events",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/lib/share/downloads.ts, apps/api/src/lib/repo/repo-d1/shares.ts, apps/api/src/lib/repo/contract/shares.contract.unit.test.ts geprüft. Lokale Analysefilter, Endpunktgrenzen, Download-Zählung, Bündelbenennung und Repository-Tests geprüft. Keine Downloads in Produktion geprüft.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "Download-Ereignisse einer Freigabe prüfen",
    "Download-Protokoll einer Freigabe",
    "Download-Aktivität",
    "Dateifreigabe"
  ],
  "sourceRevision": 5,
  "sourceHash": "56a393f95bd154b3a02c941e26d566d7f5f27a37e5028b4fd6ded193287da5ae"
}
---
Der Ereignisfilter **Downloads** zeigt Downloads unter den neuesten 25 Zugriffszeilen eines Links. Er filtert weder nach Datei noch Empfänger. Eine Zeile nennt nie die Person, die heruntergeladen hat.

<figure class="help-screenshot"><a href="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp"><img src="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp" alt="Downloads prüfen: Gesamtzähler der Freigabezeile mit Zeitraumdiagramm, Filter der neuesten 25 Zeilen und anonymen Ereignisfeldern verbinden." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Halten Sie den Zähler der Listenzeile vor Öffnen der Analyse fest. Lesen Sie Diagramm und geladene Download-Zeilen jeweils mit ihrer eigenen Zugriffs- und Zeitgrenze. <a href="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie in der Web-App **Freigabe → Von mir** und finden Sie den genauen Link. Seine Zelle **Aufrufe** zeigt Aufrufe über die gesamte Linklebenszeit und darunter Downloads. Notieren Sie deren Anzahl vor Öffnen der Analyse. Ein Bündel nutzt den ersten Dateinamen als Anzeigenamen. Halten Sie deshalb URL oder Link-ID in der Prüfnotiz fest.
2. Prüfen Sie **Link-Einstellungen → Downloads**. Bei **Erlaubt** dürfen Empfänger nach aktueller Linkregel herunterladen. Bei **Nur ansehen** bietet die Empfängeroberfläche diese Aktion nicht. Eine ungültig gewordene oder widerrufene URL liefert keinen neuen Download, auch wenn zuvor Erlaubt galt.
3. Die Analysedetails zeigen weder Download-Gesamtzähler noch Download-Obergrenze oder `downloads_left`. Prüfen Sie den Gesamtzähler bei Bedarf erneut in der gewählten **Freigabe**-Zeile.
4. Wählen Sie unter **Zugriffe im Verlauf** **7 T.**, **30 T.** oder **90 T.**. **Downloads**-Balken zeigen Ereignisse dieses Zeitraums. Anders als erste Aufrufe werden Downloads nicht je Besucher dedupliziert. Ältere Ereignisse können Abweichungen zum Gesamtzähler der Listenzeile erklären.
5. Öffnen Sie **Zugriffsprotokoll** und wählen Sie **Downloads**. Der Browser filtert nur die neuesten 25 geladenen Zeilen. Er fragt nicht „alle Downloads“ beim Server an und bietet keine nächste Seite. **Angezeigte Ereignisse: X von Y** kann daher auf relevante ältere Downloads außerhalb der Ansicht hinweisen.
6. Lesen Sie jede sichtbare Zeile anhand von **Zeitpunkt**, **Ereignis**, **Besucher**, **Land** und **Gerät**. Das Ereignis sollte **Heruntergeladen** sein. Besucher ist ein achtstelliges Präfix eines nicht umkehrbaren IP-Hashs oder `unknown`. Land ist der verfügbare Edge-Code, Gerät stammt aus User-Agent-Daten.
7. Ordnen Sie kein Ereignis einer eingeladenen E-Mail zu. Bei beschränkten Freigaben bestätigt **Eingeladen → Verifiziert**, welche Adressen den Einmalcode bestätigten. Das Zugriffsprotokoll verknüpft aber kein Ereignis mit der Adresse. Empfängerfilter oder Download-Berichte je Empfänger sind nicht verfügbar.
8. Bleibt nach **Downloads** keine Zeile übrig, unterscheiden Sie zwischen „keine unter den 25 geladenen Zeilen“ und „keine Downloads überhaupt“. Vergleichen Sie den gewählten Zeitraum und den Download-Zähler unter **Freigabe**. Ältere Downloads können außerhalb der aktuellen Protokollseite liegen.
9. Vergleichen Sie bei unerwartetem Download Zeit und ungefähren Geräte-/Länderkontext mit Gültigkeit, Passwort, Empfängerkreis und **Erlaubt**- oder **Nur ansehen**-Regel. Widerrufen Sie, wenn künftiger Zugriff enden muss. Bereits heruntergeladene Kopien löscht das nicht.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Linkaktivitätsübersicht: Download-Balken im Zeitraum, Erlaubt- oder Nur ansehen-Regel und gefilterte anonyme Zeilen trennen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Das Diagramm nennt Zeiten jüngster Downloads, die Seitenleiste die Regeln. Die Tabelle beschreibt nur geladene Ereignisse. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Zugriff und Fehlermeldungen

Ihre Workspace-Rolle braucht **view_own_shares** für selbst erstellte Links, sonst **view_all_shares**. Ordnerbeschränkte Mitglieder dürfen nur Ziele ihres Teilbaums prüfen. Ausgeblendete Ziele liefern dieselbe Nicht-gefunden-Antwort wie unbekannte Links.

Kann die Analyse nicht laden, erscheint **Dieser Freigabelink ist nicht verfügbar.**, gegebenenfalls mit **Share link not found**, **Associated resource not found**, **You don't have permission to view share links** oder **You don't have permission to view this share link**. Wählen Sie über **Zurück zu Freigaben** erneut eine sichtbare Zeile.

## Erwartetes Ergebnis

Sie sehen die Download-Zeilen dieser Freigabe und können sie von den Zeitraumbalken und dem Gesamtzähler unter **Freigabe** unterscheiden. Die Prüfung bleibt anonym und kann bei mehr als 25 Ereignissen unvollständig sein.

## Weitere Anleitungen

- [Freigabelink-Analyse lesen](/sharing/analytics)
- [Freigabe-Zugriffsereignis prüfen](/sharing/share-access-event)
- [Besucherzahlen lesen](/sharing/share-read-visitors)
- [Vertrauliche Zustellung prüfen](/sharing/audit-delivery)

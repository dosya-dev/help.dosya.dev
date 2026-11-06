---
{
  "articleId": "hc-share-analytics",
  "locale": "de",
  "revision": 1,
  "title": "Freigabelink-Analyse lesen",
  "summary": "Ordnen Sie erste Aufrufe, Downloads, Besucherreichweite, Empfängerbestätigung und die neuesten 25 Zugriffsereignisse eines dosya-Freigabelinks richtig ein.",
  "category": "sharing",
  "articleSlug": "analytics",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand lokaler Freigabelisten-Route, Analyseseite, Endpunkt, Repository-Abfrage, User-Agent-Auswertung, Download-Zähler und Tests geprüft: apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/lib/repo/repo-d1/shares.ts, apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Keine Produktionsanalyse abgefragt.",
  "related": [
    "hc-link-activity",
    "hc-share-delivery-audit",
    "hc-revoke-link"
  ],
  "keywords": [
    "Freigabeanalyse",
    "Linkaufrufe",
    "Download-Analyse",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "d75f0245f3b5f66d939555d840c5d2548a1956feadfeac3a3409e469695e1e21"
}
---
Freigabelink-Analysen zeigen erfasste Aktivität einer Browserfreigabe. Sie belegen Reichweite und Zeiten, aber weder die Person hinter einem öffentlichen Besuch noch den bestätigten Empfänger eines einzelnen Ereignisses.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/analytics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/analytics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/analytics-workflow-map-2026-10-14.webp" alt="Freigabeanalyse: von Von mir über Reichweitenaussage, Zeitraum, Zugriffsprotokoll und Einstellungen zu Empfängerbestätigung und erreichten Besuchern." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lesen Sie Linkeinstellungen und Belege über die ganze Linklebenszeit, bevor Sie den gewählten Zeitverlauf deuten oder auf verdächtige Zeilen reagieren. <a class="workflow-map-full" href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/analytics-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie in der dosya-Web-App **Freigabe** → **Von mir**. Suchen Sie mit **Nach Namen oder Person filtern …**. Filtern Sie nach **Alle**, **Aktiv**, **Läuft bald ab**, **Abgelaufen** oder **Widerrufen**. Die Zelle **Aufrufe** zeigt Gesamtaufrufe und darunter Gesamtdownloads. Notieren Sie diese Werte bei Bedarf vor Auswahl der Zeile. Die Detailroute `/shared/{link_id}` wiederholt beide Zähler nicht.
2. Bestätigen Sie Anzeigenamen, Größe, Region, freigebende Person und Alter im Kopfbereich. Bei weniger als drei Tagen Restgültigkeit gilt **Läuft ab**, nach Fristende **Abgelaufen**, nach endgültigem Widerruf **Widerrufen**. An der URL steht **Für alle mit der URL zugänglich**, **Auf N eingeladene Adressen beschränkt** oder **Dieser Link funktioniert nicht mehr**.
3. Lesen Sie die Reichweitenaussage. Bei öffentlicher URL zählt dosya eindeutige Besucher nach nicht umkehrbarem IP-Hash. Die Warnung weist ausdrücklich auf die unbekannte Identität hin. Derselbe Hash zählt über die ganze Linklebenszeit bei Rückkehr nicht erneut. Bei beschränkter URL zählt die Überschrift eingeladene Adressen, die per Einmalcode vor Dateiauslieferung Postfachzugriff belegten.
4. Wählen Sie unter **Zugriffe im Verlauf** **7 T.**, **30 T.** oder **90 T.**. Standard sind 30 Tage. **Erste Aufrufe** zählt den ersten beobachteten Aufruf je Adresshash, **Downloads** dagegen jeden erfassten Download ohne diese Deduplizierung. Nur das Diagramm ändert sich. Reichweitenüberschrift, erreichte Besucher und Protokoll-Gesamtzahl bleiben gleich. Gesamtzähler stehen weiter unter **Freigabe**.
5. Lesen Sie ein leeres Diagramm genau. Solange noch kein Verkehr erfasst wurde, erscheint **Noch nichts aufgezeichnet** mit dem Hinweis **Noch keine Daten für das Diagramm. Der erste Aufruf erscheint hier innerhalb einer Minute.** Bei Aktivität außerhalb des Zeitraums erscheint **Keine Aufrufe in den letzten N Tagen. Wählen Sie einen größeren Zeitraum.**
6. Prüfen Sie **Zugriffsprotokoll — Alle Aufrufe und Downloads, neueste zuerst**. Der Endpunkt lädt je höchstens 25 Zeilen. Die Seite bietet kein Nachladen. **Alle**, **Aufrufe** und **Downloads** filtern diese Zeilen lokal. **Angezeigte Ereignisse: X von Y** nennt sichtbare und insgesamt vorhandene Zeilen.
7. Lesen Sie je Zeile **Zeitpunkt**, **Ereignis**, **Besucher**, **Land** und **Gerät**. **Besucher** enthält die ersten acht Zeichen eines IP-Hashs oder `unknown`. Weder vollständiger Hash noch ungekürzte Adresse erreichen den Browser. Land ist der zweistellige Edge-Code. Bei Fehlen lautet der Hinweis **Für dieses Ereignis unbekannt**. Geräte- und Browsernamen stammen aus der gespeicherten User-Agent-Zeichenfolge.
8. Prüfen Sie rechts End- oder Gültigkeitszeit, Zugriffsart, Passwortsperre und **Downloads**. Die Download-Regel lautet **Erlaubt** oder **Nur ansehen**. Diese Seitenleiste zeigt weder Download-Obergrenze noch verbleibende Downloads oder Gesamtdownloads.
9. Bei beschränktem Link zeigt **Eingeladen** jede Adresse als **Verifiziert** oder **Ungeöffnet**. „Verifiziert“ erfasst die erste erfolgreiche Einmalcode-Bestätigung, nicht jeden Aufruf. dosya ordnet selbst bei benanntem Empfängerkreis keine bestimmte Zugriffszeile dieser E-Mail zu.
10. Lesen Sie **Erreichte Personen** für Geräte- und Browseranteile eindeutiger Besucher. Höchstens 5.000 Besucher fließen ein. Länder stammen aus neuesten geladenen Zugriffszeilen. Ältere oder nicht zuordenbare Ereignisse zählen als unbekannt. Es ist kein geografischer Gesamtbericht.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Analyse eines Links mit Status, Zeitverlauf, anonymem Zugriffsprotokoll, Linkeinstellungen, eingeladenen Empfängern und Reichweite." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Seite kombiniert Belege über die ganze Linklebenszeit mit einem zeitlich begrenzten Diagramm. Bezeichnungen und Grenzen bestimmen die Aussage jedes Bereichs. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Zugriff und Fehlermeldungen

Ein gesonderter Analysetarif ist nicht erforderlich. Sie müssen Workspace-Mitglied sein und das freigegebene Ziel muss in Ihrer Ordnerzugriffsgrenze liegen. **view_own_shares** erlaubt der Rolle selbst erstellte Links, **view_all_shares** ist für Links von Teammitgliedern nötig. Ausgeblendete Ziele erscheinen als fehlend, statt ihre Existenz offenzulegen.

Bei Ladefehler zeigt die Seite **Dieser Freigabelink ist nicht verfügbar.**, danach die API-Details oder **Möglicherweise wurde der Link gelöscht oder Sie haben keine Berechtigung, ihn anzusehen.** Wählen Sie **Zurück zu Freigaben** und öffnen Sie die Zeile erneut. Serverdetails können **Share link not found**, **Associated resource not found**, **Not a member**, **You don't have permission to view share links** oder **You don't have permission to view this share link** sein. Nur Zeiträume 7, 30 und 90 sind gültig. Andere Werte werden mit **range must be one of 7, 30, 90** abgelehnt.

## Auf unerwartete Aktivität reagieren

Vergleichen Sie Zeiten mit geplantem Empfängerkreis und Linkregeln. Müssen Sie den Zugriff stoppen, wählen Sie **Widerrufen** und lesen Sie **Diesen Link widerrufen?**. Bestätigen Sie erst mit dem Wissen: Alle mit der URL verlieren sofort Zugriff, das Protokoll bleibt erhalten und die Aktion lässt sich nicht rückgängig machen. Widerruf löscht keine heruntergeladenen Kopien.

## Erwartetes Ergebnis

Sie können Gesamtwerte von Zeitraumwerten trennen, Ereignis- von Empfängerdaten unterscheiden und Stichprobengrenzen erklären. Die Prüfung der Analyse selbst ändert keinen Link und sendet keine Benachrichtigung.

## Weitere Anleitungen

- [Ein Zugriffsereignis prüfen](/sharing/share-access-event)
- [Besucherzahlen lesen](/sharing/share-read-visitors)
- [Grenzen des Analyseexports verstehen](/sharing/export-analytics)
- [Vertrauliche Zustellung prüfen](/sharing/audit-delivery)
- [Freigabelink widerrufen](/sharing/revoke-link)

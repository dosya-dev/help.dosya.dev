---
{
  "articleId": "hc-share-analytics-export",
  "locale": "de",
  "revision": 1,
  "title": "Freigabeanalyse sicher dokumentieren",
  "summary": "Verstehen Sie, warum die Analyse einzelner Links derzeit nicht exportierbar ist, was das sichtbare 25-Zeilen-Protokoll enthält und welche Belege Sie sicher festhalten können.",
  "category": "sharing",
  "articleSlug": "export-analytics",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokale Analyse-UI, API, Repository-Vertrag und Kontoexport-Erstellung anhand von apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/lib/repo/repo-d1/shares.ts, apps/api/src/lib/repo/contract/shares.contract.unit.test.ts und apps/api/src/lib/account/export/report.ts geprüft. Kein Produktionsexport versucht. Begrenzte Quellprüfung am 2026-10-23 anhand von apps/web/src/pages/share-analytics.tsx und apps/api/src/pages/api/shares/[id]/analytics.ts: Es gibt keine Exportaktion je Link. Der Titel beschreibt nun manuelles Dokumentieren der begrenzten sichtbaren Belege. Anweisungen und ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Kein Produktionsexport versucht.",
  "related": [
    "hc-share-analytics",
    "hc-workspace-activity"
  ],
  "keywords": [
    "Analyse exportieren",
    "CSV-Freigabebericht",
    "Download-Aktivitätsbericht",
    "Dateifreigabe"
  ],
  "sourceRevision": 7,
  "sourceHash": "735ea521b635dacef221f675e0146dac2fd65e07720dfe027c7bf51be68b876e"
}
---
dosya bietet derzeit keine CSV-, Tabellen- oder Download-Aktion für die Analyse eines Links. Die Browserseite dient zur Prüfung. Ihr Zugriffsprotokoll lädt nur die neuesten 25 Ereignisse. Stellen Sie Screenshot oder kopierte Tabelle nicht als vollständigen Export dar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/export-analytics-workflow-map-2026-10-14.webp" alt="Analysebelege sichern: Freigabe, gewählten Link, Zeitraum- und Ereignisfilter, Grenze von 25 Zeilen und gezielte Notizen prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie den gewählten Link im Browser. Halten Sie nur die begrenzten tatsächlich sichtbaren Belege fest. Eine Exportaktion je Link gibt es nicht. <a class="workflow-map-full" href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie die Web-App und **Freigabe → Von mir**. Wählen Sie die genaue Zeile nach Dateiname, Region, Gültigkeit und Status. Die Zelle **Aufrufe** enthält auch den Gesamtzähler für Downloads. Notieren Sie diese Listenwerte jetzt, falls nötig. Die Analysedetails wiederholen keinen der beiden Zähler.
2. Prüfen Sie vor der Dokumentation URL-Leiste und Kopfbereich. Die Seite nennt Datei oder Ordner, freigebende Person, Erstellungszeit und Status **Aktiv**, **Läuft ab**, **Abgelaufen** oder **Widerrufen**. Ein Bündel nutzt den ersten Dateinamen. Halten Sie bei ähnlichen Bündeln die Linkkennung fest.
3. Wählen Sie über **Zugriffe im Verlauf** **7 T.**, **30 T.** oder **90 T.**. Nur das tägliche Diagramm für **Erste Aufrufe** und **Downloads** ändert sich. Reichweitenüberschrift, erreichte Besucher, Empfängerliste und Protokoll-Gesamtzahl werden nicht auf den Zeitraum begrenzt. Aufruf- und Download-Gesamtzähler stehen weiter in der **Freigabe**-Zeile.
4. Nutzen Sie in **Zugriffsprotokoll** **Alle**, **Aufrufe** oder **Downloads**. Diese Browserfilter wirken auf die bereits geladenen 25 Zeilen, neueste zuerst. Sie fordern nicht alle passenden Ereignisse an. Lesen Sie **Angezeigte Ereignisse: X von Y** für sichtbare und insgesamt vorhandene Zeilen.
5. Braucht die prüfende Person Belege, notieren Sie Linkkennung, Status, Diagrammzeitraum, vorher erfasste Listen-Gesamtzähler, **Angezeigte Ereignisse: X von Y** und nur benötigte sichtbare Felder. Eine Zeile enthält **Zeitpunkt**, **Ereignis**, acht Zeichen einer undurchsichtigen **Besucher**-Kennung oder `unknown`, ein zweistelliges Land oder eine Fehlmarkierung und ermittelte **Gerät**-Angaben.
6. Kennzeichnen Sie die Aufzeichnung bei `Y` über 25 als teilweise Browserbeobachtung. Länderübersichten stammen ebenso aus den geladenen Zeilen. Geräte-/Browserreichweite kann bis zu den ersten 5.000 eindeutigen Besuchern reichen. Bei erreichter Grenze erscheint **Gezählt werden die ersten 5.000 Besucher.**
7. **Beleghinweis:** Speichern Sie manuell erfasste Analysedaten im genehmigten privaten System Ihrer Organisation. Entfernen Sie vorläufige Kopien nach der Prüffrist. Besucherkennungen, Empfänger-E-Mails und Zeitstempel sind Betriebsdaten, auch wenn dosya hier nie ungekürzte IP-Adressen offenlegt.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Freigabeanalyse als begrenzte Belegquelle im Browser statt eines vollständig herunterladbaren Berichts." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Übersicht unterstützt eine punktuelle Prüfung. Ihre Zugriffstabelle mit den neuesten 25 Zeilen belegt keinen vollständigen Ereignisverlauf. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Unterschied zum Kontoexport

Das Konto-Datenexportarchiv enthält `sharing.csv` für Freigabelink- und Dateianfrageeinträge sowie `activity.csv` für Workspace-Protokollaktionen. Die Analysezeilen aus `share_views` je Link fehlen darin. Das Kontoarchiv ersetzt daher keinen fehlenden Linkanalyse-Export.

Auch Links für benannte Empfänger liefern keine Identität je Aufruf oder Download. Die Empfängerliste belegt Adressen mit bestätigtem Einmalcode. Die Ereignistabelle bleibt anonym, weil gespeicherte Aufrufzeilen keine Empfängerspalte haben.

## Wenn die Seite nicht verfügbar ist

**Dieser Freigabelink ist nicht verfügbar.** kann auf fehlenden Eintrag oder fehlende Ressource, ausgeblendetes Ziel, ausgeschlossenen Ordnerumfang oder fehlenden Rollenzugriff hinweisen. Der Ersteller eines Links kann **view_own_shares** nutzen. Für Links eines Teammitglieds ist **view_all_shares** nötig. API-Ablehnungen sind **You don't have permission to view share links** und **You don't have permission to view this share link**.

## Erwartetes Ergebnis

Die prüfende Person erhält eine klar als begrenzt gekennzeichnete Beobachtung des gewählten Links, keinen irreführenden „Export“. Die Analyseseite erzeugt keine Datei, kontaktiert keine Empfänger und ändert keine Linkeinstellung.

## Weitere Anleitungen

- [Freigabelink-Analyse lesen](/sharing/analytics)
- [Freigabe-Zugriffsereignis prüfen](/sharing/share-access-event)
- [Download-Ereignisse prüfen](/sharing/share-review-download-events)
- [Workspace-Aktivität lesen](/workspaces/activity)

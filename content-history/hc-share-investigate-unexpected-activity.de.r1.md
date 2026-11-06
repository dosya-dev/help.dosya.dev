---
{
  "articleId": "hc-share-investigate-unexpected-activity",
  "locale": "de",
  "revision": 1,
  "title": "Unerwartete Aktivität eines Freigabelinks untersuchen",
  "summary": "Sichern Sie neueste Ereignisbelege und ordnen Sie anonyme Besucher- und Länderangaben richtig ein. Widerrufen Sie den Link und prüfen Sie, ob weiterer Zugriff gestoppt ist.",
  "category": "sharing",
  "articleSlug": "share-investigate-unexpected-activity",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/pages/api/shares/[id]/revoke.ts, src/components/share/ShareShell.astro, src/pages/report-abuse.astro geprüft. Produktionsbereitstellung nicht verifiziert.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "unerwartete Freigabelink-Aktivität untersuchen",
    "Details der Freigabeanalyse",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 5,
  "sourceHash": "6352ed92c09cfd4da5a2beeff25bdaefefb66ed78bb83667fb02845a2ace05ee"
}
---
Unerwartete Analysedaten können einen Linkaufruf oder Download belegen, aber nicht, wer ihn ausgeführt hat. Sichern Sie die sichtbaren Belege und widerrufen Sie den Link, bevor Sie außerhalb von dosya nach der Person suchen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" alt="Vier Schritte: Linkregeln und Ereignisbelege festhalten, URL endgültig widerrufen und Link revoked im privaten Fenster prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sichern Sie zuerst die datenschutzbedingt begrenzten Aktivitätsbelege. Stoppen Sie dann das genaue Token und prüfen Sie die endgültige Widerrufsantwort. <a class="workflow-map-full" href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie den Link unter **Freigabe** → **Von mir**. Prüfen Sie URL, Zugriffsregel, Passwortstatus, Gültigkeit und **Downloads** unter **Link-Einstellungen**.
2. Wählen Sie den passenden Zeitraum von 7, 30 oder 90 Tagen. Filtern Sie neueste Protokollzeilen nach **Aufrufe** oder **Downloads**. Notieren Sie Zeitstempel, undurchsichtige Besucherkennung, Gerätebezeichnung und Land oder **Unbekannt**.
3. Vergleichen Sie bei beschränkten Links **Verifiziert**-Empfängerzeilen getrennt. Eine bestätigte Adresse belegt Postfachzugriff. Keine einzelne Protokollzeile lässt sich dieser Person zuordnen.
4. Halten Sie Beleggrenzen fest: Die Tabelle lädt die neuesten 25 Ereignisse. Wiederholungsbesuche ergänzen keine ersten Aufrufe. Öffentliche Besucher bleiben anonym. Die Reichweite kann nach 5.000 eindeutigen Besuchern gekürzt sein.
5. Wählen Sie **Widerrufen**, bestätigen Sie **Link widerrufen** und sichern Sie den **Widerrufen**-Zeitstempel. Widerruf ist endgültig, schließt die URL sofort und behält den Analysedatensatz.
6. Prüfen Sie die URL im privaten Fenster auf **Link revoked**. Kontaktieren Sie gewünschte Empfänger getrennt. Bei missbräuchlichem Inhalt oder URL öffnet **Report abuse** auf der öffentlichen Seite ein mit der Freigabe-URL vorausgefülltes Formular.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Freigabe-Aktivitätsübersicht mit Empfängerzugriffen und Download-Ereignissen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Sichern Sie in der Aktivitätsübersicht Ereigniszeit, Besucherkennung, verfügbare geografische Angabe und Gerät, bevor Sie die betroffene URL endgültig widerrufen. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die verdächtige URL ist endgültig geschlossen. Verfügbare Ereignisbelege bleiben in der Analyse. Aussagen zur Personenzuordnung reichen nur so weit wie die von dosya erfassten Daten.

**Das Passwort lässt sich mobil bearbeiten. Ist weiterer Zugriff untragbar, ist Widerruf die entscheidende Maßnahme.**
**Prüfen Sie andere aktive Links auf denselben Inhalt getrennt.**

## Weitere Anleitungen

- [Freigabeanalyse lesen](/sharing/analytics)
- [Linkaktivität lesen](/sharing/link-activity)

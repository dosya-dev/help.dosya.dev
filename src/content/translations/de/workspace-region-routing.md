---
{
  "articleId": "hc-workspace-region-routing",
  "locale": "de",
  "revision": 3,
  "title": "Speicherregion und Routing eines Workspaces verstehen",
  "summary": "Prüfen Sie den bei Erstellung gewählten Speicherort, regionale Platzierung und Routing. Prüfen Sie die Daten bei der Migration, wenn ein anderer Speicherort nötig ist.",
  "category": "workspaces",
  "articleSlug": "region-and-routing",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/create-workspace.tsx, settings.tsx, apps/api/src/pages/api/regions.ts, workspaces/index.ts, workspaces/[id]/index.ts, lib/workspace/region.ts, lib/workspace-do/location.ts und deren Tests geprüft. Keine Produktionsanfrage gesendet.",
  "related": [
    "hc-create-workspace-region",
    "hc-switch-workspaces"
  ],
  "keywords": [
    "Speicherregion",
    "Datenspeicherort",
    "Übertragungsrouting",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "e9bc894eb1ca3e5d5244831e358bc674c23c52c706440454ba1341b13f8bc2ba"
}
---
Der **Speicherort** wird bei der Workspace-Erstellung gewählt. dosya nutzt ihn für den Workspace-Dienst und den freigegebenen regionalen Objekt-Bucket. Uploads können keinen anderen Speicherort je Datei angeben.

Der Speicherort bleibt fest. Ein schnellerer Netzweg, ein naher Edge-Knoten, ein Protokollendpunkt oder die Upload-Position ändert ihn nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" alt="Workspace-Speicherort prüfen: feste Erstellungsauswahl, aktueller Einstellungswert und geprüfter Kopierplan für einen anderen Speicherort." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lesen Sie den gespeicherten Speicherort unter Workspace-Info. Bei neuen Anforderungen erstellen Sie einen Ziel-Workspace. Prüfen Sie Kopien vor dem Entfernen der Quelldaten. <a class="workflow-map-full" href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/region-and-routing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/region-and-routing-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wie der Speicherort gewählt wird

Das Formular lädt den aktuellen Katalog und schlägt anhand von Land oder Kontinent der Anfrage einen Speicherort vor. Ohne geladenen Katalog bleibt es nutzbar; der Server wählt einen Vorschlag. Ohne Geodaten gilt Sydney (`ap-southeast-2`). Unbekannte gesendete Codes werden mit **Unknown location** abgelehnt.

Der Speicherortkatalog bietet derzeit 46 Städte in Nordamerika, Südamerika, Europa, Asien-Pazifik, Nahost und Afrika. Der Ersteller wählt die Stadtbezeichnung. Mehrere können denselben regionalen Bucket oder Dienstplatzierungshinweis nutzen. Neun EU-Mitgliedstaatenoptionen nutzen den EU-Rechtsraum. London und Istanbul sind europäische Katalogorte ohne diese EU-Zuordnung.

<figure class="help-screenshot"><a href="/screenshots/workspace-location-picker-2026-10-12.webp"><img src="/screenshots/workspace-location-picker-2026-10-12.webp" alt="Speicherortauswahl bei Workspace-Erstellung mit gewählter Stadt vor dem endgültigen Senden." width="448" height="780" loading="lazy" decoding="async" /></a><figcaption>Die Speicherortauswahl erfolgt bei Workspace-Erstellung. Danach lässt sich der Workspace keinem anderen Speicherort zuweisen. <a href="/screenshots/workspace-location-picker-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wechseln Sie zum zu prüfenden Workspace.
2. Öffnen Sie **Einstellungen → Workspace-Info** und lesen Sie **Speicherort**. Die Zeile ist schreibgeschützt. Sie zeigt Stadt und bei Abweichung den gespeicherten Regionscode in Klammern.
3. Gleichen Sie den Wert mit der betrieblichen Speicherortentscheidung ab. Latenz, IP-Ortung oder Integrationsendpunkte belegen den Speicherort nicht.
4. Passt er, lassen Sie ihn bestehen. Es gibt keine Speicheraktion für den Speicherort.
5. Öffnen Sie bei nötigem Wechsel **Workspace erstellen**. Wählen Sie den Ziel-**Speicherort** und optional eine Speicherobergrenze innerhalb der nicht zugeteilten Kontokapazität.
6. Kopieren oder laden Sie eine Probe in den neuen Workspace. Prüfen Sie Name, exakte Bytes, Inhalt und Ziel-Workspace vor Übertragung des Gesamtbestands.
7. Erstellen Sie unter **Zielzugriff** Mitgliedschaften, API-Zugangsdaten, Freigabelinks, Dateianfragen und Automatisierungsziele nach Bedarf neu. Workspace-gebundene Einträge entstehen nicht durch bloßes Kopieren der Bytes.
8. Behalten Sie die Quelle bis zum Mengen-/Byteabgleich und bis Empfänger oder Integrationen neue Links nutzen. Workspace-Löschung entfernt restliche Dateien, Versionen, Papierkorb, Freigaben und Mitglieder endgültig.

## Routing ändert den Speicherort nicht

- Bei aktivierter Einstellung kann die ungefähre Position beim Hochladen als Upload-Herkunft erfasst werden. Sie bestimmt nicht, wo die Objekte gespeichert werden.
- Browser-Uploads und -Downloads nutzen kurz gültige signierte Objekt-URLs des zugewiesenen Buckets. Der Netzweg durch Cloudflare ändert den gespeicherten Workspace-Speicherort nicht.
- S3-Clients nutzen die dokumentierte Signaturregion und den Gateway-Endpunkt. Diese Protokollwerte belegen keinen Workspace-Umzug.
- Kopien innerhalb desselben Workspaces behalten die Region in den Dateimetadaten bei. Neue Einträge im Ziel-Workspace werden an dessen eigenem Speicherort gespeichert.

## Fehler und Wiederherstellung

**Location is fixed when a workspace is created.** Speicherortänderungen an `default_region` liefern HTTP 409. Keine Rolle oder Berechtigung umgeht dies. Erstellen Sie den nötigen Ziel-Workspace und prüfen Sie die Daten bei der Migration.

**Die Liste der Speicherregionen ließ sich nicht laden. Wiederholen** Wiederholen Sie die Kataloganfrage. Bleibt sie erfolglos, ist die Erstellung ohne manuelle Wahl möglich. Der Server wählt seinen aktuellen geografischen Vorschlag.

**Wählen Sie einen Speicherort für diesen Workspace.** Die Auswahl wurde geladen, aber keine Option gewählt. Wählen Sie vor dem Absenden die genehmigte Stadt.

**Von Ihrem Tarif sind nur … GB noch nicht zugeteilt.** Die optionale Zielobergrenze übersteigt die noch verfügbaren ganzen GB. Senken Sie die gewünschte Obergrenze oder die Grenze eines anderen eigenen Workspaces, oder fügen Sie Speicher hinzu.

**Free plan allows a maximum of 3 workspaces. Upgrade to create more.** Die Regionswahl selbst hat keine Tarifgrenze. Ein Free-Inhaber mit drei Workspaces muss für das Umzugsziel auf einen höheren Tarif wechseln oder die Anzahl eigener Workspaces verringern.

## Erwartetes Ergebnis

Workspace-Info zeigt nach dem Neuladen denselben festen Speicherort. War ein Wechsel nötig, zeigt der Ziel-Workspace seinen eigenen gewählten Speicherort. Geprüfte Kopien sind dort vor jeder endgültigen Quellbereinigung zugänglich.

## Weitere Anleitungen

- [Workspace erstellen und Speicherort wählen](/workspaces/create-and-choose-region)
- [Workspace wechseln](/account/switch-workspaces)

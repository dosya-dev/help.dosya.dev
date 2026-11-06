---
{
  "articleId": "hc-zapier-refresh-trigger-sample",
  "locale": "de",
  "revision": 1,
  "title": "Ein dosya-Auslöserbeispiel in Zapier erneuern",
  "summary": "Erstellen Sie eine neue dosya-Testdatei für Zapier. Beachten Sie die begrenzte Workspace-Suche und ordnen Sie Felder neu zu, ohne den Live-Auslöserumfang zu ändern.",
  "category": "integrations",
  "articleSlug": "zapier-refresh-trigger-sample",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/zapier/src/triggers/new-file.js, apps/zapier/src/lib/file-row.js, apps/zapier/src/lib/samples.js, apps/zapier/test/triggers.new-file.test.js quellengeprüft. Zapier-Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "Zapier Auslöserbeispiel erneuern",
    "Zapier-Automation zuverlässig ausführen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "6480726b7314009d8e3d228d5c9781777decc6ec4f24a2a93f7757440776d50a"
}
---
Ein Test von **New File** lädt aktuelle Dateizeilen. Er wartet weder auf eine Webhook-Zustellung noch durchsucht er unbegrenzt einen Workspace. Die Suche prüft zuerst den Stammordner und danach eine begrenzte Anzahl weiterer Ordner. Die Ausgabefelder entsprechen denen von Live-Ereignissen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" alt="Vier Schritte: Workspace des Auslösers beibehalten, eindeutige Testdatei im Stammordner erstellen, das neue Beispiel wählen und dessen Datei-ID in einer Folgeaktion prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Vier Schritte: Workspace des Auslösers beibehalten, eindeutige Testdatei im Stammordner erstellen, das neue Beispiel wählen und dessen Datei-ID in einer Folgeaktion prüfen. <a class="workflow-map-full" href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-refresh-trigger-sample-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie den dosya-Auslöser **New File** und das gewünschte Feld **Workspace**. Ein neues Beispiel ändert den gespeicherten Workspace nicht und erstellt allein keinen neuen Live-Webhook.
2. Erstellen Sie möglichst eine kleine Datei mit eindeutigem Namen im Workspace-Stammordner. Dieser wird zuerst geprüft und liefert bei vielen Ordnern am zuverlässigsten ein Beispiel.
3. Muss die Datei in einen Ordner, wählen Sie einen, der im Workspace-Baum möglichst früh aufgelistet wird. Die Suche prüft höchstens 12 Ordner und endet bei etwa 25 Zeilen.
4. Wiederholen Sie den Zapier-Auslösertest. Pro geprüftem Speicherort werden bis zu 100 neueste Dateien geladen. Die Zuordnung nutzt den echten Wert `current_version` statt pauschal Version 1.
5. Wählen Sie das neue Beispiel. Ordnen Sie Folgefelder bei veraltetem Schema neu zu. Prüfen Sie `file_id`, `folder_id` und `version`. Im Stammordner stimmt `folder_id: null`.
6. Veröffentlichen Sie erst nach einem Folgetest mit der erneuerten Datei-ID. Löschen Sie die Testdatei später nur, wenn kein veröffentlichter Schritt sie noch als feste Eingabe braucht.

Fehlt die neue Datei, hat die begrenzte Suche ihren Ordner womöglich nicht erreicht. Verschieben Sie eine entbehrliche Testdatei in den Workspace-Stammordner, statt im gesamten Workspace wiederholt Testdateien anzulegen.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referenz zum Erneuern eines dosya-Auslöserbeispiels in Zapier: Übersichtsseite der dosya-Zapier-Integration." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referenz zum Erneuern eines dosya-Auslöserbeispiels in Zapier: Übersichtsseite der dosya-Zapier-Integration. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Editor zeigt eine aktuelle, eindeutig erkennbare dosya-Testdatei mit denselben Feldern wie ein Live-Ereignis. Ordner und Version stimmen. Der Live-Auslöser bleibt auf den zuvor gewählten Workspace beschränkt.

## Weitere Anleitungen

- [dosya mit Zapier verbinden](/integrations/zapier)
- [Zapier-Fehler beheben](/troubleshooting/zapier)

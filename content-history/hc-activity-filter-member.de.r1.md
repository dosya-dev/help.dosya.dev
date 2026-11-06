---
{
  "articleId": "hc-activity-filter-member",
  "locale": "de",
  "revision": 1,
  "title": "Aktivität nach Workspace-Mitglied filtern",
  "summary": "Wählen Sie aktuelle Workspace-Mitglieder und ergänzen Sie weitere Filter. Prüfen Sie, ob nur Ereignisse dieser Personen erscheinen.",
  "category": "workspaces",
  "articleSlug": "activity-filter-member",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/pages/api/activity.roster-gate.unit.test.ts, apps/api/src/pages/api/activity.gate.unit.test.ts und apps/api/src/pages/api/activity.confined.unit.test.ts geprüft: lokale Browserfilter, API-Mitglieds- und Listenberechtigungen, Datenschutz der Antworten, Seitenlogik und gezielte Tests. Keine Produktionsprüfung.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-open-log",
    "hc-activity-filter-action"
  ],
  "keywords": [
    "Aktivitätsprotokoll nach Mitglied filtern",
    "Workspace-Mitgliedsaktivität",
    "Handelnde Person im Protokoll filtern",
    "Wer änderte eine Workspace-Datei"
  ],
  "sourceRevision": 5,
  "sourceHash": "3bdec43e24838c2aa6dc9c60756be41cac1b4776f13f9b46aee1970028a6ffbb"
}
---
**Mitglied** begrenzt das Protokoll auf die erfasste handelnde Person. Prüfen Sie Workspace-Vorgänge einer Person oder vergleichen Sie eine gezielt ausgewählte Gruppe aktueller Mitglieder. Rollen, Dateien und Sitzungen bleiben unverändert.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp" alt="Vier Schritte: Workspace-Mitglieder unter Activity im dosya-Browser auswählen, gefilterte Gesamtzahl und Zuordnung der Zeilen prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie aus den aktuellen Mitgliedern. Die erste Ergebnisseite enthält nur passende Einträge der gewählten Personen. <a href="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Berechtigungen und verfügbare Mitglieder

Die eigene Protokollseite verlangt **Aktivitätsprotokoll ansehen**. Für das Mitgliedsmenü ist zusätzlich **Teammitglieder ansehen** nötig, weil es Namen und E-Mail-Adressen der Workspace-Mitglieder enthält. Für eine Rolle mit nur der ersten Berechtigung bleiben erlaubte Protokolleinträge lesbar. Das Menü zeigt dann **Keine Auswahlmöglichkeiten**.

Die Mitgliedsauswahl und das Protokoll sind nicht an einen Abonnementtarif gebunden. Ob Sie diese Funktion nutzen können, hängt von den beiden Berechtigungen und davon ab, dass keine Ordnerbeschränkung besteht.

Zur Auswahl stehen aktuelle Mitglieder, alphabetisch nach Namen sortiert. Wenn kein Name hinterlegt ist, zeigt dosya die E-Mail-Adresse. Ausgetretene oder entfernte Personen können in historischen Ereignissen vorkommen, fehlen aber in der Auswahl. Untersuchen Sie ihre Einträge stattdessen nach Zeit, Kategorie und Aktion.

Eine Anfrage akzeptiert höchstens 50 ausgewählte Mitglieds-IDs. Teilen Sie die Auswahl in großen Workspaces in Gruppen mit höchstens 50 Personen auf, damit alle gewünschten Personen an den Server übermittelt werden.

## Schritte

1. Wählen Sie den betreffenden Workspace in der Browser-App.
2. Öffnen Sie über **Übersicht** → **Aktivität** → **Alle** das **Aktivitätsprotokoll**. Oder suchen Sie oben nach **Aktivität** und öffnen Sie den Seitentreffer.
3. Wählen Sie **Mitglied**. Ohne Filter steht dort **Alle Mitglieder**.
4. Markieren Sie die gewünschten Personen. Das Menü bleibt für Mehrfachauswahl geöffnet und zeigt einen Namen oder **N ausgewählt**.
5. Warten Sie, bis die Liste neu geladen ist. Jede Auswahl oder Abwahl führt ohne Anwenden-Schritt zu **Seite 1**.
6. Prüfen Sie unter **Aktivitätsprotokoll**, ob jede sichtbare Zeile eine ausgewählte Person als handelnde Person nennt. Auch aktive Filter unter **Kategorie** oder **Aktion** müssen erfüllt sein.
7. Lesen Sie die neue Gesamtzahl unter **Aktivitätsprotokoll** ab. **(gefiltert)** bedeutet, dass mindestens eines der drei Menüs die Ergebnisse einschränkt.

Die unter **Mitglied** gewählten Personen gelten alternativ: Ein Ereignis einer dieser Personen genügt. Andere Menüs wirken zusätzlich. Wählen Sie zum Beispiel unter **Mitglied** zwei Personen und **Freigabe**, um Freigabeereignisse einer der beiden zu sehen. Jede Browserseite enthält bis zu 30 passende Zeilen.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Englische dosya-Browseransicht des Activity log: Member zwischen Category und Action; die Ereigniszeilen nennen die handelnden Personen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Das Menü nutzt die aktuellen Mitgliedsidentitäten. Die Ergebnisse sind nach Zeitstempel absteigend sortiert und zeigen nur zulässige Details. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Gesamtzahl umfasst alle Ereignisse ausgewählter aktueller Mitglieder, die zugleich die Kategorie- und Aktionsbedingungen erfüllen. Die Ergebnisse beginnen auf Seite 1; Zeitstempel sind absteigend sortiert.

Mit dem Personenfilter erhalten Sie keine zusätzlichen Angaben über die Person. Inhaber und Admins sehen verfügbare forensische Felder. Für andere Rollen mit Protokollzugriff blendet dosya bei Ereignissen anderer Mitglieder Quell-IP, Gerät, geografische Angaben, Sitzung und Anfrage-ID aus. Unzugängliche Datei- und Ordnernamen bleiben ebenfalls verborgen.

## Fehlende Mitglieder oder Ereignisse klären

**Im Menü Mitglied steht:** **Keine Auswahlmöglichkeiten**. Prüfen Sie, ob der Rolle **Teammitglieder ansehen** und **Aktivitätsprotokoll ansehen** zugewiesen sind. Das kann auch bei geladenen Ereigniszeilen normal sein.

**Ein ehemaliges Mitglied fehlt.** Die Auswahl nutzt aktuelle Workspace-Mitgliedschaften. Leeren Sie Mitglied, grenzen Sie nach Aktion oder Kategorie ein und erkennen Sie die frühere Person in den zurückgegebenen Zeilen.

**Die Liste zeigt:** **Keine Aktivitäten gefunden**. Wählen Sie **Filter leeren**, markieren Sie weniger Personen und ergänzen Sie Bedingungen einzeln. Die Meldung bedeutet, dass die Abfrage erfolgreich war, aber keine Treffer ergab.

**Das Aktivitätsprotokoll ließ sich nicht laden.** Prüfen Sie die Verbindung und wählen Sie **Wiederholen**. Ordnerbeschränkte Konten erhalten hier **Not a member**. Die Workspace-weite Seite erfordert eine unbeschränkte Mitgliedschaft.

## Weitere Anleitungen

- [Sichtbare Protokollmetadaten verstehen](/workspaces/activity)
- [Workspace-Rollenzugriff einrichten](/workspaces/roles)
- [Vollständiges Workspace-Protokoll öffnen](/workspaces/activity-open-log)
- [Ergebnisse auf genaue Vorgänge begrenzen](/workspaces/activity-filter-action)
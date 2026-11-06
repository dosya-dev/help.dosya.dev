---
{
  "articleId": "hc-activity-filter-category",
  "locale": "de",
  "revision": 1,
  "title": "Aktivität nach Kategorie filtern",
  "summary": "Wählen Sie eine oder mehrere Aktivitätskategorien. Erfahren Sie, welche Ereignisse sie umfassen, und prüfen Sie nach Änderungen die Gesamtzahl. Die Liste springt zu Seite eins zurück.",
  "category": "workspaces",
  "articleSlug": "activity-filter-category",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/activity.tsx, packages/shared/src/activity/catalog.ts, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts und apps/api/src/pages/api/activity.*.unit.test.ts geprüft: lokale Browseroberfläche, gemeinsamer Aktivitätskatalog, API-Filter und Seitenlogik, Berechtigungsgrenzen und Tests. Keine Produktionsprüfung.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-action",
    "hc-activity-filter-member"
  ],
  "keywords": [
    "Aktivitätsprotokoll nach Kategorie filtern",
    "Workspace-Protokollkategorien",
    "Dateiaktivitäten",
    "dosya-Aktivitätskategorie"
  ],
  "sourceRevision": 5,
  "sourceHash": "e629197f0c8c67d3282318e85aa4cb05eb6fbc636d5d1aab93bede62c3232a13"
}
---
Nutzen Sie **Kategorie**, wenn Sie den betroffenen Workspace-Bereich kennen, aber nicht den genauen Ereignisnamen. Die Browser-App kann mehrere Kategorien zugleich zeigen und mit **Mitglied** oder **Aktion** verbinden.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp" alt="Vier Schritte: dosya-Aktivitätsprotokoll nach Kategorie begrenzen, gefilterte Gesamtzahl prüfen und zur ersten Ergebnisseite zurückkehren." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie **Alle Kategorien**. Prüfen Sie anschließend die neu geladene Ereignisliste und Seitennummer. <a href="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Umfang der Kategorien

Das Menü **Kategorie** enthält derzeit sechs Gruppen:

- **Dateien** umfasst Uploads, Downloads, Versionen, das Löschen, Wiederherstellen, Umbenennen, Verschieben und Kopieren von Dateien sowie Sperren und Sichtbarkeitsänderungen.
- **Ordner**: Erstellen, Umbenennen, Verschieben und Löschen von Ordnern.
- **Freigabe** umfasst Datei- und Ordnerfreigaben, widerrufene Links, das Erstellen und Widerrufen von Dateianfragen sowie Uploads über diese Anfragen.
- **Mitglieder** umfasst Einladungen, Beitritte und Austritte, das Entfernen von Mitgliedern, widerrufene Einladungen, Übertragungen der Inhaberschaft sowie Änderungen an Rollen und Ordnerzugriffen.
- **Workspace** erfasst die Erstellung oder Änderung des Workspace, Einstellungsänderungen sowie das Ändern oder Löschen von Rollen.
- **Kommentare**: hinzugefügte und gelöschte Kommentare.

Diese Gruppen umfassen Aktions-IDs aus dem dosya-Aktivitätskatalog. Neuere Aktions-IDs, die noch keiner Gruppe zugeordnet sind, können ungefiltert erscheinen, fehlen aber bei einer Kategorieauswahl.

Zum Öffnen der Seite ist die Berechtigung **Aktivitätsprotokoll ansehen** erforderlich. Ordnerbeschränkte Mitglieder dürfen das Workspace-weite Protokoll auch mit dieser Rollenberechtigung nicht öffnen. Der Zugriff ist nicht an einen Abonnementtarif gebunden. Er richtet sich nach Mitgliedschaftsumfang und Rollenberechtigungen. Kategorien zeigen Einträge nur an; sie ändern, widerrufen oder löschen keine Workspace-Elemente.

## Schritte

1. Wählen Sie in der Browser-App den zu prüfenden Workspace.
2. Öffnen Sie auf **Übersicht** die Karte **Aktivität** und wählen Sie **Alle**. Alternativ suchen Sie oben nach **Aktivität** und öffnen den Seitentreffer **Aktivität**.
3. Prüfen Sie die Überschrift **Aktivitätsprotokoll** und notieren Sie die Gesamtzahl darunter.
4. Öffnen Sie **Kategorie**. Ohne Filter steht dort **Alle Kategorien**.
5. Markieren Sie eine oder mehrere Kategorien. Jede Auswahl lädt sofort neue Ergebnisse. Eine eigene Anwenden-Schaltfläche gibt es nicht.
6. Prüfen Sie die Anzahl erneut. Nach jeder Kategorieänderung erscheint zusätzlich **(gefiltert)**, und die Seitenauswahl springt auf **Seite 1**.
7. Ergänzen Sie bei Bedarf **Mitglied** oder **Aktion**. Mehrere Kategorien werden alternativ verknüpft; Filter in den anderen Menüs müssen zugleich passen. Mit **Dateien** und Mitglied Ada sehen Sie zum Beispiel Datei-Ereignisse von Ada.

Änderungen im Menü **Kategorie** löschen alle bisherigen Auswahlen unter **Aktion**, weil die verfügbaren Aktionen anhand der gewählten Gruppen neu zusammengestellt werden. Wenn Sie beide Menüs nutzen, wählen Sie zuerst die Kategorien.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Englische dosya-Browseransicht: Category, Member und Action filtern Workspace-Ereignisse; neueste zuerst, darunter die Seitennavigation." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>**Alle Kategorien** steht neben den anderen Filtern. Die passende Gesamtzahl erscheint über Seiten mit je 30 Zeilen. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Oben wird die Gesamtzahl aller Ereignisse der vollständigen Filterkombination mit **(gefiltert)** angezeigt. Die Zeilen sind nach Datum absteigend sortiert. Bei mehr als 30 Zeilen erscheint **Seite 1 von N** mit Steuerelementen zum Vor- und Zurückblättern.

## Wenn das Ergebnis unerwartet ist

**Eine Kategorie liefert keine Zeilen.** Die Seite zeigt **Keine Aktivitäten gefunden** und **Passen Sie die Filter an.** Entfernen Sie Filter unter **Mitglied** oder **Aktion**. **Filter leeren** setzt alle drei Menüs auf **Alle** zurück.

**Nach Kategorieauswahl fehlt eine Aktion.** Wählen Sie unter **Kategorie** die zugehörige Gruppe aus oder entfernen Sie alle Kategoriemarkierungen. Dann bietet **Aktion** alle katalogisierten Typen.

**Aktivität ist nicht verfügbar.** Nach abgeschlossener Berechtigungsprüfung zeigt die Seite **Sie haben keinen Zugriff auf diese Seite.** Bitten Sie einen Inhaber oder Admin um **Aktivitätsprotokoll ansehen**. Ordnerbeschränkter Zugriff lässt sich hier nicht erweitern.

**Die Anfrage zeigt einen Fehler statt einer leeren Liste.** Die Fehlerkarte zeigt **Das Aktivitätsprotokoll ließ sich nicht laden.** und **Wiederholen**. Prüfen Sie die Verbindung und versuchen Sie es erneut. Eine erfolgreiche Abfrage ohne Treffer zeigt dagegen **Keine Aktivitäten gefunden**.

## Weitere Anleitungen

- [Ereignisfelder und Datenschutzgrenzen verstehen](/workspaces/activity)
- [Rollenberechtigungen verstehen](/workspaces/roles)
- [Protokoll auf genaue Aktionen begrenzen](/workspaces/activity-filter-action)
- [Ereignisse gewählter Mitglieder prüfen](/workspaces/activity-filter-member)

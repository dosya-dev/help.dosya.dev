---
{
  "articleId": "hc-activity-filter-action",
  "locale": "de",
  "revision": 1,
  "title": "Aktivität nach Aktion filtern",
  "summary": "Wählen Sie genaue Workspace-Ereignistypen und kombinieren Sie Aktivitätsfilter. Nach Änderungen springt die Liste zu Seite eins zurück.",
  "category": "workspaces",
  "articleSlug": "activity-filter-action",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/activity.tsx, apps/web/src/lib/activity-catalog.generated.ts, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts und apps/web/src/pages/activity.test.tsx geprüft: lokale Browserfilter, erzeugter Aktionskatalog, API-Abfragen, Seiteneinteilung sowie Berechtigungs- und Antworttests. Keine Produktionsprüfung.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-category",
    "hc-activity-open-log"
  ],
  "keywords": [
    "Aktivitätsprotokoll nach Aktion filtern",
    "Workspace-Ereignistyp",
    "Dateidownload im Protokoll",
    "dosya-Aktionsverlauf"
  ],
  "sourceRevision": 5,
  "sourceHash": "9d1d9046b4c147289045597e2fb8fa7bbb60cde105dd993b2cc46e7b70e6cf68"
}
---
Nutzen Sie **Aktion** für genaue Vorgänge wie Download, endgültiges Löschen, widerrufene Einladung oder geänderte Workspace-Einstellung. Die Auswahl liest nur und macht keinen protokollierten Vorgang rückgängig.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp" alt="Vier Schritte: genaue dosya-Aktionstypen wählen, auf Seite eins zurückkehren und jedes verbleibende Ereignis prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Der Aktionsfilter begrenzt das Protokoll auf genaue Ereignistypen, ohne Einträge zu verändern. <a href="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Verfügbare Aktionsbezeichnungen

Wenn **Kategorie** auf **Alle Kategorien** eingestellt ist, bietet der Browser diese Aktionen zum Filtern an:

- Dateien: **Datei hochgeladen**, **Version hochgeladen**, **Datei heruntergeladen**, **Datei gelöscht**, **Endgültig gelöscht**, **Datei wiederhergestellt**, **Datei umbenannt**, **Datei verschoben**, **Datei kopiert**, **Datei gesperrt** und **Datei ausgeblendet**.
- Ordner: **Ordner erstellt**, **Ordner umbenannt**, **Ordner verschoben** und **Ordner gelöscht**.
- Freigabe: **Datei per Freigabelink geteilt**, **Datei per E-Mail geteilt**, **Ordner geteilt**, **Freigabelink widerrufen**, **Dateianfrage erstellt**, **Upload zur Dateianfrage** und **Anfrage widerrufen**.
- Mitglieder: **Mitglied eingeladen**, **Workspace-Beitritt**, **Mitglied entfernt**, **Workspace verlassen**, **Einladung widerrufen**, **Inhaberschaft übertragen**, **Mitgliedsrolle geändert** und **Ordnerzugriff geändert**.
- Workspace: **Workspace erstellt**, **Workspace aktualisiert**, **Einstellungen geändert**, **Rolle geändert** und **Rolle gelöscht**.
- Kommentare: **Kommentar hinzugefügt** und **Kommentar gelöscht**.

Das Protokoll kann weitere Ereigniscodes in lesbarer Form anzeigen, die in dieser Filterliste fehlen. Der gemeinsame Katalog enthält etwa Synchronisierungs-, Gruppen-, Profil-, Tarif-, Gutschein- und Favoritenereignisse. Unter **Alle Aktionen** bleiben sie sichtbar. Das Menü kann sie erst gezielt auswählen, wenn ihre Codes als Filtereinträge verfügbar sind.

Die Webroute verlangt **Aktivitätsprotokoll ansehen** und verweigert ordnerbeschränkten Mitgliedern Zugriff. Der Aktionsfilter benötigt keinen gesonderten bezahlten Tarif. Desktop zeigt derzeit 50 Zeilen je Seite ohne Menüs für Kategorie, Mitglied oder Aktion. Führen Sie diese Schritte daher im Browser aus.

## Schritte

1. Wählen Sie den gewünschten Workspace. Suchen Sie oben nach **Aktivität**.
2. Öffnen Sie den Seitentreffer **Aktivität** und prüfen Sie die Überschrift **Aktivitätsprotokoll**.
3. Prüfen Sie bei unerwartet kurzer Aktionsliste zuerst **Kategorie**. Gewählte Kategorien begrenzen bewusst die angebotenen Aktionen.
4. Öffnen Sie **Aktion**. Anfangs steht dort **Alle Aktionen**.
5. Markieren Sie unter **Aktion** jeden gewünschten Vorgang. Das Menü bleibt für Mehrfachauswahl geöffnet.
6. Schließen Sie es und prüfen Sie die Gesamtzahl mit **(gefiltert)**. Jede Änderung an **Aktion** lädt die Liste sofort neu und führt zurück zu **Seite 1**.
7. Wählen Sie bei Bedarf zusätzlich **Kategorie** oder **Mitglied**. Gewählte Aktionen gelten alternativ; Bedingungen in den anderen Menüs müssen zugleich erfüllt sein.

Ändern Sie nach Schritt 5 **Kategorie**, entfernt dosya die Aktionsmarkierungen. So bleibt keine durch die neuen Kategorien versteckte Aktion als unsichtbare Bedingung aktiv.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Englische dosya-Browseransicht: Im Activity log stehen die Filter Action, Category und Member über den Workspace-Protokolleinträgen; neueste zuerst." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Der Filter nutzt Kontrollkästchen, zeigt den Namen der Auswahl oder ihre Anzahl und lädt die erste Seite mit 30 Einträgen automatisch neu. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Jede Zeile entspricht einer gewählten Aktion sowie aktiven Kategorie- und Mitgliedsbedingungen. Eine Auswahl ersetzt **Alle Aktionen** durch ihren Namen, mehrere zeigen die Anzahl. Bei mehr als 30 Treffern entstehen nummerierte Seiten. Die Gesamtzahl umfasst alle Seiten, nicht nur sichtbare Zeilen.

## Auswahlfehler beheben

**Nur einige Aktionen erscheinen.** Entfernen Sie unter **Kategorie** alle Markierungen und öffnen Sie Aktion erneut. Ohne Kategorieauswahl bietet es wieder alle derzeit katalogisierten Aktionstypen.

**Ein bekanntes Ereignis fehlt.** Wählen Sie **Filter leeren**. Prüfen Sie das Ereignis im vollständigen Protokoll, in dem die neuesten Einträge zuerst stehen, und wählen Sie dann genau seine Aktion. Ähnliche Vorgänge haben eigene Werte, etwa **Datei gelöscht** und **Endgültig gelöscht**.

**Keine Aktivitäten gefunden.** Die Filter haben kein gemeinsames Ereignis. Lockern Sie den Filter **Mitglied** oder **Kategorie**, bevor Sie einen fehlenden Protokolleintrag vermuten.

**Das Aktivitätsprotokoll ließ sich nicht laden.** Nutzen Sie **Wiederholen**. Bei **You don't have permission to view the activity log** muss ein Inhaber oder Admin die Rolle ändern. Wiederholen gewährt keinen Zugriff.

## Weitere Anleitungen

- [Workspace-Protokolleinträge verstehen](/workspaces/activity)
- [Eigene und integrierte Rollen prüfen](/workspaces/roles)
- [Ereignisse nach Produktkategorie gruppieren](/workspaces/activity-filter-category)
- [Aktivität öffnen und durchblättern](/workspaces/activity-open-log)

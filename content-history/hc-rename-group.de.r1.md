---
{
  "articleId": "hc-rename-group",
  "locale": "de",
  "revision": 1,
  "title": "Eine Organisationsgruppe umbenennen",
  "summary": "Benennen Sie in Dosya Desktop Ihre Gruppe um, erhalten Sie angeheftete Dateien und Ordner und korrigieren Sie leere oder zu lange Namen und beheben Sie Zugriffs- oder Speicherfehler.",
  "category": "files",
  "articleSlug": "rename-group",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Am 2026-10-14 im Quellcode anhand von apps/desktop/src/renderer/pages/GroupsPage.tsx, apps/desktop/src/renderer/lib/groups-api.ts, apps/mobile/app/groups.tsx, apps/mobile/src/groups/api.ts, apps/web/src/components/files-sidebar.tsx, apps/api/src/pages/api/groups/[id].ts und apps/api/src/pages/api/groups/[id].unit.test.ts geprüft. Keine Umbenennung im Produktivbetrieb durchgeführt.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "Gruppe umbenennen",
    "Favoriten und Gruppen",
    "Dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "1c0aa5f37e79914837af1afdc8f5d4b674bce53581525d2e1956b14c1d9f88fe"
}
---
Gruppen sind persönliche Verknüpfungen: Nur ihr Ersteller sieht sie, auch bei mehreren Personen im selben Workspace. Umbenennen ändert ihre Beschriftung; alle angehefteten Dateien und Ordner bleiben an ihrem Speicherort.

Umbenennen ist derzeit in **dosya Desktop** verfügbar. In der Browser-Seitenleiste und mobil unter **Meine Gruppen** können Sie Gruppen erstellen, öffnen oder löschen, aber nicht umbenennen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rename-group-workflow-map-2026-10-14.webp" alt="Gruppe in Dosya Desktop umbenennen: von Groups zum Namensfeld direkt in der Karte und zum Speicherhäkchen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Benennen Sie die persönliche Verknüpfung direkt um und vergleichen Sie die Eintragszahl vor und nach dem Speichern. <a class="workflow-map-full" href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rename-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rename-group-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Öffnen Sie Dosya Desktop, wählen Sie den richtigen Workspace und links **Gruppen**.
- Notieren Sie die aktuelle Eintragszahl. Eine Gruppe kann Dateien und Ordner aus verschiedenen Speicherorten desselben Workspaces enthalten.
- Ihr Konto muss weiter Workspace-Mitglied sein, Dateiseiten-Zugriff haben und Inhaber der Gruppe sein. Als Workspace-Inhaber oder Admin dürfen Sie keine fremden Gruppen bearbeiten.

## Schritte

1. Suchen Sie die Gruppenkarte und wählen Sie den Stift mit dem Tooltip **Umbenennen**.
2. Ersetzen Sie den Text im eingebetteten Namensfeld. Beim Senden entfallen führende und abschließende Leerzeichen.
3. Verwenden Sie für den bereinigten Namen 1 bis 100 Zeichen. Bei leerem Wert oder mehr als 100 Zeichen ist das Häkchen deaktiviert.
4. Speichern Sie mit dem Häkchen. Enter sendet ebenfalls einen nicht leeren Wert; Escape oder X bricht die Bearbeitung ab.
5. Warten Sie auf die aktualisierte Gruppenliste und öffnen oder prüfen Sie die umbenannte Karte.

Bei leerem Wert meldet der Server „Group name is required“, bei 101 Zeichen „Group name too long.“ Fehlende, gelöschte oder fremde Gruppen melden „Group not found“; ehemalige Mitglieder erhalten „Access denied.“ Die Desktop-Fehlermeldung zeigt den Servertext und lässt die Bearbeitung zur Korrektur offen.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Groups-Bereich zur Erkennung einer persönlichen Gruppe und zum Vergleich ihrer Eintragszahl vor und nach dem Umbenennen." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Farbpunkt und Eintragszahl kennzeichnen nach der Umbenennung dieselbe persönliche Gruppe. <a href="/screenshots/organize-create-group-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Karte zeigt den neuen bereinigten Namen. Farbe, Eintragszahl, Datei- und Ordnerverknüpfungen sowie gespeicherte Inhalte bleiben gleich. Umbenennen verschiebt keine Daten und ändert keinen Dateizugriff.

Für Gruppennamen gibt es keinen eigenen Verlauf zum Rückgängigmachen. Bei falscher Beschriftung wählen Sie erneut **Umbenennen** und stellen den alten Text wieder her.

## Fehlerbehebung

**Umbenennen fehlt.** Nutzen Sie Dosya Desktop. Browser- und Mobil-Gruppenansichten bieten diese Funktion in der geprüften Fassung nicht.

**Die Gruppe ist verschwunden.** Prüfen Sie den aktiven Workspace und das angemeldete Konto. Gruppen sind persönlich; ein anderes Konto zeigt eine andere Sammlung.

**Speichern scheitert; der alte Name bleibt.** Korrigieren Sie die Länge oder versuchen Sie es bei intakter Verbindung erneut. Die API ändert den Namen nur bei erfolgreicher Anfrage; eine Ablehnung benennt die Gruppe nicht teilweise um.

## Verwandte Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Dateien suchen](/files/search-files)

---
{
  "articleId": "hc-desktop-search-shortcut",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-Suche über die Tastatur nutzen",
  "summary": "Öffnen Sie die Workspace-Suche mit Command-K oder Control-K. Nutzen Sie die Live-Abfrage nach 250 ms, filtern Sie Ergebnistypen und gelangen Sie sicher zum passenden Eintrag.",
  "category": "desktop",
  "articleSlug": "desktop-search-shortcut",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal in apps/desktop/src/renderer/components/layout/AppShell.tsx, apps/desktop/src/renderer/pages/SearchPage.tsx, apps/desktop/src/main/menu-template.ts und apps/desktop/tests/e2e/search-shortcut.spec.ts geprüft. Keine Suchdaten in Produktion abgefragt.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "Desktop-Suche: Tastaturkurzbefehl",
    "Desktop-Navigation und Mitteilungen",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "3e10f8db5d41f6b151f0f4c7e925d171367a7c4fd27c3eb8a5b83d4e9e24e7ff"
}
---
Die angemeldete Desktop-Oberfläche reserviert `⌘K` unter macOS und `Ctrl+K` auf anderen Systemen für Dosyas Suche. Ergebnisse stammen aus dem aktiven Workspace, getrennt nach Dateien, Ordnern, Freigaben und Dateianfragen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" alt="Vier Felder: Command-K oder Control-K, fokussiertes Feld Search files, 250 Millisekunden Abfrageverzögerung und Ordnernavigation nach Trefferprüfung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie die Workspace-Suche und geben Sie einen eindeutigen Suchbegriff ein. Prüfen Sie den Ergebnistyp, bevor Sie über einen Dateitreffer in dessen Ordner wechseln. <a class="workflow-map-full" href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Start**

- Fokussieren Sie Dosyas Hauptfenster. Prüfen Sie den gewünschten Workspace in der Seitenleiste.
- Der globale Tastaturkurzbefehl funktioniert innerhalb der angemeldeten Oberfläche, nicht auf dem abgemeldeten Bildschirm.

## Schritte

1. Drücken Sie `⌘K` unter macOS oder `Ctrl+K` unter Windows und Linux. Dieselbe Aktion bietet **dosya durchsuchen…** im Anwendungsmenü.
2. Prüfen Sie, dass sich `/search` öffnet und das Feld **Dateien, Ordner und Freigaben suchen…** den Fokus erhält. Die Seitenleiste zeigt den plattformspezifischen Tastaturkurzbefehl auch neben **Suchen…**.
3. Geben Sie einen eindeutigen vollständigen oder teilweisen Namen ein. Die Eingabe ändert die URL; nach 250 ms Eingabepause wird im Workspace gesucht. Die Eingabetaste sendet sofort ab.
4. Prüfen Sie die Ergebniszahl. Grenzen Sie mit **Alle**, **Dateien**, **Ordner**, **Freigaben** oder **Anfragen** ein. Jede Kennzeichnung zeigt die Trefferzahl dieser Gruppe.
5. Wählen Sie einen Treffer erst nach Prüfung von Typ und Metadaten zur eindeutigen Zuordnung. Ein Dateitreffer führt in den enthaltenden Ordner. Ein direktes Öffnen der Dateiansicht ist dabei nicht garantiert.
6. Fehlt der Treffer, leeren Sie das Feld mit `X`, prüfen den aktiven Workspace und suchen mit einem weniger einschränkenden Begriff. Eine leere Abfrage sendet keine Suchanfrage.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktopübersicht, von der sich die globale Suche mit Command-K oder Control-K öffnen lässt." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Der Tastaturkurzbefehl funktioniert in der angemeldeten Übersicht und auf Unterseiten, wenn Dosyas Fenster den Tastaturfokus hat. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Suche liefert auf den Workspace begrenzte Treffer für Dateien, Ordner, Freigabelinks und Dateianfragen. Der ausgewählte Treffer führt zur passenden Desktop-Ansicht zur weiteren Prüfung.

Reagiert `Cmd/Ctrl+K` nicht, fokussieren Sie das angemeldete Dosya-Fenster erneut und nutzen Sie **dosya durchsuchen…**. Betriebssystem-Kurzbefehle oder eine andere App im Vordergrund können Tastendrücke vor Dosya empfangen.

## Verwandte Anleitungen

- [Desktop-Infobereich nutzen](/desktop/desktop-system-tray)
- [Nach Desktop-Updates suchen](/desktop/desktop-check-updates)


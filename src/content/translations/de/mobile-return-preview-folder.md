---
{
  "articleId": "hc-mobile-return-preview-folder",
  "locale": "de",
  "revision": 1,
  "title": "Aus der mobilen Vorschau zum selben Ordner zurückkehren",
  "summary": "Kehren Sie mit Zurück aus der Vorschau zurück. Prüfen Sie den Ordnertitel oder die Suche und finden Sie den Ordner wieder, wenn er im Navigationsverlauf fehlt.",
  "category": "files",
  "articleSlug": "mobile-return-preview-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/src/viewer/ViewerChrome.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/FileBrowser.tsx, apps/mobile/app/search.tsx geprüft. Produktivverhalten nicht erprobt; Veröffentlichung dieser Fassung steht aus.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "mobile Vorschau zum Ordner zurück",
    "mobile Navigation und Suche",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "3a16da1c53949830eb75299cf5657db5f439709e727254076aebb292981c0c8b"
}
---
**Zurück** oben links in der mobilen Vorschau folgt dem Navigationsverlauf. Sie gelangen nur dann zum Ordner zurück, wenn Sie die Datei von dort geöffnet haben. Nach dem Öffnen aus **Suche** kehren Sie stattdessen zur Suche zurück.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" alt="Aus der mobilen Vorschau zurück: Ordnertitel oder Suche merken, Datei öffnen, über die Zurück-Navigation zurückkehren und Zielansicht sowie Workspace prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Anleitung nutzt den aktuellen Ordnertitel und die Zurück-Navigation, weil die mobile Dateiliste keine Pfadnavigation zeigt. <a class="workflow-map-full" href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-return-preview-folder-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

In der Vollbild-Medienansicht können die Bedienelemente ausgeblendet sein. Tippen Sie einmal auf die Vorschau, um sie einzublenden, und dann auf den Pfeil **Zurück**. Beim Wischen zwischen Dateien wechselt die aktive Vorschau, ohne für jede Datei einen Verlaufseintrag anzulegen.

## Schritte

1. Merken Sie sich vor dem Öffnen Workspace-Namen und Ordnertitel oder prüfen Sie, ob **Suche** sichtbar ist.
2. Öffnen Sie die Datei aus dieser Liste und wischen Sie bei Bedarf zur gewünschten benachbarten Datei.
3. Sind die oberen Bedienelemente ausgeblendet, tippen Sie einmal auf die Vorschau und dann auf **Zurück** oben links.
4. Prüfen Sie das Ziel: Eine aus einem Ordner geöffnete Vorschau kehrt dorthin zurück, eine aus der Suche geöffnete zu den Suchtreffern.
5. Prüfen Sie danach den Workspace-Namen, bevor Sie Dateien ändern. Die Zurück-Navigation dient nicht zum gezielten Wechsel des Workspaces.
6. Stimmt das Ziel nicht, öffnen Sie **Dateien**, wählen Sie den gewünschten Workspace und navigieren Sie von der aktuellen obersten Dateiebene erneut durch die Ordner.

Die Zurück-Funktion von Android folgt demselben Routerverlauf. Beim Neuladen der darunterliegenden Liste bleibt die Scrollposition nicht unbedingt erhalten. Ein Deep-Link kann ohne vorherige Ordnerseite geöffnet worden sein. FileBrowser erhält intern Pfaddaten für andere Funktionen, zeigt aber keine Pfadnavigation. Orientieren Sie sich am sichtbaren Ordnertitel und an der Zurück-Navigation.

## Erwartetes Ergebnis

Zurück schließt die Vorschau und zeigt die Ansicht, aus der sie geöffnet wurde. Ordnertitel oder Suchüberschrift bestätigen das Ziel. Bei einem Deep-Link richtet sich der Rückweg nach dem tatsächlichen Navigationsverlauf. Eine zusätzliche Ordnerseite wird nicht angelegt.

## Weitere Anleitungen

- [Dateien auf dem Mobilgerät durchsuchen](/files/mobile-browse-files)
- [Mobiles Konto wechseln](/account/mobile-switch-account)

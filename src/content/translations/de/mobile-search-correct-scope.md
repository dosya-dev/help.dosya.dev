---
{
  "articleId": "hc-mobile-search-correct-scope",
  "locale": "de",
  "revision": 1,
  "title": "Im richtigen mobilen Workspace suchen",
  "summary": "Durchsuchen Sie den aktiven mobilen Workspace. Trennen Sie Dateien und Ordner und nutzen Sie vier lokale Sortierungen. Die Suche ist nicht auf den geöffneten Ordner begrenzt.",
  "category": "files",
  "articleSlug": "mobile-search-correct-scope",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/app/search.tsx, apps/mobile/src/files/search-view.ts, apps/mobile/src/files/api.ts, apps/api/src/lib/listing/file-search-core.ts geprüft. Produktivverhalten nicht erprobt; Veröffentlichung dieser Fassung steht aus.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "richtigen mobilen Suchumfang wählen",
    "mobile Navigation und Suche",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "ac9d29a50e13e4fb0d1ae993a55abf95d3ca5266d0b1d3ae8e155e61734987d0"
}
---
Die mobile **Suche** fragt den aktiven Workspace ab. Sie ist nicht auf den zuvor geöffneten Ordner begrenzt. Wählen Sie daher zuerst den richtigen Workspace, um den Suchumfang festzulegen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" alt="Mobile Suche: Workspace prüfen, Datei- oder Ordnernamen eingeben, mit All, Files oder Folders eingrenzen und Treffer erst nach Prüfung der Zeilendetails öffnen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mobile Suche: Prüfen Sie den Workspace, geben Sie Datei- oder Ordnernamen ein, grenzen Sie mit All, Files oder Folders ein und öffnen Sie Treffer erst nach Prüfung der Zeilendetails. <a class="workflow-map-full" href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Ansicht bietet **Alle**, **Dateien** und **Ordner**. Die Sortierauswahl enthält **Name A–Z**, **Name Z–A**, **Neueste zuerst** und **Älteste zuerst**. Sortiert wird die abgerufene Seite; Ordner bleiben vor Dateien. Die API durchsucht Namen nach Teilzeichenfolgen und prüft Mitgliedschaft, Dateizugriff, verborgene Elemente, gesperrte Vorfahren und Ordnerbeschränkungen.

## Schritte

1. Kehren Sie zu einem mobilen Haupttab zurück und prüfen Sie den Workspace-Namen in der Kopfzeile, bevor Sie **Suche** öffnen.
2. Geben Sie unter **Dateien und Ordner suchen** einen eindeutigen Teil des Datei- oder Ordnernamens ein.
3. Wählen Sie **Dateien** oder **Ordner**, wenn die gemischte Liste **Alle** mehrdeutig ist.
4. Öffnen Sie **Treffer sortieren** und wenden Sie eine der vier Reihenfolgen auf die aktuelle Ergebnisseite an.
5. Lesen Sie Namen und Zeilenmetadaten vor dem Öffnen. Mobile Treffer zeigen keine vollständige Pfadnavigation.
6. Fehlt ein Element, wechseln Sie in seinen Workspace und suchen Sie erneut. Tabs oder Sortierung erweitern den Workspace-Suchumfang nicht.

Ordnerbeschränkte Mitglieder sehen trotz Workspace-weiter Suche nur ihren erlaubten Teilbaum. Verborgene Unterelemente und Elemente hinter gesperrten Vorfahren bleiben verborgen, sofern die aktuelle Person sie nicht sehen darf. Mobil gibt es keinen eigenen Filterchip für einen einzelnen Ordner.

## Erwartetes Ergebnis

Der Treffer stammt aus dem Workspace in der mobilen Kopfzeile und liegt innerhalb des für das Mitglied zugänglichen Teilbaums. Tabs und Sortierung machen die abgerufene Seite übersichtlicher. Die Abfrage durchsucht dadurch weder einen anderen Workspace noch nur den zuvor geöffneten Ordner.

## Weitere Anleitungen

- [Dateien auf dem Mobilgerät durchsuchen](/files/mobile-browse-files)
- [Mobiles Konto wechseln](/account/mobile-switch-account)

---
{
  "articleId": "hc-album-search",
  "locale": "de",
  "revision": 1,
  "title": "Fotos nach Person, Ort oder Datum suchen",
  "summary": "Mit Fotos durchsuchen in Album Bilder nach einer benannten Person, einer Stadt oder einem Land, einem Datum, einer Kamera, einem Album oder dem Bildinhalt finden.",
  "category": "files",
  "articleSlug": "album-search",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* und apps/desktop/src/renderer/pages/album/AlbumLayout.tsx, apps/web/src/components/album/photo-search.tsx quellengeprüft. Welche Tarife die Suche nach Bildinhalten enthalten, wurde nicht bestätigt. Die Anleitung beschreibt stattdessen die Meldungen in der App.",
  "related": [
    "hc-album-get-started",
    "hc-album-places",
    "hc-personas",
    "hc-smart-search"
  ],
  "keywords": [
    "Fotos durchsuchen",
    "Foto nach Ort finden",
    "Foto nach Person finden",
    "Fotos nach Datum suchen",
    "nach Kameramodell suchen",
    "Album-Suche"
  ],
  "sourceRevision": 1,
  "sourceHash": "6e2371763ef1a83d3db1f35aca855f1c10ce013cac0c631a1f06e2ec0fc72831"
}
---
Album hat ein eigenes Suchfeld, **Fotos durchsuchen**, oben im Tab Fotos. Es durchsucht nur Fotos und Videos und versteht mehr als Dateinamen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-search-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-search-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-search-help-workflow-2026-12-18.webp" alt="Vier Schritte: in Fotos durchsuchen tippen, die Zeilen Orte und Alben lesen, einen Ort öffnen und das Ergebnis prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Album-Suche berücksichtigt Namen, Orte, Daten, Kameras und Albumtitel. <a class="workflow-map-full" href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-search-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wonach Sie suchen können

- **Eine Person**, die Sie auf diesem Gerät in Personas benannt haben, etwa „Ayla“.
- **Einen Ort:** eine Stadt oder ein Land, etwa „Lissabon“ oder „Japan“.
- **Ein Datum:** ein Jahr, einen Monat oder einen Tag.
- **Eine Kamera**, Hersteller oder Modell, etwa „iPhone 15“ oder „X-T5“.
- **Ein Album** nach Titel oder einen Dateinamen.
- **Den Bildinhalt**, etwa „Strand“ oder „Kuchen“, sofern diese Art der Suche im Workspace eingeschaltet ist.

## Schritte

1. Öffnen Sie in Album den Tab **Fotos** und wählen Sie **Fotos durchsuchen**. In der Handy-App tippen Sie unter Fotos auf das Suchsymbol.
2. Geben Sie ein Wort ein, etwa einen Ortsnamen.
3. Lesen Sie die Zeilen über den Ergebnissen. Passende **Orte** und **Alben** stehen zuerst.
4. Wählen Sie eine Ortskarte, um alle Fotos aus dieser Stadt oder diesem Land zu sehen.
5. Wählen Sie oben **Fotos**, um mit erhaltener Suche zurückzukehren.
6. Öffnen Sie das gesuchte Foto und prüfen Sie Datum und Ort in den Details.

Archivierte Fotos erscheinen weiterhin in den Ergebnissen, gekennzeichnet mit „Archiviert“.

## Wenn nichts passt

Sehen Sie **Keine Fotos für** gefolgt von Ihrem Suchbegriff, versuchen Sie ein anderes Wort, einen Ort oder eine Person. Namen funktionieren nur für Personen, die Sie in Personas benannt haben, Orte nur für Fotos mit Standort.

Die Suche nach Bildinhalten hängt von Ihrem Tarif und der Einstellung zur KI-Suche im Workspace ab. Möglicherweise sehen Sie eine dieser Meldungen:

- **Nach Bildinhalten suchen** mit einem Link zu den Einstellungen, wenn sie sich einschalten lässt.
- **Wir lesen noch** und eine Zahl von Fotos, während die Suche nach neuen Uploads aufholt.
- **Wir können gerade nicht nach Bildinhalten suchen**, wenn sie nicht verfügbar ist. Die Suche nach Name, Ort und Datum funktioniert weiterhin.

## Erwartetes Ergebnis

Das gesuchte Foto erscheint in den Ergebnissen, und seine Details passen zum gesuchten Ort oder Datum.

## Weitere Anleitungen

- [Personen mit Personas finden und benennen](/files/personas)
- [Fotos nach Ort und Reise ansehen](/files/album-places)
- [Fotos und Videos in Album durchsehen](/files/album-photos)

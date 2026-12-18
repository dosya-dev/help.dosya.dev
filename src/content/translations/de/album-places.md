---
{
  "articleId": "hc-album-places",
  "locale": "de",
  "revision": 1,
  "title": "Fotos nach Ort und Reise ansehen",
  "summary": "Im Tab Orte Fotos mit Standort nach Reisen gruppiert sehen, eine Reise auf ihrer Routenkarte öffnen und verstehen, warum ein Foto fehlt.",
  "category": "files",
  "articleSlug": "album-places",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* und apps/desktop/src/renderer/pages/album/AlbumLayout.tsx quellengeprüft. Die Gruppierung in Reisen wurde mit dem Gruppierungscode abgeglichen, nicht mit einer großen echten Fotomediathek.",
  "related": [
    "hc-album-get-started",
    "hc-album-search",
    "hc-map-missing-photo",
    "hc-album-create"
  ],
  "keywords": [
    "Orte",
    "Fotos nach Reisen",
    "Fotos auf der Karte",
    "Fotos mit GPS",
    "Reisealbum",
    "Fotos nach Standort",
    "Foto ohne Standort"
  ],
  "sourceRevision": 1,
  "sourceHash": "942386f5fdbc7d3910c2707ad79a276c28824c514da3f6a9388135d6ab787024"
}
---
Orte gruppiert Ihre Fotos und Videos in Reisen. Dafür nutzt es den Standort, den Kamera oder Handy in jeder Datei gespeichert hat. Eine Reisekarte zeigt einige Titelbilder, eine kleine Routenkarte, die Daten und die Anzahl der Elemente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-places-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-places-help-workflow-2026-12-18.webp" alt="Vier Schritte: Orte öffnen, eine Reisekarte wählen, der Routenkarte folgen und ein Foto ohne Ort prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nur Fotos und Videos mit echtem Standort erscheinen unter Orte. <a class="workflow-map-full" href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-places-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-places-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wie Reisen entstehen

- Es zählen nur Elemente mit echten GPS-Daten in ihren EXIF-Angaben. Fotos ohne Standort erscheinen hier nie.
- Elemente gehören zur selben Reise, solange zwischen ihnen keine Lücke von mehr als zwei Tagen liegt. Eine Reise dauert höchstens etwa einen Monat.
- Jede Reise wird nach den nächstgelegenen Orten benannt, etwa „Kaş · Kalkan +2“.
- Archivierte Fotos bleiben außen vor. Siehe [Fotos archivieren und die Zeitleiste aufräumen](/files/album-archive).
- Haben mehr als 20.000 Ihrer Elemente einen Standort, werden nur die neuesten 20.000 gruppiert. Die Seite weist darauf hin.

## Schritte

1. Öffnen Sie in Album den Tab **Orte**.
2. Scrollen Sie durch die Reisekarten. Die Überschrift nennt die Zahl der gefundenen Reisen.
3. Wählen Sie eine Reise, um ihre Routenkarte mit einem nummerierten Abschnitt pro Ort zu öffnen.
4. Öffnen Sie ein Foto oder klicken Sie mit der rechten Maustaste darauf, um **Ins Album** oder **Archivieren** zu wählen.
5. Um eine Reise zu behalten, wählen Sie ihre Fotos in der Zeitleiste aus und fügen Sie sie einem Album vom Typ **Reise** hinzu. Es zeigt dieselbe Art Routenkarte.
6. Prüfen Sie das erwartete Foto. Fehlt es, öffnen Sie seine Details in Dateien und suchen Sie nach einem Standort.

## Wenn ein Foto nicht unter Orte erscheint

- **Die Datei enthält keinen Standort.** Viele Apps entfernen den Standort beim Teilen oder Exportieren. Laden Sie stattdessen das Original hoch.
- **Das Foto ist archiviert.** Holen Sie es im Tab **Archiv** zurück.
- **Sie können es nicht öffnen.** Orte folgt denselben Zugriffsregeln wie Dateien.

Zeigt eine geöffnete Reise **Diese Reise gibt es nicht mehr.**, wurden ihre Fotos seit dem Erstellen der Liste verschoben, archiviert oder gelöscht. Kehren Sie zu **Orte** zurück, um die aktuellen Reisen zu sehen.

## Erwartetes Ergebnis

Jedes Foto mit Standort, das Sie öffnen können, gehört zu genau einer Reise. Die Reisen stehen mit der neuesten zuerst.

## Weitere Anleitungen

- [Fotos nach Person, Ort oder Datum suchen](/files/album-search)
- [Alben erstellen und verwalten](/files/album-create)

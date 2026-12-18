---
{
  "articleId": "hc-album-create",
  "locale": "de",
  "revision": 1,
  "title": "Alben erstellen und verwalten",
  "summary": "Ein Album als Galerie, Reise, Geschichte oder Pinnwand anlegen, Fotos hinzufügen oder hochladen, Fotos sicher entfernen und ein Album löschen, ohne Dateien zu verlieren.",
  "category": "files",
  "articleSlug": "album-create",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* und apps/desktop/src/renderer/pages/album/AlbumLayout.tsx quellengeprüft. Wie andere Mitglieder den Ordner eines privaten Albums in Dateien sehen, wurde nur im Code bestätigt, nicht in einem echten Workspace.",
  "related": [
    "hc-album-get-started",
    "hc-album-share",
    "hc-album-places",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Album erstellen",
    "neues Album",
    "Fotoalbum anlegen",
    "Album löschen",
    "Foto aus Album entfernen",
    "Albumart",
    "Reisealbum",
    "Album als Geschichte",
    "Pinnwand-Album"
  ],
  "sourceRevision": 1,
  "sourceHash": "fffb39a32e12dd3db7d46fb52afb69abb8f76dedbfb4314e125e0e23be200497"
}
---
Ein Album sammelt Fotos und Videos aus dem ganzen Workspace, ohne sie zu verschieben. Legen Sie eines für eine Reise, ein Ereignis oder ein Projekt an, ändern Sie später sein Aussehen und teilen Sie es, wenn es so weit ist.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-create-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-create-help-workflow-2026-12-18.webp" alt="Vier Schritte: eine Albumart wählen, das Album benennen, Fotos aus der Mediathek hinzufügen und das fertige Album prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Hinzugefügte Fotos werden nur verknüpft. Ein Upload in ein Album speichert die Datei im eigenen Ordner des Albums. <a class="workflow-map-full" href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-create-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-create-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Eine Albumart wählen

Wenn Sie **Neues Album** wählen, fragt der Dialog, wie das Album aussehen soll. Mit **Albumart ändern** wechseln Sie jederzeit, und Ihre Fotos bleiben dieselben.

- **Galerie:** alle Fotos in einem Raster nach Datum.
- **Reise:** eine Routenkarte mit Fotos nach Ort. Fotos ohne Standort stehen am Ende unter „Ohne Standort“.
- **Geschichte:** große Fotos und Beschriftungen, Tag für Tag. Inhaber und Editoren können jedem Foto eine Beschriftung mit bis zu 280 Zeichen geben.
- **Pinnwand:** ein Mosaik aus Ideen ohne Datum, der neueste Upload zuerst.

Zum Anlegen eines Albums brauchen Sie die Berechtigung, Ordner zu erstellen, denn jedes Album bekommt einen eigenen Ordner (siehe unten).

## Schritte

1. Öffnen Sie in Album den Tab **Alben** und wählen Sie **Neues Album**.
2. Wählen Sie Galerie, Reise, Geschichte oder Pinnwand.
3. Geben Sie unter **Name** einen Namen mit bis zu 120 Zeichen ein und bei Bedarf eine Beschreibung.
4. Wählen Sie die Schaltfläche zum Erstellen, etwa **Galerie erstellen**. Das Album öffnet sich.
5. Wählen Sie **Fotos hinzufügen**, um aus Ihrer Mediathek auszuwählen, oder **Hochladen**, um neue Fotos von diesem Computer zu senden.
6. Prüfen Sie die Fotoanzahl in der Kopfzeile und öffnen Sie ein Foto, um sicherzugehen, dass es das richtige ist.

Neue Alben sind privat. Der Dialog zeigt **Nur Sie sehen dieses Album, bis Sie es teilen**. Wie Sie es teilen, steht in [Ein Album mit dem Team oder per Link teilen](/files/album-share).

## Der Ordner des Albums

Jedes Album hat in Dateien einen Ordner unter **Alben**. Solange das Album privat ist, heißt der Ordner einfach „Album“. So bleibt sein Titel verborgen. Sobald Sie das Album zum ersten Mal teilen, übernimmt der Ordner den Namen des Albums.

- **Fotos hinzufügen** verschiebt oder kopiert nie eine Datei. Das Album verweist auf das Foto dort, wo es bereits liegt.
- **Hochladen** speichert neue Fotos im Ordner des Albums.
- Der Ordner ist ein gewöhnlicher Ordner. Mitglieder, die den Ordner Alben in Dateien öffnen können, sehen die Fotos, die Sie dort hochladen, auch wenn das Album selbst privat ist. Legen Sie private Fotos in einen beschränkten Ordner und fügen Sie sie von dort zum Album hinzu.

## Fotos entfernen

Wählen Sie Fotos im Album aus und dann **Aus Album entfernen**. Die Dateien bleiben in Dateien. Fotos, die im eigenen Ordner des Albums liegen, lassen sich nicht einfach entfernen. Ein Dialog mit dem Titel **Im Ordner dieses Albums gespeichert** bietet **Aus diesem Album verschieben**, das sie in einen Ordner Ihrer Wahl verschiebt, oder **Löschen**, das sie nach Gelöscht verschiebt.

## Ein Album löschen

Nur der Inhaber des Albums kann es löschen. Wählen Sie das Papierkorbsymbol und dann **Album löschen**. Die Option **Ordner des Albums und Dateien behalten** ist standardmäßig angehakt, sodass kein Foto gelöscht wird. Entfernen Sie den Haken, um auch den Ordner nach Gelöscht zu verschieben. Freigabelinks des Albums funktionieren danach nicht mehr.

## Wenn ein Mitglied den Workspace verlässt

Inhaber und Admins sehen im Tab Alben den Bereich **Alben ausgeschiedener Personen**. Wählen Sie **Übernehmen**, um Inhaber des Albums zu werden. Dann kann es wieder jemand umbenennen, teilen oder löschen.

## Erwartetes Ergebnis

Das Album listet die gewählten Fotos. Jedes Foto öffnet sich weiterhin aus seinem ursprünglichen Ordner, und die Karte im Tab Alben zeigt **Nur Sie sehen dieses Album**, bis Sie es teilen.

## Weitere Anleitungen

- [Fotos und Videos in Album durchsehen](/files/album-photos)
- [Fotos nach Ort und Reise ansehen](/files/album-places)
- [Gelöschte Dateien und Ordner wiederherstellen](/files/restore-deleted)

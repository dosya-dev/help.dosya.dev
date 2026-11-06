---
{
  "articleId": "hc-remove-favourite",
  "locale": "de",
  "revision": 1,
  "title": "Einen Eintrag aus Favoriten entfernen",
  "summary": "Entfernen Sie eine persönliche Dateiverknüpfung aus Favoriten, ohne die Originaldatei zu verschieben oder zu löschen, und prüfen Sie Seitenleiste und Originaldatei.",
  "category": "files",
  "articleSlug": "remove-favourite",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Am 2026-10-14 lokal im Quellcode geprüft: apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/web/src/components/file-viewer.tsx, apps/mobile/src/player/useFavourite.ts, apps/mobile/src/files/mutations.ts und apps/api/src/pages/api/favourites.ts. Entfernen im Produktivbetrieb bewusst nicht erprobt.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "Favorit entfernen",
    "Favoriten und Gruppen",
    "Dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "4675f4ad802a4bd037822ab603b0dfca129e93ac86525afa4522818c100a415d"
}
---
Das Entfernen eines Favoriten löscht nur Ihre Verknüpfung. Es verschiebt die Originaldatei nicht in den Papierkorb, entfernt keine Version, widerruft keine Freigabe und ändert keine Liste anderer Mitglieder.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" alt="Favorit entfernen: vom X der Seitenleiste oder ausgefüllten Dateistern zur unveränderten Originaldatei unter Files." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Entfernen Sie den persönlichen Verweis und prüfen Sie im Originalordner, dass die gespeicherte Datei bleibt. <a class="workflow-map-full" href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-favourite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-favourite-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Merken Sie sich Originalordner und Dateinamen, um das Entfernen der Verknüpfung vom Löschen der Inhalte zu unterscheiden.
- Lassen Sie im Browser **Favoriten** aufgeklappt. Die X-Schaltfläche erscheint, wenn Sie auf die Zeile zeigen und hat den Tooltip **Aus Favoriten entfernen**.
- Im Dateimenü steht stattdessen möglicherweise **Aus Favoriten entfernen**; Raster- und Betrachtersterne nutzen **Aus Favoriten entfernen**. Alle entfernen denselben persönlichen Eintrag.

## Schritte

1. Wählen Sie eine Möglichkeit:
   - Zeigen Sie auf den Favoriten der Browser-Seitenleiste und wählen Sie sein X.
   - Öffnen Sie das Dateimenü und wählen Sie **Aus Favoriten entfernen**.
   - Wählen Sie den ausgefüllten Stern **Aus Favoriten entfernen** im Raster oder Betrachter.
   - Tippen Sie im mobilen Audioplayer auf **Favorit entfernen**.
2. Warten Sie auf den Abschluss. Browser-Steuerungen ändern sich erst bei Erfolg. Der mobile Player entfernt den zwischengespeicherten Favoriten sofort und stellt ihn bei Fehler wieder her. Fehlermeldungen unterscheiden sich je Browser-Steuerung: Merken Sie sich, ob Sie Seitenleisten-X oder Stern/Menü nutzten.
3. Aktualisieren oder öffnen Sie Favoriten erneut und prüfen Sie, dass die Verknüpfung fehlt.
4. Öffnen Sie die Datei im notierten Ordner. Prüfen Sie, dass Name, Größe, aktuelle Version und Kommentare erhalten sind.

Der Löschendpunkt ist für Ihre Verknüpfung idempotent. Auch ein schon fehlender Favorit liefert Erfolg, ohne ein irreführendes Entfernungsereignis auszulösen. Fremde Kontofavoriten kann er nicht entfernen: Der Server bindet das Löschen stets an das angemeldete Mitglied.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Favourites-Liste und Organisationsbereich unter Files zum Vergleich entfernter Verknüpfung und erhaltener Originaldatei." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Die Verknüpfung verschwindet aus Ihrer Navigation; die Originaldatei bleibt unter ihrem normalen Pfad verfügbar. <a href="/screenshots/organize-create-group-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ihre Favoritenliste enthält diese Datei nicht mehr; sie bleibt im Originalordner gespeichert. Speicherbelegung und Workspace-Berechtigungen ändern sich nicht.

Das Entfernen löscht keine Inhalte. Für eine neue Verknüpfung öffnen Sie die Originaldatei und wählen **Zu Favoriten hinzufügen**.

## Fehlerbehebung

**Das Seitenleisten-X fehlt.** Zeigen Sie auf die Favoritenzeile oder nutzen Sie den ausgefüllten Stern der Datei.

**Das Seitenleisten-X meldet „Entfernen nicht möglich“.** Das Detail lautet **Entfernen aus Favoriten nicht möglich.** Die Verknüpfung bleibt. Stellen Sie die Verbindung wieder her und wählen Sie das X erneut.

**Ein Raster-, Menü- oder Betrachterstern meldet „Ein Fehler ist aufgetreten.“** Das Detail lautet **Favoriten ließen sich nicht ändern.** Der alte Stern bleibt markiert. Versuchen Sie es bei intakter Verbindung erneut. **Löschen** ist eine getrennte Inhaltsaktion.

**Die Verknüpfung verschwand vor dem Entfernen.** Eine verborgene Datei oder ein ungeöffneter, vollständig gesperrter übergeordneter Ordner kann sie aus Favoriten filtern. Finden Sie die Datei über einen erlaubten Pfad oder erlangen Sie Zugriff, bevor Sie den Verweis ändern.

## Verwandte Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Dateien suchen](/files/search-files)

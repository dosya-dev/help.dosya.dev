---
{
  "articleId": "hc-favourite-file",
  "locale": "de",
  "revision": 1,
  "title": "Eine Datei zu Favoriten hinzufügen",
  "summary": "Fügen Sie unter Dateien eine Favoritenverknüpfung hinzu, beachten Sie Sichtbarkeit und Workspace-Regeln und beheben Sie fehlende Aktualisierungen von Stern oder Liste.",
  "category": "files",
  "articleSlug": "favourite-file",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/files.tsx, apps/web/src/components/files-sidebar.tsx, apps/web/src/components/file-viewer.tsx, apps/mobile/src/files/FileActionsSheet.tsx, apps/mobile/src/files/mutationHooks.ts, apps/api/src/pages/api/favourites.ts und apps/api/src/pages/api/favourites.unit.test.ts geprüft. Kein Favorit über den Produktivdienst hinzugefügt.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "Datei favorisieren",
    "Favoriten und Gruppen",
    "Dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "df1f27526bb4c2e639856b3f79965dfc47634b7e889383120035fb4a0f48cf97"
}
---
Ein Favorit ist ein persönlicher Verweis auf eine vorhandene Cloud-Datei. Er belegt keinen zusätzlichen Speicher, verschiebt die Datei nicht und wird nicht mit anderen Workspace-Mitgliedern geteilt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/favourite-file-workflow-map-2026-10-14.webp" alt="Dateifavorit: Files-Aktionsmenü, Add to favourites, ausgefüllter Stern und Verknüpfung in der Seitenleiste." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Fügen Sie den Verweis an der Datei hinzu und prüfen Sie dann den ausgefüllten Stern und den persönlichen Seitenleisteneintrag. <a class="workflow-map-full" href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Wählen Sie den gewünschten Workspace und öffnen Sie **Dateien**.
- Ihre Rolle benötigt Zugriff auf **Files page**. Für auf einen Ordner beschränkte Mitglieder sind Favoriten nicht verfügbar; ein an einen anderen Workspace gebundener API-Schlüssel wird abgelehnt.
- Suchen Sie eine nicht gelöschte, sichtbare Datei. Verborgene Dateien melden „File not found“, Dateien unter einem ungeöffneten, vollständig gesperrten Ordner „folder_locked.“

## Schritte

1. Öffnen Sie im Browser das Dateimenü und wählen Sie **Zu Favoriten hinzufügen**. Sie können auch den Stern auf einer Rasterkachel oder in der Vollansicht der Datei wählen.
2. Öffnen Sie mobil das Datei-Aktionsmenü und tippen Sie auf **Zu Favoriten hinzufügen**. Der Audioplayer nutzt für denselben persönlichen Verweis die zugängliche Beschriftung **Favorit hinzufügen**.
3. Warten Sie auf den Abschluss. Im Browser wird der Stern erst nach Annahme durch den Server ausgefüllt; mobil werden nach Erfolg die Abfragen für Dateien und Favoriten aktualisiert.
4. Klappen Sie im Browser links **Favoriten** auf und suchen Sie den Dateinamen. Mobil öffnen Sie **Einstellungen → Favoriten**.
5. Öffnen Sie den Eintrag und prüfen Sie, dass Datei-ID, Name und Speicherort im Workspace übereinstimmen.

Die API erlaubt je Mitglied und Datei einen Favoriteneintrag. Doppelte Anfragen melden „Already in favourites“ mit Status 409. Nach Erfolg schaltet der normale Client auf Entfernen um und verhindert so ein gewöhnliches zweites Hinzufügen.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Seitenleiste zur Organisation unter Files: Die markierte Datei erscheint unter der persönlichen Überschrift Favourites." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Ein Favorit öffnet das Originalobjekt; er ist weder Dateikopie noch neuer Speicherort. <a href="/screenshots/organize-create-group-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Datei hat einen ausgefüllten Stern und steht in Ihrer persönlichen Favoritenliste. Ordnerpfad, Bytes, Versionen, Freigabestatus, Kommentare und Speicherbelegung bleiben gleich.

Wird die Datei später verborgen oder unter einen nicht entsperrten, vollständig gesperrten Ordner gelegt, filtert Dosya die Verknüpfung aus der Liste, ohne den Favoriteneintrag zu löschen. Bei erneutem Zugriff kann sie wieder erscheinen.

## Fehlerbehebung

**Der Stern fehlt.** Öffnen Sie eine nicht gelöschte Datei statt eines Ordners oder Papierkorbeintrags. Die geprüfte Browseroberfläche bietet Dateifavoriten.

**Die Meldung lautet „Favoriten ließen sich nicht ändern.“** Im Browser bleibt der alte Zustand. Prüfen Sie Verbindung, Workspace-Mitgliedschaft, Dateizugriff und übergeordnete Ordnersperren; versuchen Sie es dann einmal erneut.

**Die Seitenleiste bleibt gleich.** Aktualisieren Sie **Dateien** oder wechseln Sie zu einem anderen Workspace und zurück. Beide speichern getrennte Zustände und gleichen sich nach einer erfolgreichen Anfrage ab.

## Verwandte Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Dateien suchen](/files/search-files)

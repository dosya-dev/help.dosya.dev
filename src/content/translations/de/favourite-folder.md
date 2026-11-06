---
{
  "articleId": "hc-favourite-folder",
  "locale": "de",
  "revision": 1,
  "title": "Einen Ordner zu Favoriten hinzufügen",
  "summary": "Erstellen Sie eine Ordnerverknüpfung über Dosyas REST-API: Aktuelle Web- und Mobilclients bieten Dateifavoriten, aber keine Schaltfläche für Ordnerfavoriten.",
  "category": "files",
  "articleSlug": "favourite-folder",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Am 2026-10-14 im lokalen Quellcode geprüft: apps/api/src/pages/api/favourites.ts, apps/api/src/pages/api/favourites.unit.test.ts, apps/api/src/lib/access/rest-scope.ts, apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/mobile/src/files/FolderActionsSheet.tsx, apps/mobile/src/files/api.ts und apps/mobile/app/favourites.tsx. Keine schreibende Produktiv-API-Anfrage gesendet.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "Ordner favorisieren",
    "Favoriten und Gruppen",
    "Dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "9fb3526238870cb021450bc10e6a4dbce0a6e3a033a554698259ec3e1f9eef64"
}
---
Das aktuelle Datenmodell unterstützt persönliche Ordnerfavoriten. Die geprüften Web- und Mobil-Dateimenüs bieten für Ordner aber kein **Zu Favoriten hinzufügen**. Für eine rein grafische Bedienung nutzen Sie eine persönliche Gruppe. Erfahrene Mitglieder können den Ordnerverweis per REST-API erstellen.

Ein Ordnerfavorit verweist auf den vorhandenen Ordner. Er kopiert keine Inhalte, ändert keinen übergeordneten Ordner, belegt keinen zusätzlichen Speicher und erteilt niemandem Zugriff.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/favourite-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" alt="Ordnerfavorit per REST: Workspace- und Ordner-IDs führen zum persönlichen Verweis, geprüft in mobiler Liste oder API-Antwort." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Erstellen Sie mit vollen, an den Workspace gebundenen API-Zugangsdaten einen Ordnerverweis und lesen Sie ihn zurück, ohne den Ordnerbaum zu ändern. <a class="workflow-map-full" href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-folder-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Bevorzugen Sie **Gruppe hinzufügen** für eine Verknüpfung rein im Client. Ordner-Aktionsmenüs im Browser und in der mobilen App unterstützen Gruppen.
- Ermitteln Sie für POST die Workspace-ID und die ID eines nicht gelöschten Ordners. Nutzen Sie einen Bearer-API-Schlüssel mit `full`-Berechtigungsumfang, API-Zugriff und Bindung an denselben Workspace. `read`, `upload`, `clipper` oder `wp_site` erlauben dieses POST nicht.
- Der Schlüsselinhaber muss ein unbeschränktes Workspace-Mitglied sein. POST prüft Mitgliedschaft, Zielsichtbarkeit und übergeordnete vollständige Sperren, aber nicht die Dateiseiten-Berechtigung der Rolle.
- Lesen ist strenger: GET `/api/favourites` verweigert beschränkten Mitgliedern den Zugriff und verlangt Dateiseiten-Zugriff, bevor es sichtbare, entsperrte Zeilen liefert.
- Speichern Sie keine Zugangsdaten im Terminalverlauf, in Screenshots oder Supportnachrichten.

## Schritte

1. Legen Sie das Geheimnis in einer geschützten Umgebungsvariablen ab und senden Sie die Anfrage mit Ihren tatsächlichen IDs:

       curl --fail-with-body --request POST "https://api.dosya.dev/api/favourites" \
         -H "Authorization: Bearer $DOSYA_API_KEY" \
         -H "Content-Type: application/json" \
         --data '{"workspace_id":"ws_...","folder_id":"fld_..."}'

2. Erstmaliges erfolgreiches Hinzufügen liefert HTTP 201 mit einem Objekt mit ok: true und der neuen Favoritenzeilen-ID.
3. Prüfen Sie mit GET /api/favourites?workspace_id=ws_.... Hat die Rolle Dateiseiten-Zugriff, steht das Objekt im folders-Array mit echtem folder_id, folder_name, übergeordneter ID und Erstellungszeit.
4. Mobil kann **Einstellungen → Favoriten** diese API-Ordnerzeilen anzeigen. Die Browser-Seitenleiste liest derzeit nur das files-Array der Antwort und zeigt den Ordner daher nicht.
5. Öffnen Sie den Ordner mobil oder über seinen normalen Dateipfad und prüfen Sie die ursprüngliche Pfadnavigation und die Inhalte.

Ein zweites POST für dasselbe Konto und denselben Ordner meldet HTTP 409 mit „Already in favourites.“ Ein unbekanntes oder verborgenes Ziel meldet „Folder not found.“ Eine übergeordnete vollständige Sperre ergibt „folder_locked“; an einen anderen Workspace gebundene API-Zugangsdaten erhalten „This API key is pinned to a different workspace.“

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Organisationsfunktionen mit der verfügbaren Alternative Add to group für Ordner ohne grafische Favoritenfunktion." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Für die tägliche Navigation stellt eine persönliche Gruppe die Ordnerverknüpfung in aktuellen grafischen Clients bereit. <a href="/screenshots/organize-create-group-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Server speichert einen persönlichen Favoriteneintrag für den Ordner. Der Originalordner behält Speicherort, Inhalt und Berechtigungen. Wer die GET-Prüfung auf Mitgliedschaft und Dateizugriff besteht, kann den Eintrag lesen; mobil lässt sich die gelieferte Zeile anzeigen, in der aktuellen Browser-Seitenleiste nicht.

Entfernen ist umkehrbar und betrifft nur den Verweis: DELETE /api/favourites mit demselben workspace_id und folder_id; bei Bedarf stellt erneutes POST ihn wieder her.

## Fehlerbehebung

**Unter Dateien fehlt ein Ordnerstern.** Das ist das aktuelle erwartete Clientverhalten. Nutzen Sie **Gruppe hinzufügen** oder die REST-Anfrage oben.

**POST wird vor Erreichen des Ordners abgelehnt.** Prüfen Sie `full`-Umfang und API-Zugriff des Bearer-Schlüssels. REST-Operationen außer GET erfordern standardmäßig vollen Umfang, sofern keine engere Routenausnahme gilt; Favoriten-POST hat keine.

**GET meldet „Not a member“ oder verweigert Dateizugriff.** Prüfen Sie Workspace-ID, Schlüsselbindung, aktive Mitgliedschaft ohne Ordnerbeschränkung und Dateiseiten-Berechtigung der Rolle. Diese GET-Regeln machen einen erfolgreichen POST-Verweis nicht rückwirkend ungültig.

**Die Anfrage meldet ein Duplikat.** Wiederholen Sie sie nicht. Lesen Sie den vorhandenen Favoriteneintrag: Der Server erlaubt nur einen Verweis je Mitglied und Ordner.

## Verwandte Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Dateien suchen](/files/search-files)

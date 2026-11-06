---
{
  "articleId": "hc-remove-from-group",
  "locale": "de",
  "revision": 1,
  "title": "Eine Datei aus einer Gruppe entfernen",
  "summary": "Entfernen Sie in Dosya Desktop eine angeheftete Datei aus Ihrer persönlichen Gruppe und prüfen Sie, dass nur die Verknüpfung verschwindet und die Datei im Ordner bleibt.",
  "category": "files",
  "articleSlug": "remove-from-group",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Am 2026-10-14 anhand des lokalen Quellcodes in apps/desktop/src/renderer/pages/GroupsPage.tsx, apps/desktop/src/renderer/lib/groups-api.ts, apps/mobile/app/groups.tsx, apps/web/src/components/files-sidebar.tsx, apps/api/src/pages/api/groups/[id]/files/[fileId].ts und dessen Unit-Test geprüft. Keine Produktiv-Gruppendaten geändert.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "aus Gruppe entfernen",
    "Favoriten und Gruppen",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "91e2d2e8e87780892f506a709917f4fe3c600ef1bc5b90b2e0c9bda4f980fb8a"
}
---
Eine Gruppe speichert persönliche Verknüpfungen zu vorhandenen Objekten. Das Entfernen einer Dateiverknüpfung ändert weder Datei, Ordner, Versionen, Kommentare, Freigaben noch Speicherbelegung.

Die geprüfte Funktion **Aus der Gruppe entfernen** finden Sie in Dosya Desktop unter **Gruppen**. Browser- und Mobil-Gruppenansichten zeigen derzeit keine Schaltfläche zum Entfernen eines Eintrags.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" alt="Gruppenkarte in Dosya Desktop mit angehefteter Dateizeile, X für Remove from group und erhaltener Datei am normalen Speicherort." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Entfernen Sie die Verknüpfung aus der Gruppenkarte und prüfen Sie unter Dateien, dass das Originalobjekt bleibt. <a class="workflow-map-full" href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Öffnen Sie Dosya Desktop und wählen Sie den Workspace Ihrer persönlichen Gruppe.
- Wählen Sie **Gruppen**, suchen Sie die Gruppenkarte und notieren Sie ihre Eintragszahl.
- Notieren Sie den ursprünglichen Ordner und die Größe der angehefteten Datei. Eine Gruppe kann gleichnamige Objekte aus verschiedenen Ordnern enthalten.
- Nur der Ersteller darf Gruppenverknüpfungen ändern. Fremde Gruppen melden absichtlich „Group not found“, auch für Workspace-Administratoren.

## Schritte

1. Klappen Sie die gewünschte Gruppenkarte bei Bedarf auf und suchen Sie die Dateizeile anhand von Namen und angezeigter Größe.
2. Wählen Sie das X der Zeile mit dem Tooltip **Aus der Gruppe entfernen**.
3. Die Desktop-App entfernt die Verknüpfung sofort, ohne Bestätigungsdialog.
4. Warten Sie auf die aktualisierte Gruppenabfrage. Die Zeile muss verschwinden und die Eintragszahl der Karte um eins sinken.
5. Öffnen Sie **Dateien**, den notierten Ordner und die Originaldatei.

Der Server meldet auch Erfolg, wenn die Dateiverknüpfung schon fehlt; Wiederholen ist sicher. Eine Entfernungsaktivität entsteht nur bei tatsächlich vorhandener Verknüpfung. Unbekannte oder fremde Gruppen melden „Group not found“; Netzwerk- oder API-Ablehnungen erscheinen als Desktop-Fehlermeldung.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Persönliche Gruppeninhalte: eine Dateiverknüpfung entfernen, ohne Gruppe oder Originaldatei zu löschen." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Das X eines Gruppeneintrags entfernt nur diese Zuordnung. Die separate Funktion **Gruppe löschen** entfernt alle Verknüpfungen, lässt Originaldaten aber ebenso intakt. <a href="/screenshots/organize-create-group-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Datei verschwindet aus dieser einen persönlichen Gruppe und lässt sich weiterhin im Originalordner öffnen. Andere Gruppen können weiter darauf verweisen; die Organisationsansichten anderer Mitglieder ändern sich nicht.

Es gibt kein automatisches Rückgängigmachen, aber das Entfernen ist umkehrbar: Öffnen Sie das Dateimenü, wählen Sie **Add to group** und erneut die ursprüngliche Gruppe.

## Fehlerbehebung

**Neben dem Eintrag fehlt das X.** Nutzen Sie **Gruppen** in Dosya Desktop. Die Browser-Seitenleiste klappt Gruppen auf, ihre Eintragszeilen öffnen aber nur das Ziel.

**Falsche Datei entfernt.** Nichts wurde gelöscht. Suchen Sie das Original unter **Dateien** und fügen Sie es wieder zur Gruppe hinzu.

**Nach einem Fehler bleibt die Zeile.** Ohne empfangenen Erfolg wird die Liste nicht aktualisiert. Prüfen Sie, dass das angemeldete Konto die Gruppe erstellt hat, stellen Sie die Verbindung her und versuchen Sie es erneut.

## Verwandte Anleitungen

- [Dateien organisieren](/files/organize-files)
- [Dateien suchen](/files/search-files)

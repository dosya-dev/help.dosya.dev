---
{
  "articleId": "hc-trash-verify-storage-release",
  "locale": "de",
  "revision": 1,
  "title": "Speicher nach endgültigem Löschen prüfen",
  "summary": "Prüfen Sie belegten Papierkorbspeicher, entfernen Sie ein bekanntes Element endgültig und prüfen Sie freigegebene Bytes nach Invalidierung des 60-Sekunden-Kontingentcaches.",
  "category": "files",
  "articleSlug": "trash-verify-storage-release",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/pages/api/folders/[id]/index.ts und apps/api/src/lib/files/purge.ts geprüft. Produktionsverhalten nicht abgefragt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-review-deleted-items",
    "hc-restore-deleted"
  ],
  "keywords": [
    "Speicherfreigabe nach Papierkorbleerung",
    "Aufbewahrung und Bereinigung gelöschter Elemente",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "9902e4d11586814e0eae042456f9c9bc58e83534eec3de3c25b428293cdbcbc1"
}
---
Das Verschieben in die Ansicht Gelöscht senkt `storage_used_bytes` nicht. Erst eine abgeschlossene endgültige Entfernung löscht die aufbewahrten Dateibytes und entlastet den Workspace-Zähler.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" alt="Helle und dunkle Übersicht: Speicherwert notieren, bekanntes Element endgültig löschen, Abschluss abwarten und freigegebenes Kontingent prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Speicherprüfung beginnt vor der Löschung ohne Rückweg und berücksichtigt Kontingentwerte im Cache. <a class="workflow-map-full" href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-verify-storage-release-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Notieren Sie den Workspace-Speicherwert und die genaue Bytegröße einer entbehrlichen gelöschten Datei. Die Ordnergröße kann sich aus den Größen vieler Unterelemente zusammensetzen. Eine einzelne Datei macht die Prüfung daher deutlicher.
2. Prüfen Sie, ob das Element bereits unter **Gelöscht** steht. Der Hinweis lautet: **Elemente im Papierkorb belegen weiterhin Speicher. Löschen Sie sie endgültig, um Speicher freizugeben.**
3. Wählen Sie **Endgültig löschen**, lesen Sie die Warnung vor der unumkehrbaren Löschung und bestätigen Sie. Testen Sie nicht mit der einzigen Kopie benötigter Inhalte.
4. Warten Sie auf die Meldung zu Erfolg oder Teilergebnis. Bei einem großen Ordner kann bereits bestätigter Fortschritt gemeldet werden, obwohl die Leerung noch nicht abgeschlossen ist. Alle Durchgänge müssen abgeschlossen sein, bevor alle Bytes entfernt sind.
5. Laden Sie nach abgeschlossener Entfernung die Speicheranzeige neu. Der Server macht das Workspace-Kontingent im Cache ungültig. Sonst gelten dort gespeicherte Werte 60 Sekunden.
6. Berücksichtigen Sie weitere Uploads, Wiederherstellungen, Versionsänderungen und gleichzeitige Entfernungen während des Tests. Verwenden Sie die genaue Byteanzahl des Elements, wenn sich der gerundete Anzeigewert nicht sichtbar ändert.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Seite Deleted mit Hinweis: Papierkorbinhalte zählen zum Speicher und müssen für eine Freigabe endgültig gelöscht werden." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Produkthinweis nennt die Kontingentregel, die hier geprüft wird. <a href="/screenshots/deleted-items-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Versionsspeicher zählt mit.** Das endgültige Entfernen einer Datei löscht ihre Zeile und alle gespeicherten Versionsobjekte. Die freigegebene Menge kann deshalb größer sein als die in der Liste angegebene Größe der aktuellen Version. Eine gescheiterte oder abgebrochene Ordnerleerung kann schon Bytes freigegeben haben, während der Rest im Papierkorb bleibt.

## Erwartetes Ergebnis

Nach abgeschlossener endgültiger Löschung und neu geladener Anzeige zählen die entfernte Datei und ihre Versionen nicht mehr zum belegten Speicher. Wiederherstellbares Löschen allein senkt ihn nicht. Bei Teilergebnissen von Ordnern wird nur der Speicher tatsächlich entfernter Inhalte freigegeben.

## Weitere Anleitungen

- [Verbliebene Inhalte unter Gelöscht prüfen](/files/review-deleted-items)
- [Inhalt wiederherstellen statt seinen Speicher freigeben](/files/restore-deleted)

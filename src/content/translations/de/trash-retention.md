---
{
  "articleId": "hc-trash-retention",
  "locale": "de",
  "revision": 1,
  "title": "Automatische Papierkorbaufbewahrung verstehen",
  "summary": "Lesen Sie, wann Cloud-Papierkorbdaten bei Free und bezahltem Tarif täglich endgültig gelöscht werden dürfen, wie Tarifwechsel Fristen und Speicher ändern und wann Wiederherstellung endet.",
  "category": "files",
  "articleSlug": "trash-retention",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quellcode am 2026-10-14 anhand von apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/purge-trash.unit.test.ts, apps/api/src/lib/plans.ts, apps/api/src/lib/files/purge.ts, apps/cron/src/index.ts, apps/cron/wrangler.jsonc, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/index.ts und apps/api/src/pages/api/folders/[id]/index.ts geprüft. Geprüft wurden 7/30 Tage nach wirksamem Inhabertarif, tägliche begrenzte Bereinigung, Prüfung auf gleichzeitige Wiederherstellung, Leerordnerentfernung von unten nach oben, Kontingentverhalten, manuelle Löschung ohne Rückweg und Wiederherstellungsgrenzen. Nur lokale Quellen und Tests. Produktions-Cronausführung nicht beobachtet.",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "Papierkorbaufbewahrung",
    "Papierkorb und Wiederherstellung",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "16a481ec0ee6894eda964c30d30bc98b50d622af3e8cdc8bac3526d10b8c726e"
}
---
dosya entfernt alte Papierkorbinhalte automatisch nach dem wirksamen Tarif des Workspace-Inhabers: nach sieben Tagen bei Free, nach 30 Tagen bei bezahlten Tarifen. Das Alter zählt ab `deleted_at` des Elements. Endgültiges Entfernen beendet die Wiederherstellbarkeit. Es ist keine Archivstufe.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-retention-workflow-map-2026-10-14.webp" alt="Papierkorb-Zeitachse: Entfernung bei Free nach sieben Tagen, bei bezahltem Tarif nach 30 Tagen zulässig. Tägliche Bereinigung beendet die Wiederherstellbarkeit." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Schätzen Sie anhand des wirksamen Inhabertarifs und der Löschzeit, ab wann die Entfernung zulässig ist. Stellen Sie das Element rechtzeitig wieder her, bevor die tägliche Bereinigung das Element endgültig entfernen kann. <a class="workflow-map-full" href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-retention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-retention-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Dateien → Gelöscht** im richtigen Workspace. Für den Seitenleisteneintrag benötigen Sie **Eigene Dateien löschen** oder **Beliebige Datei löschen**.
2. Suchen Sie in der Listenansicht das Datum unter **Gelöscht**. Aktivieren Sie unter **Spalten** die Option **Exakte Datumsangaben**, falls relative Angaben zu ungenau sind.
3. Prüfen Sie den wirksamen Tarif des Workspace-Inhabers samt Abonnementstatus und Übergangsfrist. Bei einem aktuell wirksamen bezahlten Speicheranspruch gelten 30 Tage, bei Einstufung als Free sieben Tage.
4. Zählen Sie ab der gespeicherten Löschzeit. Der Server wählt Zeilen, die älter als die Frist sind. Die Entfernung ist erst nach den vollen sieben oder 30 Tagen zulässig, nicht schon zu Beginn dieses Kalendertags.
5. Stellen Sie noch benötigte Inhalte vorher wieder her. Wählen Sie **Wiederherstellen** für eine Datei oder einen gelöschten Stammordner. Die Speichernutzung bleibt gleich, weil Papierkorbinhalte weiter zählen.
6. Benötigen Sie sofort Speicher und ist der Inhalt entbehrlich, wählen Sie **Endgültig löschen**. Lesen Sie die Bestätigung und fahren Sie nur mit einer unabhängigen Kopie fort. Manuelles Entfernen kann Wiederherstellung schon vor der automatischen Frist beenden.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="dosya-Ansicht Deleted zum Prüfen der Löschzeit vor der tarifabhängigen Frist für endgültige Entfernung." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Für die Aufbewahrungsfrist zählt die Löschzeit. Änderungs-, Upload- und letzte Aufrufzeit bestimmen den Termin für die endgültige Entfernung nicht. <a href="/screenshots/deleted-items-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Produktionsplanung ruft die Papierkorbbereinigung täglich auf. Zulässige Entfernung bedeutet keinen genauen Löschzeitpunkt. Der Auftrag verarbeitet begrenzte Mengen, wiederholt erfolglose Schritte später und kann Rückstände hinterlassen. Betrachten Sie die tarifabhängige Frist als späteste sichere Wiederherstellungsfrist, nicht als Zusage einer weiteren Übergangsfrist.

Der Tarif wird während der Bereinigung bestimmt. Nach einer Kündigung gilt der Tarif innerhalb der anerkannten Übergangsfrist weiter als bezahlt. Sobald für den Inhaber wirksam Free gilt, können schon über sieben Tage alte Papierkorbinhalte beim nächsten Lauf entfernt werden, auch wenn sie während eines bezahlten Abonnements gelöscht wurden. Ein Upgrade kann die 30-Tage-Frist auf noch nicht entfernte Zeilen anwenden. Bereits entfernte Objekte kehren nicht zurück.

Dateien werden direkt vor endgültiger Entfernung erneut geprüft. Wird die Datei zuerst wiederhergestellt und ist die Zeile nicht mehr als gelöscht markiert, überspringt die Bereinigung sie. Der gemeinsame Entfernungsvorgang löscht Dateidaten, aufbewahrte Versionen und zugehörige Metadaten, senkt den Workspace-Speicher und kann keine beim wiederherstellbaren Löschen widerrufenen Freigabelinks neu erstellen.

Ordner werden erst nach ihrem Inhalt entfernt. Die automatische Bereinigung entfernt zuerst fällige leere unterste Ordner. Ein gelöschter Baum mit vielen Ebenen kann daher über mehrere tägliche Läufe verschwinden. Ein zugewiesener Stammordner bleibt bewusst erhalten, damit sich der Zugriffsbereich des Mitglieds nicht stillschweigend ändert. Auf den Ordner beschränkte API-Schlüssel werden bei seiner endgültigen Entfernung mit entfernt.

Der Hinweis unter Gelöscht erklärt, dass Papierkorbelemente weiter Speicher belegen. Ist der Workspace voll, bleibt das Kontingent beim Warten auf die Aufbewahrungsfrist bis zur erfolgreichen Bereinigung belegt. Mit endgültigem Löschen können Sie es selbst früher freigeben.

## Erwartetes Ergebnis

Bei Inhabern mit Free dürfen Papierkorbinhalte nach sieben Tagen, bei Inhabern mit bezahltem Tarif nach 30 Tagen entfernt werden. Ein täglicher Auftrag verarbeitet fällige Inhalte begrenzt und endgültig. Davor können berechtigte Mitglieder ohne zweite Kontingentbelastung wiederherstellen.

## Weitere Anleitungen

- [Gelöschte Elemente wiederherstellen](/files/restore-deleted)
- [Dateien endgültig löschen](/files/permanently-delete-files)

---
{
  "articleId": "hc-version-restore-test",
  "locale": "de",
  "revision": 1,
  "title": "Ältere Version wiederherstellen und Ergebnis prüfen",
  "summary": "Stellen Sie ältere Daten als neue Version wieder her. Prüfen Sie Berechtigungen, Sperren und aktuelle Inhalte. Sichern Sie benötigte Arbeit unter Beachtung der Aufbewahrungsgrenzen.",
  "category": "files",
  "articleSlug": "version-restore-test",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts und apps/api/src/pages/api/files/[id]/versions/restore.ts geprüft. Produktivverhalten nicht abgefragt. Diese Fassung wartet auf Veröffentlichung. Begrenzte Quellprüfung am 2026-10-23: Wiederherstellung durch Anhängen neuer Versionen in apps/api/src/pages/api/files/[id]/versions/restore.ts und fortlaufende Bereinigung nach Alter und Anzahl in apps/api/src/pages/api/internal/files/trim-versions.ts bestätigt. Aussagen zur Wiederherstellbarkeit auf tatsächlich aufbewahrte Versionen begrenzt. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Aktion im Produktivbetrieb.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "Versionswiederherstellung prüfen",
    "Aktionen im Versionsverlauf",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "285e9e48b1edcfc594b203ea0cd86019fa808fa6348cfaa45e41323398126ef9"
}
---
Bei der Wiederherstellung wird der Verlauf weder zurückgesetzt noch gelöscht. dosya prüft, ob das ältere Objekt noch existiert, erstellt eine neue Version mit Verweis auf diese Daten und kennzeichnet sie als aktuelle Version.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" alt="Übersicht in heller und dunkler Darstellung: ältere Zeile ansehen, Restore wählen, Meldung abwarten und neue Latest-Version prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Übersicht zeigt die Wiederherstellung durch Anhängen einer neuen Version, ohne den Verlauf zurückzusetzen. <a class="workflow-map-full" href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-restore-test-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-restore-test-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Versionen** und sehen Sie sich die mögliche Zielfassung an. Halten Sie Nummer, Größe, Zeit und Inhalt fest, bevor Sie sie zur aktuellen Version machen.
2. Sichern Sie benötigte Arbeit aus der derzeit aktuellen Version vor der Wiederherstellung. Eine erfolgreiche Wiederherstellung ändert den aktuellen Inhalt. Frühere Daten bleiben nur wiederherstellbar, solange sie innerhalb der tarifabhängigen Altersgrenze und der Versionsobergrenze des Workspaces aufbewahrt werden.
3. Prüfen Sie die Voraussetzungen: Sie brauchen `upload_files`. Die Datei darf keinen eigenen Sperrmodus haben, nicht vor Ihnen verborgen sein, nicht außerhalb Ihres Ordnerzugriffs liegen und keiner gesperrten WordPress-Sicherung angehören.
4. Wählen Sie **Wiederherstellen** in der älteren Zeile. Während der Anfrage ist die Schaltfläche deaktiviert. Bei Erfolg erscheint **Wiederhergestellt — Auf vN zurückgesetzt.**
5. Warten Sie, bis die Versionsliste neu geladen ist. Die wiederhergestellten Daten stehen in einer neu nummerierten obersten Zeile mit **Neueste**. Prüfen Sie, ob weiterhin benötigte ältere Zeilen noch verfügbar sind. Aufbewahrungs- und Versionsobergrenzen gelten weiter.
6. Öffnen oder laden Sie die Vorschau neu und testen Sie die Datei. Vergleichen Sie Größe und Inhalt mit der Quellfassung. Behalten Sie das Ergebnis oder stellen Sie bei fehlgeschlagener Prüfung die spätere Fassung wieder her.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Versionsbereich mit Restore bei v2 und v1 unter der Zeile v3 Latest." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Restore in einer älteren Zeile erstellt eine neue Version an oberster Stelle. Die alte Zeile wird nicht direkt als Latest gekennzeichnet. <a href="/screenshots/file-versions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Genaue Fehlermeldungen.** Die API kann `Cannot restore versions on a locked file`, `You don't have permission to modify files`, `Version not found` oder `Version data no longer exists in storage` zurückgeben. Eine Wiederherstellung ändert außerdem aktuelle Größe und Änderungsmetadaten und erzeugt einen Aktivitätseintrag sowie eine Benachrichtigung zur Versionswiederherstellung.

## Erwartetes Ergebnis

Die neue Version mit der höchsten Nummer ist aktuell und liefert die gewählten älteren Daten. Wiederherstellen erstellt eine neue Zeile, statt den Verlauf zurückzusetzen. Eine frühere Version ist nur erneut wiederherstellbar, solange sie noch aufbewahrt wird.

## Weitere Anleitungen

- [Versionsbereich verstehen](/files/version-history)
- [Dateidetails nach Wiederherstellung prüfen](/files/file-details)
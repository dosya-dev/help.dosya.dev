---
{
  "articleId": "hc-desktop-first-sync",
  "locale": "de",
  "revision": 1,
  "title": "Den ersten Abgleichplan prüfen",
  "summary": "Wählen Sie vor der ersten Desktop-Synchronisierung Ordner, Richtung, Konflikt- und Ausschlussregeln. Prüfen Sie dann den sofortigen Abgleich ohne stilles Überschreiben.",
  "category": "desktop",
  "articleSlug": "desktop-first-sync",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Assistent und erster Abgleich in `apps/desktop/src/renderer/pages/SyncPage.tsx`, `main/sync/index.ts`, `first-sync.test.ts`, `planner.ts` und `deletion-guard.ts` am 2026-10-14 geprüft. Produktion nicht getestet.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "Erste Desktop-Synchronisierung",
    "Erweiterte Desktop-Synchronisierung",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "cad48088c3b78f5f242ab7bc2114496e6008e96e33b24e2c4f72af26b0ea4c99"
}
---
Im Desktop-Assistenten prüfen Sie vor dem ersten Lauf Ordner, Richtung, Konfliktbehandlung und Ausschlüsse. Er zeigt **keine** Vorschau der Vorgänge pro Datei. **Synchronisierung starten** erstellt ein aktiviertes Paar und startet den Abgleich sofort.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-first-sync-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" alt="Erster Abgleich: lokale und Cloud-Ordner wählen, Synchronisierungsmodus und Ausschlüsse prüfen, dann Abgleich starten." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Die Assistentenauswahl ist der erste Abgleichplan. Der Vorgang beginnt sofort bei Auswahl von Start syncing. <a class="workflow-map-full" href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-first-sync-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Vor dem Start

- Bewahren Sie wichtige Dateien unabhängig auf und testen Sie zuerst kleine Ordner.
- Vergleichen Sie lokale und Cloud-Inhalte. Gleiche Namen mit anderen Daten können Konflikte erzeugen. Gleicher Name und gleiche Größe können beim ersten Zustandsaufbau als dasselbe Element übernommen werden.
- Das angemeldete Workspace-Mitglied muss auf das Cloud-Ziel zugreifen und die vom Modus benötigten Uploads, Downloads oder Löschungen ausführen dürfen.
- Entscheiden Sie über Löschungen: **Beidseitig** überträgt sie beidseitig, **In die Cloud laden** lokale Löschungen in die Cloud, **Aus der Cloud laden** Cloud-Löschungen auf das Gerät. **Schützen & hochladen** behält Cloud-Kopien, **Auf Gerät speichern** lokale Kopien.

## Schritte

1. Öffnen Sie **Synchronisierung → Synchronisierungsordner hinzufügen**. Wählen Sie unter **Ordner** einen **Cloud-Ordner** oder **Gesamter Workspace**. Setzen Sie **Lokaler Ordner** mit **Auswählen**. Desktop, Dokumente, Bilder und Downloads können als Schnellauswahl erscheinen, wenn das Betriebssystem sie liefert.
2. Wählen Sie **Fortfahren** und einen von fünf Modi. Vorausgewählt ist **Schützen & hochladen**. Dieser lädt lokale Änderungen hoch und löscht nie eine Cloud-Kopie wegen einer verschwundenen lokalen Quelldatei.
3. Wählen Sie bei **Beidseitig** unter **Konfliktlösung** zwischen **Beide Kopien behalten** und **Neueste Version behalten**. Beide Kopien behalten ist Standard und bewahrt konkurrierenden Inhalt separat. Die Auswahl der letzten Änderung kann die Version der Gegenseite ersetzen.
4. Öffnen Sie **Erweitert**. Prüfen Sie Ausschlussmuster. Virtuelle Dateisysteme `/proc`, `/sys`, `/dev` und `/run` bleiben immer ausgeschlossen, auch bei geänderter sichtbarer Liste.
5. Lesen Sie die Größenschätzung. Ab **50.000 Dateien** oder abgebrochener Zählung warnt der Assistent **Dieser Ordner enthält etwa … Dateien.** oder **Dieser Ordner enthält mehr als … Dateien.** Er warnt zudem vor vielen Stunden Laufzeit sowie hohem Speicher- und Bandbreitenbedarf. Wählen Sie **Trotzdem synchronisieren**, um die letzte Schaltfläche freizuschalten.
6. Prüfen Sie beide Ziele und den Modus erneut. Wählen Sie **Synchronisierung starten** einmal. Erfolg meldet **Synchronisierungsordner hinzugefügt**. Ein Erstellungsfehler zeigt seine Meldung oder ersatzweise **Synchronisierungspaar nicht hinzugefügt.**
7. Beobachten Sie Übersicht und Aktivität. Der erste beidseitige Abgleich kann vor dem eigentlichen Übertragungsfortschritt **Verbindung zum Server…**, **Abgleich mit dem Server…**, **Lokale Dateien werden geprüft…** und **Änderungen werden geprüft…** zeigen. Werten Sie die Zeit für den Abgleich nicht als Stillstand, solange unter Aktivität Fortschritt gemeldet wird.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Desktop-Ansicht Sync Activity mit Vorgangsmeldungen zum ersten Ordnerabgleich." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Activity erfasst den ersten Abgleich und Übertragungsphasen. Prüfen Sie das Ziel, sobald das Paar untätig wird. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

Beim ersten Abgleich ohne Vorzustand lädt ein downloadfähiger Modus reine Cloud-Inhalte herunter und ein uploadfähiger Modus rein lokale Inhalte hoch. Tests sichern ab, dass einseitig vorhandene Inhalte nicht still gelöscht werden. Unterschiedliche Inhalte am selben Pfad werden als Konflikt behandelt statt automatisch überschrieben.

## Erwartetes Ergebnis

Die neue Zeile zeigt den gewählten Cloud-Ordner, lokalen Pfad und **Modus**. Zulässige Dateien erreichen die vom Modus erlaubten Ziele. Ausschlüsse und Konflikte bleiben prüfbar. Anfangs beträgt das Abfrageintervall 30 Sekunden. Der erste Abgleich startet aber bei der Erstellung, ohne dieses Intervall abzuwarten.

Bei löschfähigen Upload-Modi pausiert der Löschschutz das Paar bei verdächtigem lokalem Verschwinden, wenn mehr als 5 Dateien und mehr als die Hälfte eines Paars mit über 10 erfassten Dateien entfernt würden. Wählen Sie **Cloud-Kopien behalten** für unveränderte Serverdaten oder erlauben Sie die angezeigte Cloud-Löschung in den Cloud-Papierkorb. Bei einer cloudbedingten lokalen Löschung versucht Dosya zuerst, den Betriebssystem-Papierkorb zu verwenden. Ist er nicht verfügbar, können Dateien endgültig gelöscht werden.

## Fehlerbehebung

**Synchronisierung starten ist deaktiviert.** Wählen Sie beide Ordner und einen Modus. Schließen Sie vorherige Assistentenschritte ab und bestätigen Sie bei Großordnerwarnung **Trotzdem synchronisieren**.

**Die Zeile bleibt beim Abgleich.** Prüfen Sie die aktuelle Zahl unter Aktivität. Inaktivität muss 30 Sekunden überschreiten. Das Modul prüft dies beim nächsten 30-Sekunden-Wiederherstellungstakt. Der erste Eintrag **Still working:** erscheint daher meist 30–60 Sekunden nach dem letzten Fortschritt. Halten Sie die App wach und verbunden. Bei großen Ordnerbäumen kann dies durchaus Stunden dauern.

**Eine Kollision erscheint.** Vergleichen Sie beide Kopien vor dem Auflösen. Beide Kopien behalten bewahrt Inhalte zur manuellen Prüfung. Das Verhalten nach letzter Änderung wählt eventuell nicht Ihre beabsichtigte Version.

**Das Ziel ist falsch.** Pausieren Sie die Zeile sofort. **Entfernen** stoppt die Zuordnung ohne Löschen bestehender lokaler oder Cloud-Dateien. Neuanlegen startet aber einen neuen Abgleich und macht fertige Übertragungen nicht rückgängig.

## Verwandte Anleitungen

- [Synchronisierung prüfen](/desktop/sync-issues)
- [Modus wählen](/desktop/sync-modes)


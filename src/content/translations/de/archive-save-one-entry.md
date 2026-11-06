---
{
  "articleId": "hc-archive-save-one-entry",
  "locale": "de",
  "revision": 1,
  "title": "Einen einzelnen Archiveintrag in dosya speichern",
  "summary": "Speichern Sie einen geeigneten Archiveintrag als eigenständige dosya-Datei. Prüfen Sie Ziel, Kontingent, die Grenze von 4 GiB, Berechtigungen und mögliche Teilergebnisse.",
  "category": "files",
  "articleSlug": "archive-save-one-entry",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/save.ts, apps/api/src/lib/container/refusals.ts, apps/web/src/components/folder-picker-dialog.tsx und apps/api/src/lib/ingest/register.ts geprüft. Speichern im Produktivbetrieb wurde nicht erneut getestet.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "Einzelnen Archiveintrag speichern",
    "Archivprüfung und Entpackdetails",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "290bd67fc61144cc4853e4366ea831c1f5b1f3da98a55992c6b50c11aa42e129"
}
---
**In dosya speichern** kopiert einen Archiveintrag in eine neue eigenständige Cloud-Datei. Der Quellcontainer bleibt intakt. Das neue Objekt belegt Speicherkontingent.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" alt="Archiv speichern: geeigneten Eintrag wählen, Ziel wählen, Save here bestätigen und eigenständige Datei samt etwaigem Namenszusatz prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Archiv speichern: geeigneten Eintrag wählen, Ziel wählen, Save here bestätigen und eigenständige Datei samt etwaigem Namenszusatz prüfen. <a class="workflow-map-full" href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

### Bevor Sie beginnen

- Sie müssen das Quellarchiv ansehen dürfen und im Zielordner zum Hochladen berechtigt sein.
- Der Eintrag muss eine Datei sein, kein Ordner. Verschlüsselte ZIP-Einträge und andere Komprimierungsverfahren als Store oder Deflate werden abgelehnt.
- Ein gespeicherter Eintrag darf 4 GiB nicht überschreiten. Der Workspace braucht genug freies Kontingent. Dateiname und Dateigröße müssen seinen Regeln entsprechen.

## Schritte

1. Öffnen Sie das Archiv unter **Dateien**. Wählen Sie unter **Archivinhalte** die genaue geeignete Zeile.
2. Prüfen Sie den bereinigten Namen, die vollständige Ordnerposition und die unkomprimierte Größe. Nutzen Sie zuerst eine verfügbare Vorschau.
3. Wählen Sie **In dosya speichern**. Öffnen Sie unter **In Ordner speichern** das gewünschte zugängliche Ziel.
4. Wählen Sie den Ordner und drücken Sie **Hier speichern**. Die Auswahl allein startet keine Kopie.
5. Warten Sie auf die Erstellungsantwort. Öffnen Sie dann das Ziel unter **Dateien**. Vergleichen Sie den zurückgegebenen Dateinamen, die Größe in Byte und die Vorschau mit dem Quelleintrag. Bei Namenskonflikten entstehen `name (2).ext`, dann `name (3).ext`. Es entsteht keine neue Version der vorhandenen Datei.


### Ablehnungen und Abhilfe

Bei **This entry is password-protected.** wird die Anfrage mit 409 abgelehnt. Nicht unterstützte Komprimierung liefert 415, ein fehlerhaftes Archiv eventuell 422. Ein Eintrag über 4 GiB ergibt 413. Am Ziel können außerdem fehlende Upload-Berechtigung, gesperrte oder ausgeblendete Pfade, Namensregeln, Dateigrößenlimits oder zu wenig Workspace-Kontingent die Anfrage blockieren.

Tritt vor der Registrierung ein Fehler auf, sollte keine neue Datei erscheinen. Die Registrierung behält den Zielordner bei, löst aktive Namenskonflikte aber durch eine Nummer vor der Endung, nach 50 Kollisionen durch eine kurze Datei-ID-Markierung. Ist die Antwort nach einem Verbindungsabbruch ungewiss, aktualisieren Sie das Ziel und suchen Sie vor dem Wiederholen nach dem gewünschten Namen. Eine bereits abgeschlossene Anfrage zu wiederholen, kann eine weitere eigenständige Datei erzeugen. Späteres Löschen einer gespeicherten Kopie ist eine separate Papierkorbaktion.

Anders als **Alles in dosya speichern** hat eine Einzelaktion keine Ordnergrenze von 500 Dateien: Sie verarbeitet einen numerischen Index. Für den gewöhnlichen Zugriff auf die gespeicherte Kopie wird das Archiv nicht mehr benötigt.

## Erwartetes Ergebnis

Das gewählte Ziel enthält eine eigenständige Datei mit Inhalt und Größe des Eintrags. Ihr Name kann einen Zusatz wegen eines Namenskonflikts tragen. Die ursprüngliche ZIP-, ISO- oder IMG-Datei bleibt bestehen. Sie wird weder gekürzt noch umbenannt oder als entpackt markiert.

## Weitere Anleitungen

- [Dateien aus einem Archiv speichern](/files/archive-save-entry)
- [Archiv vor dem Entpacken prüfen](/files/archive-preview)


---
{
  "articleId": "hc-archive-preview",
  "locale": "de",
  "revision": 1,
  "title": "Ein Archiv vor dem Entpacken prüfen",
  "summary": "Prüfen Sie ZIP-, ISO- und IMG-Inhalte ohne vollständiges Entpacken. Beachten Sie Listengrenzen, Vorschauregeln und sichere Speicheraktionen in dosya.",
  "category": "files",
  "articleSlug": "archive-preview",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/api/src/pages/api/files/[id]/archive/index.ts, apps/api/src/lib/zip/central-directory.ts und apps/api/src/lib/container/iso/directory.ts geprüft. Das Produktivverhalten wurde nicht erneut getestet.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "Archivvorschau",
    "ZIP-Datei",
    "Archiv entpacken",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "c0a407fc96b1cbc6d98ad1fa070674c0967262ee0b8043f62227b9979c1c8d0e"
}
---
dosya prüft `.zip`-, `.iso`- und `.img`-Dateien im Browser und am Desktop, ohne vorher den ganzen Container zu entpacken. EPUB und CBZ nutzen eigene Ansichten. Eine `.img`-Datei muss ISO-9660-Inhalt enthalten. Rohe FAT- oder ext4-Abbilder unterstützt diese Ansicht nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-workflow-map-2026-10-14.webp" alt="Archivprüfung mit Eintragsbaum, Dateiauswahl, Vorschaufenster und Entscheidung zum sicheren Speichern." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie Namen, Größen und unterstützte Eintragstypen, bevor Sie etwas aus dem Archiv herunterladen oder speichern. <a class="workflow-map-full" href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

- Sie müssen das gespeicherte Archiv und alle übergeordneten Ordner ansehen dürfen. Vollständige Sperren oder ausgeblendete übergeordnete Ordner können das Öffnen verhindern.
- Das Anzeigen der Liste verändert keine Daten. Downloads und **In dosya speichern** haben eigene Berechtigungsprüfungen.
- Behandeln Sie unbekannte Eintragsnamen als nicht vertrauenswürdig. dosya neutralisiert unsichere Anzeigenamen und adressiert Einträge per Verzeichnisindex. Ob entpackte Dateien unbedenklich sind, prüft dosya aber nicht für Sie.

## Schritte

1. Öffnen Sie ZIP, ISO oder IMG unter **Dateien**. Warten Sie, während **Wird geöffnet…** erscheint und nur die Archivstruktur geladen wird.
2. Lesen Sie die Zusammenfassung über dem Baum: Gesamteintragszahl, gespeicherte Archivgröße und ob die Datei als Archiv oder Datenträgerabbild geöffnet wurde.
3. Öffnen Sie Ordner unter **Archivinhalte**. Sie sind zunächst eingeklappt, damit große Container nicht alle verschachtelten Zeilen zugleich darstellen.
4. Geben Sie bei einem langen Baum unter **Einträge filtern** einen Namensteil ein. Der Filter öffnet übergeordnete Ordner, damit passende untergeordnete Einträge erreichbar bleiben.
5. Wählen Sie eine geeignete Datei. Stored und Deflate, Verfahren 0 und 8, lassen sich öffnen. Ein Schloss markiert verschlüsselte Einträge. Der Tooltip meldet **Dieser Eintrag ist passwortgeschützt**. Andere Verfahren sind als nicht verfügbar markiert und nennen ihre Verfahrensnummer.
6. Prüfen Sie rechts die Vorschau für Bilder, PDFs, Video, Audio oder lesbaren Text. Bei anderen Formaten erscheint **Diese Datei herunterladen**, statt eine Vorschau vorzutäuschen.
7. Wählen Sie **Herunterladen** für eine lokale Kopie oder **In dosya speichern** für eine neue Cloud-Datei erst, wenn Pfad, Anzeigename und unkomprimierte Größe Ihren Erwartungen entsprechen.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Bildvorschau zum Vergleich von Name und Größe eines Archiveintrags mit dem Inhalt im Vorschaufenster." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Ein Bildeintrag soll seinen eigenen Inhalt zeigen. Seine Beschriftung nennt den bereinigten Namen und die unkomprimierte Größe. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Listengrenzen und Fehler

dosya listet höchstens 20.000 Einträge. Für ZIP-Zentralverzeichnis- und ISO-Verzeichnisdaten gilt jeweils ein Verarbeitungsbudget von 16 MiB, für alle dekodierten Eintragsnamen zusammen 2 MiB. ISO-Durchläufe enden nach 400 Verzeichnislesevorgängen. Überschreitet ein gültiger Container das Verzeichnisbudget, lehnt der Dienst die Anfrage mit 413 ab. Die Ansicht fordert zum Dateidownload auf. Unvollständige Ergebnisse melden **Die ersten X von Y Einträgen werden angezeigt.** Filter durchsuchen nur gelieferte Einträge.

**Keine gültige Datei: zip** oder die entsprechende Meldung für Datenträgerabbilder bedeutet eine Ablehnung durch den Parser. **Archiv ließ sich nicht öffnen.** kann auch an Zugriff, Speicher oder Netzwerk liegen. Prüfen Sie Dateiversion und Verbindung und versuchen Sie es einmal erneut. Bleibt 413 bestehen, laden Sie das Originalarchiv herunter und prüfen Sie es mit einem vertrauenswürdigen lokalen Werkzeug.

Archivindex- und Eintragsantworten können bis zu 3.600 Sekunden im privaten Cache bleiben. Anfragen enthalten die gewählte Version. Erzeugt ein anderer Upload eine neuere Version, schließen Sie die Ansicht und öffnen Sie die gewünschte Fassung. Gehen Sie nicht davon aus, dass der alte Baum die neuen Dateidaten beschreibt.

## Erwartetes Ergebnis

Links erscheint der zugängliche Teil der Archivhierarchie. Wenn Sie eine öffnbare Datei wählen, erscheint rechts derselbe indizierte Eintrag. Das bloße Prüfen erzeugt weder Ordner noch entpackte Dateien und ändert das Quellarchiv nicht.

## Weitere Anleitungen

- [Dateivorschau](/files/preview-files)
- [Dateien organisieren](/files/organize-files)

---
{
  "articleId": "hc-rclone-transfer-filters",
  "locale": "de",
  "revision": 1,
  "title": "Dateien in einer rclone-Übertragung filtern",
  "summary": "Schließen Sie Dateien per rclone-Regeln aus. Prüfen Sie gewählte Pfade, eine dosya-WebDAV-Kopie im Probelauf und Bytes, ohne versehentliche Synchronisierungslöschungen.",
  "category": "integrations",
  "articleSlug": "rclone-transfer-filters",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand lokaler Repository-Implementierung und Tests geprüft. Lokale Belege: src/pages/developer/rclone.astro; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/web/src/pages/integrations/webdav.tsx; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/versioned-write.ts. Offizielle Referenzen: https://rclone.org/filtering/; https://rclone.org/webdav/; https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_sync/; https://rclone.org/commands/rclone_check/; https://rclone.org/docs/; https://rclone.org/commands/rclone_obscure/. Externe Befehle aus dem Quellcode abgeleitet und, soweit angegeben, an temporären lokalen Testdaten geprüft. Keine Produktionszugangsdaten oder Remote-Schreibzugriffe genutzt. Bestehende Aufnahmen behalten ihren ursprünglichen Prüfumfang. Prüfanpassung: frühere Illustration durch quellenbasiertes Ablaufdiagramm zur aktuellen Anleitung ersetzt. Beide 1200x675-Designs auf Textbeschnitt sowie schmale Seiten und Vollansicht geprüft. Diagramme zeigen Befehlsphasen, keine erfundene App-Oberfläche.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "Dateien von rclone-Übertragungen ausschließen",
    "rclone-Regeldatei mit filter-from",
    "Einschluss- und Ausschlussregeln",
    "WebDAV-Upload"
  ],
  "sourceRevision": 5,
  "sourceHash": "fb0cff1d62ccf508cad476e232637e5ed5872e6b9f7afcbfc24a87d928e86b4e"
}
---
Nutzen Sie rclone-Filter, um Sicherungsdateien, temporäre Ordner oder unerwünschte Endungen auszunehmen. Listen Sie zuerst die gewählten Pfade auf. Prüfen Sie dann **copy** mit identischen Regeln im Probelauf. Ein Filter begrenzt den Clientbefehl, nicht den Zugriff mit gestohlenen dosya-Zugangsdaten.

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" alt="Prozessgrafik: mit transfer.rules gewählte Pfade auflisten, dieselbe gefilterte Kopie vorprüfen und ausführen, dann gewählte Zielbytes vergleichen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prozessgrafik: mit transfer.rules gewählte Pfade auflisten, dieselbe gefilterte Kopie vorprüfen und ausführen, dann gewählte Zielbytes vergleichen. <a class="process-diagram-full" href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Die Beispiele laden den **Inhalt** von `./sample-source` über den WebDAV-Remote `dosya-webdav` in den bestehenden Ordner `filter-checks`. Erstellen Sie einen harmlosen Quelldateibaum mit `report.pdf`, `draft.bak`, `tmp/cache.txt` und `photos/photo.jpg`. Wählen Sie ein Ziel ohne wichtige Dateien.

Erstellen Sie für einen neuen Remote einen API-Schlüssel unter **Profil → API-Schlüssel → API-Schlüssel erstellen**. Wählen Sie **Vollzugriff**, Ihren **Workspace** und unter **Einschränkungen und Gültigkeit → Protokolle → Nur ausgewählte** **WebDAV**. Sichern Sie bei Erstellung den vollständigen API-Schlüssel `dos_…`. Kopieren Sie unter **Integrationen → WebDAV** die ganze HTTPS-Mount-URL. Starten Sie rclone mit `rclone config`. Wählen Sie einen neuen Remote vom Typ `webdav`, Vendor `other`, die URL, die E-Mail des API-Schlüsselinhabers als User und den API-Schlüssel in der verdeckten Password-Abfrage. Halten Sie die Konfiguration geheim: rclones Passwortverschleierung ist umkehrbar.

Ein normaler Mount listet sechs Sammlungen. Schreiben Sie nach `All`, nicht in virtuelle Ansichten wie `Images`. Bei ordnergebundenen API-Schlüsseln sind die Kinder des gewählten Ordners bereits der Stamm. Ersetzen Sie unten `dosya-webdav:All/filter-checks` durch `dosya-webdav:filter-checks`. Erstellen Sie das Ziel zuerst unter **Dateien** oder mit `rclone mkdir`. API-Schlüssel und Workspace-Rolle müssen WebDAV und die Übertragung erlauben. Vollzugriff kann Ihre Rolle nicht erweitern.

## Schritte: Dateien ausschließen und Vorschau prüfen

1. **Beide Pfade bestätigen.** Das erste Kopierargument ist die Quelle, das zweite Ziel nimmt die Dateien auf. Vertauschen Sie sie für einen Download und wählen Sie ein leeres lokales Ziel. Diese Beispiele nutzen nie `sync`.
2. **Gewählte Quelldateien auflisten.** Wiederholtes `--exclude` schließt `.bak`-Dateien überall und den obersten Teilbaum `tmp` aus:

```sh
rclone lsf ./sample-source --recursive --files-only --exclude '*.bak' --exclude '/tmp/**'
```

Erwarten Sie `report.pdf` und `photos/photo.jpg` aus den Testdaten. Weder `draft.bak` noch `tmp/cache.txt` darf erscheinen. Ein führendes `/` bindet die Regel an **den Stamm des Quellarguments**. `/tmp/**` schließt `photos/tmp/cache.txt` nicht aus. `**` reicht über Ordnertrenner hinweg, `*` bleibt in einem Pfadsegment. Nutzen Sie auf jeder Plattform normale Schrägstriche in Mustern. Groß-/Kleinschreibung zählt, sofern Sie nicht bewusst `--ignore-case` ergänzen.

3. **Ohne Schreiben vorprüfen.** Behalten Sie genau diese Filter:

```sh
rclone copy ./sample-source dosya-webdav:All/filter-checks --exclude '*.bak' --exclude '/tmp/**' --dry-run -vv
```

Lesen Sie vorgesehene Pfade und Fehler. Ein Probelauf kann das Ziel kontaktieren und auflisten, lädt aber keine vorgesehenen Dateien hoch. Simulierte Übertragungszähler belegen keinen Byteempfang. Wird ein unerwarteter Name gewählt, ändern Sie die Regel. Wiederholen Sie Liste und Vorschau.

4. **Geprüfte Kopie ausführen.** Entfernen Sie nur `--dry-run`. Behalten Sie Pfade und Regeln:

```sh
rclone copy ./sample-source dosya-webdav:All/filter-checks --exclude '*.bak' --exclude '/tmp/**' --progress
```

Setzen Sie Muster in Anführungszeichen, damit die Shell Platzhalter an rclone weitergibt. Einfache Anführungszeichen funktionieren hier in POSIX-Shells und PowerShell, doppelte in Windows Command Prompt. Nutzen Sie `dosya-webdav:*.pdf` nicht als Filterersatz.

## Gewählte Typen einschließen oder gemischte Regeln ordnen

Nutzen Sie nur für PDFs die Include-Familie allein:

```sh
rclone lsf ./sample-source --recursive --files-only --include '*.pdf'
```

`--include` ergänzt implizit eine abschließende Alles-ausschließen-Regel. Brauchen Sie erlaubte Typen samt Ausnahmen, nutzen Sie **nur** die Filter-Familie, statt `--include`, `--exclude` und `--filter` zu mischen. Erstellen Sie `transfer.rules` außerhalb des Quelldateibaums mit diesem Inhalt:

```text
# Drop private and temporary material before allowing document types.
- /private/**
- *.bak
+ *.pdf
+ *.jpg
- **
```

Regeln gelten von oben nach unten. Der erste Treffer zählt. `+ *.pdf` allein lehnt nicht alles andere ab. Deshalb ist das ausdrückliche abschließende `- **` hier nötig. Ganze Zeilen mit `#` oder `;` als Kommentar werden unterstützt. Ein Kommentar am Zeilenende wird Teil des Musters. Behalten Sie für alle Befehle dieselbe Datei:

```sh
rclone lsf ./sample-source --recursive --files-only --filter-from ./transfer.rules
rclone copy ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --dry-run -vv --dump filters
rclone copy ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --progress
rclone check ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --one-way --download
```

Bei den Testdaten wählt diese Regeldatei `report.pdf` und `photos/photo.jpg`. `check --download` liest Bytes zum Vergleich und verbraucht Download-Kontingent. `--one-way` prüft die aus der Quelle gewählten Dateien, ohne zusätzliche Zieldateien zu verbieten. Rückgabecode null, erwartete Kandidatenliste und erfolgreicher Bytevergleich belegen das Ergebnis dieser gefilterten Kopie. Bei anderen Rückgabecodes ist eine Prüfung erforderlich.

## Erwartetes Ergebnis und Löschrisiken

Nur Dateien gemäß den geprüften Regeln werden kopiert. Ausgeschlossene lokale Dateien bleiben auf Ihrem Rechner. Normales **copy** löscht keine zusätzlichen Zielobjekte. Gleiche Zieldateinamen können dennoch ersetzt werden, wenn rclone eine Übertragung für nötig hält. dosya speichert eine neue Dateiversion und bewahrt Versionen nur begrenzt auf, statt unbegrenzte Wiederherstellung zu garantieren.

Ändern Sie den Befehl zu **sync**, können Zieldateien im gewählten Umfang gelöscht werden, um der Quelle zu entsprechen. Ausgeschlossene Zielpfade sind normalerweise vor Synchronisierungslöschung bewahrt. `--delete-excluded` hebt das auf und kann gerade die verborgenen Dateien löschen. `rclone purge` ignoriert Filter. Nutzen Sie keines als Abkürzung zum Aufräumen des Tests. Remote-Löschung verschiebt geeignete Dateien in den Papierkorb und widerruft ihre Freigabelinks. Lokale Ziellöschung hat keine Wiederherstellung über dosyas Papierkorb.

## Fehlerbehebung

**Nichts gewählt.** Prüfen Sie, ob der Schrägstrich relativ zum Stamm steht, ob die Groß-/Kleinschreibung stimmt und ob Sie versehentlich nur einen Ordner (`/photos/`) statt seiner Dateien (`/photos/**`) erfasst haben. `--dump filters -vv` zeigt wirksame Regeln. Ändern Sie bei der Musterdiagnose nicht die Übertragungsrichtung.

**Eine Ausnahme wird ignoriert.** Setzen Sie im Filterdokument den Ausschluss vor den breiteren Einschluss. Gemischte Filterfamilien behalten nicht die sichtbare Befehlszeilenreihenfolge. Stellen Sie den Befehl auf eine Datei mit `--filter-from` um.

**403, Locked oder Kontingentablehnung.** Filter umgehen weder Rollen-/API-Schlüsselgrenzen noch gesperrte Ziele, blockierte Endungen oder Speicherkontingent. WebDAV-Uploads brauchen Content-Length und einen bestehenden Elternordner. Beachten Sie bei 429 Retry-After und verringern Sie die Parallelität des Clients. Mehrere GET-Streams für Bytebereiche können bei Downloads neben `--transfers 1` auch `--multi-thread-streams 0` erfordern.

## Weitere Anleitungen

- [dosya-rclone-Remote einrichten](/integrations/rclone)
- [Löschwirkung von Kopieren und Synchronisieren verstehen](/integrations/rclone-copy-vs-sync)
- [Offizielle rclone-Filterregeln](https://rclone.org/filtering/)

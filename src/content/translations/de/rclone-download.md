---
{
  "articleId": "hc-rclone-download",
  "locale": "de",
  "revision": 1,
  "title": "Dateien mit rclone herunterladen",
  "summary": "Laden Sie Cloud-Dateien über einen nur lesenden rclone-WebDAV-Remote herunter. Prüfen Sie Pfade, bestehende lokale Dateien und die heruntergeladenen Inhalte.",
  "category": "integrations",
  "articleSlug": "rclone-download",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft: apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/get.conditional.unit.test.ts; apps/api/src/lib/webdav/methods/get.ancestor-lock.unit.test.ts; apps/api/src/lib/webdav/xml.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/plans.ts; apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; src/pages/developer/rclone.astro. Offizielle Referenzen geprüft: https://rclone.org/webdav/; https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_check/; https://rclone.org/local/; https://rclone.org/docs/; https://rclone.org/commands/rclone_obscure/. Fremdes Cyberduck-Bild entfernt. Echte Aufnahme rclone-download-complete vom 2026-10-11 und geprüfte Quellbytes aus dem Verlauf von hc-rclone-copy wiederverwendet. Ablaufgrafik beibehalten. Neuer Prüf- und Flag-Text dient nur der Dokumentation; sicher an lokalen Testdaten statt in Produktion erprobt. Lokales Repository geprüft, Befehle ohne Produktionszugangsdaten geprüft. Prüfanpassung: Belegung eines Nutzungsslots je GET in apps/api/src/lib/webdav/methods/get.ts geprüft. Parallele Dateien und Bereichsstreams je Datei anhand von https://rclone.org/docs/#multi-thread-streams-int und #multi-thread-cutoff-sizesuffix geprüft. Flags des seriellen Downloadbefehls und Inhalte an temporären lokalen Testdaten geprüft, nicht an einem Produktions-Remote.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "Dateien mit rclone aus Cloud-Speicher herunterladen",
    "rclone-WebDAV-Download",
    "Vom Remote lokal kopieren",
    "Dateien mit rclone check prüfen",
    "Nur lesender API-Schlüssel",
    "Dateidownload"
  ],
  "sourceRevision": 6,
  "sourceHash": "43ee537b264f63e493d012306cf6ac020ebf0f3cbbe76e612dfa975612ba844a"
}
---
Laden Sie Dateien aus dem dosya-Cloud-Speicher mit rclone herunter. Geben Sie zuerst den Remote-Pfad und danach den lokalen Ordner an. Dieses Beispiel lädt den Inhalt von `All/rclone-checks` nach `./sample-download`. Die Cloud-Originale bleiben bestehen:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress
```

Beginnen Sie mit einem neuen lokalen Ziel. Prüfen Sie Einrichtung und Vorschau unten, bevor Sie eigene Dateien verwenden.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-download-workflow-map-2026-10-14.webp" alt="Schritte für „Dateien mit rclone herunterladen“: vom Remote in einen leeren lokalen Ordner kopieren und prüfen, ob die lokalen Dateien der Remote-Auswahl entsprechen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Schritte für „Dateien mit rclone herunterladen“: vom Remote in einen leeren lokalen Ordner kopieren und prüfen, ob die lokalen Dateien der Remote-Auswahl entsprechen. <a class="workflow-map-full" href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Nur lesenden WebDAV-Remote vorbereiten

Installieren Sie rclone über die [offiziellen Downloads](https://rclone.org/downloads/) und führen Sie `rclone version` aus. Melden Sie sich in dosya mit dem Konto des API-Schlüsselinhabers an. Wählen Sie den Workspace mit den Dateien. Das Konto braucht Datei- und Download-Zugriff. Seine Rolle muss WebDAV erlauben.

Wählen Sie unter [Profil → API-Schlüssel](https://app.dosya.dev/profile/api) **API-Schlüssel erstellen**. Wählen Sie für diese Downloads **Nur lesbar** und erlauben Sie **WebDAV** unter **Einschränkungen und Gültigkeit → Protokolle**. Prüfen Sie erreichbare Workspaces und Ordner. Sichern Sie nach **Schlüssel erstellen** den vollständigen API-Schlüssel. Zugangsdaten mit **Nur Upload** werden für Lesezugriffe abgelehnt. Kopieren Sie im gewählten Workspace unter **Integrationen → WebDAV** die vollständige HTTPS-Adresse aus **Endpunkt und Zugangsdaten**, einschließlich Mount-Pfad und abschließendem Schrägstrich.

Starten Sie `rclone config`. Erstellen Sie den Remote `dosya-webdav` mit diesen Angaben:

| Einstellung | Wert |
| --- | --- |
| **Storage** | `webdav` |
| **URL** | Kopierte WebDAV-Mount-Adresse des Workspaces |
| **Vendor** | `other` |
| **User** | E-Mail-Adresse des API-Schlüsselinhabers |
| **Password** | Vollständigen API-Schlüssel über die verdeckte Passwortabfrage eingeben |
| **Bearer token** | Leer lassen |
| **Advanced configuration** | Für diese Einrichtung No wählen |
| **Keep remote** | Yes |

Die [offizielle WebDAV-Backend-Referenz](https://rclone.org/webdav/) beschreibt diese Angaben. Sichern Sie die Konfigurationsdatei ab und legen Sie Zugangsdaten nicht in Prozessargumenten offen. Die Passwortverschleierung ist umkehrbar. Siehe [rclone obscure](https://rclone.org/commands/rclone_obscure/).

## Schritte: richtige Quelle finden und Vorschau prüfen

```sh
rclone listremotes
rclone lsf dosya-webdav:
rclone lsf dosya-webdav:All/rclone-checks --recursive
rclone copy dosya-webdav:All/rclone-checks ./sample-download --dry-run --progress
```

Setzen Sie einen bestehenden lesbaren Cloud-Ordner ein. Eine normale Verbindung listet **All**, **Documents**, **Videos**, **Images**, **Shared** und **Deleted**. `All/` führt zum aktiven Workspace-Dateibaum. Bei einem ordnergebundenen API-Schlüssel sehen Sie direkt die Einträge im erlaubten Ordner. Dann kann `dosya-webdav:rclone-checks` richtig sein. Ist der API-Schlüssel direkt an `rclone-checks` gebunden, nutzen Sie `dosya-webdav:`. Prüfen Sie die Stammliste, statt jeder Adresse `All/` hinzuzufügen.

Der Probelauf führt keine Übertragungen aus. Prüfen Sie Dateinamen und die Richtung vom Remote zum lokalen Ziel. Wiederholen Sie dann die Kopie ohne `--dry-run`. Lokale Pfade mit Leerzeichen brauchen Anführungszeichen. Relative Pfade beziehen sich auf den aktuellen Terminalordner. Fehlt der Zielordner, wird er erstellt. Er erhält den Inhalt des Quellordners, keine zusätzliche Ebene `rclone-checks`. Diese Pfadregeln beschreibt [rclone copy](https://rclone.org/commands/rclone_copy/).

<figure class="help-screenshot">
  <a href="/screenshots/rclone-download-complete-2026-10-11.webp"><img src="/screenshots/rclone-download-complete-2026-10-11.webp" alt="Terminalaufnahme des rclone-checks-Downloads: zwei fertige Übertragungen nach sample-download und erfolgreicher Befehlsabschluss." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfung im nativen Terminal: rclone lädt beide Dateien aus <strong>All/rclone-checks</strong> in den separaten Ordner <strong>sample-download</strong> und endet mit Rückgabecode null. <a href="/screenshots/rclone-download-complete-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

Diese echte Aufnahme zeigt rclone **1.75.2 auf macOS** mit isolierten dosya-Workspace-Testdaten. Beide Downloads wurden mit den Quellbytes verglichen. Ihre Workspace-Adresse und Dateinamen werden abweichen. Die Aufnahme belegt weder eine Produktionsübertragung noch eine Prüfung aller Betriebssysteme.

## Bestehende lokale Dateien und unterbrochene Downloads

`copy` behält Dateien, die nur im lokalen Ziel bestehen. Eine abweichende Datei am gleichen relativen Pfad kann ersetzt werden. Wählen Sie einen leeren Ordner, um das zu vermeiden. Für bewusst ergänzende Downloads in bestehende Ordner überspringt `--ignore-existing` belegte Pfade. Das überspringt auch veraltete oder unvollständige Dateien gleichen Namens und prüft daher keine Integrität. rclone beschreibt das Flag unter [Kopieroptionen](https://rclone.org/docs/#ignore-existing).

rclone lädt standardmäßig in eine temporäre Datei und benennt sie nach Abschluss um. `--inplace` ändert dieses Verhalten und kann eine teilweise geschriebene Zieldatei hinterlassen. Behalten Sie nach Unterbrechung erfolgreiche lokale Dateien und wiederholen Sie die geprüfte Kopie. rclone kann als unverändert bewertete Elemente überspringen. Verlassen Sie sich aber nicht darauf, dass ein neuer Lauf einen Teildownload am selben Byte fortsetzt. Prüfen Sie das Ergebnis nach Wiederholung, besonders bei begrenzten Vergleichsmetadaten. Siehe [lokales rclone-Backend](https://rclone.org/local/) und [direktes Schreiben ins Ziel](https://rclone.org/docs/#inplace).

dosya-WebDAV meldet Unterstützung für Bytebereiche und liefert **einen Bytebereich je Anfrage**. Ein gültiger Bereich ergibt **206** mit `Content-Range`, ein nicht erfüllbarer Bereich **416**. Jeder streamende GET belegt einen eigenen Nutzungsslot, auch jede Bereichsanfrage. Bereichsunterstützung verspricht keine Fortsetzung einer Teildatei durch den Client.

rclone überträgt normalerweise **4 Dateien gleichzeitig**. Zusätzlich kann ein Download vom Remote bei mehr als den voreingestellten **256 MiB** **4 parallele Streams für Bytebereiche** nutzen. `--transfers 1` allein begrenzt parallele Dateien. Eine große Datei kann weiter mehr als einen erlaubten Slot belegen. Wiederholen Sie den geprüften Download mit beiden Begrenzungen:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress --transfers 1 --multi-thread-streams 0
```

`--multi-thread-streams 0` schaltet mehrere Streams innerhalb einer Datei aus. Die [Dateiparallelität](https://rclone.org/docs/#transfers-int) und [Multithread-Steuerung](https://rclone.org/docs/#multi-thread-streams-int) begrenzen unterschiedliche Parallelität. Keine hebt tägliche Egress- oder Anfragelimits auf. Beachten Sie vor einem weiteren Versuch jeden Wartehinweis von HTTP **429**.

## Heruntergeladene Bytes prüfen

Prüfen Sie Abschlussübersicht und Rückgabecode direkt nach dem Kopieren: `echo $?` auf macOS/Linux, `$LASTEXITCODE` in PowerShell. rclone gibt **0** zurück, wenn keine Fehler verbleiben, auch wenn keine Datei übertragen werden musste. Bei anderen Werten prüfen Sie die vorherigen Fehler. Die [Rückgabecode-Referenz](https://rclone.org/docs/#exit-code) nennt die Kategorien.

Listen Sie den Downloadordner auf. Vergleichen Sie Namen und Größen mit der Remote-Auswahl und öffnen Sie typische Dateien. Diese gründlichere Prüfung braucht keinen kompatiblen, vom Backend bereitgestellten Hash:

```sh
rclone check dosya-webdav:All/rclone-checks ./sample-download --download --one-way
```

Das liest die Remote-Daten erneut und vergleicht sie mit lokalen Daten, ohne eine Seite zu ändern. `--one-way` ignoriert zusätzliche lokale Dateien. Deuten Sie Abweichungen und fehlende Dateien anhand der [rclone-Prüfreferenz](https://rclone.org/commands/rclone_check/). Prüfen Sie bei einem vollständigen Ordnerdownload die erwarteten Dateien, nicht nur eine Erfolgsanzahl.

Mit Vendor `other` bietet einfaches WebDAV nicht den vollen Hash- und Änderungszeitvergleich von rclone. dosya liefert Dateidaten, ETags und gespeicherte SHA-256-Eigenschaften, soweit vorhanden. Das verspricht nicht, dass der generische Client sie für einen Bytevergleich nutzt. Unix-Inhaberschaft, Berechtigungen, erweiterte Attribute und vollständige Originalmetadaten sind hier nicht garantiert.

## Egress, Berechtigungsfehler und verbleibende Cloud-Daten

Ein Download erhält dosyas Quelldatei, ihre Freigabekonfiguration und den Versionsverlauf. Er erstellt eine unabhängige lokale Kopie. Diese bleibt auf Ihrem Rechner, auch wenn der Cloud-Zugriff später widerrufen wird. Ein Kontowiderruf löscht keine heruntergeladene Datei.

Jeder WebDAV-GET belastet vor Streambeginn das geltende Egress-Kontingent mit der angefragten Inhaltsgröße. Ein Bereich zählt mit seiner angefragten Länge. HEAD und unveränderte bedingte Antworten belasten es nicht mit Inhalt. Erneute Downloads und `check --download` brauchen weiteres Kontingent. Rechnen Sie nach Unterbrechung nicht mit einer Rückbuchung. Als eingebauter Free-Tarif-Ersatzwert gelten **100 GiB täglich**. Der aktive Tarifkatalog und strengere API-Schlüssel-/Rollenregeln bestimmen die wirksame Grenze. Protokollverkehr umgeht tarifbedingte Anfrage-/Parallelitätsgrenzen. Explizite API-Schlüssel-/Rollengrenzen gelten weiter.

| Serverantwort | Vor Wiederholung beheben |
| --- | --- |
| `Unauthorized` (401) | E-Mail des API-Schlüsselinhabers, vollständigen API-Schlüssel, Gültigkeit und Widerruf prüfen. |
| `API key scope 'upload' cannot download files` (403) | Nur hochladende Zugangsdaten durch leseberechtigte ersetzen. |
| `Download not allowed` (403) | Workspace-Admin um Prüfung der Download-Berechtigung bitten. |
| `Resource not found` (404) | Remote-Stamm, Pfad, Ordnerzugriff und Sichtbarkeit für diese Mitgliedschaft prüfen. |
| `Locked` (423) | Dateisperre oder Sperre eines übergeordneten Ordners über den berechtigten dosya-Dateiablauf lösen. |
| Nutzungsablehnung (429) | Vorhandenes `Retry-After` beachten und Egress-, Anfrage- oder Übertragungsgrenzen prüfen. |

Behalten Sie Downloadordner und ursprüngliche Cloud-Liste bis zum Prüfabschluss. Ersetzen Sie den Befehl bei Lesefehlern nicht einfach durch `move` oder `sync`. Deren Löschwirkungen unterscheiden sich.

## Erwartetes Ergebnis

Die gewählten Remote-Dateien sind in sample-download lesbar und haben den erwarteten Inhalt. Der ursprüngliche Workspace-Ordner besteht weiter. Die Kopie hat weder Cloud-Dateien noch zusätzliche lokale Dateien gelöscht.

## Weitere Anleitungen

- [rclone-WebDAV einrichten](/integrations/rclone)
- [Zwischen Kopieren und Synchronisieren wählen](/integrations/rclone-copy-vs-sync)

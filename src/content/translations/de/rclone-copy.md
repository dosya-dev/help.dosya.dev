---
{
  "articleId": "hc-rclone-copy",
  "locale": "de",
  "revision": 1,
  "title": "Dateien mit rclone über WebDAV kopieren",
  "summary": "Richten Sie rclone-WebDAV mit Workspace-API-Schlüssel ein. Prüfen Sie Testkopie und Upload-Ergebnis sowie Stammpfade und Grenzen beim Ersetzen.",
  "category": "integrations",
  "articleSlug": "rclone",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft: src/pages/developer/rclone.astro; apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/mkcol.ts; apps/api/src/lib/webdav/xml.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/plans.ts. Offizielle externe Referenzen: https://rclone.org/webdav/; https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_sync/; https://rclone.org/commands/rclone_obscure/; https://rclone.org/docs/. Prüfung vom 2026-10-11 beibehalten: Prüfsumme des offiziellen rclone 1.75.2 für macOS ARM64 und native Konfiguration, isolierte HTTPS-Testdaten mit aktuellem Quellcode, sechs Stammsammlungen, echter 56-Byte-Upload mit Erhalt reiner Remote-Datei, separater Download mit gleichen Quellbytes sowie Probelauf mit Rückgabecode null ohne Änderung. Aufnahmen behalten diese Testdaten. Quellgeprüfte Grenzen und Ersetzungsregeln ergänzt. Synchronisierungslöschung und Produktion bleiben ungeprüft. Prüfanpassung: Nutzungsslotbelegung je GET in apps/api/src/lib/webdav/methods/get.ts geprüft. Parallele Dateien und Bereichsstreams je Datei anhand von https://rclone.org/docs/#multi-thread-streams-int und #multi-thread-cutoff-sizesuffix geprüft. Flags des seriellen Downloadbefehls und Inhalte an temporären lokalen Testdaten geprüft, nicht an einem Produktions-Remote.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key",
    "hc-upload-files",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "rclone-WebDAV-Einrichtung",
    "Mit rclone kopieren",
    "dosya-Remote",
    "WebDAV-API-Schlüssel",
    "WebDAV-Sammlung All",
    "Probelauf",
    "Cloud-Speicher-Upload"
  ],
  "sourceRevision": 3,
  "sourceHash": "75a2be2ac5ecb64612cc96a46c5f8eeaea7e349693d7625a7ebf6f08724ee9fa"
}
---
Erstellen Sie einen rclone-Remote mit **WebDAV**, kopierter Workspace-HTTPS-Adresse, Konto-E-Mail und API-Schlüssel. Senden Sie bei normaler Workspace-Verbindung die erste Testdatei an **All** oder einen Unterordner. Prüfen Sie mit `--dry-run` vor, starten Sie `copy` und prüfen Sie Ziel sowie separate Downloadkopie.

## Vor dem Start

- Installieren Sie rclone für Ihr Betriebssystem von der [offiziellen Downloadseite](https://rclone.org/downloads/). Prüfen Sie `rclone version` im Terminal. Diese Anleitung wurde mit Version 1.75.2 auf macOS geprüft. Abfragen können je Version abweichen.
- Melden Sie sich in dosya an und wählen Sie den gewünschten Workspace. Ihre Rolle muss WebDAV und die vorgesehenen Aktionen erlauben.
- Erstellen Sie lokal `sample-source` mit einer harmlosen, nicht leeren Testdatei mit eindeutigem Namen. Behalten Sie das Original. Starten Sie Befehle im Elternordner dieses Ordners oder setzen Sie den tatsächlichen Quellpfad ein.
- Wählen Sie ein separates Testziel. Hier dient der bestehende Workspace-Ordner `rclone-checks`. Erstellen Sie ihn bei Bedarf unter **Dateien**.
- Dies erreicht normale Workspace-Dateien. Der Vault hat einen eigenen Dateiablauf.

## Schritte: API-Schlüssel und Adresse vorbereiten

1. **Öffnen Sie Profil → API-Schlüssel** und erstellen Sie einen eigenen API-Schlüssel. Geben Sie ihm einen erkennbaren Namen, etwa **rclone auf diesem Mac**. Wählen Sie **Vollzugriff** für die Upload-Anleitung. Das erlaubt im erreichbaren Kontoumfang auch Verschieben und Löschen. **Nur lesbar** reicht zum Auflisten und Herunterladen. **Nur Upload** kann keine Ordner durchsuchen.
2. **Zugriff begrenzen.** Öffnen Sie **Einschränkungen und Gültigkeit**. Wählen Sie **Nur ausgewählte** unter **Protokolle**, markieren Sie **WebDAV** und wählen Sie den gewünschten **Workspace**. Prüfen Sie weitere Grenzen vor Erstellung.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-key-restrictions-2026-10-11.webp"><img src="/screenshots/rclone-key-restrictions-2026-10-11.webp" alt="rclone-API-Schlüsselformular mit gewähltem WebDAV-Protokoll und Bindung an den Workspace rclone help samples." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Wählen Sie für diesen WebDAV-Remote <strong>WebDAV</strong> und den gewünschten Workspace. Berechtigung, Protokoll und Workspace-Beschränkung sind separate Angaben. <a href="/screenshots/rclone-key-restrictions-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

3. **Vollständigen API-Schlüssel privat sichern.** Wählen Sie **Schlüssel erstellen**. Kopieren Sie ihn vor Schließen des Ergebnisdialogs. Geben Sie ihn später in der Passwortabfrage von rclone ein. Name oder gespeichertes Präfix authentifizieren den Client nicht. Siehe [API-Schlüsselverwaltung](/developers/api-key).
4. **Workspace-WebDAV-Adresse kopieren.** Öffnen Sie **Integrationen → WebDAV**. Kopieren Sie die ganze URL unter **Endpunkt und Zugangsdaten**, samt Mount-Pfad, kodierten Leerzeichen und abschließendem Schrägstrich.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-endpoint-2026-10-11.webp"><img src="/screenshots/rclone-endpoint-2026-10-11.webp" alt="WebDAV-Integrationsseite des Test-Workspaces mit vollständiger Mount-Adresse und Konto-E-Mail-/API-Schlüssel-Zugangsdaten." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Kopieren Sie die Adresse für den aktuellen Workspace unter <strong>Integrationen → WebDAV</strong>. Die Konto-E-Mail ist Ihr Anmeldename, der API-Schlüssel Ihr Passwort. <a href="/screenshots/rclone-endpoint-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Remote einrichten

1. **Einrichtungsassistent starten.** Starten Sie `rclone config`. Wählen Sie **New remote** und nennen Sie den Remote `dosya-webdav`. Besteht der Name bereits, wählen Sie einen neuen. Nutzen Sie ihn in allen folgenden Befehlen.
2. **Backend und Zugangsdaten wählen.** Geben Sie Textwerte ein, statt Backend-Nummern aus einer Aufnahme zu kopieren. Nummern können sich ändern. Folgen Sie [WebDAV-Einrichtung von rclone](https://rclone.org/webdav/) mit diesen Angaben:

| Abfrage | Eingabe |
| --- | --- |
| **Storage** | `webdav` |
| **URL** | Vollständige kopierte dosya-HTTPS-Mount-Adresse |
| **Vendor** | `other` |
| **User** | E-Mail des Kontos, dem der API-Schlüssel gehört |
| **Password** | Eigenes Passwort eingeben wählen, vollständigen API-Schlüssel eingeben und bestätigen |
| **Bearer token** | Leer lassen |
| **Edit advanced config?** | No für diese erste Verbindung |
| **Keep this remote?** | Yes, dann Assistenten beenden |

Nutzen Sie verdeckte Passwortabfragen. Halten Sie die Konfigurationsdatei privat. Die Passwortverschleierung von rclone ist umkehrbar und sichert die Datei nicht wie einen verschlüsselten Geheimnisspeicher. Siehe [rclones Erklärung zur Verschleierung](https://rclone.org/commands/rclone_obscure/). Setzen Sie den API-Schlüssel weder in Befehlsargumente noch in weitergegebene Konfigurationsauszüge oder Aufnahmen.

3. **Remote- und Ordnerliste prüfen.** Starten Sie:

```sh
rclone listremotes
rclone lsf dosya-webdav:
```

Erwarten Sie bei normaler Workspace-Verbindung **All**, **Documents**, **Videos**, **Images**, **Shared** und **Deleted**. Der Doppelpunkt trennt Remote-Name und Pfad. Ein ordnerbeschränkter API-Schlüssel hat einen anderen Stamm. Siehe Grenzen unten.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-config-list-2026-10-11.webp"><img src="/screenshots/rclone-config-list-2026-10-11.webp" alt="Echte Terminalausgabe des WebDAV-Remote mit rclone-Zugangsdatenmaskierung und den sechs dosya-Stammsammlungen." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Der echte Client listet sechs Sammlungen. Diese Diagnoseaufnahme nutzt <strong>rclone config redacted</strong>, das Anmeldename und Passwort verbirgt. Ersetzen Sie die lokale Beispiel-URL durch Ihre kopierte dosya-HTTPS-Adresse. <a href="/screenshots/rclone-config-list-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Vorschau und Kopie der Testdatei

1. **Beide Pfade prüfen.** Der lokale Ordner `./sample-source` muss im aktuellen Terminalordner bestehen. `dosya-webdav:All/rclone-checks` meint den Ordner `rclone-checks` unter der beschreibbaren Sammlung **All**. Setzen Sie Pfade mit Leerzeichen in Anführungszeichen.
2. **Vorschau starten.** Führen Sie aus:

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
```

Prüfen Sie Dateinamen und Richtung. Ein Probelauf kann vorgesehene Gesamtmengen oder 100 % Fortschritt zeigen. Achten Sie auf **Skipped copy as --dry-run is set**. Das ist eine Vorschau, kein Nachweis einer angekommenen Datei.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-copy-dry-run-2026-10-11.webp"><img src="/screenshots/rclone-copy-dry-run-2026-10-11.webp" alt="Nativer rclone-Probelauf: Die 56-Byte-Testkopie wird ausdrücklich wegen gesetztem Probelauf übersprungen." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Skipped copy as --dry-run is set</strong> kennzeichnet die Vorschau. Die Testdatei steht in den vorgesehenen Aktionen, wurde durch diesen Befehl aber nicht hochgeladen. <a href="/screenshots/rclone-copy-dry-run-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

3. **Kopie ausführen.** Sind Pfade und Vorschau richtig, entfernen Sie `--dry-run`:

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --progress
rclone lsf dosya-webdav:All/rclone-checks
```

Warten Sie auf Befehlsabschluss und prüfen Sie Fehler. `copy` kann gleiche Zieldateinamen ändern, löscht aber keine anderen Zieldateien. Es kopiert die Dateien aus `sample-source` ins gewählte Ziel, ohne dort einen weiteren Ordner `sample-source` anzulegen. Siehe [Kopierreferenz von rclone](https://rclone.org/commands/rclone_copy/).

<figure class="help-screenshot">
  <a href="/screenshots/rclone-copy-complete-2026-10-11.webp"><img src="/screenshots/rclone-copy-complete-2026-10-11.webp" alt="Echte rclone-Kopie endet mit Rückgabecode null. Die Liste enthält Upload-Testdatei und bestehende reine Remote-Datei." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Nach der fertigen Testkopie folgt eine Zielliste. <strong>existing-remote-only.txt</strong> besteht weiter neben der neuen Testdatei. <a href="/screenshots/rclone-copy-complete-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

4. **In dosya prüfen.** Öffnen Sie **Dateien → rclone-checks** im selben Workspace. Laden Sie bei Bedarf neu. Prüfen Sie Namen und Größe. Die WebDAV-Sammlung **All** entspricht dem normalen Workspace-Dateibaum unter Dateien.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-destination-2026-10-11.webp"><img src="/screenshots/rclone-destination-2026-10-11.webp" alt="dosya-Dateiansicht in rclone-checks mit 56-Byte-Upload-Testdatei und erhaltener existing-remote-only.txt." width="1440" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Die Testdatei erscheint im gewünschten Workspace-Ordner als <strong>rclone-upload-check.txt</strong> mit 56 Bytes. Die bestehende Remote-Datei bleibt daneben. <a href="/screenshots/rclone-destination-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

5. **Separate Downloadkopie prüfen.** Wählen Sie einen neuen leeren lokalen Ordner und kopieren Sie vom Remote hinein:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress
```

Diese Richtung lädt Dateien aus dem Remote-Ordner herunter. Öffnen Sie die heruntergeladene Testdatei und prüfen Sie, ob sie der erwarteten Datei entspricht. Behalten Sie bei der Prüfung die Originalquelle.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-download-complete-2026-10-11.webp"><img src="/screenshots/rclone-download-complete-2026-10-11.webp" alt="Echter rclone-Download aus dem Workspace-Testordner nach sample-download: zwei fertige Übertragungen, Rückgabecode null." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Die Quelle ist nun der Remote-Ordner, das Ziel ein separater lokaler Ordner. Dieses Beispiel lädt beide Dateien aus <strong>rclone-checks</strong> herunter. <a href="/screenshots/rclone-download-complete-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Die gewünschte Testdatei steht in der Zielliste von rclone und auf dosyas Seite **Dateien**. Bestehende Zieldateien, die in der Quelle fehlten, bleiben nach `copy`. Die heruntergeladene Testdatei entspricht Ihrem Original.

## Grenzen und Wahl anderer Befehle

- **Kopieren und Synchronisieren wirken unterschiedlich.** `sync` gleicht das Ziel der Quelle an, auch durch nötiges Löschen. Prüfen Sie Richtung und Ziel im Probelauf, bevor Sie es wählen. Hier wird `copy` genutzt. Lesen Sie vor einer Spiegelung die [Synchronisierungsreferenz](https://rclone.org/commands/rclone_sync/).
- **Der normale Stamm ist ein Sammlungsordner.** Laden Sie nach **All** oder darunter hoch. Verbindungsstamm sowie **Documents**, **Videos**, **Images**, **Shared** und **Deleted** sind nur lesende Ansichten.
- **Ordnerbeschränkte Stämme unterscheiden sich.** Gebundene API-Schlüssel zeigen die Kinder des erlaubten Ordners direkt, ohne Sammlung **All**. Ergänzen Sie `All/` nicht blind. Siehe [WebDAV-Ordnerbeschränkungen](/integrations/webdav#folder-restricted-keys-and-other-limits).
- **Metadatenunterstützung variiert.** Mit Vendor `other` nutzt rclone einfaches WebDAV ohne vollen Hash-/Änderungszeitvergleich. dosya liefert, soweit verfügbar, Dateidaten, ETags und eine gespeicherte SHA-256-Eigenschaft. Das bedeutet keine volle Inhaltsprüfung durch dieses Backend. Vergleichen Sie eine Download-Testdatei, bevor Sie Entscheidungen über erneutes Übertragen vertrauen.
- **Andere Backends haben andere Angaben.** dosyas Seite **Integrationen → rclone** beschreibt das native Backend. Hier wird `webdav` gewählt. Ein Remote mit `dosya`, S3 oder SFTP nutzt andere Zugangsdaten, Angaben und Pfade.
- **Ein Kopierbefehl plant sich nicht selbst ein.** Automatische Aufträge, Mounts und bidirektionale Synchronisierung brauchen eigene Einrichtung. Diese Anleitung erstellt kein Desktop-Ordnersynchronisierungspaar.


## Workspace-Regeln, Grenzen und Ersetzungen

Ein API-Schlüssel erweitert keine Mitgliedsberechtigungen. Zum Auflisten ist Dateizugriff erforderlich, zum Herunterladen zusätzlich eine Download-Berechtigung. Für Uploads und Ordnererstellung sind eigene Rollenfreigaben nötig. API-Schlüssel und Rolle müssen **WebDAV** erlauben. Eine Workspace-Bindung erreicht keinen anderen Workspace. Ein Ordneranker begrenzt den Remote auf diesen Teilbaum. Gesperrte Dateien oder übergeordnete Ordner können HTTP **423 Locked** liefern, auch wenn die normalen Rollenberechtigungen die Aktion erlauben.

Nutzen Sie bei ordnerbeschränkter Verbindung zuerst `rclone lsf dosya-webdav:`. Ist `rclone-checks` ein Kind dieses Stamms, adressieren Sie es als `dosya-webdav:rclone-checks`, ohne `All/`. Ein direkt am Testordner gebundener API-Schlüssel adressiert dessen Inhalt als `dosya-webdav:`. Virtuelle Sammlungen sind Ansichten eines normalen Mounts. Synchronisieren Sie ihren Stamm nicht wie ein beschreibbares Dateisystem.

Besteht der Dateiname bereits im gewählten echten Ordner, ersetzt die Übertragung seinen aktuellen Inhalt als **neue Version dieser Datei**. Frühere Versionen belegen Speicher und unterliegen Verlaufsgrenzen. Standard sind **10 Versionen** pro Workspace. Ein eingestellter Wert von null oder darunter hebt die Anzahlgrenze auf. Alte Versionen von Free-Tarif-Inhabern können nach **7 Tagen** entfernt werden. Die neueste bleibt erhalten. Kopieren ist für reine Remote-Elemente sicherer als Spiegeln, garantiert aber nicht, dass gleiche Namen unberührt bleiben.

Endungsregeln, maximale Workspace-Dateigröße, Größenlimits für Zugangsdaten und Rollen sowie verfügbarer Speicher gelten auch für WebDAV. Jede Anfrage braucht `Content-Length`. Streamt ein Client ohne bekannte Länge, kann **Content-Length header is required** statt eines nutzbaren Uploads folgen. Downloads verbrauchen tägliches Egress-Kontingent. Der eingebaute Ersatzwert des Free-Tarifs ist **100 GiB pro Tag**. Der aktive Tarifkatalog oder explizite API-Schlüssel-/Rollengrenzen können eine andere Grenze setzen. Explizite Anfrage- und Übertragungsparallelitätsgrenzen gelten weiter, auch wenn tarifbedingte Aufruf-/Parallelitätsgrenzen nicht für WebDAV-Protokollverkehr gelten.

rclone nutzt standardmäßig **4 parallele Dateien**. `--transfers 1` senkt die Anzahl, serialisiert aber allein keinen großen Download. Bei Remote-zu-lokal-Dateien über der voreingestellten Multithread-Schwelle von **256 MiB** kann der Client **4 Streams für Bytebereiche pro Datei** öffnen. dosya belegt je streamendem GET einen Übertragungsslot. Eine Datei kann daher einen einzigen erlaubten API-Schlüssel-/Rollenslot überschreiten. Schalten Sie bei kontrollierter Downloadwiederholung auch Multithreading je Datei aus:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress --transfers 1 --multi-thread-streams 0
```

Siehe [Dateiparallelität von rclone](https://rclone.org/docs/#transfers-int) und [Streams je Datei](https://rclone.org/docs/#multi-thread-streams-int). Das senkt parallele Downloads, umgeht aber keine Anfrage- oder Egress-Grenzen. HTTP **429** enthält einen Wartehinweis, wenn die Nutzungsrichtlinie ihn liefert. Erneutes Lesen einer Download-Datei zur Prüfung verbraucht mehr Egress. Halten Sie Testdateien klein.

Prüfen Sie direkt nach dem Kopieren den Rückgabecode: `echo $?` in POSIX-Shells, `$LASTEXITCODE` in PowerShell. **0** bedeutet keine verbleibenden Befehlsfehler, auch wenn nichts übertragen werden musste. Prüfen Sie bei anderen Werten das Fehlerprotokoll, bevor ein geplanter Auftrag den Lauf als fertig behandelt. Siehe [rclone-Rückgabecodes](https://rclone.org/docs/#exit-code) und [Übertragungssteuerung](https://rclone.org/docs/#transfers-int).

## Fehlerbehebung

**Befehl nicht gefunden.** Prüfen Sie Installation und PATH gemäß offizieller Installationsanleitung. Öffnen Sie nach PATH-Änderung ein neues Terminal.

**Remote unbekannt oder Konfiguration nicht gefunden.** Starten Sie `rclone listremotes` und `rclone config file` im selben Konto und derselben Umgebung wie den Befehl. Prüfen Sie den Namen, den Doppelpunkt und den eigenen `--config`-Pfad. Andere Shells, geplante Aufträge oder Container können andere Konfigurationen nutzen.

**Quellordner nicht gefunden.** Prüfen Sie aktuellen Terminalordner und lokalen Ordnerpfad. Ein relativer Pfad wie `./sample-source` bezieht sich auf den aktuellen Ordner. Setzen Sie Pfade mit Leerzeichen in Anführungszeichen.

**Nicht autorisiert oder Authentifizierungsfehler.** Nutzen Sie die E-Mail-Adresse des API-Schlüsselinhabers und den vollständigen API-Schlüssel in der Passwortabfrage. Prüfen Sie Gültigkeit und Widerruf. Aktualisieren Sie den Remote nach dem Ersetzen des API-Schlüssels. Einen rohen API-Schlüssel direkt ins Konfigurationsfeld `pass` zu setzen, entspricht nicht dem Abschließen der Passwortabfrage.

**Verboten oder Upload abgelehnt.** **This API key is not permitted to use WebDAV**, **This role is not permitted to use WebDAV**, **Upload not allowed** und **API key scope 'read' cannot upload files** nennen verschiedene Sperren. Prüfen Sie die jeweilige Angabe, statt ein gültiges Passwort zu ersetzen. Nutzen Sie normalerweise **All** statt virtueller Ansichten. Adress-, Zeitplan-, Nutzungs- und Zielgrenzen gelten weiter.

**Zertifikatfehler.** Prüfen Sie kopierte HTTPS-Adresse und gewünschten Host. Schalten Sie Zertifikatsprüfung nicht wegen ungeklärter Produktionsfehler aus. Teilen Sie den Fehler privat mit dem Support.

**Probelauf zeigt 100 %, aber keine Datei.** Er hat nur die Übertragung vorgesehen. Starten Sie die geprüfte Kopie ohne `--dry-run` und prüfen Sie dann das echte Ziel.

Bleibt der Fehler, senden Sie dem [privaten Support](https://app.dosya.dev/support) die rclone-Version, das Backend, die Aktion und den Fehler. Entfernen Sie Zugangsdaten und vertrauliche Pfade aus der Diagnose. Prüfen Sie auch geschwärzte Konfigurationen vor Weitergabe erneut.

## Häufige Fragen

### Ist WebDAV dasselbe wie dosyas natives Backend?

Das sind verschiedene rclone-Backends. Hier werden `type = webdav`, die Workspace-WebDAV-Adresse und bei normalem Stamm der Pfad **All** genutzt.

### Entfernt copy Dateien, die nur in dosya bestehen?

`copy` lässt andere Zieldateien bestehen. Es kann gleiche Dateinamen dennoch ändern. `sync` hat Löschwirkungen. Prüfen Sie diesen Befehl separat.

### Wohin hochladen, wenn All fehlt?

Prüfen Sie, ob der API-Schlüssel oder Ihre Workspace-Mitgliedschaft auf einen Ordner beschränkt ist. Dann ist der erlaubte Ordner der Stamm. Seine Kinder erscheinen direkt.

## Weitere Anleitungen

- [dosya per WebDAV verbinden](/integrations/webdav)
- [API-Schlüssel verwalten](/developers/api-key)
- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [Desktop-Synchronisierung einrichten](/desktop/sync-folder)

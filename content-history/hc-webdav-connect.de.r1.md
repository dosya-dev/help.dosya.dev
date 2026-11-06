---
{
  "articleId": "hc-webdav-connect",
  "locale": "de",
  "revision": 1,
  "title": "dosya mit WebDAV verbinden",
  "summary": "Richten Sie dosya-WebDAV in Cyberduck mit geprüften Ansichten, API-Schlüssel und Workspace-Pfad ein. Prüfen Sie Bytes sowie genaue Zugriffs-, Übertragungs- und Wiederherstellungsgrenzen.",
  "category": "integrations",
  "articleSlug": "webdav",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand lokaler Repository-Implementierung und Tests geprüft. Aktuelle Web-API-Schlüsselerstellung und nativen Cyberduck 9.5.4 auf macOS am 2026-10-11 mit isolierter aktueller API/D1/R2 über lokales HTTPS geprüft. Ein Workspace-gebundener Vollzugriff-API-Schlüssel nur für WebDAV listete sechs Sammlungen, erstellte einen Testordner, lud eine 58-Byte-Testdatei nach All hoch und über den nativen Client herunter. API-/Cloud-Download und nativer Download entsprachen den Originalbytes. Protokolltests prüften Ablehnung am nur lesenden Stamm/virtuellen Ansichten, ungültiger API-Schlüssel und REST-Ausschluss. Vier bestehende Integrationssuiten bestanden 37 Tests ohne Wiederholung für Methoden, Rollenzugriff, Ordneranker und benannte Mounts. Das bekannte lokale Testzertifikat wurde je Verbindung ohne bleibende Vertrauensinstallation akzeptiert. Produktionszertifikate wurden nicht bestätigt. Finder, Windows-Explorer, Linux-Mounts, andere Clientversionen, native gebundene/nur lesende Mounts und Produktion bleiben ungeprüft. Alle Aufnahmen zeigen Testkonten und echte Bedienelemente. Gestaltung und wiederholte Texte anhand vorhandener Aufgabenanweisungen und Aufnahmemotive geprüft. Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilddateien unverändert. Ergänzende aktuelle Quellprüfung: src/pages/developer/webdav.astro; apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/lib/webdav/path-resolver.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/lib/files/purge.ts; apps/cron/src/index.ts. Offizielle Referenz: https://docs.cyberduck.io/protocols/webdav/. Externe Befehle aus dem Quellcode abgeleitet und, soweit berichtet, an temporären lokalen Testdaten geprüft. Keine Produktionszugangsdaten oder Remote-Schreibzugriffe genutzt. Bestehende Aufnahmen behalten ihren ursprünglichen Prüfumfang. Belege zu Wiederherstellung/Freigabewiderruf: apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/lib/repo/repo-d1/files.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/lib/webdav/views.ts.",
  "related": [
    "hc-api-key",
    "hc-upload-files",
    "hc-version-history",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "WebDAV",
    "Cyberduck",
    "Speicher verbinden",
    "API-Schlüssel",
    "WebDAV-Ordner All",
    "Netzlaufwerk",
    "Workspace-Adresse"
  ],
  "sourceRevision": 4,
  "sourceHash": "b12154ee1119856fd8b86541c4530ca2238362077774cdc5681efdb38e77f7d4"
}
---
Öffnen Sie im gewünschten Workspace **Integrationen → WebDAV** und kopieren Sie seine Adresse. Verbinden Sie über **WebDAV über HTTPS** mit Konto-E-Mail als Anmeldenamen und vollständigem API-Schlüssel `dos_…` als Passwort. Öffnen Sie bei normaler Workspace-Verbindung vor Uploads **All**. Die anderen Sammlungen am Verbindungsstamm sind nur lesende Ansichten.

## Vor dem Start

- Melden Sie sich in dosya an und wählen Sie den gewünschten Workspace. Ihre Rolle muss WebDAV und die vorgesehenen Dateiaktionen erlauben.
- Nutzen Sie einen WebDAV-Client mit HTTPS und Anmeldename/Passwort. Diese Anleitung nutzt Cyberduck auf macOS. Andere Clients können Felder anders nennen.
- Entscheiden Sie, ob Sie nur auflisten und herunterladen oder zusätzlich Dateien hochladen und verwalten möchten. Halten Sie einen eigenen API-Schlüssel für diesen Client, um ihn unabhängig zu ersetzen oder zu widerrufen.
- Bereiten Sie eine harmlose, eindeutig benannte Testdatei vor. Behalten Sie das lokale Original bei der Zielprüfung.
- Die Verbindung erreicht normale Workspace-Dateien. Der Vault hat einen eigenen Dateiablauf und ist nicht über WebDAV verfügbar.

## Schritte: API-Schlüssel für den Client erstellen

1. **Profil → API-Schlüssel öffnen.** Wählen Sie **API-Schlüssel erstellen**. Geben Sie unter **Verwendungszweck** einen erkennbaren Namen ein, etwa Client und Rechner.
2. **Mögliche Aktionen wählen.** **Nur lesbar** dient zum Auflisten und Herunterladen. Die Upload-Anleitung braucht **Vollzugriff**. Damit sind im erreichbaren Kontoumfang auch das Verschieben und Löschen möglich. **Nur Upload** kann keine Ordner auflisten und eignet sich nicht für diesen Dateiablauf.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-permission-2026-10-11.webp"><img src="/screenshots/webdav-key-permission-2026-10-11.webp" alt="Formular zur API-Schlüsselerstellung mit WebDAV-Client-Testname und den Berechtigungen Nur lesbar, Nur Upload und Vollzugriff." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Wählen Sie die Berechtigung passend zur Aufgabe. Diese Testaufnahme nutzt <strong>Vollzugriff</strong> für eine Upload-Prüfung. <strong>Nur lesbar</strong> genügt zum Auflisten und Herunterladen. <a href="/screenshots/webdav-key-permission-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

3. **Protokolle und Workspace begrenzen.** Öffnen Sie **Einschränkungen und Gültigkeit**. Wählen Sie unter **Worauf darf er zugreifen? → Protokolle** **Nur ausgewählte** und markieren Sie **WebDAV**. Wählen Sie den gewünschten **Workspace**. Prüfen Sie gesetzte Gültigkeits-, Adress-, Zeitplan- und Nutzungsgrenzen. Diese gelten auch im Client.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp"><img src="/screenshots/webdav-key-restrictions-2026-10-11.webp" alt="API-Schlüsselgrenzen mit Nur ausgewählte, markiertem WebDAV und gewähltem Test-Workspace." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Dieser Test-API-Schlüssel erlaubt <strong>WebDAV</strong> in einem Workspace. Protokoll- und Workspace-Beschränkung sind getrennte Entscheidungen. <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

4. **Erstellen und privat sichern.** Prüfen Sie die Formularübersicht und wählen Sie **Schlüssel erstellen**. Kopieren Sie vor **Fertig** den vollständigen API-Schlüssel aus dem Ergebnisdialog. Er erscheint nur einmal. Der gespeicherte Name und das Präfix in der Liste reichen nicht aus, um einen Client zu authentifizieren. Siehe [API-Schlüsselverwaltung](/developers/api-key).

## Schritte: mit dem Workspace verbinden

1. **Workspace-Adresse kopieren.** Kehren Sie zu **Integrationen → WebDAV** zurück. Kopieren Sie die ganze URL unter **Endpunkt und Zugangsdaten**, samt Pfad und abschließendem Schrägstrich. Die Workspace-ID wählt den Workspace, der Namensteil benennt die Verbindung. Behalten Sie kodierte Leerzeichen wie `%20`.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-endpoint-2026-10-11.webp"><img src="/screenshots/webdav-endpoint-2026-10-11.webp" alt="dosya-WebDAV-Integrationsseite mit Test-Workspace-Endpunkt und Hinweisen zur Konto-E-Mail-/API-Schlüsselauthentifizierung." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Kopieren Sie die Adresse für den <strong>aktuell gewählten Workspace</strong>. Die Konto-E-Mail ist der Anmeldename, der API-Schlüssel das Passwort. <a href="/screenshots/webdav-endpoint-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

2. **Client-Verbindungsdialog öffnen.** Wählen Sie in Cyberduck **Open Connection** und **WebDAV (HTTPS)**. In anderen Versionen heißt die sichere WebDAV-Wahl **WebDAV (HTTP/SSL)**. Siehe [Cyberducks WebDAV-Dokumentation](https://docs.cyberduck.io/protocols/webdav/) zur HTTPS-Authentifizierung.
3. **Adresse und Zugangsdaten eingeben.** Akzeptiert der Client eine ganze URL, fügen Sie die kopierte Adresse ein. Bei getrennten Angaben nutzen Sie die folgenden Felder. In Cyberduck gehört der Pfad in **Path**, getrennt von **Server**.

| Feld | Eingabe |
| --- | --- |
| **Protocol** | WebDAV über HTTPS |
| **Server** | `api.dosya.dev` |
| **Port** | `443` |
| **Path** | Alles nach dem Host in der kopierten URL, einschließlich `/webdav/mount/…/` |
| **Username** | E-Mail des Kontos, dem der API-Schlüssel gehört |
| **Password** | Vollständiger `dos_…` API-Schlüssel |

Aktivieren Sie **Anonymous Login** nicht. Nutzen Sie im Passwortfeld den API-Schlüssel, weder Konto- noch Freigabelinkpasswort. Speichern Sie die Zugangsdaten nur dann im privaten Clientspeicher, wenn das für diesen Rechner angemessen ist.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Cyberduck-WebDAV-HTTPS-Dialog mit getrennten Feldern Server, Port, Username, maskiertem Password und Path." width="1040" height="750" loading="lazy" decoding="async" /></a>
  <figcaption>Der native Dialog trennt <strong>Server</strong> und <strong>Path</strong>. Diese Aufnahme nutzt einen lokalen Testserver. Nutzen Sie für dosya <strong>api.dosya.dev</strong>, Port <strong>443</strong> und den kopierten Pfad. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

4. **Verbinden und prüfen.** Wählen Sie **Connect**. Geben Sie bei einer erneuten Anmeldeaufforderung dieselbe E-Mail-Adresse und denselben API-Schlüssel ein. Der normale Workspace-Stamm listet **All**, **Documents**, **Videos**, **Images**, **Shared** und **Deleted**. Öffnen Sie **All** für den echten Dateibaum und ein Upload-Ziel.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-collections-2026-10-11.webp" alt="Verbundener nativer Cyberduck-Client mit All, Deleted, Documents, Images, Shared und Videos im Test-Workspace-Stamm." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>Der normale Verbindungsstamm listet sechs Sammlungen. Öffnen Sie <strong>All</strong> für den beschreibbaren Dateibaum. Die fünf anderen Sammlungen sind nur lesende Ansichten. <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Testübertragung prüfen

1. **Ziel in All wählen.** Nutzen Sie **All** direkt für den normalen Workspace-Stamm oder öffnen Sie einen Unterordner. Ein Testordner lässt sich mit passendem API-Schlüssel und Rollenrecht erstellen. Verbindungsstamm und fünf virtuelle Ansichten sind keine Upload-Ziele.
2. **Testdatei hochladen.** Wählen Sie in Cyberduck **File → Upload…** und die eindeutig benannte lokale Datei. Warten Sie, bis die Übertragung abgeschlossen ist. Ersetzen Sie bei diesem ersten Test keinen bestehenden Dateinamen.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-files-2026-10-11.webp" alt="Cyberduck in All mit Upload-Testdatei webdav-upload-check.txt, ihren 58 Bytes und separatem Ordner WebDAV checks." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>Der Testupload erscheint im Stamm von <strong>All</strong> als <strong>webdav-upload-check.txt</strong>. Neben dem Namen steht die Größe von 58 Bytes. <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

3. **In dosya prüfen.** Öffnen Sie **Dateien** im selben Workspace und Ordner. Laden Sie die Liste bei Bedarf neu und prüfen Sie Dateinamen und Größe. Die WebDAV-Sammlung **All** entspricht dem normalen Workspace-Dateibaum. Sie ist kein zusätzlicher Ordner in der Web-App.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-destination-2026-10-11.webp"><img src="/screenshots/webdav-destination-2026-10-11.webp" alt="dosya-Dateiansicht mit derselben, über den nativen WebDAV-Client hochgeladenen Testdatei webdav-upload-check.txt." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfen Sie <strong>denselben Workspace und dasselbe Ziel</strong> in dosyas Dateiansicht. Diese Testdatei wurde über die WebDAV-Sammlung All in den normalen Workspace-Stamm hochgeladen. <a href="/screenshots/webdav-destination-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

4. **Heruntergeladene Kopie prüfen.** Laden Sie die Testdatei mit dem Client an einen separaten lokalen Speicherort herunter. Öffnen Sie die Kopie und prüfen Sie, ob es sich um die erwartete Datei handelt, bevor Sie die Verbindung für weitere Aufgaben nutzen.

## Erwartetes Ergebnis

Der Client zeigt die gewünschten Workspace-Ordner. Mit nötigen Berechtigungen erscheint die Testdatei im Client unter **All** und in dosyas Liste **Dateien**. Ihre Downloadkopie entspricht der Quelle.

Durch das Trennen wird die Clientverbindung beendet. Es entfernt keine Cloud-Dateien und widerruft keinen API-Schlüssel. Verbinden Sie bei Bedarf mit gespeicherter Adresse und Zugangsdaten neu. Eine WebDAV-Verbindung erstellt allein weder Desktop-Ordnersynchronisierungspaar noch garantierte Offline-Kopien. Siehe [Desktop-Ordnersynchronisierung](/desktop/sync-folder) für diesen Dateiablauf.

## Ordnerbeschränkte API-Schlüssel und weitere Grenzen

Wählen Sie bei Erstellung eines Workspace-gebundenen API-Schlüssels **Ordner auswählen…**, wird dieser Ordner der Verbindungsstamm. Seine Kinder erscheinen direkt, ohne normale Sammlung **All** und virtuelle Ansichten. Nutzen Sie die kopierte Workspace-Mount-Adresse. Hängen Sie den Ankernamen nicht erneut davor an. Ordnergebundene API-Schlüssel funktionieren über WebDAV und S3-Gateway, nicht über REST-API oder SFTP. Landet der Anker im Papierkorb, ist die Verbindung bis zur Wiederherstellung nicht verfügbar.

API-Schlüssel erweitern keine Workspace-Rollenberechtigungen. Erfolgreiche Anmeldung garantiert daher weder Upload-, Ordnererstellungs-, Verschiebe- noch Löschberechtigung. Gültigkeit, Protokollauswahl, erlaubte Adressen, Aktivzeiten, Nutzungslimits und Workspace-Speichergrenzen gelten ebenfalls.

Diese Anleitung gilt für Cyberduck. Finder- oder Explorer-Mounts haben andere Bedienelemente und Clientverhalten. Nutzen Sie dafür das bestehende [WebDAV-Mount-Tutorial](https://dosya.dev/tutorials/mount-your-storage-with-webdav/) und die [Protokollreferenz](https://dosya.dev/developer/webdav/).


## Übertragungsverhalten und Wiederherstellungsgrenzen

Ein neues erfolgreiches WebDAV-PUT ergibt **201**, Ersetzen am selben Pfad **204** samt neuer dosya-Dateiversion. Beide tragen einen ETag. Namenskollision ist daher keine harmlose Duplikatprüfung. Prüfen Sie das Ziel vor Freigabe einer Client-Überschreibabfrage. Standardmäßig werden 10 Versionen aufbewahrt, sofern sich die Grenze nicht durch die Workspace-Einstellungen ändert. Alte Versionen von Free-Inhabern werden nach sieben Tagen bereinigt. Eine Sicherung nur im Versionsverlauf ist keine bleibende unabhängige Kopie.

WebDAV-Uploads brauchen **Content-Length**. Fehlende Länge ergibt **411** mit **Content-Length header is required**, eine abweichende Inhaltslänge führt zu 400. Der Elternordner muss bestehen, sonst meldet PUT **409 Parent folder does not exist**. Workspace-Endungsrichtlinie, maximale Dateigröße und Speicherkontingent gelten neben expliziten API-Schlüssel-/Rollenbytegrenzen. Größenablehnung kann 413, fehlender Speicher 507 sein. Die Werte stammen aus Ihrer aktuellen Richtlinie, nicht aus einer allgemeinen WebDAV-Uploadgrößenzusage.

GET unterstützt bei Downloads einen Bytebereich mit **206** und **Content-Range**. Ein ungültiger Bereich ergibt **416**. GET prüft Datei-/Download-Zugriff und Sperren vor der Byteausgabe. Jeder Downloadstream kann Übertragungsslot und tägliches Egress-Kontingent belegen. HEAD oder 304 ohne Inhalt ist kein Dateidownload. Öffnet Ihr Client mehrere Bereichsstreams je Datei, senkt allein weniger Dateiparallelität nicht unbedingt die Streamparallelität. Senken Sie parallele Clientübertragungen/Bereichsanfragen bei expliziter Limitablehnung.

Kostenlose und bezahlte Tarife können WebDAV nutzen. Tarife setzen am WebDAV-Zugang keine Grenzen für die Zahl der Anfragen oder die Parallelität. Explizite API-Schlüssel-/Rollengrenzen und tägliches Tarif-Egress gelten weiter. Unabhängige Anfragegrenzen sind **600 Anfragen/Minute je Person** und **1.200 je IP**. 429 kann **Retry-After** enthalten. Beachten Sie es vor Wiederholung, statt schnell neu zu verbinden. Erfolgreiche Authentifizierung umgeht keine Aktivzeit- oder Adressbedingung.

Löschen über einen Vollzugriffsclient ist eine Cloud-Aktion. Geeignete Dateien und Ordnerteilbäume landen im Papierkorb, ihre Freigabelinks werden widerrufen. Ihre Rolle erlaubt eventuell nur eigene Dateien. Ordner mit Inhalten mehrerer Inhaber können abgelehnt werden. Papierkorbbytes belegen bis zur endgültigen Löschung Speicher. Der Tarif des jeweiligen Inhabers bestimmt die automatische Aufbewahrung: sieben Tage bei Free und 30 bei anderen Tarifen. Cron verarbeitet nach dem Fristende. Endgültiges Löschen ist nicht rückgängig zu machen. Wiederherstellung erzeugt keine widerrufene Freigabe-URL neu. Die WebDAV-Ansicht **Deleted** ist nur lesend. Nutzen Sie dosyas Papierkorbsteuerung zum Wiederherstellen oder endgültigen Entfernen.

## Genaue Verbindungsablehnungen

| Status und Antwort | Prüfung |
| --- | --- |
| 401 **Unauthorized**, mit `WWW-Authenticate: Basic realm="dosya.dev"` | Fehlendes/fehlerhaftes Basic, falsche Inhaber-E-Mail, ungültiger, abgelaufener oder widerrufener API-Schlüssel oder WordPress-Website-Schlüssel. Bei der E-Mail wird nicht zwischen Groß- und Kleinschreibung unterschieden. Das volle Passwort beginnt mit `dos_`. |
| 500 **Internal Server Error** bei Authentifizierung | Ausfall des Zugangsdaten-Speichers unterscheidet sich von falschem Passwort. Warten Sie vor Austausch gültiger Zugangsdaten. |
| 403 **This API key is not permitted to use WebDAV** | Protokollauswahl schließt diesen Zugang aus. |
| 403 **This API key is pinned to a different workspace** | Mount-Workspace passt nicht zur API-Schlüsselbindung. |
| 403 **Not a member of this workspace** | Neben API-Schlüsselbesitz braucht es Workspace-Mitgliedschaft. |
| 403 **This API key is anchored outside your permitted folder** | API-Schlüsselstamm und engere Mitgliedsordnerbeschränkung passen nicht zusammen. |
| 403 **This API key's anchor folder is no longer available** | Gewählter Ordner wurde entfernt oder gelöscht. Stellen Sie den erlaubten Anker wieder her oder erstellen Sie passenden Ersatz. |
| 403 **This role is not permitted to use WebDAV** | Bitten Sie Workspace-Inhaber oder Admin um WebDAV-Zugriff. |
| 403 **API key scope 'read' cannot upload files** | Behalten Sie nur lesenden Zugriff oder erstellen Sie einen getrennten Upload-Client mit passendem Umfang. |
| 423 **Locked** | Datei, übergeordneter Ordner oder Ziel ist gesperrt. Lösen Sie die Sperre in dosya, statt Überschreiben erneut zu versuchen. |

Der Zugang prüft zuerst Pfad/Konfiguration und IP-Drosselung. Danach folgen Authentifizierung, Protokoll und Bedingungen/Nutzung des API-Schlüssels, Personendrosselung, Workspace/Mitgliedschaft/Ordneranker sowie Rollen, bevor methodenspezifische Dateiberechtigungen geprüft werden. Eine behobene Ursache kann daher eine weitere gültige Grenze zeigen. Verborgene Ressourcen und alle untergeordneten Elemente gelten ohne Sichtzugriff als fehlend. Geratene Pfade erweitern keinen Mount.

## Fehlerbehebung

**Wiederholte Passwortabfrage oder Unauthorized.** Nutzen Sie Inhaber-Konto-E-Mail und vollständigen API-Schlüssel. Prüfen Sie Gültigkeitsende und Widerruf. Kopierte Namen oder Präfixe reichen nicht. Ersetzen Sie verlorene Zugangsdaten unter Profil → API-Schlüssel, aktualisieren Sie den Client und widerrufen Sie gegebenenfalls die alten.

**Client meldet Forbidden.** Prüfen Sie **Berechtigung**, **Protokolle** und **Bereich** des API-Schlüssels sowie den WebDAV-Zugriff Ihrer Workspace-Rolle. Workspace-gebundene API-Schlüssel erreichen keinen anderen Workspace. Adress- und Zeitplanregeln können gültige Zugangsdaten ablehnen. Bitten Sie bei nötigen Rollenänderungen den Workspace-Inhaber oder Admin.

**Auflisten geht, Upload nicht.** Nutzen Sie normal **All** oder einen Unterordner. **Documents**, **Videos**, **Images**, **Shared** und **Deleted** sind nur lesende Ansichten. Prüfen Sie nur lesenden API-Schlüsselumfang, Rollen-Upload-Berechtigung sowie Zielsperre oder erreichte Grenzen. Fehlende Elternordner müssen zuerst erstellt werden.

**Nur Kinder eines Ordners, kein All.** Prüfen Sie Ordnerbeschränkung von API-Schlüssel oder Workspace-Mitgliedschaft. Der Ordner ist der Verbindungsstamm. Er erscheint erwartungsgemäß nicht in seiner eigenen Liste.

**Server oder Workspace nicht gefunden.** Kopieren Sie die aktuelle Adresse von der Integrationsseite des gewünschten Workspaces. Behalten Sie Workspace-ID und ganzen Pfad, statt nur Host oder geratenem Workspace-Namen. Meldet der Dienst Wartung oder Anfragelimit, warten Sie die angegebene Frist.

**Client zeigt Zertifikatswarnung.** Stoppen Sie und prüfen Sie kopierte HTTPS-Adresse sowie gewünschten Host. Umgehen Sie keine ungeklärte Zertifikatswarnung für eine Produktionsverbindung. Notieren Sie die Meldung für den privaten Support.

**Client zeigt Erfolg, Ziel fehlt.** Prüfen Sie aktiven Workspace und Ordner in beiden Oberflächen. Erneuern Sie Listen und prüfen Sie Client-Übertragungsergebnis. Prüfen Sie das tatsächliche Ziel und die heruntergeladene Kopie, statt sich nur auf eine Verbindungs- oder Abschlussmeldung zu verlassen.

Bleibt der Fehler, kontaktieren Sie [privaten Support](https://app.dosya.dev/support) mit Client/Version, Protokoll, Aktion und Fehlermeldung. Lassen Sie vollen API-Schlüssel, Passwortfeld, Autorisierungsheader und vertrauliche Dateinamen aus weitergegebenen Aufnahmen weg.

## Häufige Fragen

### Nutze ich mein dosya-Kontopasswort?

Nein. Nutzen Sie Konto-E-Mail als Anmeldenamen und vollständigen API-Schlüssel als Passwort. Er muss WebDAV erlauben.

### Kann ich nach Documents oder Images hochladen?

Diese Sammlungen am Workspace-Stamm sind bei normalen Verbindungen nur lesende Ansichten. Laden Sie nach **All** oder in einen gewünschten Unterordner hoch.

### Kann ich diesen Client auf einen Ordner begrenzen?

Ja. Wählen Sie Workspace und Ordner bei der API-Schlüsselerstellung. Der Ordner wird Verbindungsstamm. Workspace-weite Sammlungen erscheinen nicht.

### Verbindet das meinen Vault?

Nein. WebDAV zeigt normale Workspace-Dateien. Nutzen Sie für Vault-Inhalte dosyas Vault-Dateiablauf.

## Weitere Anleitungen

- [API-Schlüssel verwalten](/developers/api-key)
- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [Frühere Dateiversion wiederherstellen](/files/version-history)
- [WebDAV-Protokollreferenz](https://dosya.dev/developer/webdav/)
- [Was WebDAV ist und wann es passt](https://dosya.dev/blog/what-is-webdav/)

---
{
  "articleId": "hc-webdav-connect",
  "locale": "de",
  "revision": 2,
  "title": "dosya mit WebDAV verbinden",
  "summary": "Richten Sie dosya-WebDAV anhand geprüfter Ansichten in Cyberduck mit API-Schlüssel und Workspace-Pfad ein. Prüfen Sie die Bytes und die genauen Grenzen für Zugriff, Übertragung und Wiederherstellung.",
  "category": "integrations",
  "articleSlug": "webdav",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-10-14 anhand der lokalen Repository-Implementierung und der Tests geprüft. Am 2026-10-11 wurden die aktuelle Schlüsselerstellung in der Web-Oberfläche und der native Cyberduck 9.5.4 unter macOS gegen eine isolierte API/D1/R2 aus dem aktuellen Quellcode über einen lokalen HTTPS-Transport geprüft. Ein an den Workspace gebundener Schlüssel mit Full access, beschränkt auf WebDAV, listete alle sechs Sammlungen, erstellte einen Testordner, lud eine 58-Byte-Testdatei nach All hoch und lud sie über den nativen Client herunter. Sowohl der API-/Cloud-Download als auch der native Download stimmten mit den Originalbytes überein. Protokollprüfungen bestätigten die Ablehnungen nur lesender Stamm- und intelligenter Ansichten, die Zurückweisung ungültiger Schlüssel und den Ausschluss von REST. Vier bestehende Integrationstestsuiten bestanden 37 Tests ohne Wiederholungen für Methoden, Rollenzugriff, Ordneranker und benannte Mounts. Das bekannte lokale Testzertifikat wurde für jede Verbindung akzeptiert, ohne dauerhaftes Vertrauen zu installieren; das Zertifikatsverhalten in der Produktivumgebung wurde nicht zertifiziert. Finder, Windows Explorer, Linux-Mounts, andere Client-Versionen, native gebundene oder nur lesende Mounts und die Produktivumgebung bleiben ungeprüft. Alle Aufnahmen verwenden Testkonten und echte Bedienelemente. Bild und wiederholter Text wurden mit den bestehenden Aufgabenanweisungen und dem Screenshot-Thema dieser Anleitung abgeglichen; Migration: apps/help/scripts/rewrite-task-copy.mjs. Kein Produktverhalten und keine Bilddateien geändert. Ergänzende Prüfung des aktuellen Quellcodes: src/pages/developer/webdav.astro; apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/lib/webdav/path-resolver.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/lib/files/purge.ts; apps/cron/src/index.ts. Offizielle Referenz: https://docs.cyberduck.io/protocols/webdav/. Externe Befehle stammen aus dem Quellcode und wurden, wo angegeben, an temporären lokalen Testumgebungen geprüft; keine Zugangsdaten der Produktivumgebung und keine entfernten Schreibvorgänge verwendet. Bestehende Aufnahmen behalten ihren ursprünglichen Prüfumfang. Belege zu Wiederherstellung und Widerruf von Freigaben: apps/api/src/pages/api/files/[id]/index.ts; apps/api/src/lib/repo/repo-d1/files.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/lib/webdav/views.ts.",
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
    "Ordner All",
    "Netzlaufwerk",
    "Workspace-Adresse"
  ],
  "sourceRevision": 5,
  "sourceHash": "3304b7fdaac2aa1703ac29addb36c49dc4a255cfe354aaf9f1f9e95d674ff7e5"
}
---
Öffnen Sie im gewünschten Workspace **Integrations → WebDAV** und kopieren Sie die angezeigte Adresse. Verbinden Sie sich über **WebDAV over HTTPS**: Anmeldename ist Ihre Konto-E-Mail, Passwort der vollständige API-Schlüssel `dos_…`. Bei einer normalen Workspace-Verbindung öffnen Sie vor dem Hochladen **All**. Die übrigen Sammlungen auf der obersten Ebene der Verbindung sind schreibgeschützte Ansichten.

## Vor dem Start

- Melden Sie sich in dosya an und wählen Sie den gewünschten Workspace. Ihre Rolle muss WebDAV und die vorgesehenen Dateiaktionen erlauben.
- Sie benötigen einen WebDAV-Client, der HTTPS und die Anmeldung mit Name und Passwort unterstützt. Diese Anleitung verwendet Cyberduck unter macOS; in anderen Clients heißen die Felder womöglich anders.
- Entscheiden Sie, ob Sie nur auflisten und herunterladen oder zusätzlich Dateien hochladen und verwalten möchten. Verwenden Sie für diesen Client einen eigenen API-Schlüssel, damit Sie ihn unabhängig ersetzen oder widerrufen können.
- Legen Sie eine unbedenkliche Testdatei mit eindeutigem Namen bereit. Behalten Sie das lokale Original, bis Sie das Ergebnis am Ziel geprüft haben.
- Über die Verbindung erreichen Sie die normalen Workspace-Dateien. Der Vault hat einen eigenen Dateiablauf und ist über WebDAV nicht erreichbar.

## Schritte: API-Schlüssel für den Client erstellen

1. **Profil → API-Schlüssel öffnen.** Wählen Sie **API-Schlüssel erstellen**. Geben Sie unter **Verwendungszweck** einen aussagekräftigen Namen ein, etwa aus Client und Rechner.
2. **Mögliche Aktionen wählen.** **Read only** genügt zum Auflisten und Herunterladen. Für die Upload-Schritte dieser Anleitung brauchen Sie **Vollzugriff**; damit können Sie im erreichbaren Bereich des Kontos auch verschieben und löschen. Mit **Nur Upload** lassen sich keine Ordner auflisten, daher eignet es sich nicht für diesen Dateiablauf.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-permission-2026-10-11.webp"><img src="/screenshots/webdav-key-permission-2026-10-11.webp" alt="Formular „New API key“ mit einem WebDAV-Client-Testnamen und den Berechtigungen Read only, Upload only und Full access." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Wählen Sie die Berechtigung passend zur Aufgabe. Diese Testaufnahme nutzt <strong>Full access</strong> für eine Upload-Prüfung. <strong>Read only</strong> genügt zum Auflisten und Herunterladen. <a href="/screenshots/webdav-key-permission-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

3. **Protokolle und Workspace begrenzen.** Öffnen Sie **Einschränkungen und Gültigkeit**. Wählen Sie unter **Worauf darf er zugreifen? → Protokolle** **Nur ausgewählte** und markieren Sie **WebDAV**. Wählen Sie den gewünschten **Workspace**. Prüfen Sie außerdem gesetzte Grenzen für Gültigkeit, Adressen, Zeitplan und Nutzung, denn diese gelten auch im Client.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp"><img src="/screenshots/webdav-key-restrictions-2026-10-11.webp" alt="API-Schlüsselbeschränkungen mit gewählter Option Only the ones I pick, markiertem WebDAV und gewähltem Test-Workspace." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Dieser Test-API-Schlüssel erlaubt <strong>WebDAV</strong> in einem Workspace. Protokoll und Workspace schränken Sie unabhängig voneinander ein. <a href="/screenshots/webdav-key-restrictions-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

4. **Erstellen und privat sichern.** Prüfen Sie die Zusammenfassung des Formulars und wählen Sie **Schlüssel erstellen**. Kopieren Sie den vollständigen API-Schlüssel aus dem folgenden Dialog, bevor Sie **Fertig** wählen. Er wird nur einmal angezeigt. Der gespeicherte Name und das Präfix in der Liste reichen nicht aus, um einen Client zu authentifizieren. Siehe [API-Schlüsselverwaltung](/developers/api-key).

## Schritte: mit dem Workspace verbinden

1. **Workspace-Adresse kopieren.** Kehren Sie zu **Integrations → WebDAV** zurück. Kopieren Sie die vollständige URL unter **Endpunkt und Zugangsdaten**, einschließlich Pfad und abschließendem Schrägstrich. Die Workspace-ID bestimmt den Workspace, der Namensteil benennt die Verbindung. Kodierte Leerzeichen wie `%20` müssen erhalten bleiben.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-endpoint-2026-10-11.webp"><img src="/screenshots/webdav-endpoint-2026-10-11.webp" alt="dosya-WebDAV-Integrationsseite mit Test-Workspace-Endpunkt und Hinweisen zur Konto-E-Mail-/API-Schlüsselauthentifizierung." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Kopieren Sie die Adresse für den <strong>aktuell gewählten Workspace</strong>. Die Konto-E-Mail ist der Anmeldename, der API-Schlüssel das Passwort. <a href="/screenshots/webdav-endpoint-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

2. **Client-Verbindungsdialog öffnen.** Wählen Sie in Cyberduck **Open Connection** und **WebDAV (HTTPS)**. In anderen Versionen heißt der sichere WebDAV-Eintrag **WebDAV (HTTP/SSL)**. Hinweise zur HTTPS-Authentifizierung finden Sie in [Cyberducks WebDAV-Dokumentation](https://docs.cyberduck.io/protocols/webdav/).
3. **Adresse und Zugangsdaten eingeben.** Akzeptiert der Client eine vollständige URL, fügen Sie die kopierte Adresse ein. Verlangt er getrennte Angaben, füllen Sie die Felder wie unten beschrieben aus. In Cyberduck gehört der Pfad in **Path**, getrennt von **Server**.

| Feld | Eingabe |
| --- | --- |
| Protocol | WebDAV über HTTPS |
| Server | `api.dosya.dev` |
| Port | `443` |
| Path | Alles nach dem Host in der kopierten URL, einschließlich `/webdav/mount/…/` |
| Username | E-Mail des Kontos, dem der API-Schlüssel gehört |
| Password | Vollständiger API-Schlüssel (`dos_…`) |

Aktivieren Sie **Anonymous Login** nicht. Ins Passwortfeld gehört der API-Schlüssel, weder Ihr Kontopasswort noch das Passwort eines Freigabelinks. Speichern Sie die Zugangsdaten nur dann im privaten Speicher des Clients, wenn das auf diesem Rechner vertretbar ist.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Cyberduck-Verbindungsdialog für WebDAV (HTTPS) mit getrennten Feldern Server, Port, Username, maskiertem Password und Path." width="1040" height="750" loading="lazy" decoding="async" /></a>
  <figcaption>Der native Dialog trennt <strong>Server</strong> und <strong>Path</strong>. Diese Aufnahme nutzt einen lokalen Testserver. Nutzen Sie für dosya <strong>api.dosya.dev</strong>, Port <strong>443</strong> und den kopierten Pfad. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

4. **Verbinden und prüfen.** Wählen Sie **Connect**. Fragt der Client erneut nach der Anmeldung, geben Sie dieselbe E-Mail-Adresse und denselben API-Schlüssel ein. Auf der obersten Ebene eines normalen Workspaces erscheinen **All**, **Documents**, **Videos**, **Images**, **Shared** und **Deleted**. Öffnen Sie **All**, um den echten Dateibaum zu sehen und ein Upload-Ziel zu wählen.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-collections-2026-10-11.webp" alt="Verbundener nativer Cyberduck-Client mit All, Deleted, Documents, Images, Shared und Videos im Test-Workspace-Stamm." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>Auf der obersten Ebene einer normalen Verbindung erscheinen sechs Sammlungen. Den beschreibbaren Dateibaum finden Sie unter <strong>All</strong>. Die fünf anderen Sammlungen sind schreibgeschützte Ansichten. <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Testübertragung prüfen

1. **Ziel in All wählen.** Laden Sie direkt in **All** hoch, also auf die oberste Ebene des Workspaces, oder öffnen Sie einen Unterordner. Erlauben API-Schlüssel und Rolle es, können Sie auch einen Testordner anlegen. Die oberste Ebene der Verbindung und die fünf virtuellen Ansichten sind keine Upload-Ziele.
2. **Testdatei hochladen.** Wählen Sie in Cyberduck **File → Upload…** und dann die lokale Testdatei mit dem eindeutigen Namen. Warten Sie, bis die Übertragung abgeschlossen ist. Überschreiben Sie bei diesem ersten Test keine vorhandene Datei gleichen Namens.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-files-2026-10-11.webp" alt="Cyberduck in All mit Upload-Testdatei webdav-upload-check.txt, ihren 58 Bytes und separatem Ordner WebDAV checks." width="2200" height="1600" loading="lazy" decoding="async" /></a>
  <figcaption>Die Testdatei erscheint auf der obersten Ebene von <strong>All</strong> als <strong>webdav-upload-check.txt</strong>. Neben dem Namen steht die Größe von 58 Bytes. <a href="/screenshots/webdav-cyberduck-files-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

3. **In dosya prüfen.** Öffnen Sie **Dateien** und dort denselben Workspace und Ordner. Laden Sie die Liste bei Bedarf neu und prüfen Sie Dateinamen und Größe. Die WebDAV-Sammlung **All** ist der normale Dateibaum des Workspaces und kein zusätzlicher Ordner in der Web-App.

<figure class="help-screenshot">
  <a href="/screenshots/webdav-destination-2026-10-11.webp"><img src="/screenshots/webdav-destination-2026-10-11.webp" alt="dosya-Dateiansicht mit derselben, über den nativen WebDAV-Client hochgeladenen Testdatei webdav-upload-check.txt." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfen Sie <strong>denselben Workspace und dasselbe Ziel</strong> in dosyas Dateiansicht. Diese Testdatei wurde über die WebDAV-Sammlung All auf die oberste Ebene des Workspaces hochgeladen. <a href="/screenshots/webdav-destination-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

4. **Heruntergeladene Kopie prüfen.** Laden Sie die Testdatei mit dem Client an einen separaten lokalen Speicherort herunter. Öffnen Sie die Kopie und prüfen Sie, ob es sich um die erwartete Datei handelt, bevor Sie die Verbindung für weitere Aufgaben nutzen.

## Erwartetes Ergebnis

Der Client zeigt die Ordner des gewünschten Workspaces. Sofern die nötigen Berechtigungen vorliegen, erscheint die Testdatei im Client unter **All** und in dosya unter **Dateien**. Die heruntergeladene Kopie stimmt mit der Quelle überein.

Wenn Sie die Verbindung trennen, endet nur die Sitzung im Client: Cloud-Dateien bleiben erhalten und der API-Schlüssel wird nicht widerrufen. Mit der gespeicherten Adresse und den Zugangsdaten verbinden Sie sich bei Bedarf erneut. Eine WebDAV-Verbindung allein richtet weder ein Synchronisierungspaar der Desktop-App ein noch garantiert sie Offline-Kopien. Dafür gibt es die [Desktop-Ordnersynchronisierung](/desktop/sync-folder).

## Ordnerbeschränkte API-Schlüssel und weitere Grenzen

Wählen Sie beim Erstellen eines an den Workspace gebundenen API-Schlüssels **Ordner auswählen…**, wird dieser Ordner zur obersten Ebene der Verbindung. Sein Inhalt erscheint direkt, ohne die Sammlung **All** und ohne virtuelle Ansichten. Verwenden Sie die kopierte Mount-Adresse des Workspaces, ohne den Namen des Ankerordners zusätzlich in den Pfad einzufügen. An einen Ordner gebundene API-Schlüssel funktionieren über WebDAV und das S3-Gateway, nicht über die REST-API oder SFTP. Liegt der Ankerordner im Papierkorb, ist die Verbindung bis zu seiner Wiederherstellung nicht verfügbar.

Ein API-Schlüssel erweitert nicht die Berechtigungen Ihrer Workspace-Rolle. Eine erfolgreiche Anmeldung bedeutet daher nicht, dass Sie hochladen, Ordner erstellen, verschieben oder löschen dürfen. Gültigkeit, Protokollauswahl, erlaubte Adressen, Aktivzeiten, Nutzungslimits und Speichergrenzen des Workspaces gelten ebenfalls.

Diese Anleitung gilt für Cyberduck. Mounts im Finder oder Explorer haben andere Bedienelemente und verhalten sich anders. Nutzen Sie dafür das bestehende [WebDAV-Mount-Tutorial](https://dosya.dev/tutorials/mount-your-storage-with-webdav/) und die [Protokollreferenz](https://dosya.dev/developer/webdav/).


## Übertragungsverhalten und Wiederherstellungsgrenzen

Ein erfolgreiches WebDAV-PUT auf einen neuen Pfad ergibt **201**, das Ersetzen am selben Pfad **204** samt neuer Dateiversion in dosya. Beide Antworten enthalten einen ETag. Ein gleicher Name ist daher keine harmlose Duplikatprüfung: Prüfen Sie das Ziel, bevor Sie eine Überschreibabfrage des Clients bestätigen. Standardmäßig werden 10 Versionen aufbewahrt, sofern die Workspace-Einstellungen keine andere Grenze festlegen. Bei Inhabern im Tarif Kostenlos werden ältere Versionen nach sieben Tagen bereinigt. Der Versionsverlauf allein ist keine dauerhafte, unabhängige Sicherungskopie.

WebDAV-Uploads benötigen **Content-Length**. Fehlt die Länge, antwortet der Server mit **411** und **Content-Length header is required**; stimmt die angegebene Länge nicht mit dem Inhalt überein, mit 400. Der übergeordnete Ordner muss existieren, sonst meldet PUT **409 Parent folder does not exist**. Neben ausdrücklichen Bytegrenzen von API-Schlüssel oder Rolle gelten die Dateiendungsrichtlinie des Workspaces, die maximale Dateigröße und das Speicherkontingent. Eine zu große Datei kann 413 auslösen, fehlender Speicher 507. Diese Werte ergeben sich aus Ihrer aktuellen Richtlinie. Unabhängig davon und vom Tarif darf ein einzelner WebDAV-Upload höchstens etwa 100 MB groß sein. Größere Dateien senden Sie über die Web-App oder den [S3-Endpunkt](/integrations/s3-connect).

GET unterstützt bei Downloads einen einzelnen Bytebereich und antwortet dann mit **206** und **Content-Range**. Ein ungültiger Bereich ergibt **416**. Bevor Bytes gesendet werden, prüft GET den Zugriff auf Datei und Download sowie Sperren. Jeder Download-Stream kann einen Übertragungsplatz und einen Teil des täglichen Egress-Kontingents belegen. HEAD oder eine 304-Antwort ohne Inhalt zählt nicht als Dateidownload. Öffnet Ihr Client mehrere Bereichsstreams pro Datei, sinkt die Zahl paralleler Streams nicht zwangsläufig, wenn Sie nur weniger Dateien gleichzeitig übertragen. Lehnt der Server eine Anfrage ausdrücklich wegen eines Limits ab, reduzieren Sie parallele Übertragungen und Bereichsanfragen im Client.

Kostenlose und bezahlte Tarife können WebDAV nutzen. Die Tarife begrenzen am WebDAV-Zugang weder die Zahl der Anfragen noch die Parallelität. Ausdrückliche Grenzen von API-Schlüssel oder Rolle und das tägliche Egress-Kontingent des Tarifs gelten weiterhin. Unabhängig davon gelten Anfragegrenzen von **600 Anfragen/Minute je Person** und **1.200 je IP**. Eine 429-Antwort kann **Retry-After** enthalten. Warten Sie die angegebene Zeit ab, statt sofort neu zu verbinden. Auch nach erfolgreicher Authentifizierung gelten Aktivzeit- und Adressbedingungen.

Wenn Sie in einem Client mit Vollzugriff löschen, wirkt das in der Cloud: Zulässige Dateien und Ordner samt Inhalt landen im Papierkorb, ihre Freigabelinks werden widerrufen. Möglicherweise erlaubt Ihre Rolle das nur für eigene Dateien; Ordner mit Inhalten mehrerer Inhaber können abgelehnt werden. Dateien im Papierkorb belegen bis zur endgültigen Löschung Speicher. Wie lange sie automatisch aufbewahrt werden, bestimmt der Tarif des jeweiligen Inhabers: sieben Tage im Tarif Kostenlos, 30 Tage in anderen Tarifen. Nach Fristende verarbeitet ein Cron-Job sie. Endgültiges Löschen lässt sich nicht rückgängig machen. Widerrufene Freigabelinks kommen beim Wiederherstellen nicht zurück. Die WebDAV-Ansicht **Deleted** ist schreibgeschützt. Zum Wiederherstellen oder endgültigen Entfernen nutzen Sie den Papierkorb in dosya.

## Abgelehnte Verbindungen im Detail

| Status und Antwort | Prüfung |
| --- | --- |
| 401 **Unauthorized**, mit `WWW-Authenticate: Basic realm="dosya.dev"` | Basic-Anmeldedaten fehlen oder sind fehlerhaft, die E-Mail des Inhabers ist falsch, der API-Schlüssel ist ungültig, abgelaufen oder widerrufen, oder es wurde ein WordPress-Website-Schlüssel verwendet. Bei der E-Mail spielt Groß- und Kleinschreibung keine Rolle. Das vollständige Passwort beginnt mit `dos_`. |
| 500 **Internal Server Error** bei Authentifizierung | Der Speicher für Zugangsdaten ist ausgefallen; das ist etwas anderes als ein falsches Passwort. Warten Sie, bevor Sie gültige Zugangsdaten austauschen. |
| 403 **This API key is not permitted to use WebDAV** | Die Protokollauswahl des API-Schlüssels schließt diesen Zugang aus. |
| 403 **This API key is pinned to a different workspace** | Der Workspace im Mount-Pfad ist nicht der, an den der API-Schlüssel gebunden ist. |
| 403 **Not a member of this workspace** | Ein eigener API-Schlüssel genügt nicht; Sie müssen auch Mitglied des Workspaces sein. |
| 403 **This API key is anchored outside your permitted folder** | Der Ankerordner des API-Schlüssels liegt außerhalb des Ordners, auf den Ihre Mitgliedschaft beschränkt ist. |
| 403 **This API key's anchor folder is no longer available** | Der gewählte Ordner wurde entfernt oder gelöscht. Stellen Sie den erlaubten Ankerordner wieder her oder erstellen Sie einen passenden Ersatz. |
| 403 **This role is not permitted to use WebDAV** | Bitten Sie den Workspace-Inhaber oder einen Admin um WebDAV-Zugriff. |
| 403 **API key scope 'read' cannot upload files** | Bleiben Sie beim Lesezugriff oder richten Sie für Uploads einen eigenen Client mit passendem Berechtigungsumfang ein. |
| 423 **Locked** | Die Datei, ein übergeordneter Ordner oder das Ziel ist gesperrt. Heben Sie die Sperre in dosya auf, statt das Überschreiben erneut zu versuchen. |

Der Zugang prüft zuerst Pfad und Konfiguration sowie die Drosselung pro IP. Danach folgen Authentifizierung, Protokoll, Bedingungen und Nutzung des API-Schlüssels, die Drosselung pro Person, Workspace, Mitgliedschaft und Ankerordner sowie die Rolle. Zuletzt folgen die Dateiberechtigungen der jeweiligen Methode. Ist eine Ursache behoben, kann daher die nächste gültige Grenze greifen. Ohne Sichtzugriff gelten verborgene Ressourcen samt allen untergeordneten Elementen als nicht vorhanden. Geratene Pfade erweitern einen Mount nicht.

## Fehlerbehebung

**Wiederholte Passwortabfrage oder Unauthorized.** Verwenden Sie die E-Mail des Kontos, dem der Schlüssel gehört, und den vollständigen API-Schlüssel. Prüfen Sie, ob der Schlüssel abgelaufen oder widerrufen ist. Ein kopierter Name oder ein Präfix reicht nicht. Ersetzen Sie verlorene Zugangsdaten unter Profil → API-Schlüssel, tragen Sie sie im Client neu ein und widerrufen Sie gegebenenfalls die alten.

**Client meldet Forbidden.** Prüfen Sie **Berechtigung**, **Protokolle** und **Bereich** des API-Schlüssels sowie den WebDAV-Zugriff Ihrer Workspace-Rolle. An einen Workspace gebundene API-Schlüssel erreichen keinen anderen Workspace. Regeln für Adressen und Zeitplan können auch gültige Zugangsdaten ablehnen. Muss Ihre Rolle geändert werden, wenden Sie sich an den Workspace-Inhaber oder einen Admin.

**Auflisten geht, Upload nicht.** Laden Sie bei einer normalen Verbindung in **All** oder einen Unterordner hoch. **Documents**, **Videos**, **Images**, **Shared** und **Deleted** sind schreibgeschützte Ansichten. Prüfen Sie, ob der API-Schlüssel nur Lesezugriff hat, ob Ihre Rolle hochladen darf, ob das Ziel gesperrt ist oder eine Grenze erreicht wurde. Fehlende übergeordnete Ordner müssen Sie zuerst anlegen.

**Nur Kinder eines Ordners, kein All.** Prüfen Sie, ob API-Schlüssel oder Workspace-Mitgliedschaft auf einen Ordner beschränkt sind. Dieser Ordner bildet die oberste Ebene der Verbindung und erscheint daher nicht in seiner eigenen Liste.

**Server oder Workspace nicht gefunden.** Kopieren Sie die aktuelle Adresse von der Integrationsseite des gewünschten Workspaces. Übernehmen Sie Workspace-ID und vollständigen Pfad, nicht nur den Host oder einen geratenen Workspace-Namen. Meldet der Dienst Wartungsarbeiten oder ein Anfragelimit, warten Sie die angegebene Zeit ab.

**Client zeigt Zertifikatswarnung.** Brechen Sie ab und prüfen Sie die kopierte HTTPS-Adresse und ob der Host stimmt. Übergehen Sie bei einer Verbindung zur Produktivumgebung keine ungeklärte Zertifikatswarnung. Notieren Sie die Meldung für den privaten Support.

**Client zeigt Erfolg, Ziel fehlt.** Prüfen Sie in beiden Oberflächen den aktiven Workspace und Ordner. Aktualisieren Sie die Listen und sehen Sie sich das Übertragungsergebnis im Client an. Prüfen Sie das tatsächliche Ziel und die heruntergeladene Kopie, statt sich nur auf eine Verbindungs- oder Abschlussmeldung zu verlassen.

Besteht der Fehler weiter, wenden Sie sich an den [privaten Support](https://app.dosya.dev/support) und nennen Sie Client und Version, Protokoll, Aktion und Fehlermeldung. Weitergegebene Aufnahmen dürfen weder den vollständigen API-Schlüssel noch das Passwortfeld, Autorisierungsheader oder vertrauliche Dateinamen zeigen.

## Häufige Fragen

### Nutze ich mein dosya-Kontopasswort?

Nein. Anmeldename ist Ihre Konto-E-Mail, Passwort der vollständige API-Schlüssel. Der Schlüssel muss WebDAV erlauben.

### Kann ich nach Documents oder Images hochladen?

Bei normalen Verbindungen sind diese Sammlungen auf der obersten Ebene des Workspaces schreibgeschützte Ansichten. Laden Sie in **All** oder einen Unterordner hoch.

### Kann ich diesen Client auf einen Ordner begrenzen?

Ja. Wählen Sie beim Erstellen des API-Schlüssels Workspace und Ordner. Der Ordner wird zur obersten Ebene der Verbindung, Workspace-weite Sammlungen erscheinen nicht.

### Verbindet das meinen Vault?

Nein. WebDAV zeigt normale Workspace-Dateien. Vault-Inhalte verwalten Sie über den Vault in dosya.

## Weitere Anleitungen

- [API-Schlüssel verwalten](/developers/api-key)
- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [Frühere Dateiversion wiederherstellen](/files/version-history)
- [WebDAV-Protokollreferenz](https://dosya.dev/developer/webdav/)
- [Was WebDAV ist und wann es passt](https://dosya.dev/blog/what-is-webdav/)

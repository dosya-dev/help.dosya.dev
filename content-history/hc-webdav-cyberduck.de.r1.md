---
{
  "articleId": "hc-webdav-cyberduck",
  "locale": "de",
  "revision": 1,
  "title": "Cyberduck mit WebDAV verbinden",
  "summary": "Speichern Sie ein Cyberduck-HTTPS-Lesezeichen mit genauen dosya-Mount-Angaben. Wählen Sie All oder einen Ordneranker und prüfen Sie beide Übertragungsrichtungen.",
  "category": "integrations",
  "articleSlug": "webdav-cyberduck",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Geprüft anhand von apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/path-resolver.ts; apps/api/src/lib/webdav/methods/propfind.ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/lib/repo/repo-d1/files.ts; src/pages/developer/cyberduck.astro. Native Aufnahmen und 58-Byte-Cyberduck-Test behalten die isolierte Quellcode-/macOS-Prüfung vom 2026-10-11 aus hc-webdav-connect. Keine neue Produktions- oder Windows-Client-Prüfung. Offizielle Referenzen: https://docs.cyberduck.io/protocols/webdav/; https://docs.cyberduck.io/cyberduck/bookmarks/; https://docs.cyberduck.io/cyberduck/connection/.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "WebDAV mit Cyberduck",
    "Protokoll-Clients nutzen",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "cce7d7c0ad43b1f8086646ee30ba14583d911df9fd3f757da92ba08b69290e8f"
}
---
Speichern Sie für dosya-Cloud-Speicher in Cyberduck ein Lesezeichen mit **WebDAV HTTPS** und der Adresse aus **Integrationen → WebDAV**. Die Anmeldung nutzt dosya-E-Mail und API-Schlüssel. Ein normaler Mount öffnet eine Sammlungsliste. **All** ist der beschreibbare Dateibaum.

## API-Schlüssel und Adresse vorbereiten

Wählen Sie vor **Integrationen → WebDAV** den Ziel-Workspace in der Web-App. Kopieren Sie die ganze Adresse unter **Endpunkt und Zugangsdaten** samt Pfad `/webdav/mount/…/` und abschließendem Schrägstrich. Die Workspace-ID bestimmt den Speicher, der letzte Namensteil benennt den Mount. Eine Freigabe-URL ist kein WebDAV-Endpunkt.

Geben Sie der Cyberduck-Verbindung dieses Rechners unter **Profil → API-Schlüssel → API-Schlüssel erstellen** einen erkennbaren Namen in **Verwendungszweck**. Wählen Sie **Nur lesbar** zum Durchsuchen/Herunterladen oder **Vollzugriff** für den Upload-Test. **Nur Upload** kann keine Ordner auflisten. Wählen Sie unter **Einschränkungen und Gültigkeit → Worauf darf er zugreifen? → Protokolle** **Nur ausgewählte**, markieren Sie **WebDAV** und binden Sie **Workspace** an den gewünschten Workspace. Wählen Sie **Schlüssel erstellen** und kopieren Sie das volle Geheimnis `dos_…` vor **Fertig**. Das gespeicherte Präfix reicht zur Anmeldung nicht aus. Das Geheimnis lässt sich nicht erneut anzeigen.

Ihre Rolle muss WebDAV und jede angefragte Dateiaktion erlauben. Vollzugriff erweitert keine Workspace-Berechtigungen eines Betrachters. Prüfen Sie Gültigkeit, erlaubte Adressen, Aktivzeiten und Nutzungslimits vor dem Speichern des Lesezeichens.

<figure class="help-screenshot"><a href="/screenshots/webdav-endpoint-2026-10-11.webp"><img src="/screenshots/webdav-endpoint-2026-10-11.webp" alt="dosya-WebDAV-Einrichtung mit Test-Workspace-Mount-Adresse und Hinweisen zu Konto-E-Mail und API-Schlüssel." width="1160" height="850" loading="lazy" decoding="async" /></a><figcaption>Der kopierte Mount-Pfad gehört zum gewählten Workspace. Behalten Sie den Pfad beim Übertragen der Adresse in die einzelnen Cyberduck-Felder bei. <a href="/screenshots/webdav-endpoint-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: Cyberduck-Lesezeichen erstellen

1. Öffnen Sie in Cyberduck die Ansicht **Bookmarks** und **Bookmark → New Bookmark**. Wählen Sie das sichere Protokoll **WebDAV (HTTPS)**. Manche Versionen nennen HTTPS **WebDAV (HTTP/SSL)**. Wählen Sie hier weder unverschlüsseltes HTTP noch FTP oder SFTP.
2. Geben Sie unter **Nickname** einen Namen für Workspace und Rechner ein. Nutzen Sie diese Angaben mit **Path** getrennt von **Server**.

| Lesezeichenfeld | Wert |
| --- | --- |
| **Server** | `api.dosya.dev` |
| **Port** | `443` |
| **Username** | dosya-Konto-E-Mail des API-Schlüsselinhabers |
| **Password, when prompted** | Vollständiges API-Schlüsselgeheimnis |
| **Path** | Ganzer Pfad nach dem Hostnamen im kopierten Endpunkt |
| **Anonymous Login** | Off |

3. Behalten Sie kodierte Pfadzeichen und Workspace-Label. Akzeptiert eine Version ganze URLs, prüfen Sie daraus gebildete Felder Server und Path vor dem Verbinden. Setzen Sie den API-Schlüssel weder in URL noch Lesezeichennamen.
4. Schließen Sie den Editor und öffnen Sie das Lesezeichen. Geben Sie den API-Schlüssel in die Passwortabfrage ein. Speichern Sie Zugangsdaten nur auf Rechnern mit vertrauenswürdigem Benutzerkonto. Cyberduck nutzt dafür macOS-Schlüsselbund oder Windows-Anmeldeinformationsverwaltung. Das Löschen des Lesezeichens widerruft kein Geheimnis.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Nativer Cyberduck-Dialog mit getrennten Feldern für HTTPS-Server, Port, Anmeldenamen und Pfad. Das Passwort ist maskiert." width="1040" height="750" loading="lazy" decoding="async" /></a><figcaption>Dieser geprüfte Dialog nutzte lokalen Testtransport. Ersetzen Sie für die echte Verbindung den Testserver durch api.dosya.dev. Nutzen Sie 443 und den kopierten Mount-Pfad. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Diese Verbindungsaufnahme zeigt Cyberduck 9.5.4 auf macOS mit isolierter aktueller dosya-API. Derselbe lokale Test listete sechs Sammlungen und übertrug eine 58-Byte-Datei. Er bestätigte weder Windows-Client noch Produktionszertifikate. Eine echte Verbindung muss das Zertifikat für `api.dosya.dev` prüfen. Klären Sie Zertifikats-/Hostnamenwarnungen vor Eingabe eines API-Schlüssels.

## Richtigen Stamm wählen

Normale Workspace-Lesezeichen listen **All**, **Documents**, **Videos**, **Images**, **Shared** und **Deleted**. Öffnen Sie vor Uploads **All**, dann den Zielordner. Mount-Stamm und fünf andere Sammlungen sind auch mit Vollzugriff nur lesend. **All** ist der echte Workspace-Dateibaum, kein zusätzlicher Ordner in dosyas Dateiansicht.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-collections-2026-10-11.webp" alt="Cyberduck am Test-Mount mit den Sammlungen All, Deleted, Documents, Images, Shared und Videos." width="2200" height="1600" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie All per Doppelklick für Ordner, die Cyberduck-Uploads annehmen. Deleted dient zum Durchsuchen, nicht als Wiederherstellungssteuerung. <a href="/screenshots/webdav-cyberduck-collections-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Nutzt der API-Schlüssel auch **Ordner auswählen…**, ist dieser Ordner der Stamm. Seine Kinder erscheinen direkt, ohne Sammlung All. Nutzen Sie dieselbe kopierte Workspace-Mount-URL und hängen Sie den Ankernamen nicht nochmals an. Wird der Anker in den Papierkorb gelegt, ist die Verbindung bis zur Wiederherstellung gesperrt. Workspace-Bindung allein bedeutet keinen Ordneranker.

## Upload und Download prüfen

1. Erstellen Sie eine kleine lokale Textdatei mit eindeutigem Namen wie `cyberduck-check-20261014.txt`. Behalten Sie das Original außerhalb des Downloadziels.
2. Öffnen Sie einen erlaubten Ordner unter **All** oder im gebundenen Stamm. Wählen Sie **File → Upload…**, die Testdatei und warten Sie auf den Übertragungsabschluss in Cyberduck. Stoppen Sie bei diesem ersten Test an jeder Überschreibabfrage.
3. Erneuern Sie die Clientliste. Öffnen Sie in dosya **Dateien** denselben Workspace/Ordner und vergleichen Sie Namen und Bytegröße. Fertige Clientübertragung allein belegt nicht das gewünschte Ziel.
4. Laden Sie die Remote-Testdatei in einen anderen lokalen Ordner. Vergleichen Sie Bytes mit dem Original per Dateivergleich oder SHA-256-Werkzeug. Bei nur lesenden Lesezeichen nutzen Sie statt Upload eine bekannte bestehende Datei.
5. Schließen und öffnen Sie das Lesezeichen erneut zur Pfadprüfung. Dies ist eine Online-Dateiverbindung, keine Offline-Ordnersynchronisierung.

## Erwartetes Ergebnis

Das Lesezeichen öffnet den gewünschten Stamm erneut. Die über Cyberduck heruntergeladene Testdatei entspricht dem Original. Ihre Cloud-Kopie liegt im selben dosya-Workspace. Speichern des Lesezeichens erstellt keine Offline-Sicherung.

## Grenzen und Folgen

WebDAV ist für kostenlose und bezahlte Konten verfügbar. Speicher, Workspace-Endungs- und Größenrichtlinien sowie ausdrückliche Rollen- und API-Schlüsselgrenzen gelten weiter. Tarifgrenzen umfassen weder WebDAV-Anfragen noch Parallelität am Zugang. Das tägliche Download-Egress bleibt relevant. Separate Drosselung erlaubt 600 Anfragen/Minute je Person und 1.200 je IP. Warten Sie bei **429** auf **Retry-After** und senken Sie parallele Übertragungen. Erneutes Verbinden behebt keine Drosselung.

Ein neuer Uploadpfad ergibt 201. Ersetzen ergibt 204 und eine neue dosya-Version. Standard sind 10 Versionen, sofern der Workspace nichts ändert. Versionen von Free-Inhabern unterliegen zusätzlich der Sieben-Tage-Bereinigung. Halten Sie vor bewusstem Überschreiben eine unabhängige Kopie. Clientlöschen legt geeignete Elemente in den Papierkorb und widerruft Freigabelinks. Papierkorb belegt bis zur endgültigen Löschung Speicher. Aufbewahrung: sieben Tage bei Free-Inhabern, 30 Tage bei anderen Tarifen. Endgültiges Löschen ist unumkehrbar. Wiederherstellung erzeugt keinen widerrufenen Freigabelink neu.

## Tatsächliche Ursache beheben

| Antwort | Behebung |
| --- | --- |
| **401 Unauthorized** oder erneute Passwortabfrage | Vollständiges Geheimnis, Inhaber-E-Mail, Gültigkeit und Widerruf prüfen. WordPress-Website-Schlüssel können WebDAV nicht authentifizieren. |
| **500 Internal Server Error** bei Anmeldung | Auf den Zugangsdaten-Dienst warten. Nicht annehmen, dass sich ein gültiges Geheimnis geändert hat. |
| **403 This API key is not permitted to use WebDAV** | WebDAV in den Protokollgrenzen wählen oder Ersatz für diesen Client erstellen. |
| **403 This role is not permitted to use WebDAV** | Workspace-Inhaber/Admin um Freigabe dieses Zugangs bitten. |
| **403 This API key is pinned to a different workspace** | Lesezeichenpfad an den gebundenen Workspace anpassen. |
| **411 Content-Length header is required** | Upload braucht Bytelänge. Clientmodus mit Längenangabe nutzen. |
| **409 Parent folder does not exist** | Aktualisieren und echtes Ziel unter All oder Ordneranker öffnen. |
| **423 Locked** | Datei-/Ordnersperre vor Wiederholung in dosya lösen. |
| **413** oder **507** | Gemeldete Größenablehnung oder verfügbaren Speicher prüfen. Lesezeichenänderung erhöht keine Workspace-Grenzen. |

Cyberduck kann Serverantworten in eigene Fehlerdialoge fassen. Notieren Sie Statuscode, Dateinamen und Zeitpunkt, aber keinen API-Schlüssel. Uploadfehler am Stamm verlangen Öffnen von **All**. Nur lesende virtuelle Ansichten werden durch erneutes Verbinden nicht beschreibbar.

## Zugriff dieses Rechners entfernen

Trennen Sie die Cyberduck-Sitzung und entfernen Sie das Lesezeichen bei Nichtgebrauch. Löschen Sie gespeicherte Zugangsdaten separat aus Schlüsselbundverwaltung oder **Systemsteuerung → Benutzerkonten → Anmeldeinformationsverwaltung → Windows-Anmeldeinformationen**. Widerrufen Sie den eigenen Cyberduck-API-Schlüssel in dosya unter **Profil → API-Schlüssel**, um erneute Nutzung zu verhindern. Lesezeichen- oder API-Schlüsselentfernung belässt Cloud-Dateien. Dateilöschen ist eine separate Cloud-Aktion.

## Weitere Anleitungen

- [WebDAV-Verbindung und Protokollverhalten](/integrations/webdav)
- [API-Schlüssel steuern](/developers/api-key)

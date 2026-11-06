---
{
  "articleId": "hc-webdav-map-windows",
  "locale": "de",
  "revision": 1,
  "title": "dosya-WebDAV unter Windows als Laufwerk einbinden",
  "summary": "Binden Sie die kopierte HTTPS-WebDAV-URL im Windows-Explorer ein. Prüfen Sie WebClient-Grenzen und den richtigen Dateibaum, ohne getestete Kompatibilität vorauszusetzen.",
  "category": "integrations",
  "articleSlug": "webdav-map-windows",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokalen Quellcode am 2026-10-14 geprüft: apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/path-resolver.ts; apps/api/src/lib/webdav/methods/propfind.ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/lib/repo/repo-d1/files.ts. Native Windows-Einbindung nicht getestet. Ablaufgrafik zeigt quellenbasierte Schritte, keine Windows-Oberfläche. Offizielle Referenzen: https://learn.microsoft.com/en-us/iis/publish/using-webdav/using-the-webdav-redirector; https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows; https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features; https://docs.cyberduck.io/cyberduck/bookmarks/.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "WebDAV unter Windows einbinden",
    "WebDAV als Netzlaufwerk nutzen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "789ec750f0aa2b2340257ab1da427195fe6aca27acc04f0c35a3d3ba5b275708"
}
---
Der Windows-Explorer kann HTTPS-WebDAV-Adressen einbinden, wenn **WebClient**-Dienst und Redirector verfügbar sind. Nutzen Sie die volle dosya-Mount-URL und einen API-Schlüssel als Passwort. Microsoft hat WebClient abgekündigt. Der integrierte Weg hängt daher von Windows-Installation und Richtlinien ab. [Cyberduck](/integrations/webdav-cyberduck) ist eine Alternative bei fehlendem Redirector.

Diese Anleitung verbindet Microsofts dokumentierte WebDAV-Einbindung mit aktuellen Explorer-Bedienelementen. Sie wurde nicht gegen dosya auf einem Windows-Rechner erprobt. Die Grafik ist ein Ablaufdiagramm, kein aufgenommener Windows-Dialog.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-light-href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-dark-href="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-map-windows-process-2026-10-14.webp" alt="Windows-WebDAV: WebClient prüfen, kopierte HTTPS-URL als Laufwerk einbinden, mit E-Mail und API-Schlüssel anmelden und den All-Dateibaum prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Durch das Einbinden wird eine Verbindung zu einem Netzlaufwerk hergestellt. Testen Sie das All-Ziel, bevor Sie wichtige Cloud-Dateien öffnen. <a class="workflow-map-full" href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-light-href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-dark-href="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Windows-Verbindung vorbereiten

Öffnen Sie im richtigen dosya-Workspace **Integrationen → WebDAV**. Kopieren Sie die ganze URL unter **Endpunkt und Zugangsdaten**, samt Mount-Pfad und abschließendem Schrägstrich. Nutzen Sie `https://api.dosya.dev/…`, weder Marketingseite noch Freigabelink oder bloßen Hostnamen.

Erstellen Sie einen eigenen API-Schlüssel unter **Profil → API-Schlüssel → API-Schlüssel erstellen**. Wählen Sie **Nur lesbar** zum Durchsuchen, **Vollzugriff** für Uploads und Verwaltung. Wählen Sie **Einschränkungen und Gültigkeit → Protokolle → Nur ausgewählte → WebDAV** und binden Sie den gewünschten **Workspace**. Kopieren Sie nach **Schlüssel erstellen** das volle Geheimnis. Ihre Workspace-Rolle muss WebDAV und angefragte Dateiaktionen separat erlauben.

Öffnen Sie unter Windows **Dienste** und prüfen Sie **WebClient**. Ist er vorhanden, aber gestoppt, kann ein Admin ihn bei zulässiger Organisationsrichtlinie starten. Fehlt er oder verbietet ihn die Richtlinie, nutzen Sie einen anderen HTTPS-WebDAV-Client. Nehmen Sie nicht an, jede aktuelle Windows-Edition enthalte ihn. Microsoft führt WebClient in der [Liste abgekündigter Funktionen](https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features).

## Schritte: Laufwerkbuchstaben im Explorer zuweisen

1. Öffnen Sie **Explorer → Dieser PC**. Wählen Sie **Mehr (…) → Netzlaufwerk zuordnen** oder per Rechtsklick auf **Dieser PC** denselben Befehl. Diese aktuellen Bedienelemente nennt [Microsofts Netzlaufwerkanleitung](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows).
2. Wählen Sie einen freien Buchstaben unter **Laufwerk**. Fügen Sie die volle kopierte HTTPS-WebDAV-URL in **Ordner** ein. Microsofts [WebDAV-Redirector-Anleitung](https://learn.microsoft.com/en-us/iis/publish/using-webdav/using-the-webdav-redirector) dokumentiert ausdrücklich eine Web-URL in diesem Assistenten.
3. Nutzen Sie, falls angeboten, **Connect using different credentials**. Entscheiden Sie über **Bei Anmeldung erneut verbinden**. Damit wird bei der Windows-Anmeldung erneut eine Verbindung hergestellt. Abgelaufene API-Schlüssel, fehlendes Netzwerk oder Richtlinien können sie weiter verhindern.
4. Wählen Sie **Fertig stellen**. Geben Sie bei der Anmeldung genaue Inhaber-E-Mail und vollen API-Schlüssel `dos_…` als Passwort ein. Nutzen Sie weder Windows- noch dosya-Kontopasswort. Speichern Sie Zugangsdaten nicht auf gemeinsam genutzten Rechnern.
5. Öffnen Sie das Laufwerk. Nutzen Sie bei normalem Mount **All** für den echten Dateibaum. **Documents**, **Videos**, **Images**, **Shared** und **Deleted** sind nur lesende Ansichten. Ein ordnergebundener API-Schlüssel zeigt stattdessen direkt die Kinder seines erlaubten Ordners.

**Add a network location** erstellt einen benannten Netzwerkort, keine Laufwerkbuchstabenzuordnung. Das ist für **Netzlaufwerk zuordnen** nicht nötig. Wechseln Sie nicht zwischen beiden Verfahren und erwarten Sie dann einen Buchstaben. Akzeptiert Ihr Windows-Assistent die kopierte HTTPS-URL nicht, stoppen Sie. Nutzen Sie Cyberduck, statt eine SMB-Freigabeadresse zu raten.

## Erwartetes Ergebnis: Remote-Speicherort prüfen

Öffnen Sie zuerst eine bekannte kleine Datei und laden Sie eine Kopie in einen separaten lokalen Ordner. Vergleichen Sie Bytegröße und Inhalt. Kopieren Sie mit Vollzugriff und Upload-Berechtigung eine eindeutig benannte entbehrliche Textdatei nach **All** oder in einen erlaubten Ordner. Warten Sie auf Abschluss. Erneuern Sie **Dateien** im passenden dosya-Workspace und prüfen Sie dort Namen, Größe und Downloadinhalt.

Explorer greift auf Cloud-Dateien zu. Ein eingebundenes Laufwerk erstellt keine Offline-Synchronisierung. Wenn Sie im Editor unter einem bereits vorhandenen Remote-Dateinamen speichern, kann der Inhalt ersetzt werden. Testen Sie das Speicherverhalten Ihrer App zuerst mit einer entbehrlichen Datei. Versionsaufbewahrung ist begrenzt. Halten Sie unabhängige Originale zur Wiederherstellung. Cloud-Löschen kann Elemente in dosyas Papierkorb legen und Freigabelinks widerrufen. Endgültig gelöschte Kopien sind nicht wiederherstellbar.

## Windows-Grenzen und Fehler

Microsoft dokumentiert für **FileSizeLimitInBytes** einen Standardwert von **50.000.000 Bytes** für Übertragungen und für **FileAttributesLimitInBytes** einen von **1.000.000 Bytes** für Sammlungseigenschaften. Das sind Windows-Clientwerte, keine dosya-Speicherkontingente. Ein erfolgreicher kleiner Test belegt keine großen Dateien oder Listen. Nutzen Sie dafür zuerst Cyberduck, bevor Sie Registry-Änderungen durch Admins erwägen.

Der dokumentierte Standardwert von **BasicAuthLevel** ist **1** und erlaubt Basic nur über HTTPS. **0** deaktiviert es. Behalten Sie HTTPS für dosyas E-Mail-/API-Schlüsselauthentifizierung. **2** erlaubt zusätzlich unverschlüsseltes HTTP und ist hier unnötig. Lokale Richtlinien können von den dokumentierten Standardwerten abweichen.

| Symptom | Prüfung |
| --- | --- |
| **System error 67** / **The network name cannot be found** | WebClient und volle HTTPS-URL prüfen. Die Meldung belegt keinen falschen API-Schlüssel. |
| **System error 5** / **Access is denied** oder wiederholte Anmeldung | Inhaber-E-Mail und vollen API-Schlüssel neu eingeben. Gültigkeit, WebDAV-Auswahl und Rollenzugriff prüfen. |
| Funktioniert nur für kleine Dateien | Windows-Übertragungs-/Sammlungsgrenzen prüfen und dieselbe Aufgabe mit eigenständigem Client testen. |
| Durchsuchen möglich, Kopieren in den Laufwerksstamm nicht | All oder gebundenes Ziel öffnen. Nur lesende Ansichten lehnen Schreiben ab. |
| **429**, **413**, **423** oder **507** von dosya | Wartezeit, Größenrichtlinie, Sperren oder Speicherablehnung beachten statt Windows-Authentifizierung zu ändern. |

Microsofts Redirector-Dokumentation richtet sich an ältere Windows-Versionen. Aktuelle Explorer-Bedienelemente und Abkündigung sind separat belegt. Beides bestätigt keine erprobte dosya-Kompatibilität auf Ihrem Gerät. Erfassen Sie bei weiterem Diagnosebedarf genauen lokalen Fehler und Zeit.

## Ohne Cloud-Dateilöschung trennen

Trennen Sie das Laufwerk nach Nutzung unter Dieser PC. `net use Z: /delete` ist eine Alternative für Ihre Zuordnung als Z:. Hat Windows die Anmeldung gespeichert, entfernen Sie den passenden Eintrag unter **Anmeldeinformationsverwaltung → Windows-Anmeldeinformationen**. Widerrufen Sie den eigenen API-Schlüssel in dosya gegen spätere Nutzung. Diese Trennaktionen löschen keine Upload-Dateien. Halten Sie Cloud-Löschen davon getrennt.

## Weitere Anleitungen

- [Cyberduck-WebDAV einrichten](/integrations/webdav-cyberduck)
- [Vollständige WebDAV-Grenzen und Wiederherstellung](/integrations/webdav)

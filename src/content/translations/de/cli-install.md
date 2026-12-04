---
{
  "articleId": "hc-cli-install",
  "locale": "de",
  "revision": 2,
  "title": "Die dosya-CLI installieren",
  "summary": "Installieren Sie die dosya-CLI unter macOS, Linux oder Windows. Prüfen Sie die Programmdatei, Anmeldung, Updates und Deinstallation.",
  "category": "developers",
  "articleSlug": "cli-install",
  "status": "published",
  "lastReviewed": "2026-12-04",
  "verification": "Am 2026-10-14 quellengeprüft: src/pages/developer/cli.astro; apps/cli/package.json; apps/api/src/pages/api/cli/install.ts; apps/api/src/pages/api/cli/latest.ts; apps/api/src/pages/api/cli/latest.unit.test.ts; apps/api/src/middleware.ts; apps/cli/src/index.ts; apps/cli/src/config.ts; apps/cli/src/commands/auth.ts; apps/cli/src/commands/workspace.ts; apps/cli/src/commands/upgrade.ts; apps/cli/src/commands/upgrade-policy.ts; apps/cli/src/commands/uninstall.ts; apps/cli/tests/unit/upgrade-host-guard.test.ts; apps/cli/tests/unit/upgrade-manifest-guard.test.ts; apps/web/src/components/api-keys/create-key-dialog.tsx, .github/workflows/cli-release.yml. Unpassendes Zapier-Bild entfernt. Vorhandene helle und dunkle CLI-Illustration neu erstellt, da ihr erster Schritt ein nicht vorhandenes Integrations-Steuerelement nannte. Keine Installation oder Anmeldung in Produktion durchgeführt. Lokale Repository-Prüfung. Befehle ohne Produktionszugangsdaten geprüft.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key"
  ],
  "keywords": [
    "CLI installieren",
    "Befehlszeile",
    "CLI-Version",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "dbba81a88a75abd511c9cdc71bd04bf69c4854f45f96960c12f26954e98cd3db"
}
---
Installieren Sie die dosya-CLI über den offiziellen Downloaddienst. Führen Sie vor der Kontoverbindung `dosya --version` und `dosya --help` aus. Die Version ist eine eigenständige Programmdatei. Die installierte Datei benötigt weder Node.js noch npm oder Bun.

## Unterstützte Systeme und Voraussetzungen

| Rechner | Versionsauswahl | Installation |
| --- | --- | --- |
| Linux x86-64 | `linux` | Shell-Installer oder Programmdatei herunterladen |
| macOS Apple Silicon | `mac-arm64` | Shell-Installer oder Programmdatei herunterladen |
| macOS Intel | `mac-x64` | Shell-Installer oder Programmdatei herunterladen |
| Windows x64 | `windows` | `dosya.exe` mit PowerShell herunterladen |

Installer und Updater lehnen andere Kombinationen aus Betriebssystem und Architektur ab. Diese Version bietet keine Builds für Linux ARM64 oder Windows ARM64. Sie brauchen HTTPS und Schreibzugriff auf den Installationsordner. Installation und Hilfe benötigen kein dosya-Konto. Dateivorgänge brauchen einen API-Schlüssel und passende Workspace-Berechtigungen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-install-workflow-map-2026-10-14.webp" alt="Installation: offiziellen Download für Ihr System wählen, Programmdatei in PATH ablegen, dosya --version ausführen und über die verdeckte Eingabe anmelden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Installation: offiziellen Download für Ihr System wählen, Programmdatei in PATH ablegen, dosya --version ausführen und über die verdeckte Eingabe anmelden. <a class="workflow-map-full" href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-install-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-install-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Illustration fasst die Installation zusammen. Die folgenden Befehle stammen aus dem aktuellen Installer und der CLI-Referenz. Das Bild ist keine Terminalaufzeichnung einer abgeschlossenen Installation.

## Schritte: unter macOS oder Linux installieren

Führen Sie dies in Ihrem normalen Terminal aus:

```sh
curl -fsSL https://api.dosya.dev/api/cli/install | sh
```

Das Skript erkennt das System, lädt die passende Programmdatei nach `/tmp/dosya`, macht sie ausführbar und verschiebt sie nach `/usr/local/bin/dosya`. Ist `/usr/local/bin` nicht beschreibbar, nutzt es dafür `sudo`. Unter macOS versucht es auch, das Quarantäneattribut zu entfernen. Zum Schluss gibt es **dosya CLI installed successfully!** aus und führt den Versionsbefehl aus.

Um das Skript vor der Ausführung zu prüfen, laden Sie es zuerst als Datei herunter:

```sh
curl -fsSL https://api.dosya.dev/api/cli/install -o dosya-install.sh
less dosya-install.sh
sh dosya-install.sh
```

Prüfen Sie es vor dem letzten Befehl. Die Installation ersetzt eine vorhandene Programmdatei unter `/usr/local/bin/dosya`. Bewahren Sie eine vertrauenswürdige ältere Datei separat auf, falls Sie zurückwechseln müssen. Der Installer legt keine Sicherung an und bietet kein Flag zur Versionswahl.

Nutzen Sie zum manuellen Download `https://api.dosya.dev/api/cli/latest?platform=linux`. Ersetzen Sie `linux` durch den Wert aus der Tabelle. Benennen Sie die Datei in `dosya` um, machen Sie sie unter Unix ausführbar und legen Sie sie in einem PATH-Ordner ab. Die Installationsreferenz ist die öffentliche [CLI-Seite](https://dosya.dev/developer/cli/). Ein Steuerelement **Integrations → CLI** gibt es in der App nicht.

## Unter Windows installieren

Laden Sie in PowerShell die x64-Programmdatei herunter und verschieben Sie sie in den dokumentierten PATH-Ordner Ihres Kontos:

```powershell
curl.exe -fsSL -o dosya.exe "https://api.dosya.dev/api/cli/latest?platform=windows"
Move-Item dosya.exe "$env:LOCALAPPDATA\Microsoft\WindowsApps\"
dosya --version
dosya --help
```

Nutzen Sie `curl.exe`. Das ruft die Programmdatei statt des PowerShell-Alias `curl` auf. Der Kontoordner benötigt keine Admin-Installation. Wird `dosya` nicht gefunden, prüfen Sie PATH. Meldet `Move-Item` ein vorhandenes Ziel, bestimmen Sie die aktuelle Programmdatei und sichern Sie sie vor einem bewussten Ersatz. Überschreiben Sie keine unbekannte Programmdatei ungeprüft.

## Ausgeführte Programmdatei prüfen

```sh
dosya --version
dosya --help
dosya upload --help
```

Die Versionsausgabe beginnt mit `dosya`, gefolgt von der installierten Versionsnummer. Die Hilfe listet Befehle und Flags ohne Anmeldung. Unter macOS/Linux zeigt `command -v dosya` die von der Shell gewählte Datei, unter PowerShell `Get-Command dosya`. Eine ältere Datei weiter vorn in PATH kann auch nach erfolgreicher Installation Vorrang haben.

Öffnen Sie bei **command not found** nach einer PATH-Änderung ein neues Terminal und prüfen Sie den Installationsordner. `/usr/local/bin/dosya --version` unter Unix oder `& "$env:LOCALAPPDATA\Microsoft\WindowsApps\dosya.exe" --version` unter Windows prüft den dokumentierten Pfad direkt. Funktioniert das, korrigieren Sie PATH statt wiederholt zu installieren.

## Konto und Workspace verbinden

1. Öffnen Sie [Profil → API-Schlüssel](https://app.dosya.dev/profile/api) und wählen Sie **API-Schlüssel erstellen**. Vergeben Sie einen CLI-Namen und passende Berechtigungen. Für Auflisten und Hochladen wählen Sie **Vollzugriff**. Das erlaubt auch destruktive Aktionen, soweit Ihre Rolle sie zulässt.
2. Erlauben Sie unter **Einschränkungen und Gültigkeit** die **REST API**, wenn Sie einzelne Protokolle wählen. Lassen Sie **Ordner** leer. Ein gewöhnlicher API-Schlüssel mit Ordneranker kann keine REST-Anfragen der CLI ausführen. Er wird mit **This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway** abgelehnt. Prüfen Sie Workspace-, Gültigkeits- und Nutzungsgrenzen, dann wählen Sie **Schlüssel erstellen**. Speichern Sie den vollständigen `dos_`-API-Schlüssel, solange er sichtbar ist. Das Zeilenpräfix reicht nicht zur Anmeldung.
3. Führen Sie `dosya auth login` aus und fügen Sie den API-Schlüssel bei **Enter API key:** ein. Die interaktive Eingabe bleibt verdeckt. Erfolg gibt **Authenticated as** mit Kontoname und E-Mail-Adresse aus.
4. Führen Sie `dosya workspace list`, dann `dosya workspace use ws_example` mit einer tatsächlich gelieferten Workspace-ID aus. Das setzt den Standard für spätere Befehle. Ein ausdrückliches `--workspace` hat Vorrang.

Die CLI speichert eine lokale Konfiguration, keine benannten Anmeldeprofile. Standard ist `~/.dosya/config.json`. Mit `XDG_CONFIG_HOME` liegt sie im Unterordner `dosya` dieses Pfads. Eine Anmeldung erhält den bisherigen Standard-Workspace. Die Datei enthält den API-Schlüssel und wird unter Unix nur für den Inhaber lesbar geschrieben. Für Automatisierung nutzen Sie die vertraulich übergebene Umgebungsvariable `DOSYA_API_KEY` oder leiten ein Geheimnis an `dosya auth login --key -` weiter. Vermeiden Sie echte API-Schlüssel in Befehlsargumenten und Shell-Verlauf. `DOSYA_API_BASE` hat Vorrang vor der gespeicherten API-Adresse. Deren Normalwert ist `https://api.dosya.dev`.

## Update, Rückkehr zur alten Version und Deinstallation

Führen Sie `dosya upgrade` aus einer installierten Programmdatei aus. Der Befehl prüft das aktuelle Manifest und die veröffentlichte SHA-256-Prüfsumme, dann ersetzt er die Datei an ihrem jetzigen Pfad. **Already on latest version** bedeutet: kein Ersatz nötig. Fehlende oder ungültig formatierte Prüfsummen werden abgelehnt. Abweichende Bytes melden **Checksum mismatch - refusing to install**. Schreibrechte am Pfad können nötig sein. Die Manifestanfrage endet nach **30 Sekunden**, der Dateidownload nach **5 Minuten**.

Ein eingestellter nicht vertrauenswürdiger API-Host wird ohne ausdrückliche Berechtigung abgelehnt. Stellen Sie vor normalen Updates die offizielle API wieder ein. `--force` erlaubt Neuinstallation oder ein vom eingestellten Server gemeldetes Downgrade, wählt aber keine historische Version. Bewahren Sie für die Rückkehr eine separate vertrauenswürdige Datei auf. Ihr Ersatz migriert oder entfernt die lokale Konfiguration nicht. Neueste Downloads können nach Veröffentlichung bis zu **1 Stunde** im Cache bleiben. Prüfen Sie danach die tatsächliche Version.

`dosya uninstall` fragt nach Bestätigung und entfernt die installierte Programmdatei sowie den ganzen CLI-Konfigurationsordner samt Anmeldung und Standard-Workspace. Es gibt keinen Befehl zum Rückgängigmachen. Cloud-Dateien und serverseitiger API-Schlüssel bleiben bestehen. Widerrufen Sie ihn unter Profil, wenn der Rechner keinen Zugriff mehr haben soll. Aus einem Quellcode-Checkout entfernt die Deinstallation nur die Konfiguration. `dosya upgrade` lehnt die Ausführung aus Quellcode ab.

**Unsupported platform** bedeutet: Für das erkannte System gibt es keine Version. Bei **No CLI build found for** fehlt die Versionsdatei für den Auswahlwert. Wiederholen Sie den offiziellen Download später. Prüfen Sie bei **Authentication failed: invalid API key.** den vollständigen API-Schlüssel, Gültigkeit und Widerruf. Laden Sie dafür die CLI nicht erneut herunter.

## Erwartetes Ergebnis

Ihre Shell wählt die offizielle Programmdatei. Sie liefert Version und Hilfe und meldet das gewünschte Konto an. Die Installation allein erstellt keine Workspace-Dateien. Der gespeicherte Standard-Workspace gilt erst nach Ihrer Auswahl.

## Weitere Anleitungen

- [Einen Ordner mit der CLI hochladen](/developers/cli-upload-directory)
- [API-Schlüssel verwalten](/developers/api-key)

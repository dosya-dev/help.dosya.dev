---
{
  "articleId": "hc-api-download-file",
  "locale": "de",
  "revision": 1,
  "title": "Eine Datei über die REST-API herunterladen",
  "summary": "Holen Sie eine signierte REST-Download-URL mit gewählter Gültigkeit oder Dateiversion. Laden und prüfen Sie Bytes. Klären Sie Sperren, Berechtigungen und Nutzungsablehnungen.",
  "category": "developers",
  "articleSlug": "api-download-file",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft. Belege: apps/api/src/pages/api/files/[id]/download-url.ts; apps/api/src/lib/download-ttl.ts; apps/api/src/lib/download-ttl.unit.test.ts; apps/api/src/lib/files/download-grant-core.ts; apps/api/src/pages/api/files/[id]/download-url.access.unit.test.ts; apps/api/src/lib/files/version-one.ts; apps/api/src/pages/api/files/[id]/unlock.ts; apps/api/src/lib/access/rest-scope.ts; apps/api/src/pages/api/files/index.ts; apps/api/src/middleware.ts; apps/api/src/lib/r2-presign.ts; apps/api/src/lib/usage/enforce.ts; apps/api/src/lib/usage/plan-limits.ts; apps/web/src/components/api-keys/create-key-dialog.tsx. Repository-Verträge und Tests lokal geprüft. Keine Produktionsanfragen oder Zugangsdaten verwendet.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "REST-API-Dateidownload",
    "Datei herunterladen",
    "Cloud-Speicher",
    "signierte Download-URL",
    "API-Anmeldung"
  ],
  "sourceRevision": 6,
  "sourceHash": "97c9d3f3a1550e770be7e327834f9d58c3e91ebc1a2aa4b7ec893964a80994f5"
}
---
Laden Sie Dateien über die REST API in zwei Schritten herunter: Fordern Sie mit `GET /api/files/{file_id}/download-url` eine temporäre Download-URL an und rufen Sie darüber die Datei vom Speicher ab. Die Freigabeantwort ist JSON und enthält weder Dateibytes noch eine Weiterleitung. Halten Sie die URL vertraulich. Jede Person mit dieser URL kann das freigegebene Objekt bis zum Ende ihrer Gültigkeit abrufen.

## Eine zum Download erlaubte Datei wählen

Nutzen Sie einen API-Schlüssel mit **Nur lesbar** oder **Vollzugriff** und aktivierter **REST API**. Erstellen Sie ihn bei Bedarf unter **Profil → API-Schlüssel → API-Schlüssel erstellen**. Sichern Sie das ganze Token vor Schließen der einmaligen Anzeige. Workspace-Bindung ist möglich. Gewöhnliche ordnergebundene API-Schlüssel werden hier abgelehnt.

Ermitteln Sie mit `GET /api/files?workspace_id=WORKSPACE_ID` eine Datei-ID. Ergänzen Sie für einen bestimmten Ordner `folder_id`. Die Datei muss zu einem Workspace gehören, dessen Mitglied Sie sind, innerhalb Ihrer Ordnerbeschränkung liegen, sichtbar sein und Downloads erlauben. Ihre Rolle braucht Dateiseitenzugriff und **download_files**. Vorschau allein reicht nicht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-download-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-download-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-download-file-workflow-map-2026-10-14.webp" alt="REST-API-Download: eine temporäre URL mit Downloadberechtigung anfordern und zügig abrufen. Vergleichen Sie die heruntergeladenen Bytes mit der Quelldatei." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>REST-API-Download: eine temporäre URL mit Downloadberechtigung anfordern und zügig abrufen. Vergleichen Sie die heruntergeladenen Bytes mit der Quelldatei. <a class="workflow-map-full" href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-download-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-download-file-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: Download-Freigabe anfordern und nutzen

Hinterlegen Sie `DOSYA_API_KEY` vertraulich und ersetzen Sie den Dateiplatzhalter. Dieses Bash-Beispiel braucht curl und Python 3. Es speichert die Freigabe mit privaten Dateiberechtigungen und gibt ihre signierte URL nicht aus:

```bash
set -e
umask 077
DOSYA_FILE_ID='REPLACE_WITH_FILE_ID'
DOSYA_GRANT_FILE=$(mktemp)
curl --fail-with-body --silent --show-error \
  "https://api.dosya.dev/api/files/$DOSYA_FILE_ID/download-url" \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -o "$DOSYA_GRANT_FILE"
python3 - "$DOSYA_GRANT_FILE" <<'PYTHON'
import json, sys
from urllib.request import urlopen
grant = json.load(open(sys.argv[1]))
with urlopen(grant["url"]) as response, open("dosya-download.bin", "wb") as output:
    while chunk := response.read(1024 * 1024):
        output.write(chunk)
from pathlib import Path
actual = Path("dosya-download.bin").stat().st_size
if actual != grant["size"]:
    raise SystemExit(f"Size mismatch: received {actual}, expected {grant['size']}")
print("Downloaded", grant["name"], "bytes:", actual, "region:", grant["region"])
PYTHON
rm -f "$DOSYA_GRANT_FILE"
```

Stoppen Sie bei erfolgloser Freigabe, statt eine ältere JSON-Datei zu lesen. Das Python-Beispiel verlangt Python **3.8 oder neuer**. Es schreibt nach `dosya-download.bin`. Wählen Sie vor einer Wiederholung einen neuen lokalen Ausgabenamen, wenn ein früherer Download erhalten bleiben soll.

Eine erfolgreiche Antwort mit **200** liefert genau die nötigen Felder: `url`, `size` in Bytes, `name` und `region`. Diese Route liefert kein `ok: true`. Rufen Sie `url` unverändert mit allen Signaturparametern ab. Leiten Sie Ihren dosya-API-Schlüssel nicht an den Speicher weiter. Die Freigabe prüft Ihre Berechtigungen, der Speicher nutzt die URL-Signatur.

Vergleichen Sie die Downloadgröße mit `size`. Vergleichen Sie für stärkere Integritätsprüfung eine lokale SHA-256 mit einem vertrauenswürdigen Quellhash. Gleicher Name oder gleiche Länge beweist keinen gleichen Inhalt. Behalten Sie die gewählte Datei-/Versionsidentität beim Prüfergebnis.

## URL-Gültigkeit, Versionen und Abrechnung

| Abfrageparameter | Unterstütztes Verhalten |
| --- | --- |
| `ttl` | Ganze Sekunden. Standard: **300 Sekunden (5 Minuten)**. Positive Werte sind auf **3.600 Sekunden (1 Stunde)** begrenzt. Fehlende, ungültige oder nicht positive Werte nutzen 300. |
| `version` | Positive Versionsnummer wählt diese gespeicherte Fassung. Weglassen wählt die aktuelle Datei. Fehlende gültige Version liefert **404** `Version not found`. |
| `region` | Optional erwartete Region. Abweichung liefert **404** `File not found` und verschiebt die Datei nicht zu einem anderen Speicherort. |
| `ut` | Falls nötig, gültiges Entsperrtoken für die vollständig gesperrte Datei dieses Mitglieds. Es umgeht weder Rollen- noch Sichtbarkeitsprüfung. |

Zum Beispiel fordert `/api/files/FILE_ID/download-url?version=1&ttl=3600` die erste Version mit einstündiger URL an. Die erste Version einer nie bearbeiteten Datei wird auch ohne älteren Versionseintrag unterstützt. Nutzen Sie ausdrücklich positive Ganzzahlen. Fehlerhafte `version`-Eingabe wählt keine Fassung verlässlich aus.

Die Gültigkeit der URL muss für spätere Range-Anfragen ebenso wie für den ersten GET ausreichen. Fordern Sie für lange Downloads oder Medienwiedergabe eine TTL bis zur Obergrenze von einer Stunde an. Lehnt der Speicher eine nicht mehr gültige URL ab, holen Sie mit weiterhin berechtigten Zugangsdaten eine neue Freigabe. Änderungen an den Gültigkeitsparametern machen die Signatur ungültig.

Das für Zugangsdaten oder Tarif geltende Downloadbyte-Kontingent wird bei Erteilung der Freigabe mit der gesamten Größe der gewählten Version belastet. Das gilt auch ohne Abruf oder bei bloßem Bereichsabruf. Wiederholte Freigaben können das Kontingent mehrfach belasten. Halten Sie eine private, gültige Freigabe für die Dauer des Auftrags bereit, statt je Teil eine neue URL anzufordern. Ein Download-Protokollereignis belegt die Erteilung, nicht den Empfang jedes Bytes beim Empfänger.

## Nicht verfügbaren Download prüfen

| Status und Fehler | Bedeutung und Wiederaufnahme |
| --- | --- |
| **401**, `Invalid or expired API key` | Fehlendes, widerrufenes oder abgelaufenes Token vor neuer Freigabe ersetzen. |
| **403**, `Access denied` | Sie sind kein Mitglied des Datei-Workspaces. |
| **403**, `This file is outside the folder you're confined to` | Die Ordnerbeschränkung der Mitgliedschaft schließt diese Datei aus. |
| **403**, `You don't have download permission` | Admin um Download-Berechtigung bitten. Vorschau reicht nicht. |
| **403**, `This file is view-only and cannot be downloaded` | Nur-ansehen-Sperre beachten. Dieser Endpunkt liefert keine Downloadbytes. |
| **403**, `This file is locked. Enter the lock password to access it.` | Über berechtigtes Entsperren ein gültiges Datei-Entsperrtoken holen und `ut` senden. |
| **403**, `Invalid or expired unlock token. Please re-enter the password.` | Berechtigt erneut entsperren. Das alte Token gilt nicht mehr. |
| **404**, `File not found` | ID und optionale Region prüfen. Verborgene Inhalte und Sperren sämtlicher übergeordneter Ordner nutzen absichtlich dieselbe Antwort wie fehlende Inhalte. |
| **429** mit `Retry-After` | Genannte Sekunden warten. Anfrage- oder Downloadbyte-Limit eines API-Schlüssels kann vor der URL eine Freigabe ablehnen. |
| **500**, `Download failed: …` | URL-Signaturerstellung scheiterte. Bereinigten Fehler behalten und später wiederholen. Keine Speicherdetails oder Zugangsdaten protokollieren. |

Entsperren Sie eine vollständig gesperrte Datei mit `POST /api/files/{file_id}/unlock` und JSON `{"password":"REPLACE_WITH_LOCK_PASSWORD"}`. Das gelieferte `unlock_token` gilt **eine Stunde**, gehört dem Anfragenden und entfernt die Sperre nicht. Der POST erfordert Vollzugriff. Ein nur lesender REST-API-Schlüssel kann ihn nicht aufrufen. Nutzen Sie für den Passwortschritt getrennt berechtigte Vollzugriffs-Zugangsdaten oder die angemeldete App. Halten Sie das Token vertraulich. Vermeiden Sie wiederholtes Passwortraten. Entsperren wird gedrosselt.

Der Server prüft vor dem Signieren der URL: Workspace-Mitgliedschaft, Dateiseitenzugriff, Ordnerbeschränkung, Download-Berechtigung, verborgene Inhalte und Sperren aller übergeordneten Ordner, eigene Dateisperre, gewählte Version und Bytekontingent. Eine abgelaufene Freigabe löscht die gespeicherte Datei nicht. Der Download erstellt keinen Freigabelink und benachrichtigt keinen gewählten Empfänger.

## Lokale Kopie und URL vertraulich halten

Der Widerruf des API-Schlüssels verhindert neue authentifizierte Freigaben, widerruft aber keine bereits erteilte Speicher-URL. Warten Sie ihre kurze TTL ab. Halten Sie signierte URLs aus Screenshots, Fehlerberichten, Abfrageprotokollen und Analysen heraus. Führen Sie bei vorhandenen Geheimnissen keine Befehle mit Shell-Befehlsprotokollierung aus.

Die lokale Datei ist eine separate Kopie unter Ihrer Kontrolle. Löschen oder Ändern der Cloud-Datei entfernt sie nicht. Entfernen Sie nach Nutzung die temporäre Freigabedatei. Speichern Sie Downloads mit den für ihren Inhalt nötigen Berechtigungen.

## Erwartetes Ergebnis

Die lokale Ausgabe enthält die gewählte Dateiversion mit der Größe aus der Freigabe. Die gespeicherte Datei bleibt im Workspace. Die temporäre URL erlaubt Zugriff nur während ihrer Gültigkeit. Die heruntergeladene Kopie bleibt davon unabhängig verfügbar.

## Weitere Anleitungen

- [REST-API-Anmeldung und Workspace-Liste](/developers/rest-api-quickstart)
- [Zugangsdaten für Download-Freigaben verwalten](/developers/api-key)

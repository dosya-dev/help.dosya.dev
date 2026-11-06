---
{
  "articleId": "hc-cli-auth",
  "locale": "de",
  "revision": 1,
  "title": "Die dosya-CLI sicher anmelden",
  "summary": "Melden Sie sich interaktiv, per stdin oder mit DOSYA_API_KEY an. Prüfen Sie Konto und Vorrang der Zugangsdaten und widerrufen Sie gespeicherten Zugriff sicher.",
  "category": "developers",
  "articleSlug": "cli-authenticate",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft. Anmeldeformen, API-Schlüsselprüfung, Vorrang, Speicherung, Dateirechte, Kontoausgabe, Abmeldung und Widerruf geprüft: apps/cli/src/commands/auth.ts; apps/cli/src/commands/whoami.ts; apps/cli/src/config.ts; apps/cli/src/output.ts; apps/cli/tests/integration/auth.test.ts; apps/cli/tests/integration/whoami.test.ts; apps/cli/README.md. Nur lokale Repository-Belege, keine Produktionsanfrage. Korrektur am 2026-10-22 lokal anhand von apps/cli/src/commands/auth.ts, apps/api/src/pages/api/me/api-keys/current.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts geprüft. Selbstwiderruf löscht den API-Schlüssel und fordert verzögerte Cache-Invalidierung an. Bereits zwischengespeicherte Anmeldung endet nicht sofort weltweit. Keine Produktionsanfrage.",
  "related": [
    "hc-cli-install",
    "hc-cli-workspace",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "dosya-CLI anmelden",
    "DOSYA_API_KEY nutzen",
    "CLI-Authentifizierung",
    "dosya-CLI-Anmeldebefehl",
    "CLI-API-Schlüssel widerrufen"
  ],
  "sourceRevision": 7,
  "sourceHash": "c38c6f8211f6421631148a1998b7fe5180342e02e51a0a848042c8857c6d5b53"
}
---
Die dosya-CLI meldet sich mit einem `dos_`-API-Schlüssel an. Nutzen Sie am persönlichen Terminal die verdeckte Eingabe, für ein Einrichtungsskript die Standardeingabe oder `DOSYA_API_KEY` in der Automatisierungsumgebung. Schreiben Sie wiederverwendbare Geheimnisse nicht direkt hinter `--key`. Shell-Verlauf und Prozessliste können sie offenlegen.

## API-Schlüssel für diese CLI-Installation erstellen

Öffnen Sie [Profil → API-Schlüssel](https://app.dosya.dev/profile/api) und wählen Sie **API-Schlüssel erstellen**. Benennen Sie den API-Schlüssel nach Rechner oder Job. Wählen Sie die engste Berechtigung für die vorgesehenen Befehle:

- **Nur lesbar** erlaubt Auflisten und Herunterladen, aber weder Hochladen noch Verschieben oder Löschen.
- **Nur Upload** erlaubt neue Dateien, aber kein Auflisten oder Herunterladen gespeicherter Dateien.
- **Vollzugriff** erlaubt Lesen und Ändern im Rahmen der Workspace-Rolle.

Wählen Sie unter **Protokolle** die **REST API**, da die CLI REST-Endpunkte aufruft. Legen Sie bei Bedarf Workspace-Bindung, IP-Bereiche, aktive Zeiten, Nutzungslimits oder Gültigkeit fest. Sichern Sie das vollständige einmalige Token. Die Tabelle zeigt danach nur ein Präfix.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" alt="CLI-Anmeldung über verdeckte Eingabe, Standardeingabe oder Umgebungsgeheimnis mit anschließender Identitätsprüfung." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie die Zugangsdatenquelle passend zur Umgebung und prüfen Sie sie mit `dosya whoami`. Halten Sie den benannten API-Schlüsseleintrag für einen Widerruf verfügbar. <a class="workflow-map-full" href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

Führen Sie den interaktiven Befehl aus und fügen Sie den API-Schlüssel bei der verdeckten Eingabe ein:

```bash
dosya auth login
dosya whoami
```

Erfolg meldet `Authenticated as NAME (EMAIL)`. `dosya whoami` gibt danach Kontoname, E-Mail-Adresse, Konto-ID und Workspace-Anzahl aus. `dosya whoami --json` liefert das Kontoobjekt für Skripte.

Die CLI speichert Token und API-Basis unter `~/.dosya/config.json`, bei gesetztem `XDG_CONFIG_HOME` unter `$XDG_CONFIG_HOME/dosya/config.json`. Unter Unix werden Ordner mit Modus `0700` und Dateien mit `0600` erstellt. Der API-Schlüssel steht darin im Klartext. Wenn wiederhergestellte Dateirechte anderen Konten das Lesen erlauben, warnt die CLI mit dem Korrekturbefehl `chmod 600`.

## Einrichtungsskript ohne Geheimnis in Argumenten anmelden

Leiten Sie den API-Schlüssel über stdin weiter:

```bash
printf '%s\n' "$MY_KEY" | dosya auth login --key -
dosya whoami --json
```

Eine leere Pipe meldet `No API key on stdin.` Ein nicht interaktiver Aufruf ohne `--key -` oder `DOSYA_API_KEY` meldet `Cannot prompt for API key in non-interactive mode.` Werte ohne Präfix `dos_` werden vor der Netzwerkanfrage abgelehnt.

Übergeben Sie für CI oder kurzlebige Container den API-Schlüssel als Umgebungsgeheimnis, ohne ihn auf die Platte zu schreiben:

```bash
export DOSYA_API_KEY="$MY_KEY"
dosya whoami --json
```

Zugangsdaten gelten in dieser Reihenfolge: `--key`, `DOSYA_API_KEY`, gespeicherte Konfiguration. Für den API-Endpunkt gilt: `DOSYA_API_BASE`, Konfigurationsdatei, `https://api.dosya.dev`. Prüfen Sie vor der Fehlersuche bei unerwartetem Konto oder Server, welche Quelle Vorrang hat.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="API-Schlüsselliste unter dosya-Profil: getrennt benannte Zugangsdaten je CLI-Installation erkennen und widerrufen." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Benennen Sie CLI-Zugangsdaten nach Rechner oder Job. So können Sie den richtigen API-Schlüssel widerrufen, ohne andere Integrationen zu ändern. <a href="/screenshots/api-key-listed-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Häufige Anmeldefehler beheben

| CLI-Ausgabe | Nächster Schritt |
| --- | --- |
| `Authentication failed: invalid API key.` | Vollständiges einmaliges Token kopieren oder einen Ersatz erstellen, falls es nicht mehr verfügbar ist. |
| `Not authenticated. Run: dosya auth login` | `DOSYA_API_KEY` übergeben oder Anmeldung speichern. |
| `Authentication failed. Run 'dosya auth login' to re-authenticate.` | Server meldet 401. Gültigkeit oder Widerruf prüfen und Zugangsdaten ersetzen. |
| `Permission denied. You don't have access to this resource (403).` | Der API-Schlüssel ist gültig. Die Aktion wird wegen Berechtigung, Protokoll, Herkunftsbedingungen, Workspace-Bindung oder aktueller Rolle abgelehnt. |
| API-Schlüssel funktioniert lokal, aber nicht in CI | Übergebenen API-Schlüssel, `DOSYA_API_BASE`, erlaubte Quell-IP-Adressen, Zeitzone aktiver Zeiten und Mitgliedschaft im gewählten Workspace vergleichen. |

Exit-Code **3** bedeutet Anmeldefehler, **5** eine verbotene Aktion mit gültigen Zugangsdaten, **4** einen Netzwerkfehler und **2** falsche CLI-Nutzung. Reagieren Sie in Automatisierung auf Exit 5 nicht mit ständiger erneuter Anmeldung.

## Abmelden oder API-Schlüssel widerrufen

`dosya auth logout` entfernt nur die lokale Konfigurationsdatei. Der API-Schlüssel funktioniert anderswo weiter, bis er ungültig wird oder widerrufen wird:

```bash
dosya auth logout
```

Löschen Sie den gespeicherten API-Schlüssel auf dem Server und danach die lokale Datei:

```bash
dosya auth logout --revoke
```

Serverseitiger Widerruf ist endgültig. Er löscht den API-Schlüssel und fordert Cache-Invalidierung an. Gespeicherte Anmeldungen können bis zur Leerung oder Ungültigkeit der Caches weiter gelten. Stoppen Sie alte Clients und prüfen Sie die Ablehnung, bevor Sie Zugriff als beendet ansehen. Bei Widerrufsfehlern behält die CLI lokale Zugangsdaten für einen neuen Versuch. Bei 401 ist der gespeicherte API-Schlüssel schon ungültig und wird lokal entfernt. Ein nur über die Umgebung gesetzter `DOSYA_API_KEY` wird nicht durch Abmeldung verwaltet. Widerrufen Sie ihn unter **Profil → API-Schlüssel**.

## Erwartetes Ergebnis

`dosya whoami` nennt das gewünschte Konto, ohne den API-Schlüssel auszugeben. Quelle und Endpunkt sind bekannt. Eine genutzte Speicherdatei ist nur für den Inhaber lesbar. Bei Stilllegung dieser CLI-Installation lässt sich der API-Schlüssel separat widerrufen.

## Weitere Anleitungen

- [Die dosya-CLI installieren](/developers/cli-install)
- [CLI-Standard-Workspace wählen](/developers/cli-workspace)
- [API-Schlüsselberechtigung wählen](/developers/api-key-scopes)

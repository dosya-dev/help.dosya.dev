---
{
  "articleId": "hc-rest-api-connect",
  "locale": "de",
  "revision": 1,
  "title": "REST-API-Schnellstart für Cloud-Speicher",
  "summary": "Erstellen Sie einen nur lesenden REST-API-Schlüssel. Listen Sie Workspaces und Dateien mit curl auf und prüfen Sie Anmelde-, Zugriffs- und Wiederholungsantworten ohne Datenänderungen.",
  "category": "developers",
  "articleSlug": "rest-api-quickstart",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Am 2026-10-14 quellengeprüft. Belege: src/pages/developer/api.astro; apps/api/src/middleware.ts; apps/api/src/lib/api-key-auth.ts; apps/api/src/lib/api-key-auth.unit.test.ts; apps/api/src/lib/api-key-limits.ts; apps/api/src/pages/api/me/api-keys/index.ts; apps/api/src/lib/auth-guards.ts; apps/api/src/lib/access/rest-scope.ts; apps/api/src/lib/access/conditions.ts; apps/api/src/pages/api/workspaces/index.ts; apps/api/src/pages/api/files/index.ts; apps/api/src/lib/paging.ts; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/pages/api/files/[id]/download-url.ts; apps/api/src/lib/listing/folder-listing-core.ts; apps/api/src/lib/access/rest-scope.unit.test.ts; apps/api/src/pages/api/me/api-keys/index.refusal.unit.test.ts. Repository-Verträge und Tests lokal geprüft. Keine Produktionsanfragen oder echten Zugangsdaten verwendet.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "REST-API verwenden",
    "API-Schnellstart",
    "Bearer-Token verwenden",
    "API-Integration",
    "HTTP-Anfrage",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "d1335b2d00671adbbbec3fd70b8ed44cf95ba1d9205a82c68bd197fc4edcd1ea"
}
---
Nutzen Sie die Cloud-Speicher-REST-API unter `https://api.dosya.dev/api`, um Workspaces aufzulisten, ein Ziel zu wählen und dessen Dateien zu lesen. Dieser Schnellstart sendet authentifizierte Leseanfragen ohne Dateiänderung. Die API nutzt `/api`. Fügen Sie weder `/v1` noch `/v2` hinzu.

## Testzugangsdaten erstellen

1. Melden Sie sich unter [Profil → API-Schlüssel](https://app.dosya.dev/profile/api) an und wählen Sie **API-Schlüssel erstellen**.
2. Tragen Sie unter **Verwendungszweck** einen erkennbaren Namen ein. Wählen Sie unter **Mögliche Aktionen** den Wert **Nur lesbar**.
3. Öffnen Sie **Einschränkungen und Gültigkeit**. Wählen Sie unter **Protokolle** den Wert **Nur ausgewählte** und aktivieren Sie **REST API**. Wählen Sie den gewünschten **Workspace**, wenn nur einer erreichbar sein soll. Lassen Sie **Ordner** leer: Gewöhnliche API-Schlüssel mit Ordneranker werden über REST abgelehnt.
4. Wählen Sie **30 Tage gültig**. Prüfen Sie die Übersicht und wählen Sie **Schlüssel erstellen**. Kopieren Sie das vollständige `dos_`-Token aus dem Dialog **Neuer Schlüssel:**, bevor Sie **Fertig** wählen. Die Liste kann das Geheimnis später nicht zeigen.

Ein Free-Konto kann drei API-Schlüssel haben. Andere Tarife erlauben kontoweit höchstens 20. Abgelaufene Einträge zählen weiter mit. API-Schlüssel begrenzen den Kontozugriff. Sie verleihen weder Workspace-Mitgliedschaft noch fehlende Rollenberechtigungen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rest-api-quickstart-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" alt="REST-API-Einstieg: Geheimnis in Umgebungsvariable oder Geheimnisspeicher sichern, eine bekannte Aktion testen, für die eine Ablehnung erwartet wird, und den Test-API-Schlüssel widerrufen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>REST-API-Einstieg: Geheimnis in Umgebungsvariable oder Geheimnisspeicher sichern, eine bekannte Aktion testen, für die eine Ablehnung erwartet wird, und den Test-API-Schlüssel widerrufen. <a class="workflow-map-full" href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte: erste Anfrage senden

Die Beispiele benötigen eine Shell, curl und Python 3. Setzen Sie `DOSYA_API_KEY` über einen Geheimnisspeicher oder eine interaktive Eingabe. Ersetzen Sie die Variable in einem gespeicherten Befehl nie durch ein echtes Token. Für Bash etwa:

```bash
read -r -s -p 'API key: ' DOSYA_API_KEY
printf '\n'
export DOSYA_API_KEY
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/workspaces' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -o workspaces.json
python3 -c 'import json; d=json.load(open("workspaces.json")); print([(w["id"],w["name"]) for w in d["workspaces"]])'
```

Erfolg liefert HTTP **200** mit `ok: true` und einem `workspaces`-Array. Nutzen Sie eine gelieferte Workspace-ID, keinen Anzeigenamen. Ein gebundener API-Schlüssel sieht nur seinen Workspace. Ein leeres Array beweist nicht, dass das ganze Konto keine Workspaces hat. Prüfen Sie Bereich und aktuelle Mitgliedschaft.

Lesen Sie Dateien im Stammordner eines Workspaces:

```bash
DOSYA_WORKSPACE_ID='REPLACE_WITH_RETURNED_WORKSPACE_ID'
curl --fail-with-body --silent --show-error --get \
  'https://api.dosya.dev/api/files' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  --data-urlencode "workspace_id=$DOSYA_WORKSPACE_ID" \
  --data-urlencode 'page=1' --data-urlencode 'per_page=100' \
  -o files.json
python3 -m json.tool files.json
```

Die Liste liefert standardmäßig 100 Einträge je Seite. `per_page` erlaubt 10 bis 500. Geben Sie für einen bekannten Unterordner `folder_id` an. Verwenden Sie gelieferte Datei-IDs für Metadaten- und Download-Endpunkte. Ihre Rolle muss den Zugriff auf die Dateiseite erlauben. Verborgene Inhalte und Ordnerbeschränkungen können die Ergebnisse einschränken.

## Fehler vor Schreibzugriffen prüfen

| Antwort | Änderung |
| --- | --- |
| **401**, `Invalid or expired API key` | Vollständiges Token nutzen, Gültigkeit und Widerruf prüfen. Den Header `Authorization: Bearer …` genau beibehalten. |
| **403**, `This API key is not permitted to use the api surface` | REST API in der Protokollauswahl erlauben. |
| **403**, `This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway` | An einen Workspace gebundenen REST-API-Schlüssel ohne Ordneranker erstellen. |
| **403**, `This API key is restricted to specific source addresses` | Von einer erlaubten Adresse senden. Keine Weiterleitungsheader fälschen. |
| **403**, `This API key is being used outside its allowed hours` | Zeitzone, Wochentage und Wochenzeitfenster prüfen. |
| **429** mit `Retry-After` | Genannte Sekunden warten. Parallelität senken, statt ständig neu anzufragen. |
| **503**, `Service temporarily unavailable` | Zugangsdaten behalten und nach den genannten fünf Sekunden wiederholen. Der Fehler bei der Anmeldeprüfung erfordert keinen Ersatz. |

Nach der Anmeldung werden Protokoll, Adresse/Zeit, Ordneranker, Berechtigung und Workspace-Bindung geprüft. Erst danach zählt die Anfrage zum API-Schlüssellimit. **Nur lesbar** erlaubt Listen und Downloads. Schreibversuche werden mit Berechtigung, Methode und Pfad in der Meldung abgelehnt. Testen Sie diese Grenze nicht mit Vollzugriff an wertvollen Daten.

HTTP-Status und JSON-`error` bestimmen den Fehler. Viele JSON-Antworten enthalten `ok`. Der Download-URL-Endpunkt liefert jedoch `url`, `size`, `name` und `region` ohne `ok`. Prüfen Sie das tatsächliche Antwortformat des Endpunkts. Bewahren Sie Status, Fehler und eine gelieferte Anfrage-ID auf. Entfernen Sie dabei den Autorisierungsheader.

## Erwartetes Ergebnis und Testbereinigung

Vergleichen Sie Workspace-IDs und Dateinamen mit den Angaben in der angemeldeten App. Beim Auflisten werden keine Dateien hochgeladen oder gelöscht und es wird kein Freigabelink erstellt. Niemand erhält dadurch eine Datei. Speichern Sie nur Metadaten, die Sie behalten dürfen.

Öffnen Sie nach dem Test **Profil → API-Schlüssel**, klappen Sie die Testzeile auf und wählen Sie **Widerrufen** und bestätigen Sie **Widerrufen** erneut. Das lässt sich nicht rückgängig machen. Integrationen mit diesen Zugangsdaten können sich nicht mehr anmelden. Erstellen, Auflisten und Löschen von API-Schlüsseln nach ID erfordern eine angemeldete Sitzung. Ein Bearer-Token kann keine anderen API-Schlüssel erstellen oder verwalten. Nutzen Sie in Produktion getrennte Zugangsdaten für Lesen, Hochladen und Verwaltung. Klären Sie ungewisse Schreibergebnisse, bevor Sie die Anfrage wiederholen.

## Weitere Anleitungen

- [API-Schlüssel erstellen und verwalten](/developers/api-key)
- [Dateibytes hochladen und Multipart-Transfers fortsetzen](/developers/api-upload-file)
- [Über eine temporäre signierte URL herunterladen](/developers/api-download-file)
- [Webhook-Empfänger einrichten und prüfen](/developers/webhook-create)

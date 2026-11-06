---
{
  "articleId": "hc-rclone-sync-dry-run",
  "locale": "de",
  "revision": 1,
  "title": "Einen rclone-Synchronisierungsprobelauf ausführen",
  "summary": "Prüfen Sie mit rclone sync --dry-run eine einseitige Spiegelung samt vorgesehenen Übertragungen und Löschungen. Führen Sie den echten Befehl erst nach Prüfung aus.",
  "category": "integrations",
  "articleSlug": "rclone-sync-dry-run",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-15 lokal quellengeprüft anhand von apps/web/src/pages/integrations/rclone.tsx; apps/web/src/lib/integrations.ts; src/pages/developer/rclone.astro; apps/help/src/content/articles/rclone-copy-vs-sync.md; apps/api/src/lib/webdav/methods/delete.ts; und packages/prod-smoke/src/rclone-config.ts. Native und S3-Ersatzkonfiguration sowie Probelaufbeispiele lokal geprüft. Keine Produktionssynchronisierung ausgeführt.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone-Synchronisierungsprobelauf",
    "Vorschau einer Cloud-Speicher-Spiegelung",
    "Vorgesehene rclone-Löschungen",
    "dosya-rclone-Remote"
  ],
  "sourceRevision": 6,
  "sourceHash": "38b3a4413425f4c3353aae3dbe432da6bfc656bf5eeb56f57e26e00fb4f38029"
}
---
`rclone sync` gleicht den zweiten Pfad dem ersten an. Dateien nur im Ziel können gelöscht werden. Prüfen Sie daher jedes Mal Richtung und Vorschau des genauen Pfadpaars. Mit `--dry-run` meldet rclone vorgesehene Aktionen, ohne zu kopieren, zu ersetzen oder zu löschen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" alt="Vier rclone-Schritte: integriertes dosya-Backend oder S3-Ersatz wählen, beide Dateibäume festhalten, Synchronisierungsprobelauf prüfen und echten Befehl separat freigeben." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Richten Sie das in Ihrem rclone-Build verfügbare Backend ein. Sichern Sie beide Listen und prüfen Sie jede vorgesehene Löschung, bevor Sie <code>--dry-run</code> entfernen. <a class="workflow-map-full" href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-sync-dry-run-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## rclone ohne Fork einrichten

Das dosya-Backend ist in aktuellen rclone-Versionen enthalten. Installieren Sie keinen dosya-spezifischen Fork. Starten Sie die normale Einrichtung:

```sh
rclone config
```

Erstellen Sie einen API-Schlüssel mit den für die Richtung nötigen Berechtigungen. Ein Cloud-Ziel für Uploads und Löschungen erfordert **Vollzugriff** und die entsprechenden Workspace-Rollenberechtigungen. Eine Cloud-Quelle, die nur lokal heruntergeladen wird, kann **Nur lesbar** nutzen. Halten Sie den API-Schlüssel aus Terminalverlauf und weitergegebenen Protokollen heraus.

Wählen Sie einen neuen Remote. Nennen Sie ihn `dosya` und wählen Sie **dosya** aus der Backend-Liste. Geben Sie auf Nachfrage die gewünschte Workspace-ID und den API-Schlüssel ein. Prüfen Sie den nativen Remote vor der Spiegelung:

```sh
rclone lsf dosya:
```

Fehlt **dosya** in der Backend-Liste, aktualisieren Sie rclone oder richten Sie das normale S3-Backend als Ersatz gemäß der [rclone-Dokumentation von dosya](https://dosya.dev/developer/rclone/) ein:

```sh
rclone config create dosya s3 \
  provider=Other \
  access_key_id=dos_your_access_key \
  secret_access_key=your_secret_access_key \
  endpoint=https://api.dosya.dev/s3 \
  region=us-east-1

rclone lsf dosya:WORKSPACE_ID
```

Die folgenden Befehle nutzen den nativen Pfad `dosya:/mirror-check`. Beim S3-Ersatz nutzen Sie `dosya:WORKSPACE_ID/mirror-check`, weil die Workspace-ID der Bucket ist.

## Schritte

1. Führen Sie `rclone config` aus. Wählen Sie das integrierte Backend **dosya** und prüfen Sie `rclone lsf dosya:`. Fehlt es, richten Sie den S3-Ersatz ein und listen Sie stattdessen `dosya:WORKSPACE_ID`.
2. Erstellen Sie eine kleine bekannte lokale Quelle wie `./sample-source` und ein isoliertes Cloud-Ziel wie `dosya:/mirror-check`. Sichern Sie alles, was dort bereits liegt.
3. Listen Sie lokale Quelle und Ziel `dosya:` rekursiv auf. Sichern Sie die Ausgabe:

   ```sh
   rclone lsf ./sample-source --recursive
   rclone lsf dosya:/mirror-check --recursive
   ```

4. Starten Sie die Vorschau mit ausführlichen Aktionszeilen:

   ```sh
   rclone sync ./sample-source dosya:/mirror-check --dry-run --progress -vv
   ```

5. Prüfen Sie jeden zum Kopieren, Ersetzen oder Löschen markierten Pfad. **Skipped copy as --dry-run is set** bestätigt die Simulation. Soll eine Datei, die nur im Ziel liegt, erhalten bleiben, stoppen Sie. Nutzen Sie `rclone copy` oder verschieben Sie sie aus der Spiegelung.
6. Wiederholen Sie die Vorschau nach Änderungen an Filtern, Quellinhalt, aktuellem Ordner oder Ziel. Führen Sie erst nach dieser zweiten Prüfung den echten Befehl aus, indem Sie `--dry-run` selbst entfernen:

   ```sh
   rclone sync ./sample-source dosya:/mirror-check --progress -vv
   ```

<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="dosya-rclone-Integrationsseite mit integriertem dosya-Backend, Remote-Konfigurationsfeldern, S3-Ersatz und Beispielbefehlen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Aktuelle rclone-Versionen enthalten das native Backend <code>dosya:</code>. Das S3-Gateway bleibt für ältere Builds verfügbar, die es nicht auflisten. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Regeln für Löschen und Wiederherstellen

Bei leerer oder falscher Quelle kommt jeder Zieleintrag zur Löschung infrage. Filter bestimmen die Spiegelungsmenge neu. `--delete-excluded` erlaubt auch das Löschen ausgeschlossener Zielinhalte. rclone vermeidet nach Übertragungsfehlern normalerweise Ziellöschungen. `--ignore-errors` lockert diesen Schutz. Ergänzen Sie keines der Flags, um ungeklärte Vorschauaktionen zu umgehen.

Vertauschte Pfade ändern das Risiko. Dieser Befehl synchronisiert den Remote dosya mit einem lokalen Ordner und kann Dateien löschen, die nur lokal bestehen:

```sh
rclone sync dosya:/mirror-check ./sample-download --dry-run --progress -vv
```

dosya kann Daten nicht wiederherstellen, die nur auf Ihrem Rechner gelöscht wurden. Halten Sie vor Freigabe dieser Richtung eine unabhängige lokale Sicherung bereit. Eine echte Synchronisierung zum nativen Ziel `dosya:` entfernt jedes zur Löschung bestimmte Element in zwei Schritten: zuerst in dosyas Papierkorb, danach endgültig, um Speicher freizugeben. Der Papierkorb kann vom Backend entfernte, nur im Ziel bestehende Elemente nicht zurückholen. Sichern Sie daher vor dem echten Befehl eine unabhängige Kopie.

Der Probelauf selbst lässt sich rückgängig machen, da er nichts schreibt. Der echte Befehl ist nicht transaktional. Übertragungen können vor einem späteren Fehler gelingen. Wiederholung nimmt frühere Änderungen nicht zurück.

## Echten Durchlauf prüfen

Erfassen Sie den Rückgabecode. Listen Sie das Ziel erneut auf und vergleichen Sie Bytes, ohne eine Seite zu ändern:

```sh
echo $?
rclone lsf dosya:/mirror-check --recursive
rclone check ./sample-source dosya:/mirror-check --download
```

Rückgabecode `0` bedeutet, dass keine verbleibenden Fehler gemeldet wurden. Er belegt keine Dateiübertragung. Bei anderen Rückgabecodes können bereits teilweise Änderungen erfolgt sein. Prüfen Sie die dosya-Ordner und die gesicherte Vorher-Liste vor einer Wiederholung. Löschungen des nativen Backends sind bereits endgültig aus dem Papierkorb entfernt.

## Erwartetes Ergebnis

Der Probelauf meldet die genaue einseitige Spiegelung und lässt beide Dateibäume unverändert. Nach einer später freigegebenen echten Synchronisierung entspricht das Ziel der Quelle, einschließlich beabsichtigter Löschung zusätzlicher Zieleinträge. `rclone check` findet keine Inhaltsunterschiede.

## Weitere Anleitungen

- [Mit rclone kopieren](/integrations/rclone)
- [Mit rclone herunterladen](/integrations/rclone-download)

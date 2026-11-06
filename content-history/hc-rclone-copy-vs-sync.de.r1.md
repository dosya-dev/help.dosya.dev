---
{
  "articleId": "hc-rclone-copy-vs-sync",
  "locale": "de",
  "revision": 1,
  "title": "Zwischen rclone copy und sync wählen",
  "summary": "Vergleichen Sie rclone copy und sync. Prüfen Sie Ziellöschungen, dosya-Versionen, Papierkorbaufbewahrung und das Ergebnis des Befehls.",
  "category": "integrations",
  "articleSlug": "rclone-copy-vs-sync",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 quellengeprüft: src/pages/developer/rclone.astro; apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/webdav/methods/delete.subtree-authz.unit.test.ts; apps/api/src/lib/webdav/methods/delete.ancestor-lock.unit.test.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/lib/files/purge.ts; apps/api/src/lib/usage/plan-limits.ts; apps/cron/src/index.ts. Offizielle Referenzen: https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_sync/; https://rclone.org/commands/rclone_check/; https://rclone.org/webdav/; https://rclone.org/docs/. Der vorhandene rclone-copy-Verlauf vom 2026-10-11 belegt nur das Erhalten beim Kopieren, keine Remote-Synchronisierungslöschung. Zutreffende Kopier-/Synchronisierungsillustration beibehalten, Marketingübersichtsbild entfernt. Beispiele sicher mit lokalen Dateien geprüft. Keine Produktionssynchronisierung ausgeführt. Lokales Repository geprüft, Befehle ohne Produktionszugangsdaten geprüft.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone kopieren oder synchronisieren",
    "rclone-Probelauf",
    "Ziellöschung",
    "WebDAV-Synchronisierung",
    "Dateiversionen",
    "Papierkorbaufbewahrung",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "7bbcabd45036e823c8d6f328c0e2f5d5d25726c9c871ea935d6f4e51de7ab0d3"
}
---
Wählen Sie `rclone copy`, wenn Dateien nur im Ziel bleiben müssen. Wählen Sie `rclone sync` nur, wenn das Ziel eine vollständige, vertrauenswürdige Quelle spiegeln soll. Beide können eine geänderte Datei am gleichen relativen Pfad ersetzen. Nur sync entfernt zusätzlich Zieldateien, die in der Quelle fehlen.

| Befehl | Lokal zu dosya | dosya zu lokal |
| --- | --- | --- |
| `copy` | Fügt gewählte Cloud-Dateien hinzu oder ändert sie; erhält reine Cloud-Dateien | Fügt lokale Dateien hinzu oder ändert sie; erhält rein lokale Dateien |
| `sync` | Gleicht das gewählte Cloud-Ziel der Quelle an, auch durch Löschen | Gleicht das gewählte lokale Ziel der Cloud-Quelle an, auch durch Löschen |

Die Quelle ist der **erste** Pfad, das Ziel der **zweite**. Dies sind einseitige Aktionen, kein bidirektionales Synchronisierungspaar. Siehe offizielle Referenzen zu [copy](https://rclone.org/commands/rclone_copy/) und [sync](https://rclone.org/commands/rclone_sync/).

<figure class="help-screenshot"><a href="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp"><img src="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp" alt="Schritte für „Zwischen rclone copy und sync wählen“: Kopieren erhält zusätzliche Zieldateien, Synchronisieren spiegelt exakt. Der gewählte Befehl hat die beabsichtigte Löschwirkung." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Schritte für „Zwischen rclone copy und sync wählen“: Kopieren erhält zusätzliche Zieldateien, Synchronisieren spiegelt exakt. Der gewählte Befehl hat die beabsichtigte Löschwirkung. <a href="/screenshots/rclone-copy-vs-sync-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Funktionierenden Remote vor der Befehlswahl einrichten

Installieren Sie rclone über [rclone-Downloads](https://rclone.org/downloads/) und starten Sie `rclone version`. Erstellen Sie für dosya-WebDAV einen API-Schlüssel unter [Profil → API-Schlüssel](https://app.dosya.dev/profile/api). Erlauben Sie **WebDAV** in den Protokollgrenzen des Schlüssels. Wählen Sie **Vollzugriff** für ein zu spiegelndes Remote-Ziel, da Löschungen diesen Umfang erfordern. Für Ihre Mitgliedschaft sind weiterhin Upload-, Ordnererstellungs- und passende Löschberechtigungen nötig. Zum lokalen Download einer Cloud-Quelle reicht ein nur lesender API-Schlüssel.

Kopieren Sie für den gewünschten Workspace **Integrationen → WebDAV → Endpunkt und Zugangsdaten**. Erstellen Sie in `rclone config` `dosya-webdav` mit Storage `webdav`, Vendor `other`, der vollständigen HTTPS-URL, der E-Mail des API-Schlüsselinhabers als User und dem vollen API-Schlüssel über die verdeckte Password-Abfrage. Lassen Sie Bearer token leer und behalten Sie den Remote. Die [WebDAV-Referenz](https://rclone.org/webdav/) beschreibt diese Angaben. Halten Sie die private Konfiguration aus weitergegebener Diagnose heraus.

```sh
rclone lsf dosya-webdav:
rclone lsf dosya-webdav:All/rclone-checks --recursive
```

Normale Mounts zeigen sechs Sammlungen. Nutzen Sie **All** für den echten beschreibbaren Dateibaum. Bei einem ordnergebundenen API-Schlüssel werden die Kinder des erlaubten Ordners direkt angezeigt. Entfernen Sie das Präfix `All/` und nutzen Sie den relativen Kindpfad. Spiegeln Sie nur einen eigenen Unterordner, weder den Verbindungsstamm noch eine virtuelle Ansicht oder einen Workspace mit fremden Dateien. Verborgene oder nicht erreichbare Quelldateien können die Quellliste unvollständig machen. Prüfen Sie, ob sie alles enthält, was im Ziel bleiben soll.

## Schritte: harmlose Testdaten vorprüfen

Nutzen Sie einen bewusst zusammengestellten lokalen Ordner `sample-source` und das separate Testziel `rclone-checks`. Der Quellordnerinhalt kommt ohne zusätzliche Quellordnerebene ins Ziel.

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
rclone sync ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
```

Prüfen Sie gemeldete Pfade und jede vorgesehene Löschung. Ein Probelauf kann vorgesehene Gesamtmengen zeigen, kopiert oder löscht aber nichts. Soll eine nur im Remote bestehende Datei erhalten bleiben, ist der zweite Vorschlag für diesen Ordner falsch. Setzen Sie Pfade mit Leerzeichen in Anführungszeichen und prüfen Sie vor relativen Pfaden den aktuellen Terminalordner.

Eine leere oder falsche lokale Quelle ist für Spiegelungen besonders riskant: Zieldateien können dadurch überflüssig erscheinen. Filter ändern die gewählte Menge. `--delete-excluded` erlaubt sync auch das Löschen ausgeschlossener Zielelemente. Ergänzen Sie es nicht bei ungeklärten Abweichungen. rclone vermeidet normalerweise Ziellöschungen nach Fehlern. `--ignore-errors` ändert diesen Schutz. Siehe [rclone sync](https://rclone.org/commands/rclone_sync/).

## Kopieren oder Spiegelung bewusst selbst freigeben

Für den ergänzenden Test:

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --progress
```

Nach Prüfung der genauen Synchronisierungsvorschau und wenn jedes nur im Ziel bestehende Element gelöscht werden darf:

```sh
rclone sync ./sample-source dosya-webdav:All/rclone-checks --progress
```

Der zweite Befehl löscht wirklich. Diese Anleitung führt ihn nicht für Sie aus. Vorhandene geprüfte dosya-Aufnahmen belegen eine erfolgreiche Testkopie mit **copy**, bei der eine reine Remote-Datei erhalten blieb. Sie belegen keine abgeschlossene Synchronisierung mit Löschungen. Die Beispiele folgen dem offiziellen Befehlsvertrag und dosyas quellengeprüftem Löschverhalten.

Vertauschte Pfade machen den lokalen Ordner zum Ziel. Zum Beispiel kann `rclone sync dosya-webdav:All/rclone-checks ./sample-download` rein lokale Dateien in `sample-download` löschen. dosyas Papierkorb kann keine nur auf Ihrem Rechner gelöschte Datei zurückholen. Halten Sie vor dieser Richtung eine unabhängige lokale Sicherung bereit.

## Bedeutung von Ersetzen und Löschen in dosya

Wenn rclone abweichenden Inhalt unter einem bereits vorhandenen Dateinamen in denselben echten Cloud-Ordner überträgt, schreibt WebDAV eine **neue Version der bestehenden Datei**. Ihre Identität bleibt erhalten. `copy` bedeutet daher nicht „nie überschreiben“. Mit Vendor `other` sind Metadaten-/Hashvergleiche begrenzt. Von rclone erneut gesendete Dateien können weitere Versionen erzeugen.

Die Workspace-Verlaufsgrenze beträgt standardmäßig **10 Versionen**. Ein eingestellter Wert von null oder darunter hebt die Anzahlgrenze auf. Alte Versionen von Inhabern des Free-Tarifs können nach **7 Tagen** entfernt werden. Die neueste bleibt erhalten. Anzahlgrenzen gelten auch für bezahlte Workspaces. Ersetzungsverlauf verspricht daher kein unbegrenztes Rückgängigmachen. Original und erhaltene Versionen belegen Speicher.

Ein WebDAV-DELETE verschiebt die Cloud-Datei in den Papierkorb und widerruft ihre Freigabelinks. Eine Ordnerlöschung betrifft den ganzen Teilbaum. Löschberechtigungen hängen davon ab, ob jedes betroffene Element Ihnen gehört. Gesperrte Dateien, übergeordnete Ordner oder Sicherungen können die Aktion auch mit Vollzugriff ablehnen. Papierkorbdateien belegen bis zur endgültigen Löschung Speicher.

Stellen Sie geeignete gelöschte Cloud-Inhalte über **Gelöscht** vor Ende ihrer Aufbewahrung wieder her. Bei Inhabern eines effektiv kostenlosen Workspace werden Inhalte nach **7 Tagen** automatisch endgültig gelöscht, bei anderen nach **30 Tagen**. Maßgeblich ist der effektive Tarif des Inhabers, nicht das Abonnement der Person, die rclone ausführt. Endgültiges Löschen entfernt Daten samt Versionen ohne Wiederherstellung. Rechnen Sie nicht damit, dass eine Wiederherstellung widerrufene Freigabelinks reaktiviert.

## Abschluss statt Fortschrittsbalken prüfen

```sh
rclone lsf dosya-webdav:All/rclone-checks --recursive
rclone check ./sample-source dosya-webdav:All/rclone-checks --download --one-way
```

Erfassen Sie den Übertragungsrückgabecode vor der Liste: `echo $?` in POSIX-Shells, `$LASTEXITCODE` in PowerShell. **0** bedeutet keine verbleibenden Fehler, aber nicht zwingend eine Übertragung. Prüfen Sie andere Werte und Fehler anhand von [Rückgabecodes von rclone](https://rclone.org/docs/#exit-code).

`check --download --one-way` vergleicht Quellinhalt mit heruntergeladenen Zielbytes, ohne Dateien zu ändern. Nach einer Kopie erlaubt es zusätzliche Zieldateien. Lassen Sie nach einer Synchronisierung `--one-way` weg, um auch Unterschiede auf beiden Seiten zu melden. Siehe [rclone check](https://rclone.org/commands/rclone_check/). Prüfen Sie den dosya-Ordner unter **Dateien**. Prüfen Sie bei beabsichtigter Löschung auch **Gelöscht** und die verbleibende aktive Liste.

Diese Prüfungen lesen Cloud-Bytes erneut und verbrauchen Egress. Workspace-Speicher, Upload-Grenzen, API-Schlüssel-/Rollenparallelität und tägliche Egress-Kontingente begrenzen weiter den Durchlauf. Beachten Sie bei HTTP **429** vorhandene Serverwartehinweise und prüfen Sie die geltende Grenze, statt sofort erneut zu versuchen.

## Nach abgelehnter oder teilweiser Spiegelung fortfahren

- **API key scope must be 'full' to delete** meldet einen unzureichenden API-Schlüsselumfang. **Delete not allowed** meldet eine Ablehnung aufgrund der Rolle oder weil Ihnen das Element nicht gehört. Ein erfolgreicher Upload belegt keine Löschberechtigung für jedes Zielelement.
- **Locked** (423) weist darauf hin, dass die entsprechende Dateisperre oder Sperre eines übergeordneten Ordners aufgehoben werden muss. Erneute Befehle umgehen sie nicht.
- Übertragungen können vor späteren Fehlern gelingen. Prüfen Sie aktives Ziel, Papierkorb und Versionsverlauf vor einer Wiederholung. Ein anderer Rückgabecode als null nimmt erfolgreiche Uploads nicht zurück.
- Wurden falsche Dateien in den Papierkorb gelegt, stoppen Sie den Auftrag. Stellen Sie geeignete Cloud-Elemente zeitnah wieder her und prüfen Sie Ersetzungsversionen separat. Stellen Sie beschädigte lokale Ziele aus Ihrer lokalen Sicherung wieder her.

Nutzen Sie standardmäßig Kopieren, wenn das Ziel unabhängig erstellte Dateien enthält. Nutzen Sie bei geänderter Quellauswahl oder geändertem Ziel einen eigenen Spiegelungsordner und einen frisch geprüften Probelauf.

## Erwartetes Ergebnis

Beim Kopieren bleiben reine Zielelemente erhalten. Eine bewusst freigegebene Synchronisierung entfernt sie aus dem gewählten Ziel. Prüfen Sie Ersetzungen und Löschungen separat. Eine erfolgreiche Übertragungsübersicht belegt keine vollständige Wiederherstellungsmöglichkeit.

## Weitere Anleitungen

- [rclone einrichten und testen](/integrations/rclone)
- [Dateien mit rclone herunterladen](/integrations/rclone-download)

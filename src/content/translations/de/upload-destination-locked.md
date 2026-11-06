---
{
  "articleId": "hc-upload-destination-locked",
  "locale": "de",
  "revision": 1,
  "title": "Am Ziel blockierten Upload beheben",
  "summary": "Prüfen Sie Sperre und Rollenbeschränkungen am Ziel. Wählen Sie einen beschreibbaren Ordner und starten Sie den betroffenen Upload gezielt erneut.",
  "category": "uploading",
  "articleSlug": "upload-destination-locked",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 anhand von apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/download-guard.ts, apps/api/src/lib/folder-lock-write-gate.unit.test.ts, apps/api/src/pages/api/folders/[id]/unlock.ts, apps/web/src/pages/uploads.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/api/error-copy.ts und gezielten lokalen Tests geprüft. Die zusammengehörige Ablaufkarte zeigt quelltextbelegte Wege zur Behebung von Sperren mit fiktiven Dateiangaben.",
  "related": [
    "hc-failed-upload",
    "hc-lock-folder",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "Upload-Ziel gesperrt",
    "Upload-Berechtigung verweigert",
    "beschreibbarer Cloud-Ordner",
    "Ordnerzugriff beim Upload",
    "Dosya-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e1283a017d6b748f490fdae56f8f2b42c30aad4022e50099539bb1010aa2a96"
}
---
Ein Upload kann keine Inhalte unter einer **vollständigen Sperre** des Zielordners oder eines übergeordneten Ordners hinzufügen. Die Web-App zeigt den Servercode `folder_locked` als **Dieser Ordner ist gesperrt. Geben Sie sein Passwort ein, um ihn zu öffnen.** Eine Sperre **Nur ansehen** regelt Downloads und blockiert für sich allein keinen neuen Upload.

Die gescheiterte Zeile behält den Workspace und den Ordner bei, die bei ihrer Erstellung gewählt waren. **Wiederholen** nutzt dasselbe Ziel. Eine Änderung unter **Upload-Einstellungen → Ordner** gilt erst für später hinzugefügte Dateien. Entscheiden Sie, ob Sie den Originalpfad entsperren oder eine neue Zeile für einen anderen beschreibbaren Ordner erstellen.

## Bevor Sie beginnen

- Halten Sie die Originaldatei in diesem Browser-Tab bereit. Nach dem Neuladen muss sie erneut gewählt werden, bevor eine gescheiterte Zeile wiederholt werden kann.
- Prüfen Sie den aktiven Workspace und öffnen Sie die Upload-Liste oder **Uploads → Upload-Warteschlange**.
- Lesen Sie vor Zugriffsänderungen die ganze Meldung. **Destination folder not found**, **This folder is outside the folder you're confined to** und Rollen-Berechtigungsfehler erfordern unterschiedliche Lösungen.

## Schritte: Am Ziel blockierten Upload beheben

1. Suchen Sie den gescheiterten Dateinamen und notieren Sie das angezeigte Ziel. Entfernen Sie die Zeile erst nach Erfassung des Fehlers.
2. Öffnen Sie unter **Dateien** den Ordner. Ist ein übergeordneter Ordner vollständig gesperrt, zeigt dessen Seite ein Passwortfeld und **Entsperren**. Der so gewährte Zugriff gilt für Ihr Konto **eine Stunde**.
3. Geben Sie das Ordnerpasswort ein. Das Entsperren in einer anderen Mitgliedssitzung gilt nicht für Ihre Sitzung. Eine abgelaufene Freigabe muss erneuert werden.
4. Wählen Sie in der bestehenden Upload-Zeile **Wiederholen**, solange der Tab die Quelldaten noch hält. Nach erfolgreicher Entsperrung behält die Zeile ihr ursprüngliches Ziel.
5. Sollen Sie diesen Bereich nicht entsperren, öffnen Sie **Uploads**, wählen Sie unter **Upload-Einstellungen → Ordner** ein zulässiges Ziel und die Quelle erneut. So entsteht eine eigene Warteschlangenzeile.
6. Warten Sie auf **Erledigt**, wählen Sie **In Dateien öffnen** und prüfen Sie den endgültigen Ordner, den Namen und die Größe.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" alt="Ablaufkarte mit vier Schritten bei gesperrtem Upload-Ziel: betroffenen Ordner notieren, gesperrten übergeordneten Ordner entsperren oder beschreibbares Ziel wählen, gezielt wiederholen und fertige Datei prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Notieren Sie den betroffenen Ordner. Entsperren Sie seinen gesperrten übergeordneten Ordner oder wählen Sie ein beschreibbares Ziel. Prüfen Sie dann die fertige Datei in Files. <a class="workflow-map-full" href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Sicherheitshinweis.** Am neuen Ziel kann derselbe Dateiname bereits vorhanden sein. Dosya kann gleichnamige Uploads als weitere Version behandeln. Prüfen Sie daher das Ziel vor dem Start der Ersatzzeile.

## Erwartetes Ergebnis

Die gewünschte Zeile erreicht **Erledigt**; die Datei liegt in einem für Ihr Konto beschreibbaren Ordner. Entfernen Sie die andere gescheiterte Zeile erst nach Prüfung des gespeicherten Ergebnisses. Das Entfernen des Verlaufs löscht keine Cloud-Datei.

## Einschränkungen und wichtige Details

- Eine vollständige Ordnersperre umfasst den gesamten Teilbaum, auch sonst ungesperrte Unterordner. Das Entsperren des relevanten übergeordneten Ordners für Ihr Konto erlaubt Uploads bis zum Ende der einstündigen Freigabe.
- Fehlende oder verborgene Ordner liefern absichtlich **Destination folder not found**. Bitten Sie einen Admin darum, den Pfad zu prüfen, statt die Existenz verborgener Ordner zu erraten.
- Mitglieder mit Ordnerbeschränkung können nur unter ihrem zugewiesenen Stamm hochladen. Die genaue Ablehnung ist **This folder is outside the folder you're confined to**.
- Die Upload-Seite benötigt **Upload aufrufen**, das Senden einer Datei **Dateien hochladen**. Fehlt Letzteres, erscheint **Ihre Rolle erlaubt keine Datei-Uploads.**
- Sperränderungen erfordern die Sperrberechtigung der Rolle. Wer nur das Passwort kennt, kann vorübergehend entsperren, ohne die eingestellte Sperre zu entfernen.

## Fehlerbehebung

**Der Ordner öffnet sich, aber Wiederholen meldet gesperrt.** Entsperren Sie den gesperrten übergeordneten Ordner mit demselben Konto wie die Upload-Zeile. Sind mehrere übergeordnete Ordner gesperrt, öffnen Sie vor dem nächsten Versuch jeden erforderlichen Ordner.

**Wiederholen ergibt denselben Zielfehler.** Die Zeile verweist weiter auf den Originalordner. Entfernen Sie sie, wählen Sie unter **Upload-Einstellungen** ein beschreibbares Ziel und fügen Sie die Quelldatei als neuen Upload hinzu.

**Nach Neuladen bleibt die Zeile, aber Wiederholen ist deaktiviert.** Dem Browser fehlen die lokalen Daten. Nutzen Sie bei **Unterbrochen** die Aktion **Fortsetzen** und wählen Sie erneut eine Datei mit demselben Namen und derselben Bytegröße. Sonst entfernen Sie die Zeile und erstellen eine neue.

**Der Fehler lautet Destination folder not found.** Der Zielordner wurde gelöscht, ist für Ihre Rolle verborgen oder nicht mehr zugänglich. Wählen Sie einen sichtbaren Ordner. Wiederholen repariert den Verweis nicht.

**Ihre Rolle darf laut Seite nicht hochladen.** Bitten Sie die Rollenverwaltung um **Dateien hochladen**. Ein ungesperrter Ordner umgeht keine Workspace-Berechtigung.

## Verwandte Anleitungen

- [Fehlerbehebung bei gescheiterten Uploads](/troubleshooting/failed-upload)
- [Ordner mit Passwort sperren](/files/lock-folder)
- [Workspace-Mitglied auf einen Ordner beschränken](/workspaces/folder-access)

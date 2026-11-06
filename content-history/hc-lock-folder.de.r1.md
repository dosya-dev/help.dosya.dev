---
{
  "articleId": "hc-lock-folder",
  "locale": "de",
  "revision": 1,
  "title": "Ordner mit einem Passwort sperren",
  "summary": "Setzen Sie ein Ordnerpasswort mit mindestens acht Zeichen. Prüfen Sie geerbte Zugriffsgrenzen und die persönliche Entsperrfreigabe für eine Stunde, ohne das Geheimnis weiterzugeben.",
  "category": "files",
  "articleSlug": "lock-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 Quellcode anhand von apps/web/src/components/lock-modal.tsx, apps/web/src/lib/lock-mode.ts, apps/web/src/pages/files.tsx, apps/web/src/components/folder-locked-panel.tsx, apps/api/src/pages/api/folders/[id]/lock.ts, apps/api/src/pages/api/folders/[id]/unlock.ts, apps/api/src/lib/rate-limit.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/repo/repo-d1/folders.ts, apps/api/src/lib/download-guard.ts, apps/api/src/lib/folder-lock-gate.unit.test.ts und apps/api/src/lib/folder-lock-write-gate.unit.test.ts geprüft. Bestätigt: Bezeichnungen, acht Zeichen Mindestlänge nach dem Entfernen äußerer Leerzeichen, lock_files-Berechtigung, getrennte Isolat- und dauerhafte Anfragelimits, geerbte vollständige Sperren, einstündiges Betrachtertoken sowie Freigabe- und Synchronisierungsfolgen. Nur lokaler Quellcode und gezielte Tests. Kein Ordner im Produktivbetrieb gesperrt.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "Ordner sperren",
    "Datei- und Ordnerschutz",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "2ddf1a0899ca82d02e91934f0d25ea591ad780cc07c2b95cfaf63cc53fabccb6"
}
---
Ein Ordnerpasswort schützt Ordner und Unterelemente vor Mitgliedern, die diesen übergeordneten Ordner nicht entsperrt haben. Workspace-Mitgliedschaft, Rollenberechtigungen, Ordnerbeschränkung und Verbergung gelten weiter. Das Passwort schafft weder Mitgliedschaft noch fehlende Rollenberechtigungen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lock-folder-workflow-map-2026-10-14.webp" alt="Ordnerpasswort in dosya: Menü Lock, Modus Password, mindestens acht Zeichen und persönliche Entsperrfreigabe für eine Stunde." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wenden Sie **Password** auf einen bekannten Ordner an. Prüfen Sie den blockierten Zugriff und die persönliche einstündige Entsperrfreigabe, bevor Sie sich auf diese Grenze verlassen. <a class="workflow-map-full" href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/lock-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/lock-folder-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Klicken Sie unter **Dateien** mit der rechten Maustaste auf den Zielordner und wählen Sie **Sperren**. Das Menü erscheint nur, wenn die Liste eine Sperrberechtigung Ihrer Rolle meldet. Die API verlangt **Dateien und Ordner sperren** und meldet sonst `You don't have permission to lock folders`.
2. Prüfen Sie die Ordnerkennzeichnung unter **ordner sperren?** mit dem Namen, der Dateianzahl und der bekannten Gesamtgröße. Bei bestehender Sperre erscheint **Derzeit: Passwortsperre** oder das Mitglied samt relativer Zeit der Einrichtung.
3. Wählen Sie **Passwort**. Die Beschreibung nennt diese Folgen: Öffnen nur mit Passwort, keine neuen Inhalte im gesperrten Ordner, blockierte Freigabelinks zu Inhalten und eine Stunde Zugriff nach Entsperren.
4. Das Passwort muss nach dem Entfernen führender und nachgestellter Leerzeichen mindestens acht Zeichen haben. Innere Leerzeichen zählen mit. Der Client zeigt **Verwenden Sie mindestens 8 Zeichen.** Die API lehnt kürzere bereinigte Werte mit `Password must be at least 8 characters` ab.
5. Speichern Sie das Sperrpasswort in einem zugelassenen Passwortmanager und wählen Sie **Mit Sperrpasswort sperren**. Bei Erfolg erscheint **Mit Sperrpasswort gesperrt** mit dem Hinweis, dass der Ordner zum Öffnen nun ein Passwort benötigt.
6. Verlassen und öffnen Sie den Ordner erneut. Es erscheinen **„_Ordner_“ ist gesperrt** oder **Dieser Ordner ist gesperrt**, das Feld **Ordnerpasswort**, **Entsperren** und **Zurück**.
7. Geben Sie das richtige Passwort ein. Dieses Mitglied erhält ein persönliches Zugriffstoken für 3.600 Sekunden. Prüfen Sie den Zugriff eines zweiten Mitglieds gesondert. Das Token einer anderen Person öffnet ihm den Ordner nicht.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="dosya-Dialog Lock folder mit Unlocked, View only, Password und Feldern zur Passworteingabe." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Derselbe Dialog bietet **View only** zum Durchsuchen und Ansehen ohne Downloads sowie **Unlocked** zum Aufheben der Sperre. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Eine vollständige Ordnersperre gilt für alle Unterordner. Bis die anfragende Person den gesperrten übergeordneten Ordner entsperrt, werden gewöhnliche Dateizugriffe, Metadatenaktionen, Verschieben, Löschen und neue Inhalte im Unterbaum geprüft. Aktuelle Synchronisierungsabbilder lassen sowohl passwortgesperrte Unterbäume als auch solche mit reinem Ansichtszugriff aus. Öffentliche Freigaben nutzen das persönliche Entsperrtoken eines Mitglieds weder beim Erstellen noch beim Zugriff. Links zu geschützten Unterelementen bleiben daher blockiert, solange die übergeordnete Passwortsperre besteht.

Mit der Berechtigung **Dateien und Ordner sperren** dürfen Mitglieder den Schutz im Sperrdialog ohne bisheriges Passwort ändern. Erneutes Wählen von **Passwort** bei bestehender Passwortsperre erfordert **Neues Passwort** und **Passwort-Update**. Der neue Wert ersetzt den alten. **Sperre aufheben** setzt den gespeicherten Modus auf **Entsperrt**. Das ist eine andere Aktion als die Passworteingabe für temporären Zugriff.

Der Entsperr-Endpunkt begrenzt zuerst je Worker-Isolat Anfragen für denselben Ordner und dieselbe IP auf fünf in 900 Sekunden. Diese einfache Schicht kann `Too many requests` mit HTTP 429 und dem Header `Retry-After` zurückgeben. Ihre Zähler gelten nicht über mehrere Isolate hinweg und sind vom folgenden gespeicherten Sperrzähler getrennt.

Jedes falsche Passwort erhöht zusätzlich den gespeicherten Ordner-Fehlversuchszähler, unabhängig von IP-Adresse und Zeit zwischen Versuchen. Das fünfte falsche Passwort setzt eine Sperre von 900 Sekunden. Die Antwort auf diesen Versuch lautet noch `Incorrect password`. Spätere Anfragen, die diese gespeicherte Prüfung erreichen, erhalten `Too many attempts, try again later.` Ein richtiges Passwort, ein Passwortwechsel oder das Aufheben der Sperre setzt den Zähler zurück. `Folder not found` kann auch bedeuten, dass der Ordner außerhalb Ihres zugewiesenen Unterbaums liegt oder vor Ihnen verborgen ist.

## Erwartetes Ergebnis

Der Ordner behält den Modus **Passwort**. Mitglieder ohne gültige Entsperrfreigabe gelangen nicht in seinen Unterbaum. Ein richtiges Passwort öffnet ihn nur für das anfragende Mitglied für eine Stunde. Aufheben oder Ersetzen der Sperre bleibt eine eigene ausdrückliche Aktion.

## Weitere Anleitungen

- [Dateien sperren und verbergen](/files/lock-and-hide)
- [Workspace-Richtlinien](/workspaces/policies)
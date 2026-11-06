---
{
  "articleId": "hc-folder-set-password-safely",
  "locale": "de",
  "revision": 1,
  "title": "Ordnerpasswort sicher festlegen",
  "summary": "Beachten Sie die Mindestlänge von acht Zeichen für das Ordnerpasswort und die einstündige persönliche Entsperrfreigabe. Testen Sie Unterelemente, Freigaben, Synchronisierung und Versuchsgrenzen.",
  "category": "files",
  "articleSlug": "folder-set-password-safely",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/lock-modal.tsx, apps/api/src/pages/api/folders/[id]/lock.ts, apps/api/src/pages/api/folders/[id]/unlock.ts und apps/api/src/lib/folder-lock-gate.unit.test.ts geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung. Begrenzte Quellprüfung am 2026-10-23: Aktive personengebundene Ordnerfreigaben in apps/api/src/lib/download-guard.ts filesBlockedByFolderLock/folderBlocksNewContent und apps/api/src/lib/workspace-do/repo/gates.ts sowie folder-lock-write-gate.unit.test.ts geprüft. Schreibtest nach Entsperren präzisiert: Die Freigabe erfüllt die Sperrprüfung dieses übergeordneten Ordners. Andere Sperren und Berechtigungen gelten weiter. Öffentliche Freigaben und Synchronisierung übernehmen die persönliche Freigabe nicht. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Produktionssperre geändert.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "Ordnerpasswort sicher festlegen",
    "Ordnersperren und Zugriffsdetails",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "ae18c83a81e124f78067bf663d6c21457fe1a508dcc5a997b6d0466c29ed1ca2"
}
---
Eine Passwortsperre schließt Ordner und Unterelemente, bis eine befugte Person das Passwort eingibt. Behandeln Sie das Passwort wie gemeinsame Zugangsdaten. Verteilen Sie es außerhalb dosya.

<figure class="help-screenshot"><a href="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp"><img src="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp" alt="Vier Schritte für ein sicheres Ordnerpasswort: Einstellungen öffnen, starkes Passwort wählen, testen und neu laden." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Abbildung zeigt die Wahl eines genehmigten Passworts, das Speichern, den Test mit einem anderen Konto und das erneute Öffnen des Ordners. <a href="/screenshots/folder-set-password-safely-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Wichtige Regeln**

Sie benötigen die Workspace-Berechtigung **Dateien und Ordner sperren**, um ein Ordnerpasswort zu setzen oder zu ersetzen. Nach dem Entfernen äußerer Leerzeichen sind mindestens acht Zeichen nötig. Leerzeichen im Inneren zählen mit. Das Webformular meldet **Verwenden Sie mindestens 8 Zeichen.**, die API gegebenenfalls **Password must be at least 8 characters**.

## Schritte

1. Öffnen Sie den gewünschten Ordner und prüfen Sie den ganzen Pfad. Es sollte gerade kein Upload, Verschieben, Freigabeversand oder Synchronisierungsauftrag von diesem Teilbaum abhängen.
2. Öffnen Sie den Sperrdialog, wählen Sie **Passwort** und geben Sie ein eigenes Passwort mit mindestens acht Zeichen nach dem Entfernen äußerer Leerzeichen ein. Speichern Sie es im genehmigten Passwortmanager, nicht in Kommentar, Dateiname, Screenshot oder Freigabenachricht.
3. Wenden Sie die Sperre an. Beim Setzen eines Passworts erscheint **Mit Sperrpasswort gesperrt**, beim Ersetzen **Passwort aktualisiert**. Das neue Passwort gilt sofort für künftige Entsperrversuche.
4. Laden Sie neu und öffnen Sie als gewöhnliches Mitglied. Geben Sie das neue Passwort ein und prüfen Sie den Ordnerzugriff. Die erfolgreiche Entsperrfreigabe ist personengebunden und gilt 3.600 Sekunden.
5. Testen Sie danach eine untergeordnete Datei und einen erlaubten Schreibzugriff. Ihre persönliche Ordnerfreigabe kann die Prüfung dieses übergeordneten Ordners für Browsen und neue Inhalte erfüllen. Eigene Elementsperre, weitere Vorfahren und Aktionsberechtigungen gelten weiter. Ohne gültige Freigabe bleibt Browsen und Schreiben im gesperrten Teilbaum blockiert. Testen Sie Freigaben und Synchronisierung getrennt: Bestehende Freigabelinks übernehmen Ihre persönliche Freigabe nicht. Gesperrte Teilbäume bleiben von der Synchronisierung ausgeschlossen.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="dosya-Dateisperre für Launch review.pdf: Passwort neben Entsperrt und Nur ansehen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Dateidialog unterscheidet Passwort von den anderen Modi. Im Ordnerdialog sperrt dieselbe Wahl den gesamten Teilbaum. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Grenzen falscher Passwortversuche**

Nach fünf falschen Passwörtern werden weitere Versuche für 15 Minuten gesperrt. Der fünfte Fehlversuch meldet noch **Incorrect password**, spätere **Too many attempts, try again later.** Ein getrenntes Limit je Worker-Isolat erlaubt fünf Anfragen für denselben Ordner und dieselbe IP in 900 Sekunden. Danach folgt **Too many requests** mit `Retry-After`-Header. Warten Sie die genannte Frist ab, statt wiederholt zu testen.

Ein Passwortwechsel löscht keine Dateien, kann aber jeden Zugang zum Teilbaum unterbrechen. Halten Sie einen Inhaber zur Wiederherstellung erreichbar. Befugte Verwaltende dürfen ohne altes Passwort **Entsperrt** wählen. Die Rollenvergabe bleibt Teil der Sicherheitsgrenze.

## Erwartetes Ergebnis

Ordner und Unterelemente verlangen das neue Passwort. Eine richtige Eingabe gewährt dieser Person eine Stunde Browserzugriff. Unbefugte Freigaben, Schreibzugriffe, Downloads und Synchronisierungszugriffe bleiben blockiert.

## Weitere Anleitungen

- [Ordner sperren](/files/lock-folder)
- [Vererbte Ordnerbeschränkungen verstehen](/files/folder-restriction-inheritance)

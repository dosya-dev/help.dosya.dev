---
{
  "articleId": "hc-folder-test-inherited-restriction",
  "locale": "de",
  "revision": 1,
  "title": "Geerbte Ordnerbeschränkung testen",
  "summary": "Testen Sie ein Unterelement als betroffenes Mitglied. Ermitteln Sie die maßgebliche übergeordnete Sperre, Verbergung, Workspace-Rolle oder Grenze des zugewiesenen Stammordners.",
  "category": "files",
  "articleSlug": "folder-test-inherited-restriction",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/folder-lock-gate.unit.test.ts, apps/api/src/lib/folder-lock-write-gate.unit.test.ts, apps/api/src/lib/hidden/rest-gate.ts und apps/api/src/lib/download-guard.ts im Quellcode geprüft. Produktivverhalten nicht getestet. Diese Fassung wartet auf Veröffentlichung. Begrenzte Quellprüfung am 2026-10-23: personenbezogenes Entsperren von Ordnern in folderBlocksNewContent/filesBlockedByFolderLock in apps/api/src/lib/workspace-do/repo/gates.ts sowie apps/api/src/lib/repo/file-move.ts geprüft. Schreibablehnungstest auf den Zustand vor dem Entsperren durch diese Person begrenzt. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Zugriffsänderung im Produktivbetrieb.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "geerbte Ordnerbeschränkung testen",
    "Ordnerschutz und Zugriffsregeln",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "8ae7eafcc6ff71003cb18efc1024a9da3e68e21237c66afbb57a9974e77c0c4c"
}
---
Ein Unterelement kann im eigenen Menü ungeschützt wirken und dennoch der Regel eines übergeordneten Ordners unterliegen. Testen Sie mit einem gesonderten Mitgliedskonto, statt nur die Einstellung des Unterelements zu prüfen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" alt="Testübersicht in heller Darstellung: übergeordnete Regeln, Passwortzugriff, reine Ansicht und Schreiben sowie getrennte Freigabe- und Synchronisierungsprüfungen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Übersicht zeigt jede Prüfung geerbten Zugriffs: übergeordnete Ordner erfassen, Passwörter testen, reine Ansicht und Schreiben prüfen, Freigabe und Synchronisierung getrennt testen. <a class="workflow-map-full" href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-test-inherited-restriction-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Unkritischen Test vorbereiten**

Wählen Sie eine unkritische untergeordnete Datei und notieren Sie alle Ordner ihres Pfads. Halten Sie die Workspace-Rolle und den zugewiesenen Stammordner des Mitglieds sowie Verbergung, **Nur ansehen** oder **Passwort** in übergeordneten Ordnern fest. Inhaber und Mitglieder mit Sonderberechtigungen für verborgene Elemente sehen mehr und eignen sich daher schlecht als Testpersonen.

## Schritte

1. Melden Sie sich als betroffenes Mitglied in einem privaten Browserfenster oder gesonderten Profil an. Navigieren Sie von dessen sichtbarem Stammordner zum Unterelement. Verwenden Sie keinen zwischengespeicherten Inhaberzustand.
2. Bei **Passwort** im übergeordneten Ordner darf das Unterelement vor dem Entsperren nicht verfügbar sein. Geben Sie dort das richtige Passwort ein und prüfen Sie erneut. Die persönliche Freigabe gilt für dieses Mitglied eine Stunde.
3. Bei **Nur ansehen** im übergeordneten Ordner sollen Durchsuchen und Vorschau funktionieren, Download aber verweigert werden. **Entsperrt** am Unterelement darf die übergeordnete Regel nicht umgehen.
4. Testen Sie vor dem Entsperren der vollständigen übergeordneten Passwortsperre eine Schreibaktion wie Upload oder Verschieben. Die Sperre lehnt sie trotz passender Rolle ab. Wiederholen Sie den Test nach der Passworteingabe: Die persönliche Freigabe kann diese übergeordnete Prüfung erfüllen. Eigene Dateisperre, Zielzustand, weitere übergeordnete Regeln und Rollenberechtigungen gelten weiter.
5. Testen Sie Freigabelink und Synchronisierungsclient getrennt. Freigabezugriff nutzt das persönliche Entsperrtoken nicht. Vollständig gesperrte Unterbäume und solche mit reinem Ansichtszugriff fehlen in der Synchronisierung.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="dosya-Dateisperrbeispiel für Launch review.pdf mit Unlocked, View only und Password." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Das Dateibeispiel zeigt dieselben drei gespeicherten Modi wie Ordner. Prüfen Sie trotzdem übergeordnete Ordner. Unlocked am Unterelement setzt ihre Regeln nicht außer Kraft. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Fehlendes Element einordnen**

Ein fehlendes Unterelement belegt nicht, dass allein die Sperre dafür verantwortlich ist. Durch getrennt vererbte Verbergung kann **Folder not found** erscheinen oder eine Zeile fehlen. Die Ordnerbeschränkung durch einen zugewiesenen Stammordner kann den Pfad unerreichbar machen. Dem Mitglied können auch Workspace-Berechtigungen für Dateiseitenzugriff oder Downloads fehlen. Ändern Sie jeweils eine Regel, laden Sie neu und wiederholen Sie denselben Test.

Funktioniert ein richtiges Passwort nicht mehr, prüfen Sie, ob der einstündige Zugriff abgelaufen ist oder eine berechtigte Person das Passwort geändert hat. Raten Sie nicht wiederholt. Fünf Fehlversuche können eine gespeicherte Sperre für 15 Minuten auslösen. Ein getrenntes Anfragelimit je Worker-Isolat kann **Too many requests** mit `Retry-After` melden.

## Erwartetes Ergebnis

Der Test ermittelt den maßgeblichen übergeordneten Ordner oder die Workspace-Grenze. Das Unterelement folgt dieser Regel beim Durchsuchen, Ansehen, Herunterladen, Schreiben, Freigeben und Synchronisieren.

## Weitere Anleitungen

- [Ordner sperren](/files/lock-folder)
- [Geerbte Ordnerbeschränkungen verstehen](/files/folder-restriction-inheritance)
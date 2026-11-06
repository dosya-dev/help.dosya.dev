---
{
  "articleId": "hc-folder-remove-protection-retest",
  "locale": "de",
  "revision": 1,
  "title": "Ordnerschutz aufheben und Zugriff erneut prüfen",
  "summary": "Heben Sie nur die gewünschte Ordnersperre auf. Prüfen Sie danach geerbten Zugriff, Verbergung, Rollen, zugewiesenen Stammordner, Freigaben und Synchronisierung.",
  "category": "files",
  "articleSlug": "folder-remove-protection-retest",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/lock-modal.tsx, apps/api/src/pages/api/folders/[id]/lock.ts und apps/api/src/lib/folder-lock-gate.unit.test.ts im Quellcode geprüft. Produktivverhalten nicht getestet. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "Ordnerschutz aufheben und erneut testen",
    "Ordnerschutz und Zugriffsregeln",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "85ccd72b08b143ebf905179ed232240c073e65c10ba5739b7c10e0cb87bd1112"
}
---
**Entsperrt** hebt die Ordnersperre auf. Andere Zugriffsregeln bleiben bestehen. Prüfen Sie daher jeden tatsächlich genutzten Zugriffsweg der betroffenen Person.

<figure class="help-screenshot"><a href="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp"><img src="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp" alt="Übersicht in vier Schritten zum Aufheben des Ordnerschutzes: festhalten, entfernen, erneut testen und neu laden." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Übersicht zeigt: aktuellen Zugriff festhalten, eine Regel aufheben, als betroffenes Mitglied erneut testen und die Ansicht wieder öffnen. <a href="/screenshots/folder-remove-protection-retest-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Was sich ändert**

Das Aufheben von **Nur ansehen** erlaubt Downloads wieder, sofern die Rolle sie zulässt. Das Aufheben von **Passwort** erlaubt gewöhnliches Durchsuchen und Schreiben mit passenden Rollenberechtigungen. Unterelemente erben die aufgehobene Sperre nicht mehr. Andere übergeordnete Sperren gelten weiter. Verbergung, Ordnerbeschränkung durch den zugewiesenen Stammordner, eigene Dateisperren und Workspace-Rollenberechtigungen bleiben bestehen.

## Schritte

1. Halten Sie Ordnerpfad, Sperrmodus, Verbergung sowie Rolle und zugewiesenen Stammordner eines repräsentativen Mitglieds fest.
2. Öffnen Sie den Ordnersperrdialog und wählen Sie **Entsperrt**. Übernehmen Sie die Änderung. Die Erfolgsmeldung **Sperre aufgehoben** bezeichnet den Ordner als für alle im Workspace offen, vorbehaltlich anderer Zugriffsregeln.
3. Laden Sie **Dateien** neu und öffnen Sie den Ordner wieder. Testen Sie Vorschau, Download, Upload und Verschieben als repräsentatives Mitglied statt als Inhaber.
4. War der Ordner passwortgesperrt, öffnen Sie einen bestehenden Freigabelink getrennt. Freigabezugriff nutzte nie das persönliche einstündige Entsperrtoken. Nach dem Aufheben der Sperre sollen Gültigkeit, Widerruf, Empfänger- und Download-Einstellungen des Links gelten.
5. Nutzt ein Synchronisierungsclient den Unterbaum, starten Sie einen kontrollierten Abgleich und prüfen Sie eine unkritische Testdatei. Gesperrte Unterbäume fehlen in der Synchronisierung. Nach dem Aufheben kann zuvor fehlender Inhalt wieder für die Synchronisierung infrage kommen.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="dosya-Dateisperrbeispiel für Launch review.pdf mit Unlocked, View only und Password." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Das Dateibeispiel zeigt dieselben Sperrmodi wie der Ordnerdialog. Wählen Sie im tatsächlichen Ordnerdialog Entsperrt, um dessen Sperre aufzuheben. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Wenn der Zugriff weiter blockiert ist**

Prüfen Sie die übergeordneten Ordner im Pfad auf **Passwort** oder **Nur ansehen**. Prüfen Sie dann, ob das Element selbst gesperrt, vor dem Mitglied verborgen, außerhalb seines zugewiesenen Stammordners oder durch seine Workspace-Rolle nicht zugänglich ist. Bei einem verborgenen Ziel kann **Folder not found** erscheinen, damit seine Existenz nicht preisgegeben wird.

Das Aufheben des Schutzes erweitert den Zugriff sofort und verschiebt nichts in den Papierkorb. Für die alte Einstellung gibt es keinen Wiederherstellungseintrag. Berechtigte Personen können aber erneut sperren. Ein neues Passwort bedeutet eine neue Zugriffsentscheidung. Verlassen Sie sich nicht auf ein früheres Sperrpasswort oder eine frühere Browser-Entsperrfreigabe.

## Erwartetes Ergebnis

Die aufgehobene Sperre blockiert die getestete Aktion nicht mehr. Alle anderen Rollen-, Verbergungs- und Freigaberegeln sowie Grenzen durch den zugewiesenen Stammordner und übergeordnete Ordner gelten weiter.

## Weitere Anleitungen

- [Ordner sperren](/files/lock-folder)
- [Geerbte Ordnerbeschränkungen verstehen](/files/folder-restriction-inheritance)
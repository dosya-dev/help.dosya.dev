---
{
  "articleId": "hc-folder-choose-lock-or-restriction",
  "locale": "de",
  "revision": 1,
  "title": "Zwischen Sperre und Rollenbeschränkung wählen",
  "summary": "Wählen Sie Ordnerpasswort, reine Ansicht, Workspace-Rolle oder zugewiesenen Stammordner passend dazu, wer Zugriff braucht und welche Aktionen erlaubt sein sollen.",
  "category": "files",
  "articleSlug": "folder-choose-lock-or-restriction",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/lock-modal.tsx, apps/web/src/pages/teams.tsx, apps/web/src/pages/role-create.tsx und apps/api/src/lib/folder-lock-gate.unit.test.ts im Quellcode geprüft. Produktivverhalten nicht getestet. Diese Fassung wartet auf Veröffentlichung. Begrenzte Quellprüfung am 2026-10-23: filesBlockedByFolderLock und blockedDownloadFileIds in apps/api/src/lib/workspace-do/repo/gates.ts sowie apps/api/src/lib/download-guard.ts geprüft. Der Pfad wird auf alle zutreffenden gesperrten übergeordneten Ordner geprüft, nicht nur auf den nächsten. Ursprüngliches Datum der vollständigen Artikelprüfung beibehalten. Keine Zugriffsänderung im Produktivbetrieb.",
  "related": [
    "hc-lock-folder",
    "hc-folder-restriction-inheritance"
  ],
  "keywords": [
    "Ordnersperre oder Rollenbeschränkung wählen",
    "Ordnerschutz und Zugriffsregeln",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "637f103cdab2bbcda2b9a15f3e194d8a49a1e2d6adc84a50f10522d1e8afd834"
}
---
Ordnersperre, Workspace-Rolle und zugewiesener Stammordner lösen unterschiedliche Zugriffsfragen. Entscheiden Sie vor Änderungen an einem genutzten Ordner, welche Grenze Sie brauchen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" alt="Entscheidungsübersicht in heller Darstellung: Ordner bestimmen, Zugriffsgrenze wählen, als Mitglied testen und gespeicherte Regel prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Übersicht trennt Ordnerpfad, Zugriffsregel, Mitgliedstest und Prüfung der gespeicherten Regel, ohne dass Anweisungen durch abgeschnittene Karten verdeckt werden. <a class="workflow-map-full" href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-light-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/folder-choose-lock-or-restriction-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Die passende Grenze wählen**

- **Nur ansehen** ist ein Ordnersperrmodus. Berechtigte Mitglieder dürfen den Unterbaum durchsuchen und ansehen, aber nichts herunterladen. Ein Passwort wird nicht verlangt.
- **Passwort** sperrt den ganzen Unterbaum. Mitglieder können bis zum Entsperren weder Inhalte durchsuchen noch hinzufügen oder bestehende Freigabelinks nutzen. Erfolgreiches Entsperren gewährt dieser Person eine Stunde Zugriff.
- Eine **Workspace-Rolle** erlaubt Aktionen wie Hochladen, Herunterladen, Verschieben, Verbergen oder Sperren im Workspace. Sie entsperrt selbst keinen passwortgesperrten Ordner.
- Ein **zugewiesener Stammordner** beschränkt ein Mitglied auf einen Unterbaum. Er bestimmt den erreichbaren Workspace-Teil. Darin bestehende Sperren gelten weiter.

Die Regeln lassen sich kombinieren. Ein beitragendes Mitglied kann etwa auf Client A beschränkt sein, per Rolle keine Downloads ausführen dürfen und in Client A/Legal trotzdem auf eine Passwortsperre treffen.

## Schritte

1. Bestimmen Sie die betroffenen Personen und den kleinsten nötigen Unterbaum. Testen Sie nicht mit einem Workspace-Inhaber. Dessen Sonderberechtigungen können verschleiern, wie sich die Regeln für gewöhnliche Mitglieder auswirken.
2. Sollen alle Personen mit Ordnerzugriff die Vorschau nutzen, aber nichts herunterladen, wählen Sie im Ordnermenü die Sperraktion, **Nur ansehen** und übernehmen Sie die Änderung.
3. Soll der Unterbaum bis zur Passworteingabe geschlossen bleiben, wählen Sie **Passwort**. Geben Sie nach dem Entfernen äußerer Leerzeichen mindestens acht Zeichen ein und speichern Sie. Innere Leerzeichen zählen mit.
4. Geht es um erlaubte Aktionen oder eine feste Mitgliedsgrenze, ändern Sie stattdessen die Workspace-Rolle oder den zugewiesenen Stammordner in den Workspace-Einstellungen. Nur Admins mit Berechtigung zum Verwalten von Mitgliedern und Rollen sollten dies tun.
5. Melden Sie sich als repräsentatives Mitglied an. Testen Sie Ordnerliste, Dateivorschau, Download, Upload in den Ordner und wichtige bestehende Freigabelinks.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="dosya-Dateisperrbeispiel für Launch review.pdf mit Unlocked, View only und Password." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Das Dateibeispiel zeigt die drei auch für Ordner verfügbaren Sperrmodi. Die Ordnerbeschreibungen beziehen den gewählten Modus auf den Unterbaum. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Wichtige Wechselwirkungen**

Ein mit **Entsperrt** markiertes Unterelement übergeht keinen gesperrten übergeordneten Ordner. Jede zutreffende übergeordnete Sperre im Pfad steuert die Aktion weiter. Entsperren oder Aufheben einer näheren Sperre umgeht keine verbleibende übergeordnete Grenze. Auch Verbergung, Rollenberechtigungen und zugewiesener Stammordner bleiben nach dem Aufheben einer Sperre bestehen. Freigabezugriff nutzt das persönliche einstündige Entsperrtoken nicht. Vollständig gesperrte Unterbäume oder solche mit reinem Ansichtszugriff fehlen in der Synchronisierung.

Zugriffsänderungen können sofort ganze Unterbäume öffnen oder blockieren. Halten Sie die ursprüngliche Einstellung fest und testen Sie mit unkritischen Dateien, bevor Sie einen produktiv genutzten Ordner ändern.

## Erwartetes Ergebnis

Die Aktion passt zum gewünschten Umfang: Eine Sperre schützt einen Unterbaum, eine Rolle bestimmt Workspace-Aktionen und ein zugewiesener Stammordner begrenzt den erreichbaren Unterbaum. Das Testmitglied sieht dieselbe Grenze nach dem Neuladen und dem erneuten Anmelden.

## Weitere Anleitungen

- [Ordner sperren](/files/lock-folder)
- [Geerbte Ordnerbeschränkungen verstehen](/files/folder-restriction-inheritance)
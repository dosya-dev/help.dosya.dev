---
{
  "articleId": "hc-folder-restriction-inheritance",
  "locale": "de",
  "revision": 1,
  "title": "Geerbte Ordnerbeschränkungen verstehen",
  "summary": "Verfolgen Sie Passwort-, Ansichts-, Verbergungs- und Ordnerregeln vom übergeordneten Ordner zum Unterelement. Erklären Sie so den tatsächlichen Zugriff, ohne Schutz abzuschwächen.",
  "category": "files",
  "articleSlug": "folder-restriction-inheritance",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 Quellcode anhand von apps/web/src/lib/lock-mode.ts, apps/web/src/components/lock-modal.tsx, apps/web/src/components/hide-modal.tsx, apps/api/src/lib/download-guard.ts, apps/api/src/lib/hidden/decide.ts, apps/api/src/lib/hidden/rest-gate.ts, apps/api/src/lib/sync/exclusions.ts, apps/api/src/lib/access/scope.ts, apps/api/src/lib/folder-lock-gate.unit.test.ts und apps/api/src/lib/folder-lock-write-gate.unit.test.ts geprüft. Bestätigt: geerbte Passwort- und Ansichtsregeln, Verbergungsketten, persönliche Entsperrfreigaben, Synchronisierungs- und Freigabeverhalten sowie mitgliedsbezogene Ordnerbeschränkung. Nur lokaler Quellcode und Tests. Keine Identitäten aus dem Produktivbetrieb verwendet.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "Vererbung von Ordnerbeschränkungen",
    "Datei- und Ordnerschutz",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "995d13cda9d7e1d9bc55dfd3398725b60b8f3efd0d9bac4925ce6fbffe11a340"
}
---
Die eigene Kennzeichnung eines Unterelements erklärt nur einen Teil des tatsächlichen Zugriffs. dosya prüft Element, jeden übergeordneten Ordner, die Rolle des anfragenden Mitglieds und seine Ordnergrenze. Untersuchen Sie den Zugriff von oben nach unten, statt zuerst das Unterelement zu ändern.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" alt="Vererbungsübersicht: untergeordnete Datei anhand von Verbergung, reinen Ansichts- oder Passwortsperren übergeordneter Ordner, Mitgliedsgrenzen und wirksamem Zugriff prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie die ganze Ordnerkette und die anfragende Identität, bevor Sie **Unlocked** oder **Visible** am Unterelement als tatsächlichen Zugriff einstufen. <a class="workflow-map-full" href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-restriction-inheritance-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Halten Sie das betroffene Mitglied, den Workspace und den vollständigen Ordnerpfad fest. Testen Sie mit dessen Konto, denn Entsperrtoken und personenbezogene Verbergung gelten je Identität.
2. Prüfen Sie den zugewiesenen Stammordner der Mitgliedschaft. Bei Ordnerbeschränkung sind nur dieser Anker und seine Unterelemente erreichbar. Ein Passwort erlaubt keinen Zugriff oberhalb oder neben diesem Unterbaum.
3. Prüfen Sie alle Ordner vom Workspace-Stamm bis zum Unterelement. Der Sperrdialog bietet je Ordner **Entsperrt**, **Nur ansehen** und **Passwort**.
4. Öffnen Sie einen übergeordneten Ordner mit **Passwort** und geben Sie sein Ordnerpasswort ein. Der richtige Wert gewährt diesem Mitglied eine Stunde Zugriff. Ein fremdes Token gilt nicht. Öffentliche Freigaben nutzen das persönliche Token nie.
5. Bei **Nur ansehen** soll das Unterelement durchsuchbar und in der Vorschau sichtbar sein, während Dateidownload verweigert wird. Synchronisierungsclients schließen Ansichts- und Passwortunterbäume aus. Die Webvorschau erlaubt reine Ansicht bewusst.
6. Prüfen Sie Verbergung mit einem Konto mit **Dateien und Ordner ausblenden**. **Sichtbar** am Unterelement übergeht keinen verborgenen übergeordneten Ordner. Verbergung vor allen, ausgewählten Mitgliedern oder Rollen gilt für Unterelemente weiter.
7. Testen Sie die tatsächliche Aktion: Auflisten, Vorschau, Download, Upload, Verschieben, Löschen, Freigeben oder Synchronisieren. Diese Wege nutzen bewusst unterschiedliche Prüfungen. Eine erfolgreiche Vorschau belegt weder zulässigen Download noch zulässige Änderungen.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="dosya-Sperrauswahl zur Prüfung des übergeordneten Ordners auf Unlocked, View only oder Password." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Der Modus des übergeordneten Ordners kann strenger als der eigene Sperrmodus des Unterelements sein. Finden Sie die wirksame Grenze anhand der Pfadhierarchie. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Ein passwortgesperrter übergeordneter Ordner blockiert neue Dateien und Unterordner, bis die anfragende Person ihn entsperrt. Auch gewöhnliche Metadatenaktionen, Download, Kopieren, Verschieben und Löschen von Unterelementen werden blockiert. Freigabelinks prüfen vollständige Sperren ohne persönliche Entsperrtoken. Temporärer persönlicher Zugriff auf den gesperrten Unterbaum erlaubt daher keinen öffentlichen Umgehungsweg.

Die Vererbung des reinen Ansichtszugriffs ist enger gefasst. Sie blockiert den Download von Daten und lässt unterstützte Vorschauen sowie das Durchsuchen zu. Sie nutzt keinen Passwort-Endpunkt. **Entsperrt** am Unterelement erlaubt daher keine Downloads, solange ein übergeordneter Ordner **Nur ansehen** bleibt.

Verbergungsregeln filtern Sichtbarkeit, statt ein Passwort abzufragen. Ohne **Dateien und Ordner ausblenden** erhalten Mitglieder eine Meldung, dass das Element nicht gefunden wurde, wenn die Regel für bestimmte Mitglieder, Rollen oder alle am Element oder übergeordneten Ordner greift. Mit dieser Berechtigung dürfen sie verborgene Inhalte sehen und verwalten. Testen Sie den Zugriff der Zielgruppe daher mit einem Konto ohne Sonderberechtigung. Jede Mitglieder- oder Rollenregel akzeptiert bis zu 200 gespeicherte Ziele.

Beim Aufheben oder Ändern einer Sperre werden Caches der Synchronisierungsabbilder ungültig gemacht. Clients können den Unterbaum anschließend neu prüfen, benötigen aber eventuell ihren üblichen Neuladezyklus. Das Entfernen einer Verbergungsregel aktualisiert den Workspace-Sichtbarkeitszustand. Eine verbleibende übergeordnete Regel verbirgt das Unterelement weiter.

Verschieben Sie sensible Inhalte bei geerbter Ablehnung nicht einfach in den Workspace-Stamm, außer diese Verschiebung ist selbst genehmigt. Ändern oder entfernen Sie die maßgebliche übergeordnete Regel oder gewähren Sie eine passende Rolle und den nötigen Ordnerzugriff. Testen Sie dann als betroffene Person erneut.

## Erwartetes Ergebnis

Das Verhalten des Unterelements folgt der strengsten zutreffenden übergeordneten und identitätsbezogenen Regel für den gewählten Zugriffsweg. Nach gezielter Änderung am übergeordneten Ordner entfällt nur diese Regel. Andere Workspace-Berechtigungen, Verbergung und Ordnerbeschränkung gelten weiter.

## Weitere Anleitungen

- [Dateien sperren und verbergen](/files/lock-and-hide)
- [Workspace-Richtlinien](/workspaces/policies)
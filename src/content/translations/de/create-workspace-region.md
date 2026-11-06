---
{
  "articleId": "hc-create-workspace-region",
  "locale": "de",
  "revision": 1,
  "title": "Workspace erstellen und Speicherort wählen",
  "summary": "Verstehen Sie den automatisch erstellten persönlichen Workspace. Erstellen Sie einen weiteren und wählen Sie vor Uploads den endgültigen Speicherort.",
  "category": "workspaces",
  "articleSlug": "create-and-choose-region",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuellen englischen Erstellungsweg am 2026-10-12 mit isoliertem Inhaberkonto geprüft. Die Live-Aufnahme suchte im Speicherortkatalog, wählte Sydney Australia, sendete das Formular, bestätigte per API default_region ap-southeast-2 und öffnete den neuen Workspace aus der Workspace-Auswahl mit zwei Einträgen. Aktuelle API-Tests prüfen Vorschläge, gültige/unbekannte Codes, Ersatzwahl, Inhabermitgliedschaft, Speicherzuweisung, Workspace-Grenzen und abgelehnte spätere Speicherortänderungen. Regionsübergreifende Migration und Produktionsobjektplatzierung wurden hier nicht erprobt. Ansicht und wiederholte Texte mit vorhandenen Aufgaben der Anleitung und Screenshot-Thema abgeglichen; Migration: apps/help/scripts/rewrite-task-copy.mjs. Kein Produktverhalten und keine Bilddateien geändert.",
  "related": [
    "hc-navigate-web-app",
    "hc-invite-team",
    "hc-upload-files",
    "hc-webdav-connect"
  ],
  "keywords": [
    "Workspace erstellen",
    "Speicherort",
    "Speicherregion",
    "Workspace-Auswahl",
    "Region Sydney",
    "Workspace-Speicherobergrenze",
    "Datenspeicherort"
  ],
  "sourceRevision": 2,
  "sourceHash": "c3712fbdbb1da8eb4dedb75ef66158e1539e5a2ab3f5aad8d5147150b96937e5"
}
---
Jedes neue Konto erhält automatisch einen persönlichen Workspace. dosya wählt dessen Speicherort anhand des geografischen Vorschlags aus der Registrierungsanfrage. Fehlen Angaben, gilt der Plattformstandard.

Bei einem weiteren Workspace wählen Sie den Speicherort im Erstellungsformular. Er bleibt für diesen Workspace fest; neue Dateien nutzen ihn. Prüfen Sie ihn vor Erstellung und vor Uploads mit geografischen oder vertraglichen Anforderungen.

## Vor dem Start

- Melden Sie sich in der Web-App an. Prüfen Sie, ob ein eigener Workspace nötig ist. Ein Ordner kann reichen, wenn Dateien, Team und Richtlinien zusammenbleiben dürfen.
- Schätzen Sie den nötigen Speicher. Die optionale Workspace-Obergrenze darf den angezeigten nicht zugeteilten Betrag nicht übersteigen.
- Wählen Sie nach betrieblichen, vertraglichen und gesetzlichen Anforderungen. Ein Stadtname belegt keine Einhaltung eines Gesetzes oder Standards.
- Laden Sie erst nach Prüfung von Name und Speicherort hoch. Der Speicherort ist danach unveränderlich.

## Den ersten persönlichen Workspace verstehen

Die Kontoerstellung mit Passwort oder unterstütztem Identitätsanbieter erstellt den Workspace **Personal**. Nach Bestätigung oder Anbieteranmeldung öffnet die Begrüßung diesen Workspace.

Im Registrierungsformular wählen Sie diesen ersten Speicherort nicht. dosya nutzt den nächstgelegenen Katalogvorschlag der Anfrage. Bei festem Speicherortbedarf erstellen Sie vor dem betroffenen Upload einen weiteren Workspace dort.

## Einen weiteren Workspace erstellen

1. Wählen Sie den aktuellen Workspace-Namen oben in der linken Seitenleiste.
2. Wählen Sie **Workspace erstellen**. Auch **Workspace-Übersicht** bietet die Erstellung an.
3. Geben Sie unter **Workspace-Name** einen klaren Namen mit höchstens 80 Zeichen ein. Die Vorschau zeigt Initialen für die Workspace-Auswahl.
4. Wählen Sie eine unterscheidbare Farbe.
5. Prüfen Sie unter **Speicherort** den Vorschlag. Suchen Sie bei Bedarf Stadt, Land oder Regionscode und wählen Sie die Zeile.
6. Setzen Sie optional eine **Speicherobergrenze** in GB. Lassen Sie **Kein Limit**, wenn keine Workspace-Grenze innerhalb des verfügbaren Kontospeichers nötig ist.
7. Prüfen Sie Name, Speicherort und Zuweisung. Wählen Sie **Workspace erstellen**.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-location-picker-2026-10-12.webp"><img src="/screenshots/workspace-location-picker-2026-10-12.webp" alt="Formular zur Workspace-Erstellung mit Onboarding samples und Sydney Australia als Speicherort." width="448" height="780" loading="lazy" decoding="async" /></a>
  <figcaption>Die Suche begrenzt den Katalog auf Stadt oder Land. Im isolierten Beispiel gehört Sydney zum Regionscode <strong>ap-southeast-2</strong>. <a href="/screenshots/workspace-location-picker-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

dosya aktiviert den neuen Workspace und öffnet seine Übersicht. Ein leerer Workspace zeigt die Upload-Startansicht. Prüfen Sie vor der ersten Datei den Namen oben in der Seitenleiste.

## Ergebnis prüfen

1. Öffnen Sie die Workspace-Auswahl erneut über den Namen.
2. Der neue Name muss unter **Ihre Workspaces** als aktiv markiert sein.
3. Prüfen Sie unter **Einstellungen** die Workspace-Übersicht. Der Speicherort ist eine Info, kein bearbeitbares Feld.
4. Laden Sie erst bei richtigem Namen und Speicherort eine unkritische Probe hoch.
5. Wechseln Sie zur Prüfung in einen anderen Workspace. Jeder behält eigene Dateien, Speichernutzung, Mitglieder und Einstellungen.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp"><img src="/screenshots/workspace-switcher-navigation-2026-10-12.webp" alt="Workspace-Auswahl mit Help guide samples und Onboarding samples sowie Markierung des aktiven Workspace." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Die Aktivmarkierung bestätigt das Ziel des nächsten Uploads oder der Einstellungsänderung. Ein Wechsel überträgt keine Dateien zwischen Workspaces. <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Der neue Workspace steht aktiv in der Auswahl und zeigt den gewählten Speicherort in seinen Infos. Er beginnt mit eigenem leerem Dateibaum, Mitgliedschaft und Einstellungen, bereit für einen geprüften Test-Upload.

## Speicherort wählen

Der Speicherort gilt je Workspace. Jede normale hochgeladene Datei erhält dessen Speicherortangabe. Die Auswahl gruppiert nach Kontinent und sucht nach Stadt, Land oder Regionscode.

Wählen Sie bei vorrangiger Latenz einen nahen Speicherort. Berücksichtigen Sie Team und Organisationsbedarf. Netzweg und Speicherort für langfristig gespeicherte Workspace-Daten sind verschieden. Ein naher Edge-Knoten ändert den gewählten Speicherort nicht.

Das Webformular lässt keinen unbekannten Regionscode auswählen; die API lehnt ihn ab. Ohne geladene Liste kann der Server einen Vorschlag wählen, damit die Erstellung nicht auf Dauer blockiert ist. Warten Sie bei wichtigem Speicherort auf den Katalog und wählen Sie ausdrücklich.

## Speicherobergrenzen und Inhaberschaft

Die optionale Obergrenze begrenzt den Workspace-Speicher. Sie ergänzt keinen Kontospeicher. Bei der Erstellung werden der Gesamtspeicher des Tarifs und der noch nicht zugeteilte Rest angezeigt. Höhere Werte werden abgelehnt.

Die erstellende Person wird Inhaber. Laden Sie danach über **Team** Mitglieder mit passenden Rollen ein. Workspace-Rollen führen weder Konten zusammen noch kopieren sie fremde Workspace-Dateien.

Für Konto und Tarif können eigene Workspace-Obergrenzen gelten. Prüfen Sie bei Ablehnung wegen dieser Grenze ungenutzte Workspaces oder den aktuellen Tarif, statt dasselbe Formular wiederholt zu senden.

## Fehlerbehebung

**Workspace erstellen ist nicht verfügbar.** Geben Sie einen Namen ein und wählen Sie aus der geladenen Speicherortliste. Lässt sie sich nicht laden, wählen Sie **Wiederholen** und warten Sie.

**Mein Speicherort fehlt.** Suchen Sie Stadt, Land und bekannten Regionscode. Ersetzen Sie ihn nicht ohne Prüfung durch eine ähnlich benannte Stadt. Fragen Sie privaten Support, wenn der Katalog das nötige Ziel nicht bietet.

**Die Speicherobergrenze wird abgelehnt.** Nutzen Sie eine positive Zahl höchstens bis zum angezeigten nicht zugeteilten Rest. Eine Workspace-Grenze schafft keine zusätzliche Tarifkapazität.

**Der Workspace hat den falschen Speicherort.** Stoppen Sie weitere Uploads. Der Speicherort ist fest und in Workspace-Einstellungen nicht änderbar. Wenden Sie sich vor einer Datenumordnung mit Workspace-Name und Bedarf an den privaten Support. Eine andere Bezeichnung verschiebt keine Bytes.

**Alte Dateien fehlen.** Der neue Workspace hat einen eigenen Dateibaum. Wechseln Sie in den vorigen. Erstellung oder Wechsel verschiebt keine Dateien.

**Workspace erstellen fehlt.** Konto oder Tarif kann die Inhabergrenze erreicht haben, oder die Oberfläche ist beschränkt. Prüfen Sie die Aktion unter **Workspace-Übersicht**. Fragen Sie bei unklarem Grund Support.

## Häufige Fragen

### Kann ich den Workspace-Speicherort später ändern?

Nein. Die aktuelle Web-App behandelt den Workspace-Speicherort nach Erstellung als fest und lehnt Änderungen ab.

### Verschiebt ein Workspace-Wechsel den Speicherort alter Dateien?

Nein. Er ändert die aktive Ansicht. Dateien bleiben im ursprünglichen Workspace.

### Kauft die optionale Speicherobergrenze mehr Speicher?

Nein. Sie begrenzt innerhalb der verfügbaren Kontozuweisung. Tarif und Abrechnung regeln den gesamten Anspruch.

### Warum entstand mein erster Workspace ohne diese Auswahl?

Registrierung erstellt den persönlichen Workspace am vorgeschlagenen Speicherort der Anfrage. Erstellen Sie bei festem Speicherortbedarf vor Uploads einen weiteren Workspace.

## Weitere Anleitungen

- [In der Web-App navigieren](/account/navigate-web-app)
- [Personen in einen Workspace einladen](/workspaces/invite-team)
- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [dosya über WebDAV verbinden](/integrations/webdav)

---
{
  "articleId": "hc-extension-connect",
  "locale": "de",
  "revision": 1,
  "title": "Save to dosya installieren und verbinden",
  "summary": "Installieren Sie die Browser-Erweiterung aus dem offiziellen Eintrag, bestätigen Sie die Kontoverbindung und wählen Sie das Ziel für Browser-Speichervorgänge.",
  "category": "extension",
  "articleSlug": "install-and-connect",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Browser-Installationslinks und aktuellen Anmeldequelltext der Erweiterung am 2026-10-10 geprüft. Tatsächlich lokal geladenes Chrome-Popup, aktuelle Einwilligungsseite und Ordnerauswahl aufgenommen. Echte isolierte API-PKCE-Autorisierung und -Austausch stellten die Testsitzung aus. Tokens wurden für die Aufnahme in die Erweiterung eingesetzt. Store-Installation und native Browser-Rückrufübergabe nicht produktiv oder browserübergreifend geprüft.",
  "related": [
    "hc-extension-save",
    "hc-sessions"
  ],
  "keywords": [
    "Browser-Erweiterung",
    "Browser-Erweiterung Save to dosya",
    "Chrome-Browser",
    "Firefox-Browser",
    "Edge-Browser",
    "Safari-Browser",
    "installieren",
    "verbinden",
    "Zulassen",
    "Ordnerauswahl"
  ],
  "sourceRevision": 2,
  "sourceHash": "add6ec7c0aa6ca1db768dc40a3690a51f2efbdcae1772fba4022bb3b704b5333"
}
---
Installieren Sie **Save to dosya** über die Browserlinks der [offiziellen Erweiterungsseite](https://dosya.dev/browser-extension/). Öffnen Sie das Popup und wählen Sie **Sign in with dosya**. Bestätigen Sie die Dosya-Kontoverbindung und prüfen Sie vor dem ersten Speichern **Saving to**.

## Bevor Sie beginnen

- Sie benötigen ein Dosya-Konto, Ihre üblichen Anmeldedaten und gegebenenfalls die Zwei-Faktor-Authentifizierung.
- Nutzen Sie den offiziellen Link für Ihren Browser. Prüfen Sie dort aktuelle Verfügbarkeit und Anforderungen. Store-Einträge können sich ändern.
- Wählen Sie einen normalen Workspace und Ordner mit Upload-Zugriff. Die Zielliste schließt Vault-Workspaces aus.
- Nutzen Sie für den ersten Test eine unbedenkliche normale Webseite. Browsereinstellungen, Erweiterungsstores und andere gesperrte Seiten können Aufnahmen verweigern.

## Schritte: Erweiterung installieren

1. **Offizielle Erweiterungsseite öffnen.** Wählen Sie unter [Save to dosya](https://dosya.dev/browser-extension/) Chrome, Firefox, Edge oder Safari für Ihren Browser.
2. **Installationsabfragen befolgen.** Prüfen Sie Name und Quelle der Erweiterung vor dem Hinzufügen. Nach der Installation der zugehörigen Safari-App müssen Sie die Erweiterung eventuell auch unter **Extensions** in den Safari-Einstellungen aktivieren.
3. **Popup finden.** Wählen Sie im Browser-Erweiterungsmenü **Save to dosya**. Wenn Sie einen sichtbaren Direktzugriff wünschen und der Browser dies unterstützt, heften Sie die Erweiterung an.
4. **Im Popup beginnen.** Wählen Sie **Sign in with dosya**. Halten Sie Anmelde- oder Einwilligungsfenster bis zum Verbindungsabschluss offen.

<figure class="help-screenshot">
  <a href="/screenshots/extension-sign-in-2026-10-10.webp">
    <img src="/screenshots/extension-sign-in-2026-10-10.webp" alt="Abgemeldetes Popup Save to dosya mit Sign in with dosya unter Bild-, Text- und Screenshotfunktionen." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Öffnen Sie Save to dosya in der Browserleiste. <strong>Sign in with dosya</strong> steht nahe dem unteren Popup-Rand. <a href="/screenshots/extension-sign-in-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Kontoverbindung bestätigen

1. **Bei Aufforderung bei Dosya anmelden.** Nutzen Sie das empfangende Konto und alle nötigen Faktoren. Die Erweiterung öffnet Dosyas Kontoanmeldung, statt Ihr Passwort im Popup zu erfragen.
2. **Berechtigungsseite lesen.** Sie heißt **Verbindung von „In dosya speichern“ für** mit Ihrem Browsernamen. Sie erklärt das Speichern in Ihren Ordnern, die Ordnererstellung und Freigabelinks für von der Erweiterung gespeicherte Dateien.
3. **Bewusst zustimmen.** Wählen Sie **Zulassen** zum Verbinden oder **Abbrechen** zum Verlassen ohne Zustimmung. Die Seite nennt auch ausgeschlossene Aktionen: Dateien löschen, umbenennen oder verschieben sowie Konto, Team oder Abrechnung verwalten.
4. **Zur Erweiterung zurückkehren.** Öffnen Sie nach der Browserübergabe das Popup. Prüfen Sie die E-Mail-Adresse in der Kopfzeile und das Ziel unter **Saving to**.

<figure class="help-screenshot">
  <a href="/screenshots/extension-consent-2026-10-10.webp">
    <img src="/screenshots/extension-consent-2026-10-10.webp" alt="Dosya-Einwilligungsseite Connect Save to dosya for Chrome mit Berechtigungen über Allow und Cancel." width="448" height="554" loading="lazy" decoding="async" />
  </a>
  <figcaption>Lesen Sie die <strong>Berechtigungen in der mittleren Karte</strong>. Bestätigen Sie dann unten mit <strong>Allow</strong> diese Kontoverbindung. <a href="/screenshots/extension-consent-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Speicherziel wählen

1. **Zielzeile öffnen.** Wählen Sie die Ordnerschaltfläche unter **Saving to**. Vor der Auswahl eines konkreten Ordners kann sie das Standard-Workspace-Ziel zeigen.
2. **Workspace bei Bedarf wählen.** Bei mehreren verfügbaren Workspaces zeigt die Auswahl einen Wechsler.
3. **Ordner wählen.** Suchen Sie unter **Search folders** einen Namen und wählen Sie ihn unter **Folders**. Nach der Auswahl von Zielen erscheint **Recent**.
4. **Bei Bedarf Ordner erstellen.** Geben Sie unter **New folder here** einen Namen ein und wählen Sie das Plus. Der neue Ordner wird zum Ziel. Im bisherigen Workspace entsteht er unter dem aktuellen Zielordner, nach einem Workspace-Wechsel im Stamm.
5. **Zeile prüfen.** Das Popup sollte den richtigen Workspace und Ordner zeigen. Änderungen gelten für künftige Speichervorgänge und verschieben keine zuvor anderswo gespeicherten Dateien.

<figure class="help-screenshot">
  <a href="/screenshots/extension-folder-picker-2026-10-10-r2.webp">
    <img src="/screenshots/extension-folder-picker-2026-10-10-r2.webp" alt="Ordnerauswahl in Save to dosya mit Search folders, Desktop samples unter Folders und New folder here." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Nutzen Sie <strong>Search folders</strong> und die Ordnerliste für ein vorhandenes Ziel. <strong>New folder here</strong> und das Plus erstellen stattdessen eines. <a href="/screenshots/extension-folder-picker-2026-10-10-r2.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Das Popup zeigt die Konto-E-Mail, das gewünschte Ziel **Saving to**, **Save visible screenshot** und **Save selection**. Führen Sie nach der [Browser-Speicheranleitung](/extension/save-from-browser) einen kleinen Test durch. Öffnen Sie die fertige Zeile und prüfen Sie die Datei in Dosya.

## Später trennen

Wählen Sie unten rechts das Zahnrad <strong>Settings</strong> und danach <strong>Sign out</strong>, um diesen Browser zu trennen. Abmelden löscht das gespeicherte Ziel, die letzten Speichervorgänge und offene Aufnahmen aus der Erweiterung. Schließen oder klären Sie offene Vorgänge vorher.

Zum Widerrufen in Dosya öffnen Sie **Profil → Sitzungen**, suchen Sie die nach Ihrer Browser-Erweiterung benannte Sitzung und widerrufen Sie sie. Die Abmeldung eines Web-Tabs allein widerruft nicht die eigene Sitzung der Erweiterung.

## Einschränkungen

Browserberechtigungen und Kontoeinwilligung sind getrennt. **Zulassen** auf der Kontoseite verbindet Dosya. Der Browser kann separat um Bildspeicherzugriff auf eine Website bitten. Gewähren Sie nur den für die Aufgabe nötigen Websitezugriff.

Die Erweiterung nutzt normalen Speicher, keine Vault-Workspaces. Sie ist weder eine vollständige Browser-Sicherung noch eine Lesezeichensynchronisierung oder ein Ganzseiten-Archivexport. Die Aufnahmen zeigen Chrome. Andere Browser haben andere Installations- und Berechtigungsabfragen.

## Fehlerbehebung

**Die Kontoseite meldet Dieser Link ist unvollständig.** Starten Sie die Anmeldung im Popup neu. Nutzen Sie keine als Lesezeichen gespeicherte oder manuell kopierte Einwilligungs-URL.

**Die Verbindung wurde abgebrochen oder passte nicht zur Anfrage.** Beginnen Sie neu über **Sign in with dosya** und beenden Sie die Anmeldung im neu geöffneten Fenster. Nutzen Sie keinen alten Rückruf-Tab.

**Choose a folder reagiert in einem älteren Build nicht.** Installieren Sie ein Update. Der aktuelle Code setzt nach der Anmeldung das Ziel, damit sich die Auswahl vor der ersten Aufnahme öffnen lässt. Ältere Builds konnten hier ohne Ziel bleiben.

**Workspaces oder Ordner fehlen.** Prüfen Sie die Konto-E-Mail und den Zugang zu einem normalen Workspace. Vault ist ausgeschlossen. Die Auswahl kann Ordnerlisten bis zu einer Stunde cachen. Warten Sie, bis der Cache erneuert wird, oder erstellen Sie den nötigen Ordner in der Auswahl.

**Das Popup zeigt das falsche Konto.** Wählen Sie unten rechts **Settings → Sign out** und verbinden Sie dann mit dem richtigen Konto neu.

## Häufige Fragen

### Brauche ich einen API-Schlüssel?

Nein. Die Erweiterung nutzt eine eigene Anmeldung mit Kontoeinwilligung. Andere Tools wie Zapier nutzen API-Schlüssel.

### Kann sie meine Dateien löschen?

Die Verbindung gewährt kein Löschen, Umbenennen oder Verschieben. Prüfen Sie vor der Zustimmung die tatsächliche Berechtigungsseite.

### Kann ich je Projekt den Ordner wechseln?

Ja. Wählen Sie vor dem nächsten Speichern unter **Saving to** ein anderes Ziel.

## Verwandte Anleitungen

- [Bilder, Text und Screenshots aus dem Browser speichern](/extension/save-from-browser)
- [Aktive Sitzungen prüfen](/account/sessions)

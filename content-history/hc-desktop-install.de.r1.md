---
{
  "articleId": "hc-desktop-install",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-App installieren und anmelden",
  "summary": "Laden Sie die Desktop-App für Ihr Betriebssystem herunter, melden Sie sich mit Ihrem bestehenden Konto an und prüfen Sie den Workspace, bevor Sie einen Ordner synchronisieren.",
  "category": "desktop",
  "articleSlug": "install-and-sign-in",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anmeldung und Workspace-Auswahl in der lokal gebauten macOS-Desktop-App 3.1.1 am 2026-10-10 mit isolierter echter API geprüft. Tatsächliche Anmelde- und Workspace-Screenshots geprüft. Offizielle Download-Anleitung geprüft; Windows, Linux, Store-Installation und Produktivanmeldung nicht erprobt. Darstellung und wiederholte Texte anhand der bestehenden Schritte und Screenshot-Inhalte geprüft; Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilder unverändert.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-sessions"
  ],
  "keywords": [
    "Desktop",
    "Installation",
    "herunterladen",
    "macOS-App",
    "Windows-App",
    "Linux-App",
    "anmelden",
    "Workspace"
  ],
  "sourceRevision": 2,
  "sourceHash": "c80287e49905ad97ac3203ffc5dff9a05ad5c215f7f0e97da59f96efeedb4cf9"
}
---
Laden Sie dosya von der [offiziellen Desktop-Downloadseite](https://dosya.dev/desktop/#downloads) herunter. Installieren Sie das Installationspaket für Ihr Betriebssystem und melden Sie sich mit Ihrem dosya-Konto an. Prüfen Sie anschließend die Workspace-Auswahl oben in der Seitenleiste, bevor Sie Dateien hochladen oder einen Synchronisierungsordner hinzufügen.

## Vor dem Start

- Halten Sie Ihr dosya-Konto und die übliche Anmeldemethode bereit. Bei aktivierter Zwei-Faktor-Authentifizierung brauchen Sie Ihre Authentifizierungs-App oder den anderen erforderlichen Faktor.
- Prüfen Sie die aktuellen Anforderungen auf der Downloadseite. Installationsversionen, unterstützte Systeme und Store-Verfügbarkeit können sich ändern. Nutzen Sie die dort angebotenen Möglichkeiten.
- Wählen Sie für die erste Synchronisierung einen kleinen Beispielordner. Installation und Anmeldung verknüpfen nicht automatisch alle Ordner Ihres Computers.
- Wenn Ihre Organisation die Softwareinstallation verwaltet, verwenden Sie das genehmigte Installationsverfahren.

## Schritte: herunterladen und installieren

1. **Öffnen Sie den offiziellen Downloadbereich.** Rufen Sie [Get the app](https://dosya.dev/desktop/#downloads) auf. Die Seite wählt anhand Ihres Browsers ein Betriebssystem. Wählen Sie bei Bedarf **Windows**, **macOS** oder **Linux**.
2. **Wählen Sie das Installationspaket für diesen Computer.** Nutzen Sie die angebotene Download- oder Store-Variante für Ihr System. Prüfen Sie Architektur und Systemanforderungen, statt sich allein nach dem Dateinamen zu richten.
3. **Installieren Sie die App.** Führen Sie unter Windows das Installationsprogramm aus und folgen Sie den Anweisungen. Öffnen Sie unter macOS das Datenträgerabbild, kopieren Sie die App nach Programme und starten Sie sie dort. Folgen Sie unter Linux den Installationsanweisungen der Downloadseite: Ein AppImage braucht Ausführungsberechtigung, ein Debian-Installationspaket das Installationsprogramm des Systems. Bei einer Store-Installation folgen Sie dessen Anweisungen.
4. **Prüfen Sie unerwartete Installationswarnungen.** Bestätigen Sie die Quelle und vergleichen Sie die SHA-512-Prüfsumme nach den Anweisungen unter **Checksum and requirements**. Bei abweichendem Ergebnis laden Sie eine neue Kopie von der offiziellen Seite. Verwenden Sie das nicht übereinstimmende Installationspaket nicht weiter.
5. **Öffnen Sie dosya.** Folgen Sie der Einführung oder wählen Sie **Überspringen**, um zur Anmeldung zu gelangen.

## Schritte: anmelden und Workspace prüfen

1. **Nutzen Sie Ihr bestehendes Konto.** Geben Sie unter **Willkommen zurück** **E-Mail** und **Passwort** ein und wählen Sie **Anmelden**. Bei externer Anmeldung wählen Sie **Mit Google fortfahren**, **Mit GitHub fortfahren** oder **Mit Apple fortfahren** und schließen Sie den Vorgang im Browser ab.
2. **Bestätigen Sie Ihre Identität bei Bedarf zusätzlich.** Folgen Sie einer angezeigten Zwei-Faktor-Abfrage. Erstellen Sie kein weiteres Konto, um einen fehlenden Faktor zu umgehen. Nutzen Sie Ihre eingerichtete Wiederherstellungsmethode oder kontaktieren Sie den Support.
3. **Prüfen Sie das Konto.** Name und E-Mail-Adresse stehen nach der Anmeldung unten in der Seitenleiste. Prüfen Sie, ob sie zum Konto mit den gewünschten Dateien gehören.
4. **Prüfen Sie den Ziel-Workspace.** Öffnen Sie oben in der Seitenleiste den Workspace-Namen und wählen Sie den gewünschten Workspace. Berechtigungen und Speichergrenzen eines Team-Workspaces können von denen Ihres persönlichen Workspaces abweichen.
5. **Wählen Sie die nächste Aufgabe.** Unter **Dateien** durchsuchen Sie Dateien, unter **Hochladen** übertragen Sie manuell Dateien und unter **Synchronisierung** verknüpfen Sie einen lokalen Ordner. Lesen Sie die Einrichtungsanleitung, bevor Sie einen wichtigen Arbeitsordner synchronisieren.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sign-in-2026-10-10.webp">
    <img src="/screenshots/desktop-sign-in-2026-10-10.webp" alt="Desktop-Anmeldeseite mit Email, Password, Sign in und den Anmeldeoptionen externer Identitätsanbieter." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Die Schaltfläche <strong>Sign in</strong> steht unter Email und Password. Die Schaltflächen externer Identitätsanbieter folgen weiter unten. <a href="/screenshots/desktop-sign-in-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/desktop-workspace-2026-10-10.webp">
    <img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Angemeldete Desktop-Übersicht mit dem Workspace Help guide samples oben links und dem Beispielkonto unten links." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Prüfen Sie vor einer Übertragung den <strong>Workspace oben links</strong> und das <strong>Konto unten links</strong>. Die Seitenleiste zeigt Files, Upload und Sync. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Die Übersicht öffnet sich. Die Seitenleiste zeigt das richtige Konto und die Workspace-Auswahl das gewünschte Ziel. Öffnen Sie **Dateien** und prüfen Sie, ob Sie die Ordner dieses Workspaces wiedererkennen. Bei einem neuen Konto ist eine leere Dateiliste normal.

Die Anmeldung schafft die Voraussetzung für die Synchronisierung. Richten Sie eine Ordnerverknüpfung separat ein und prüfen Sie sie. Die Anmeldung wählt keinen lokalen Ordner aus.

## Einschränkungen

Die Screenshots zeigen die aktuelle macOS-App mit einem vorübergehend verwendeten Beispielkonto. Installationsdialoge und Berechtigungsabfragen unterscheiden sich je nach Plattform und Installationsquelle. Externe Anmeldungen und die Installer aller Betriebssysteme wurden für diese Anleitung nicht erprobt.

Für Anmeldung und Cloud-Aktionen braucht die App Netzwerkzugriff. Synchronisierungsübertragungen hängen außerdem von Zugriff und freiem Speicher im gewählten Workspace ab. Normale Desktop-Ordnersynchronisierung und **Vault** sind getrennte Verfahren. Ein gewählter Synchronisierungsordner wird dadurch kein Vault-Ordner.

## Fehlerbehebung

**Der Download ist für das falsche System.** Wählen Sie unter Get the app die richtige Plattform und prüfen Sie vor dem erneuten Download deren Architekturanforderungen.

**Die Anmeldung wird abgelehnt.** Prüfen Sie die E-Mail-Adresse und Ihre übliche Anmeldemethode. Nutzen Sie bei einem Passwortkonto **Passwort vergessen?**. Bei externer Anmeldung versuchen Sie es mit der zugehörigen Schaltfläche. Folgen Sie gegebenenfalls den angezeigten Zwei-Faktor-Anweisungen.

**Die Anmeldung meldet einen Verbindungsfehler.** Prüfen Sie, ob der Computer online ist und VPN, Proxy oder Firewall dosya-Verbindungen zulassen. Prüfen Sie den [Dienststatus](https://status.dosya.dev/) und versuchen Sie es erneut, sobald die Verbindung wieder besteht.

**Die Übersicht zeigt die falschen Dateien.** Prüfen Sie Konto-E-Mail und Workspace-Auswahl. Fehlt ein Team-Workspace, bitten Sie dessen Inhaber, Ihre Mitgliedschaft und Berechtigungen zu bestätigen.

**Die Browseranmeldung ist abgeschlossen, aber die App bleibt abgemeldet.** Kehren Sie zu dosya zurück. Prüfen Sie, ob der Browser das erneute Öffnen der App angeboten hat, und starten Sie erneut über deren Anmeldeschaltfläche. Teilen Sie dem [Support](https://dosya.dev/contact/) den angezeigten Fehler und das Betriebssystem mit. Senden Sie keine Passwörter, Bestätigungscodes oder Sitzungstoken.

## Häufige Fragen

### Brauche ich für die Desktop-App ein neues Konto?

Nein. Nutzen Sie Ihr bestehendes Konto aus der Web-App.

### Werden durch die Anmeldung meine Computerordner hochgeladen?

Nein. Wählen Sie Dateien zum Hochladen oder verknüpfen Sie einen bestimmten lokalen Ordner zur Synchronisierung.

### Kann ich zwischen persönlichen und Team-Dateien wechseln?

Nutzen Sie die Workspace-Auswahl. Prüfen Sie sie vor jedem neuen Synchronisierungspaar.

## Weitere Anleitungen

- [Desktop-Synchronisierung einrichten](/desktop/sync-folder)
- [Desktop-Synchronisierungsmodus wählen](/desktop/sync-modes)
- [Aktive Sitzungen prüfen](/account/sessions)

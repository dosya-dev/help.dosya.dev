---
{
  "articleId": "hc-desktop-sync-issues",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-Synchronisierung mit den Ansichten Probleme und Aktivität prüfen",
  "summary": "Suchen Sie Ordner- und Dateifehler sowie Hinweise. Prüfen Sie Aktivität. Beheben Sie die Ursache, wiederholen Sie die Übertragung und prüfen Sie das Ziel.",
  "category": "desktop",
  "articleSlug": "sync-issues",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Synchronisierungsoberfläche, IPC-Handler, Fehlerregister, Retry am echten Poller und eingereihten Abgleich am 2026-10-11 im Quellcode geprüft. Native macOS-Aufnahmen gegen isoliertes API/D1/R2 zeigen Issues, Activity und Dateifehleraktionen in Overview. Echtes EACCES an unlesbarem 41-Byte-Beispiel erzeugte Dateifehler. Nach Berechtigungsfreigabe und Retry wurde es hochgeladen, Fehler entfernt und Zielbytes per Download verglichen. Manuelles/automatisches Keep both schloss ebenfalls fehlerfrei ab. Retry bei aktiver Übertragung hat automatisierte SQLite-/Poller-Tests. Netzrückkehr, Ordnerfehler-Retry, Clear, Windows/Linux, Mac-App-Store-Sandboxberechtigungen und Produktionsverhalten nur anhand des Quellcodes geprüft oder ungeprüft. Zugehörige Desktop-Korrekturen müssen vor dieser Anleitung ausgeliefert sein. Darstellung und wiederholte Texte anhand bestehender Schritte und Screenshot-Inhalte geprüft; Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilder unverändert.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-modes",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "Desktop-Synchronisierung",
    "Synchronisierungsprobleme",
    "Aktivität",
    "Dateien nicht synchronisiert",
    "wiederholen",
    "Desktop offline",
    "Ordnerberechtigung"
  ],
  "sourceRevision": 2,
  "sourceHash": "146c1b5026280002ed7f222bf10a214d7fa82d5e0a2b1a5decbb85ccd172da00"
}
---
Öffnen Sie **Synchronisierung**. Prüfen Sie den Ordner unter **Übersicht**, Ordnerfehler und Hinweise unter **Probleme**, aktuelle Vorgänge unter **Aktivität**. Wählen Sie für Dateifehler den Hinweis **N Dateien nicht synchron** in Übersicht. Beheben Sie vor **Wiederholen** die Ursache. Prüfen Sie danach, ob die gewünschten Dateien am Ziel liegen.

## Vor dem Start

- Wählen Sie den Workspace des betroffenen Paars. Notieren Sie Cloud-Ordner, lokalen Pfad und **Modus** in Übersicht.
- Lassen Sie beim Prüfen die Desktop-App offen und den Computer wach. Verbinden Sie benötigte externe Laufwerke.
- Sichern Sie wichtige Arbeit separat vor einer Aktion, die Dateien ersetzen oder entfernen kann.
- Prüfen Sie die [Richtung des Modus](/desktop/sync-modes). Aus der Cloud laden und Auf Gerät speichern laden lokale Änderungen nicht hoch. In die Cloud laden und Schützen & hochladen laden Cloud-Änderungen nicht herunter.
- Notieren Sie den Fehlertext, bevor Sie Leeren wählen oder die App neu starten. Namen und Pfade können persönlich sein. Lassen Sie Zugangsdaten und private Inhalte aus Berichten weg.

## Schritte: Handlungsbedarf ermitteln

1. **Suchen Sie das Paar in Übersicht.** Wählen Sie **Synchronisierung** in der Seitenleiste. Prüfen Sie Cloud-Ordner, lokalen Pfad, **Modus** und **Status**. **Pausiert** erfordert Fortsetzen. **Offline** zeigt ein Verbindungsproblem. **Wartet** kann ein vorübergehendes Anfragelimit bedeuten. **Synchronisiert** beschreibt den aktuellen Ordnerzyklus. Prüfen Sie zusätzlich den Dateifehlerhinweis.
2. **Öffnen Sie Probleme.** Wählen Sie **Probleme**. Ein Ordnerfehler zeigt Meldung, Pfad, **Wiederholen** und **Melden**. Bei Problemen mit dem macOS-Ordnerzugriff wählen Sie **Ordner erneut auswählen** und denselben lokalen Ordner erneut im Systemdialog. Hinweise erklären verzögerte Dateiüberwachung, übersprungene Dateien oder Konfliktkopien. Lesen Sie vor einer Aktion den Hinweis. Er bedeutet nicht zwingend, dass der gesamte Ordner nicht mehr synchronisiert wird.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-issues-verified-2026-10-11.webp" alt="Desktop Sync Issues mit einem informativen Konfliktkopienhinweis und dessen Aktion Show both versions." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Issues</strong> zeigt auch informative Hinweise. Hier wurde eine Konfliktkopie erhalten. Einzelne Dateifehleraktionen stehen in Overview. <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

3. **Prüfen Sie Dateifehler in Übersicht.** Kehren Sie zu **Übersicht** zurück und wählen Sie gegebenenfalls **N Dateien nicht synchron** unter dem Ordnerstatus. Die Liste zeigt je Pfad Grund und **Neuer Versuch folgt** oder **Kein neuer Versuch**. **Kein neuer Versuch** bedeutet, dass automatische Versuche gestoppt sind. Nach dem Beheben der Ursache ist ein manueller Versuch möglich.
<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp" alt="Desktop Overview mit geöffneter Dateifehlerliste, Zugriffsfehler für retry-notes.txt sowie Retry und Clear." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Der Hinweis <strong>1 file not synced</strong> öffnet die Dateifehlerliste. Hier muss vor <strong>Retry</strong> der lokale Zugriff korrigiert werden. <strong>Clear</strong> entfernt nur den erfassten Fehler. <a href="/screenshots/desktop-sync-failed-files-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

4. **Prüfen Sie Fortschritt und Kontext in Aktivität.** Wählen Sie **Aktivität**. Lesen Sie die Meldungen des betroffenen Ordners. Während eines Zyklus zeigt der Live-Kopfbereich Phase und verstrichene Zeit. Die Vorbereitung kann dauern, bevor ein Prozentwert erscheint. Aktivität kann Paare anderer Workspaces enthalten. Ordnen Sie Einträge anhand des Ordnernamens zu.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">
    <img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Desktop Sync Activity mit aktuellen Vorgangsmeldungen, Zeitangaben und Ordnernamen." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Activity</strong> erklärt vergangene und aktuelle Vorgänge. Ordnen Sie jede Meldung ihrem Ordner zu. Aktuelle Einträge können mehrere Workspaces betreffen. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Schritte: Ursache beheben und erneut versuchen

1. **Beheben Sie die angezeigte Ursache.** Stellen Sie Verbindung oder Laufwerk wieder her. Schließen Sie eine App, die die Datei blockiert, oder korrigieren Sie lokale Berechtigungen. Beseitigen Sie bei Cloud-Speicher- oder Workspace-Zugriffsfehlern die jeweilige Einschränkung oder bitten Sie den Workspace-Admin um Zugriff. Prüfen Sie bei Downloads auch freien lokalen Speicher.
2. **Setzen Sie ein bewusst pausiertes Paar fort.** Wählen Sie in Übersicht **Fortsetzen** in der Zeile. **Alle fortsetzen** setzt pausierte Paare des Workspaces fort. Steht im Banner **Synchronisierung aller Ordner pausiert.**, hebt dessen **Alle fortsetzen** die globale Pause auf. Bei ausstehender macOS-Berechtigung ist weiter **Ordner erneut auswählen** nötig.
3. **Wählen Sie das richtige Wiederholen.** Wählen Sie bei Ordnerfehlern **Wiederholen** auf der Probleme-Karte. Öffnen Sie bei Dateifehlern **N Dateien nicht synchron** in Übersicht und wählen Sie dort **Wiederholen**. Damit stoßen Sie neue Versuche für alle Dateifehler des Paars an, auch für Einträge mit **Kein neuer Versuch**. Einträge bleiben bis zur erfolgreichen Übertragung.
4. **Warten Sie den Abschluss ab.** Fordern Sie nach dem Beheben der Ursache bei Bedarf mit **Jetzt synchronisieren** einen neuen Abgleich an. Dies fordert Arbeit an, erteilt aber keine Berechtigungen und löst keine Konflikte. Wählen Sie es während eines laufenden Zyklus nicht ständig neu. Prüfen Sie Aktivität.
5. **Prüfen Sie das Ziel.** Öffnen Sie gemäß der Richtung den richtigen Cloud- oder lokalen Ordner. Prüfen Sie Namen und Inhalte Ihrer Zielkopien auf die erwarteten Versionen. Vergleichen Sie wichtige Dateien mit den separat aufbewahrten Kopien.

## Erwartetes Ergebnis

Die Dateien erreichen ihr Ziel. Ihre Fehler verschwinden aus der Liste. Nach dem Zyklus kehrt der Ordner in den normalen Zustand zurück, ohne relevante offene Fehler oder Konflikte. Ein verbleibender Hinweis kann weiter eine Einschränkung des Paars erklären.

Prüfen Sie auch das Ziel. **Sync complete**, **Synchronisiert**, eine aktuelle Angabe unter **Zuletzt synchronisiert** oder eine Erfolgsmeldung belegt allein nicht die Übertragung jeder Datei. Ausgeschlossene Dateien gehören nicht zur Übertragungsmenge des Paars.

## Aktionen mit besonderer Wirkung

**Leeren** entfernt erfasste Fehler aus der Liste. Es behebt keine Ursache und belegt keine Übertragung. In späteren Zyklen können erneut Übertragungsversuche erfolgen. Wählen Sie nach dem Beheben der Ursache eher Wiederholen, um die Wiederherstellung zu prüfen.

Das Dreipunktmenü enthält **Ordner öffnen** und **Entfernen**. Entfernen stoppt das Paar und löscht die gespeicherte Verknüpfung und den Synchronisierungsstand. Lokale und Cloud-Dateien bleiben. Erneutes Hinzufügen startet einen neuen Vergleich. Nutzen Sie dies nur zum bewussten Neuaufbau. Notieren Sie vorher Ziel, Modus und Ausschlüsse und sichern Sie wichtige Kopien.

Fragt die Übersicht nach lokal verschwundenen Dateien, verbinden Sie zuerst das richtige Laufwerk bzw. suchen Sie den richtigen Ordner. **Cloud-Kopien behalten** lehnt die zurückgehaltene Cloud-Löschung ab. **Auch aus der Cloud löschen** erlaubt sie und verschiebt betroffene Dateien in den Cloud-Papierkorb. Löschen Sie nicht, nur um eine ungeklärte Abfrage zu schließen.

## Einschränkungen

Probleme enthält nicht alle einzelnen Dateifehler. Die Anzahl zählt auch nicht jeden Hinweis oder jede Berechtigungsabfrage. Prüfen Sie den Dateifehlerhinweis in Übersicht auch bei **Keine Probleme**.

Aktivität zeigt aktuelle Synchronisierungsmeldungen, keinen vollständigen dauerhaften Verlauf. Die aktuellen Statusdaten enthalten die letzten 50 Einträge aller Paare. Eine Dateifehlerliste zeigt bis zu 200 aktuelle Fehler eines Paars. Die Gesamtzahl kann höher sein. Wiederholen umfasst auch nicht angezeigte Dateifehler des Paars.

Modus, Ausschlüsse und Berechtigungen gelten nach einem erneuten Versuch weiter. Dies gilt für gewöhnliche Ordnersynchronisierung. Vault nutzt ein separates Verfahren. Die Mac-App-Store-Ordnerzugriffsabfrage betrifft den macOS-Sandbox-Build.

## Fehlerbehebung

**Der Ordner ist Offline.** Stellen Sie die Verbindung wieder her und lassen Sie die App offen. Sie prüft die Netzrückkehr und setzt dann fort. Meldet Aktivität Wartung, warten Sie auf den Dienst. Das erneute Erstellen des Paars behebt kein Verbindungsproblem.

**Die Zeile zeigt Wartet.** Ein Anfragelimit kann Anfragen kurz pausieren. Warten Sie die Frist ab. Das Modul plant das Fortsetzen selbst. Wiederholte Versuche beseitigen die Grenze nicht.

**Probleme zeigt Keine Probleme, aber eine Datei fehlt.** Prüfen Sie den Dateifehlerhinweis in Übersicht, Workspace, Modus, lokalen Pfad und Ausschlüsse. Prüfen Sie dann das Ziel.

**Wiederholen startet, aber der Fehler kehrt zurück.** Lesen Sie den Grund erneut. Die Ursache kann weiterhin bestehen. Manuelles Wiederholen erlaubt wieder automatische Versuche, ändert aber weder Speichergrenzen noch Berechtigungen.

**Aktivität zeigt Arbeit für einen anderen Ordner.** Mehrere Workspaces können enthalten sein. Ordnen Sie den Ordnernamen dem betroffenen Paar zu und prüfen Sie den Workspace in Übersicht.

**Der Synchronisierungsstatus lässt sich nicht anzeigen.** Übersicht bietet bei unerreichbarem Modul **Wiederholen**. Wählen Sie dies. Bleibt der Status unerreichbar, starten Sie die App neu. Notieren Sie vorher sichtbare Fehler.

**Die Ursache bleibt unklar.** Wählen Sie **Melden** am Ordnerfehler oder öffnen Sie **Hilfe → Problem melden…**. Beschreiben Sie Richtung, Ordner, Fehler und bisherige Versuche. Prüfen Sie vor **Bericht senden** Screenshot- und Diagnoseoptionen. Das optionale aktuelle Protokoll enthält Dateinamen und ist zunächst aus. Der Screenshot entsteht beim Senden. Zeigen Sie nur, was Sie teilen möchten.

## Häufige Fragen

### Warum zeigt ein synchronisierter Ordner noch Dateifehler?

Zeilenstatus und Dateifehlerliste beschreiben Verschiedenes. Ein Zyklus kann trotz einzelner Dateifehler enden. Öffnen Sie den Hinweis und prüfen Sie diese Dateien einzeln.

### Umfasst Wiederholen Dateien mit Kein neuer Versuch?

Ja. Wiederholen in der Dateifehlerliste setzt die Fehler des Paars für neue Versuche zurück, auch Kein neuer Versuch. Beheben Sie zuerst die Ursache.

### Löscht Leeren die betroffenen Dateien?

Nein. Es leert die Fehlerliste. Dateien bleiben, wo sie sind. Ein späterer Zyklus kann neue Versuche auslösen.

### Soll ich für eine fehlende Datei den Modus ändern?

Prüfen Sie zuerst, ob der Modus Ihrer gewünschten Richtung entspricht. Eine geänderte Verknüpfung kann anderes Änderungs- und Löschverhalten bewirken. Prüfen Sie Fehler und Ausschlüsse vor der Entscheidung für ein anderes Paar.

## Weitere Anleitungen

- [Desktop-Synchronisierung einrichten](/desktop/sync-folder)
- [Desktop-Synchronisierungsmodus wählen](/desktop/sync-modes)
- [Desktop-Synchronisierungskonflikte lösen und beide Kopien behalten](/desktop/sync-conflicts)

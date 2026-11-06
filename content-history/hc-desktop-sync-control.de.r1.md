---
{
  "articleId": "hc-desktop-sync-control",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-Synchronisierung pausieren, fortsetzen oder stoppen",
  "summary": "Pausieren Sie ein Paar oder alle Übertragungen. Setzen Sie den Abgleich fort oder entfernen Sie ein Paar, ohne vorhandene lokale oder Cloud-Dateien zu löschen.",
  "category": "desktop",
  "articleSlug": "pause-resume-sync",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-12 in der aktuellen nativen macOS-App mit isoliertem gespeichertem Paar geprüft: Pausieren zeigte Paused und Resume. Das Zeilenmenü bot Open folder und Remove. Globale, Workspace- und Infobereichs-/Menüaktionen sowie Dateierhalt nach Entfernen anhand von Quellcode und Tests geprüft. Remove nicht mit Produktionsdaten ausgeführt. Darstellung und wiederholte Texte anhand bestehender Schritte und Screenshot-Inhalte geprüft; Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilder unverändert.",
  "related": [
    "hc-desktop-sync-folder",
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes",
    "hc-desktop-one-off-upload"
  ],
  "keywords": [
    "Synchronisierung pausieren",
    "Synchronisierung fortsetzen",
    "Desktop-Synchronisierung stoppen",
    "Synchronisierungsordner entfernen",
    "jetzt synchronisieren",
    "Desktop-App beenden"
  ],
  "sourceRevision": 2,
  "sourceHash": "9efb78f321b62ea613c9d175d01f7a8c60e0c6198c0febfdee04b5a8f45fe904"
}
---
Pausieren Sie unter **Synchronisierung → Übersicht** ein Paar oder die Paare des Workspaces. Setzen Sie sie dort fort oder fordern Sie **Jetzt synchronisieren** an. Um einen Ordner nicht mehr als Paar zu verwalten, wählen Sie **Entfernen** im Dreipunktmenü. Vorhandene lokale und Cloud-Dateien bleiben erhalten.

## Vor dem Start

- Ermitteln Sie das Paar anhand von Cloud-Ordner, lokalem Pfad und Modus.
- Prüfen Sie unter **Aktivität** laufende Arbeit. Lassen Sie wichtige Übertragungen möglichst abschließen.
- Sichern Sie wichtige Dateien separat, bevor sich beide Seiten während einer Pause auseinanderentwickeln.
- Notieren Sie vor dem Entfernen Modus und Ausschlüsse. Ein neu erstelltes Paar startet einen neuen Vergleich.

## Die passende Aktion wählen

| Ziel | Aktion |
| --- | --- |
| Einen Ordner vorübergehend stoppen | Wählen Sie dessen **Pause**. |
| Alle angezeigten Workspace-Paare vorübergehend stoppen | Wählen Sie oben unter Synchronisierung **Alles pausieren**. |
| Alle Paare der App eine Zeit lang stoppen | Wählen Sie im Infobereich oder App-Menü **Pausieren** oder, wo angeboten, eine befristete Pause in den Einstellungen oder im Menü zur Synchronisierung. |
| Ein pausiertes Paar neu starten | Wählen Sie **Fortsetzen** in dessen Zeile. |
| Neu vergleichen lassen | Beheben Sie die Ursache und wählen Sie **Jetzt synchronisieren**. |
| Die Verbindung zweier Ordner beenden | Wählen Sie **Entfernen** im Zeilenmenü. |

## Schritte: einen Ordner pausieren und fortsetzen

1. Öffnen Sie **Synchronisierung** und bleiben Sie in **Übersicht**.
2. Ermitteln Sie das Paar anhand von Cloud-Ordner, lokalem Pfad und Modus.
3. Wählen Sie das Pausensymbol der Zeile. Warten Sie, bis **Status** **Pausiert** zeigt.
4. Ändern Sie lokal oder in der Cloud nur etwas, wenn Ihnen das Verhalten des Modus nach dem Fortsetzen klar ist.
5. Wählen Sie **Fortsetzen** in der Zeile. Prüfen Sie **Aktivität** und nach dem Ende des Abgleichs das gewünschte Ziel.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-pause-remove-2026-10-12.webp">
    <img src="/screenshots/desktop-sync-pause-remove-2026-10-12.webp" alt="Desktop Sync Overview mit einem Paar auf Paused, Resume all oben und Open folder sowie Remove im Zeilenmenü." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Der Zeilenstatus bestätigt <strong>Paused</strong>. Resume steht in der Zeile bereit. <strong>Resume all</strong> gilt für die Workspace-Ansicht. Das Dreipunktmenü enthält <strong>Remove</strong>. <a href="/screenshots/desktop-sync-pause-remove-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Mehrere Ordner pausieren oder fortsetzen

Die Aktionen **Alles pausieren** und **Alle fortsetzen** oben gelten für die angezeigten Paare des aktiven Workspaces. Infobereich und Synchronisierungsmenü der App bieten auch globales Pausieren und Fortsetzen. Eine befristete Pause, etwa **Für 1 Stunde pausieren** oder mit gewählter Dauer, endet automatisch.

Prüfen Sie danach Banner und jede Zeile. Ein Ordner kann Berechtigungen benötigen, offline sein oder einen eigenen Fehler haben. Globales Fortsetzen behebt das nicht.

## Jetzt synchronisieren nutzen

**Jetzt synchronisieren** fordert einen neuen Abgleich für eine Zeile an. Nutzen Sie dies nach dem Wiederherstellen von Laufwerk, Verbindung oder Berechtigung oder zum Vergleich vor der nächsten Abfrage. Pausen, Ausschlüsse, Konfliktentscheidungen, Workspace-Berechtigungen und Speichergrenzen gelten weiter.

Wählen Sie Jetzt synchronisieren während eines Abgleichs nicht ständig erneut. Verfolgen Sie **Aktivität**. Prüfen Sie bei unvollständigem Abschluss **Probleme** oder den Dateifehlerhinweis.

## Eine Verknüpfung entfernen

1. Lassen Sie Übertragungen abschließen oder pausieren Sie das Paar und prüfen Sie Aktivität.
2. Notieren Sie Cloud-Ordner, lokalen Pfad, Modus und Ausschlüsse für eine mögliche Neuerstellung.
3. Sichern Sie wichtige Arbeit separat und prüfen Sie beide Seiten.
4. Wählen Sie **Entfernen** im Dreipunktmenü der Zeile.
5. Prüfen Sie, ob die Zeile verschwindet und lokaler Ordner sowie Cloud-Dateien erhalten bleiben.

Entfernen löscht die gespeicherte Verknüpfung samt lokalem Synchronisierungsstand. Es sendet keinen Löschauftrag für alle Dateien einer Seite. Erneutes Hinzufügen erstellt ein neues Paar mit neuem Vergleich. Prüfen Sie davor den Modus.

## Fenster schließen und App beenden

Das Schließen des Hauptfensters pausiert die Synchronisierung nicht. Die Desktop-App kann über Menüleiste oder Infobereich weiterlaufen. Wählen Sie **Beenden**, um den App-Prozess zu stoppen. Prüfen Sie nach erneutem Öffnen die Synchronisierung. Gehen Sie nicht davon aus, dass ein früherer vorübergehender Zustand weiterbesteht.

Im Ruhemodus, bei ausgeschaltetem Computer oder beendeter App sind keine Übertragungen möglich. Öffnen Sie die App, sorgen Sie dafür, dass lokaler Pfad und Netzwerk verfügbar sind.

## Erwartetes Ergebnis

Ein pausiertes Paar zeigt **Pausiert** und beginnt bis zum Fortsetzen keine neue Arbeit. Danach kehrt es zum normalen Zyklus zurück. Ein entferntes Paar verschwindet aus der Übersicht. Vorhandene lokale und Cloud-Dateien bleiben an ihrem jeweiligen Speicherort verfügbar.

## Grenzen und wichtige Abgrenzungen

- Pausieren macht abgeschlossene Übertragungen nicht rückgängig.
- Während der Pause geänderte Dateien werden nach dem Fortsetzen gemäß dem Modus und Konfliktregel verglichen.
- Ein Paar zu entfernen löscht keine Dateien. Löschen über Dateien oder das Betriebssystem kann sich bei entsprechender Moduswahl übertragen.
- Globales Fortsetzen erteilt keine fehlende macOS-Ordnerberechtigung und verbindet kein unerreichbares Laufwerk.
- **Jetzt synchronisieren** fordert einen Lauf an, belegt aber nicht die Übertragung jeder Datei. Prüfen Sie Probleme und Ziel.

## Fehlerbehebung

**Nach Fortsetzen steht die Zeile weiter auf Pausiert.** Prüfen Sie das globale Pausenbanner und wählen Sie dort **Alle fortsetzen**. Bleibt die Pause, starten Sie die App neu und prüfen Sie Probleme.

**Nach Schließen des Fensters laufen Übertragungen weiter.** Die App läuft über Infobereich oder Menüleiste weiter. Pausieren Sie ausdrücklich oder beenden Sie die App.

**Ein entferntes Paar ist wieder da.** Prüfen Sie, ob das Entfernen abgeschlossen ist und kein anderes Gerät oder Paar denselben Cloud-Ordner nutzt. Starten Sie die App neu und prüfen Sie Übersicht.

**Änderungen während der Pause führten zum Konflikt.** Erhalten Sie beide Versionen und folgen Sie der Konfliktanleitung. Die Pause ließ die Seiten auseinanderlaufen. Das Fortsetzen hat nicht entschieden, welche Änderung verworfen werden soll.

**Nach Fortsetzen fehlt weiter eine Datei.** Prüfen Sie Modus, Ausschlüsse, Probleme, Dateifehlerliste und freien Speicher. Fortsetzen hebt nur die Pause auf.

## Häufige Fragen

### Löscht Entfernen meine Dateien?

Nein. Es entfernt Paar und gespeicherten Synchronisierungsstand. Lokale und Cloud-Dateien bleiben.

### Pausiert Schließen des Desktop-Fensters die Synchronisierung?

Nein. Die App kann im Infobereich oder in der Menüleiste weiterlaufen. Pausieren oder beenden Sie sie.

### Kann ich nur einen Workspace pausieren?

Wählen Sie **Alles pausieren** in der Synchronisierungsansicht des aktiven Workspaces. Dies gilt für die dortigen Paare. Die Zeilenaktion pausiert nur ein Paar.

## Weitere Anleitungen

- [Desktop-Synchronisierung einrichten](/desktop/sync-folder)
- [Synchronisierung mit Probleme und Aktivität prüfen](/desktop/sync-issues)
- [Desktop-Synchronisierungsmodus wählen](/desktop/sync-modes)
- [Desktop-Synchronisierungskonflikte lösen](/desktop/sync-conflicts)

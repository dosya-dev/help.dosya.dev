---
{
  "articleId": "hc-navigate-web-app",
  "locale": "de",
  "revision": 1,
  "title": "In der Web-App zurechtfinden",
  "summary": "Finden Sie Dateien, Uploads, Freigaben, Teamsteuerungen, Integrationen und Einstellungen in Dosyas Web-App mit Workspace-Auswahl, Seitenleiste und Suche.",
  "category": "account",
  "articleSlug": "navigate-web-app",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelle englische Web-App am 2026-10-12 lokal mit isoliertem Inhaberkonto und zwei Beispiel-Workspaces geprüft. Aufnahme bestätigt geladene Erststartübersicht, globale Suche, Einträge Dashboard, Files, Uploads, Shared, Vault, Team, Integrations und Settings, Speicheranzeige, aktiven Workspace-Namen und Auswahlaktionen. Oberfläche bei 1160 × 900 Desktop-Seitenausschnitt geprüft. Rollenbeschränkte und schmale mobile Menüs anhand aktueller Quellen und bestehender Berechtigungstests bestätigt, aber für diesen Artikel nicht neu aufgenommen. Bild und wiederholte Texte anhand bestehender Aufgabenanweisungen und des Screenshotgegenstands dieser Anleitung geprüft. Migration: apps/help/scripts/rewrite-task-copy.mjs. Produktverhalten und Bilddateien unverändert.",
  "related": [
    "hc-upload-files",
    "hc-create-link",
    "hc-file-request",
    "hc-invite-team"
  ],
  "keywords": [
    "Navigation in der Web-App",
    "Übersicht",
    "Dateien und Uploads",
    "Workspace-Auswahl",
    "Dateien suchen",
    "Seitenleiste",
    "Einstellungen"
  ],
  "sourceRevision": 2,
  "sourceHash": "5636f6a15f40321d783ae7b7703a194c7b4d17a77b0e71b53c3853505ab89724"
}
---
Die Dosya-Web-App zeigt oben links den aktiven Workspace, in der linken Seitenleiste häufige Ziele und oben die Suche. Prüfen Sie vor Uploads, Freigaben oder Einstellungsänderungen den Workspace-Namen: Jeder Workspace hat eigene Dateien, Mitglieder, Integrationen und Richtlinien.

Das Menü hängt von Ihrer Rolle ab. Ein Inhaber sieht normalerweise alle Workspace-Ziele. Eine eigene Rolle oder ordnerbeschränkte Mitgliedschaft kann Seiten ausblenden oder nur Inhalte zeigen, die für diese Rolle erreichbar sind.

## Bevor Sie beginnen

- Melden Sie sich unter [app.dosya.dev](https://app.dosya.dev/) in einem aktuellen Browser an.
- Klären Sie bei mehreren Workspaces, welcher die gewünschte Datei oder das zu verwaltende Team enthält.
- Beenden oder überspringen Sie die Willkommenstour, wenn sie die Übersicht verdeckt. Die Seitenleiste bleibt auch auf dem Erststart-Uploadbildschirm eines leeren Workspaces nutzbar.
- Folgen Sie den Menünamen in Ihrem Konto. Fragen Sie einen Workspace-Inhaber, wenn eine Anleitung eine für Ihre Rolle unsichtbare Seite nennt.

## Schritte: durch die Web-App navigieren

1. Lesen Sie den Workspace-Namen über der linken Seitenleiste. Wechseln Sie, falls es nicht das gewünschte Ziel ist.
2. Wählen Sie die passende Seite: **Uploads** für Übertragungen, **Dateien** für fertige Kopien und **Freigabe** für bestehende Freigabeaktivitäten.
3. Nutzen Sie oben die Suche, wenn Sie Datei- oder Ordnernamen, aber nicht deren Speicherort kennen.
4. Prüfen Sie Seitentitel und aktiven Workspace erneut, bevor Sie etwas erstellen, verschieben, freigeben oder löschen.
5. Nutzen Sie das Profil für Kontosicherheit und **Einstellungen** in der Seitenleiste für Workspace-Einstellungen.

## Hauptansicht verstehen

<figure class="help-screenshot">
  <a href="/screenshots/web-app-navigation-2026-10-12.webp"><img src="/screenshots/web-app-navigation-2026-10-12.webp" alt="Geladene Dosya-Erststartübersicht mit aktivem Workspace, Desktop-Seitenleiste, globaler Suche und ersten Uploadmöglichkeiten." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Der aktive Workspace steht über der Seitenleiste. Ein leerer Workspace öffnet eine Erststartübersicht mit Upload-, Import- und Verbindungsmöglichkeiten. <a href="/screenshots/web-app-navigation-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

Nutzen Sie die Bereiche passend zur Aufgabe:

| Bereich | Zweck |
| --- | --- |
| **Übersicht** | Überblick über den Workspace. Ist er leer, sehen Sie erste Upload- und Importmöglichkeiten, bei bestehender Nutzung Speicher und jüngste Aktivitäten. |
| **Dateien** | Fertige Cloud-Dateien und -Ordner des Workspaces durchsuchen. Je nach Rolle können Sie hier umbenennen, verschieben, Vorschauen öffnen, herunterladen und organisieren. |
| **Uploads** | Datei- oder Ordnerupload starten und Fortschritt verfolgen. Ein Eintrag kann vor Abschluss erscheinen und erst danach unter **Dateien** verfügbar sein. |
| **Freigabe** | Für Ihr Konto verfügbare Links und andere Freigabeaktivitäten prüfen. Neue Links erstellen Sie über die Freigabesteuerungen einer Datei oder eines Ordners. |
| **Vault** | Verschlüsselte Vault-Inhalte öffnen. Eigener Entsperr- und Wiederherstellungsweg, getrennt von gewöhnlichen Workspace-Dateien. |
| **Team** | Mitglieder, Einladungen und Rollen im aktiven Workspace prüfen. Wenn Ihre Rolle keinen Teamzugriff hat, kann der Eintrag fehlen. |
| **Integrationen** | Importe, Automatisierung und unterstützte Datei-Clients für den aktiven Workspace oder das Konto verbinden. |
| **Einstellungen** | Für Ihre Rolle änderbare Workspace-Details und Richtlinien verwalten. Kontoweite Profil- und Sicherheitssteuerungen stehen im Profilmenü. |


Die Speicheranzeige unten in der Seitenleiste gilt für den aktiven Workspace. Sie erklärt mit, warum ein Upload in einem Workspace scheitern kann, während ein anderer noch Kapazität hat.

## Dateien und Uploads unterscheiden sich

Starten und überwachen Sie Übertragungen unter **Uploads**. Arbeiten Sie unter **Dateien** mit der Kopie, die Dosya erfolgreich erreicht hat.

Der Upload einer großen Datei kann in der Warteschlange stehen, gerade laufen oder gescheitert sein, ohne dass die Datei als fertige Kopie erscheint. Öffnen Sie nach Abschluss **Dateien** und prüfen Sie Namen, Größe und Ziel. Ein Fortschrittsbalken allein belegt keine fertige Cloud-Kopie.

Den vollständigen Weg erklärt [Dateien und Ordner hochladen](/uploading/files-and-folders).

## Sicher zwischen Workspaces wechseln

1. Wählen Sie oben in der Seitenleiste den Workspace-Namen.
2. Prüfen Sie **Ihre Workspaces**. Ein Häkchen markiert den aktuellen Workspace. Jede Zeile nennt Namen und verfügbaren Speicher, sofern diese Angaben vorliegen.
3. Wählen Sie den gewünschten Workspace. Dosya kehrt zu dessen **Übersicht** zurück und lädt seine Daten.
4. Prüfen Sie vor Uploads, Freigaben oder dem Öffnen von **Einstellungen** den neuen Workspace-Namen über der Seitenleiste.

<figure class="help-screenshot">
  <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp"><img src="/screenshots/workspace-switcher-navigation-2026-10-12.webp" alt="Dosya-Workspace-Auswahl mit zwei Beispiel-Workspaces und Häkchen neben dem aktiven Workspace Onboarding samples." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Das Häkchen kennzeichnet den aktiven Workspace. <strong>Workspace dashboard</strong> verwaltet Mitgliedschaften auf Kontoebene. <strong>Create new workspace</strong> öffnet die Erstellung. <a href="/screenshots/workspace-switcher-navigation-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

Ein Workspace-Wechsel verschiebt oder kopiert keine Datei. Fehlt danach eine erwartete Datei, kehren Sie zum vorherigen Workspace zurück. Prüfen Sie dort **Dateien**, bevor Sie von einer Löschung ausgehen.

## Suche und Profil

Suchen Sie oben nach Dateien und Ordnern, die Ihr Konto im aktuellen Kontext erreichen kann. Die Suche zeigt keine Inhalte, die Ihre Workspace-Rolle oder Ordnerbeschränkung nicht gestattet.

Das Profil oben rechts öffnet kontoweite Aktionen für Profil, Sicherheit und Abmeldung. Die **Einstellungen** in der Seitenleiste betreffen den gewählten Workspace. Profil und Sicherheit beziehen sich auf Ihr angemeldetes Konto. Prüfen Sie vor der Änderung von Namen, Sitzung oder Richtlinie, auf welcher Oberfläche Sie sind.

## Navigationsgrenzen auf schmalen Bildschirmen

Öffnen Sie in einem Browserfenster von der Größe eines Telefondisplays die Navigationssteuerung für dieselben Hauptziele. Bei mittlerer Breite kann die Seitenleiste nur Symbole zeigen. Prüfen Sie nach dem Öffnen eines Links Seitentitel und aktiven Workspace-Namen zur Orientierung.

Mit der Tabulatortaste wechseln Sie zwischen üblichen Links und Schaltflächen, mit Eingabe- oder Leertaste aktivieren Sie sie. Unterstützte Desktop-Browser zeigen den Tastaturkurzbefehl der Suche im Suchfeld.

## Erwartetes Ergebnis

Der gewünschte Workspace-Name bleibt sichtbar, die gewählte Seitenleistenzeile öffnet die passende Seite und die Suche liefert nur für Workspace und Rolle verfügbare Einträge. Fertige Uploads erscheinen unter **Dateien**. Ein Workspace-Wechsel ändert den sichtbaren Dateibaum, ohne Daten zu verschieben.

## Fehlerbehebung

**Ein Menüeintrag dieser Anleitung fehlt.** Ihre Workspace-Rolle gestattet die Seite möglicherweise nicht. Prüfen Sie den aktiven Workspace und fragen Sie dessen Inhaber nach Rolle oder Ordnerbeschränkung. Vault und **Integrationen** können auch von Konto- oder Tarifverfügbarkeit abhängen.

**Nach dem Wechsel scheinen Dateien zu fehlen.** Lesen Sie oben in der Seitenleiste den Workspace-Namen. Der Wechsel ändert den aktiven Workspace und führt die Dateilisten der Workspaces nicht zusammen.

**Die Übersicht ist leer.** Neue oder leere Workspaces zeigen bewusst den Erststart-Uploadbildschirm. Laden Sie eine harmlose Beispieldatei hoch, importieren Sie aus einem verbundenen Dienst, fügen Sie eine unterstützte URL ein oder verbinden Sie einen Client.

**Ein Upload ist sichtbar, die Datei fehlt.** Öffnen Sie **Uploads** und warten Sie auf Abschluss oder prüfen Sie den Fehler. Prüfen Sie danach unter **Dateien** das richtige Ziel.

**Die Suche findet einen Eintrag nicht.** Prüfen Sie den aktiven Workspace, versuchen Sie den genauen Dateinamen und durchsuchen Sie den erwarteten Ordner. Eine ordnerbeschränkte Mitgliedschaft sieht nur ihren erlaubten Teilbaum.

**Die Seite lädt weiter.** Prüfen Sie den [Dosya-Status](https://status.dosya.dev/), laden Sie einmal neu und testen Sie eine andere Seite. Bleibt der Fehler, kontaktieren Sie den Support vertraulich mit Seite, Zeitpunkt, Browser und sichtbarer Meldung. Geben Sie kein Passwort und keinen privaten Freigabelink an.

## Häufige Fragen

### Verschiebt ein Workspace-Wechsel meine Dateien?

Nein. Er ändert den in der Web-App angezeigten Workspace. Die Dateien bleiben in ihrem bisherigen Workspace.

### Warum sieht ein anderes Mitglied mehr Menüeinträge?

Der Seitenzugriff folgt der Mitgliedsrolle und Ordnerbeschränkung. Inhaber und Admins können andere Steuerungen sehen als Betrachter oder eigene Rollen.

### Wo verwalte ich mein Konto statt des Workspaces?

Nutzen Sie oben rechts das Profil für kontoweite Profil- und Sicherheitsaufgaben. **Einstellungen** in der Seitenleiste gelten für den aktiven Workspace.

### Wo erstelle ich einen Freigabelink?

Öffnen Sie eine Datei oder einen Ordner unter **Dateien** und nutzen Sie die Freigabeaktion. Siehe [Freigabelink erstellen](/sharing/create-link) oder [Ordner per Link freigeben](/sharing/folder-link).

## Weitere Anleitungen

- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [Freigabelink erstellen](/sharing/create-link)
- [Dateianfragen](/sharing/file-request)
- [Personen in einen Workspace einladen](/workspaces/invite-team)

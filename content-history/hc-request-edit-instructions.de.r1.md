---
{
  "articleId": "hc-request-edit-instructions",
  "locale": "de",
  "revision": 1,
  "title": "Anweisungen einer Dateianfrage bearbeiten",
  "summary": "Ändern Sie Anfragetitel und Nachricht in unterstützten Clients. Prüfen Sie Berechtigungen und die Folgen für schon eingeladene Personen.",
  "category": "sharing",
  "articleSlug": "request-edit-instructions",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Anhand von apps/web/src/components/file-request-edit-dialog.tsx, apps/desktop/src/renderer/pages/FileRequestsPage.tsx, apps/mobile/app/file-requests/[id].tsx, apps/api/src/pages/api/file-requests/[id].ts und apps/api/src/lib/access/manage-own.ts geprüft. Produktionsverhalten nicht erprobt.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "Dateianfrage-Anweisungen bearbeiten",
    "Inhaberaktionen für Dateianfragen",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 5,
  "sourceHash": "b801e24ddb342385925f82dd531016423db08eb19f514a2eb9190beb681ad5c1"
}
---
**Titel** benennt die Sammlung. **Nachricht (optional)** enthält etwa Namensvorgaben oder Frist. Nach Neuladen zeigt die öffentliche Seite beide Änderungen. Der Link bleibt, Dateien werden nicht verschoben und frühere Empfänger erhalten keine neue E-Mail.

<figure class="help-screenshot"><a href="/screenshots/request-edit-instructions-help-workflow-2026-10-14.webp"><img src="/screenshots/request-edit-instructions-help-workflow-2026-10-14.webp" alt="Anfrage öffnen, Titel oder Nachricht ändern, speichern und öffentliche Uploadseite prüfen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie den Weg von der Inhaberliste bis zum aktuellen öffentlichen Text. Upload-Ziel und Zugangslink bleiben gleich. <a href="/screenshots/request-edit-instructions-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Wer den Text bearbeiten darf

Inhaber und Admins verwalten normalerweise alle Workspace-Anfragen. Mitglieder ändern eigene mit **Eigene Freigabelinks ansehen**. Betrachter haben standardmäßig weder eigene noch gesamte Freigabeverwaltung. Eine eigene Rolle mit **Alle Freigabelinks ansehen** verwaltet jede Anfrage; **Eigene Freigabelinks ansehen** beschränkt sie auf selbst erstellte.

Zum Ändern von Titel oder Nachricht ist **Dateien hochladen** nicht erforderlich. Für Frist, Passwort, Ziel, Erweiterungen, Größe und Dateianzahl ist diese Berechtigung zusätzlich nötig. Die Textfelder unterliegen keiner gesonderten Tarifprüfung. Workspace-Berechtigungen bestimmen den Zugriff.

Sie können Web, Desktop und Mobilgerät nutzen. Im Web heißt die Aktion **Bearbeiten**. Auf Desktop und Mobilgerät sind die Felder unter **Titel und Nachricht bearbeiten** zusammengefasst.

## Schritte

1. Öffnen Sie **Dateianfragen** im zugehörigen Workspace.
2. Wählen Sie im Web **Bearbeiten**. Öffnen Sie auf Desktop oder Mobilgerät die Details und **Titel und Nachricht bearbeiten**.
3. Ändern Sie **Titel** oder **Nachricht (optional)**. Rand-Leerzeichen werden beim Speichern entfernt. Leeren löscht den jeweiligen Wert.
4. Wählen Sie im Web **Speichern** oder im nativen Client die Speicheraktion. Das Web bestätigt mit **Anfrage aktualisiert** und **Ihre Änderungen wurden gespeichert.**
5. Laden Sie den vorhandenen Link privat neu. Prüfen Sie Titel und Nachricht aus Sicht der hochladenden Person.
6. Senden Sie Einladungen gesondert erneut, wenn neue Texte im Posteingang nötig sind. Speichern allein mailt nicht.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Dateianfrageübersicht mit Bearbeiten zum Öffnen von Titel und Nachricht einer Anfrage." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>**Bearbeiten** bleibt neben der gewählten Anfrage. Prüfen Sie vor Öffnen den Zeilentitel, um keine andere aktive Anfrage zu ändern. <a href="/screenshots/file-request-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was sich für hochladende Personen ändert

Der nächste Seitenaufruf zeigt aktuelle Texte. Bereits zugestellte E-Mails behalten ihren Text, öffnen aber die neue Seite. Anfrage- und Empfängertoken, Passwort, Gültigkeit, Erweiterungen, Maximalgröße, Dateianzahl und Zielordner bleiben gleich.

Textänderung benennt oder verschiebt keine Datei. Uploadbelege und Empfängerstatus bleiben. Eine leere Nachricht entfernt nur den optionalen Absatz von der Seite.

## Erwartetes Ergebnis

Beim erneuten Bearbeiten sieht der Inhaber gespeicherten Text. Nach Neuladen sieht die hochladende Person denselben. Einladungen werden nicht neu ausgestellt. Empfangene Dateien bleiben an ihrem Speicherort.

## Fehlerbehebung

**Meldung „You don't have permission to change this file request.“** Sie brauchen als Ersteller **Eigene Freigabelinks ansehen** oder eine Person mit **Alle Freigabelinks ansehen**. **Dateien hochladen** allein erlaubt keine Anfrageverwaltung.

**Die Anfrage öffnet nicht.** Die Web-Details melden **Diese Dateianfrage existiert nicht oder Sie haben keinen Zugriff darauf.** Prüfen Sie Workspace und Konto. Ein Admin sollte Existenz und erlaubten Ordnerumfang prüfen.

**Ein Empfänger sieht alten Text.** Lassen Sie den Link neu laden. Liest die Person die alte E-Mail selbst, nutzen Sie nach Textprüfung **Empfänger** und **Erneut senden**.

**Ziel oder Grenzen sollen sich ändern.** Nutzen Sie im Web **Anfragebearbeitung** mit **Dateien hochladen**. Diese Werte ändern Uploads und sind gesondert zu prüfen.

## Weitere Anleitungen

- [Dateianfrage erstellen](/sharing/file-request)
- [Dateianfrage verwalten](/sharing/manage-file-request)

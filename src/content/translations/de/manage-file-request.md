---
{
  "articleId": "hc-request-manage",
  "locale": "de",
  "revision": 1,
  "title": "Dateianfrage bearbeiten oder schließen",
  "summary": "Ändern Sie Anweisungen, Passwort, Frist, Ziel oder Grenzen einer Dateianfrage. Widerrufen Sie sie, ohne bereits empfangene Dateien zu verlieren.",
  "category": "sharing",
  "articleSlug": "manage-file-request",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/file-request-detail.tsx, apps/web/src/pages/file-requests.tsx, apps/web/src/components/file-request-edit-dialog.tsx, apps/api/src/pages/api/file-requests/[id].ts, apps/api/src/lib/access/manage-own.ts, apps/api/src/lib/upload-request/guard.ts, apps/api/src/lib/notifications/requests.ts und gezielten Routentests geprüft. Bestätigt: Inhaberbeschriftungen, Rollenprüfungen, bearbeitbare Felder, Fristmitteilungen, Zielumfang/Ausblenden/vollständige Sperren, Dateizähler samt reservierten Uploadplätzen und verschiedene Zählerfolgen von Inhaber-Papierkorb und endgültigem öffentlichem Rückzug. Geprüft: endgültiger Widerruf, öffentliche Schließmeldung gegenüber API-Fehler, einstündige kontogebundene Entsperrfreigaben, erhaltene Uploads und im Multipart-Datensatz festgehaltene Ziele. Vorhandene Bearbeitungs- und Widerrufsaufnahmen geprüft; weiter zutreffend.",
  "related": [
    "hc-file-request",
    "hc-request-limits",
    "hc-request-change-destination",
    "hc-request-recipients",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "Dateianfrage-Einstellungen bearbeiten",
    "Kunden-Upload-Anfrage schließen",
    "Dateianfragelink widerrufen",
    "Dateianfrageziel ändern",
    "Dateianfragegültigkeit verlängern",
    "Kunden-Uploads stoppen"
  ],
  "sourceRevision": 2,
  "sourceHash": "8a061cbcd2e6923d86ab3f61f08779ae68c97ef5f64592dc992b1fff8166298c"
}
---
Öffnen Sie **Dateianfragen** und dann die gewünschte Anfrage. **Bearbeiten** ändert künftige Einreichungen. **Widerrufen** schließt die öffentliche Upload-URL endgültig. Empfangene Dateien sind normale Workspace-Dateien. Keine der Aktionen verschiebt oder löscht sie.

## Vor dem Start

- Prüfen Sie den Status: **Aktiv**, **Abgelaufen** oder **Widerrufen**.
- Warten Sie auf zu behaltende Übertragungen. Jeder Multipart-Schritt prüft die Anfrage erneut. Widerruf oder Fristende kann große Uploads stoppen.
- Notieren Sie Ziel und Serverzähler. **Max. Dateien** umfasst fertige Einreichungen und reservierte Plätze laufender Uploads. Die sichtbaren Dateizeilen können weniger sein.
- Rollen mit Verwaltung aller Freigaben bearbeiten fremde Anfragen. Bei eigenen Freigaben sind nur selbst erstellte verwaltbar. Betrachter sehen normalerweise keine der Aktionen.
- Frist, Passwort, Ziel und Upload-Regeln erfordern zusätzlich **Dateien hochladen**, da sie Außenstehenden Upload-Berechtigungen geben. Verliert ein Ersteller diese, darf er weiter Titel/Nachricht ändern oder die eigene Anfrage widerrufen.

## Schritte

### Anfrage bearbeiten

1. Öffnen Sie **Dateianfragen**, wählen Sie den Anfragetitel und prüfen Sie den Ziel-Workspace.
2. Wählen Sie **Bearbeiten**. Bei Widerruf fehlt die Bearbeitungsaktion.
3. Ändern Sie Felder für spätere Versuche:
   - **Titel (optional)** und **Nachricht (optional)** ersetzen öffentliche Anweisungen.
   - **Passwort** nimmt mindestens acht Zeichen an. Lassen Sie **Zum Beibehalten leer lassen** unverändert oder wählen Sie **Passwort entfernen** für ungeschützten Zugriff.
   - **Gültig bis** bietet **Aktuelles Datum behalten**, **Nie**, **1 Tag**, **7 Tage**, **30 Tage** und **90 Tage** je nach Zustand. Friständerungen benachrichtigen erfasste Empfänger. Andere Änderungen senden diese Mitteilung nicht.
   - **Upload-Ziel** gilt für neu gestartete Uploads. Bereits initialisierte Multipart-Sitzungen behalten ihr altes Ziel und können dort abschließen. Frühere Dateien bleiben ebenfalls dort.
   - **Weitere Einstellungen** enthält **Erlaubte Dateiendungen**, **Max. Dateigröße (MB)** und **Max. Dateien**. Leeren entfernt die jeweilige Anfragegrenze. Inhabertarif und Workspace-Gesamtspeichergrenze gelten weiter.
4. Wählen Sie **Speichern**. Warten Sie auf **Anfrage aktualisiert — Ihre Änderungen wurden gespeichert.**
5. Laden Sie die URL privat neu. Prüfen Sie Anweisungen und stellen Sie gegebenenfalls eine unkritische regelkonforme Testdatei bereit.

<figure class="help-screenshot">
  <a href="/screenshots/request-edit-controls-2026-10-12.webp">
    <img src="/screenshots/request-edit-controls-2026-10-12.webp" alt="Anfrage bearbeiten: Kundenanweisungen, Passwort, Frist, Upload-Ziel, erlaubte Erweiterungen sowie Größen- und Dateianzahlgrenze." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Der Inhaberdialog <strong>Anfragebearbeitung</strong> ändert Anweisungen und Annahmeregeln späterer Versuche. Ein leeres vorhandenes Passwortfeld behält das Passwort. <a href="/screenshots/request-edit-controls-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

### Upload-URL schließen

1. Wählen Sie im Kopf der aktiven Anfrage **Widerrufen** neben **Bearbeiten**.
2. Warten Sie, bis die Statusmarkierung **Widerrufen** zeigt. Erfasste Empfänger werden über das Ende informiert. E-Mails können nach der Statusänderung eintreffen.
3. Öffnen Sie die URL privat. Statt Upload-Aktionen muss **This request was closed** erscheinen. Die Metadatenantwort **This file request has been revoked** wird von der Seite in diese Überschrift umgesetzt.
4. Prüfen Sie Uploadtabelle und Zielordner. Behalten, verschieben, benennen oder löschen Sie Dateien gesondert nach Aufbewahrungsbedarf. Inhaber-**Löschen** verschiebt nach **Gelöscht** und gibt keinen Platz für **Max. Dateien** zurück.

<figure class="help-screenshot">
  <a href="/screenshots/request-revoked-owner-2026-10-12.webp">
    <img src="/screenshots/request-revoked-owner-2026-10-12.webp" alt="Inhaberansicht einer endgültig widerrufenen Dateianfrage mit weiterhin gelisteten empfangenen Kundendateien." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Eine geschlossene Anfrage behält das Empfangsregister. Bearbeiten und Widerrufen entfallen. Dasselbe öffentliche Token lässt sich nicht reaktivieren. <a href="/screenshots/request-revoked-owner-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Nach Bearbeitung lädt die Anfrage gespeicherte Anweisungen und Regeln. Neue Uploads nutzen das aktuelle Ziel. Eine bereits initialisierte Multipart-Sitzung kann im ursprünglich festgehaltenen Ordner abschließen. Eine geschlossene Anfrage zeigt **Widerrufen**, lehnt neue Uploadversuche ab und erhält frühere Workspace-Dateien für den Inhaber.

## Wirkung der Änderungen

| Änderung | Spätere Nutzung | Bestehende Daten |
| --- | --- | --- |
| Titel oder Nachricht | Neue Aufrufe zeigen neue Anweisungen | Benennt keine empfangenen Dateien oder Ordner um |
| Passwort | Neues Entsperren braucht Ersatzpasswort oder nach Entfernen keines | Bestehende Passwortfreigabe kann bis zu 30 Minuten gelten |
| Gültigkeit | Öffentliche Annahme folgt neuer Frist | Ändert keine gespeicherten Dateien |
| Ziel | Neu gestartete Uploads landen im neuen Ordner | Fertige Dateien und initialisierte Multipart-Sitzungen behalten das gespeicherte Ziel |
| Erweiterungen oder Größe | Spätere Prüfungen nutzen neue Werte | Fertige Dateien werden nicht erneut geprüft |
| Max. Dateien | Kapazität nach Serverzähler samt fertigen Uploads und reservierten Plätzen | Senken löscht nichts. Inhaber-Papierkorb senkt den Zähler nicht |
| Widerrufen | Jeder künftige Uploadschritt wird sofort abgelehnt | Empfangene Dateien und Inhabereinträge bleiben |


Abgelaufene Anfragen bleiben bearbeitbar. Setzen Sie **Gültig bis** auf eine künftige Vorauswahl oder **Nie**. Die Web-App zeigt **Widerrufen** nur bei aktiver Anfrage. Nach Wiederöffnung ist diese Aktion wieder verfügbar.

## Zielsperren und Sichtbarkeit

Das Ziel muss aktiv, für die bearbeitende Person sichtbar und im erlaubten Unterbaum liegen. Ausgeblendete oder fehlende Ordner melden **Folder not found in workspace**. **Full lock** am Ziel oder Vorfahren liefert `folder_locked` und blockiert die Änderung.

Persönliches Entsperren im Browser erlaubt keinen öffentlichen Uploadkanal. Ordnerfreigaben gelten eine Stunde für das angemeldete Konto. Beim Erstellen, Verschieben und Nutzen einer Anfrage werden sie bewusst ignoriert. Ein befugter Inhaber muss die konfigurierte Sperre ändern oder entfernen oder ein anderes Ziel wählen.

## Fehlerbehebung

**Bearbeiten oder Widerrufen fehlt.** Die Anfrage muss Ihnen gehören oder Ihre Rolle alle Freigaben verwalten. Widerrufene sind nicht bearbeitbar. Abgelaufene behalten **Bearbeiten**; **Widerrufen** erscheint im Web erst nach Verlängerung.

**Upload-Berechtigung fehlt beim Speichern von Zugriffsregeln.** Textänderung oder Widerruf kann erlaubt bleiben. Öffentliche Upload-Berechtigungen dürfen Sie damit nicht erweitern. Fragen Sie Inhaber oder Admin mit passenden Rollenberechtigungen.

**Die öffentliche Seite zeigt alte Anweisungen.** Laden Sie neu. Ein offener Tab kann alten Text zeigen. Jeder Uploadaufruf prüft trotzdem aktuelle Serverregeln.

**Nach Senken von Max. Dateien fehlt jeder Platz.** Der Zähler umfasst fertige Einreichungen und Reservierungen aktiver Uploads. Erhöhen oder leeren Sie die Grenze oder erstellen Sie eine neue Anfrage. Löschen aus **Dateien** verschiebt nur nach **Gelöscht** und gibt keinen Anfrageplatz frei. Nur **Entfernen** des ursprünglichen öffentlichen Besuchers senkt den Zähler. Dieser Rückzug entfernt die Datei endgültig ohne dosya-Papierkorb.

**Dateien liegen nun in zwei Zielen.** Nach Zielwechsel ist das normal. Ermitteln Sie Einreichungen im Uploadregister und ordnen Sie alte/neue Ordner gesondert. Die Bearbeitung hat nichts migriert.

**Beim Schließen lief ein Upload.** Teilerfolg belegt keine nutzbare Datei. Prüfen Sie Inhaberregister und Ziel. Ohne vollständigen Empfangsbeleg erstellen Sie bei gewünschtem neuen Versuch eine neue Anfrage.

## Häufige Fragen

### Kann ich eine widerrufene Anfrage wieder öffnen?

Nein. Widerruf ist für das Token endgültig. Erstellen Sie eine neue Anfrage und senden Sie deren URL.

### Gibt Schließen Workspace-Speicher frei?

Nein. Inhaber-**Löschen** verschiebt nach **Gelöscht**. Die Dateien belegen bis zur Aufbewahrungsbereinigung oder späterem Entfernen weiter die Workspace-Zuweisung. Öffentliches **Entfernen** zieht dagegen die Einreichung endgültig zurück und senkt den Anfragezähler sofort.

### Verschlüsselt ein neues Passwort frühere Uploads?

Nein. Es regelt den Zugang zur öffentlichen Anfrageseite, verschlüsselt aber keine Workspace-Dateien rückwirkend.

## Weitere Anleitungen

- [Dateianfrage für Kunden erstellen](/sharing/file-request)
- [Dateitypen, Größen und Anzahl festlegen](/sharing/request-limits)
- [Anfrageziel ändern](/sharing/request-change-destination)
- [Einladen und Einreichungen prüfen](/sharing/request-recipients)
- [Abgelehnten Anfrage-Upload prüfen](/sharing/troubleshoot-file-request)

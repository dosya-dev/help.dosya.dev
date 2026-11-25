---
{
  "articleId": "hc-file-comments",
  "locale": "de",
  "revision": 2,
  "title": "Dateien kommentieren und Antworten verwalten",
  "summary": "Öffnen Sie eine Dateidiskussion, geben Sie Rückmeldungen und antworten Sie. Erfahren Sie, wer Kommentare lesen, bearbeiten oder löschen darf.",
  "category": "files",
  "articleSlug": "comments-and-replies",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Aktuelle englische Dateidiskussionsseite, Web-/API-Quellcode und gezielte Kommentartests am 2026-10-12 geprüft. Sendetasten, Antwortsteuerung und Kommentarberechtigungen am 2026-11-10 erneut anhand von apps/web/src/pages/comments.tsx, apps/web/src/components/comments/comments-panel.tsx, apps/web/src/components/comments/mention-composer.tsx und apps/api/src/pages/api/comments/[id].ts geprüft. Screenshots nutzen einen isolierten lokalen Inhaber-Workspace mit kontrollierten Testdaten der aktuellen API und erfundenen Personen und Kommentaren. Bestätigt wurden chronologische Verläufe, Antworten, 5.000-Zeichen-Prüfung, Bearbeiten nur durch Autoren, Löschen durch Autoren, Admins und Inhaber über die API, Bearbeitungskennzeichnungen, Zielsichtbarkeit, Ordnersperren für Lesen und Schreiben und Klartextdarstellung. Benachrichtigungen in der Produktivumgebung und zeitliche Mehrbenutzereffekte nicht getestet.",
  "related": [
    "hc-lock-hide",
    "hc-version-history",
    "hc-organize-files",
    "hc-contact-support"
  ],
  "keywords": [
    "Dateikommentare",
    "auf Kommentar antworten",
    "Kommentar bearbeiten",
    "Kommentar löschen",
    "Dateirückmeldungen",
    "Kommentarverlauf",
    "wer Kommentare sehen kann"
  ],
  "sourceRevision": 2,
  "sourceHash": "ee110f95f26661984d264fd392665998cfb3c236117940d6edd339220ae3f012"
}
---
Öffnen Sie **Kommentare** einer Datei, um im Workspace darüber zu sprechen. Kommentare erscheinen chronologisch. Antworten zitieren den Kommentar, auf den sie sich beziehen. Ihre eigenen Nachrichten bieten Aktionen zum Bearbeiten und Löschen.

Dateikommentare sind für Workspace-Mitglieder sichtbar, die auf das betreffende Element zugreifen können. Sie sind von Fragen und Antworten zu öffentlichen Artikeln im Hilfecenter getrennt.

## Vor dem Start

- Wählen Sie den Workspace der Datei und prüfen Sie, ob Ihre Rolle Zugriff auf **Dateien** hat.
- Die Datei muss in Ihrer zulässigen Ordnerstruktur sichtbar sein. Regeln für verborgene Elemente und gesperrte Ordner schützen auch die Diskussion.
- Nutzen Sie Kommentare für Rückmeldungen zur Datei. Fügen Sie keine Passwörter, privaten Freigabe-URLs, API-Schlüssel oder andere Geheimnisse ein.
- Ein Kommentar darf bis zu 5.000 Zeichen enthalten. Nahe der Grenze zeigt das Eingabefeld einen Zähler.

## Dateidiskussion öffnen

1. Öffnen Sie **Dateien** und suchen Sie die gewünschte Datei.
2. Öffnen Sie ihr Menü und wählen Sie **Kommentare**. Sind bereits Nachrichten vorhanden, kann auch die Kennzeichnung mit der Kommentaranzahl die Diskussion öffnen.
3. Prüfen Sie den Dateinamen oben auf der Seite. Auf großen Bildschirmen zeigt der rechte Bereich auch Dateidetails sowie Vorschau- oder Download-Aktionen.
4. Lesen Sie den Verlauf, bevor Sie Rückmeldungen ergänzen. Nachrichten sind nach Datum und Autor gruppiert, die ältesten zuerst.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="dosya-Dateidiskussion zum erfundenen PDF Launch review mit vier Kommentaren, zitierten Antworten und dem Dateidetailbereich." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Die Diskussion bleibt mit der Datei verbunden. Zitierte Antwortblöcke zeigen den Bezug zwischen Antwort und übergeordnetem Kommentar. <a href="/screenshots/file-comment-thread-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Kommentar schreiben oder antworten

1. Schreiben Sie unter **Nachricht schreiben …** eine kurze, umsetzbare Anmerkung.
2. Wählen Sie die Sendeschaltfläche oder drücken Sie **Enter**. Mit **Shift+Enter** beginnen Sie eine neue Zeile. Solange eine Eingabemethode Text zusammensetzt oder die Erwähnungsliste geöffnet ist, bestätigt **Enter** diese Auswahl, statt zu senden.
3. Um gezielt zu antworten, zeigen Sie auf die Nachricht und wählen Sie **Antworten**. Im Kommentarbereich der Dateivorschau erscheint **Antworten** nur bei Hauptkommentaren.
4. Prüfen Sie die Leiste **Antwort an** über dem Eingabefeld. Auf der Kommentarseite zeigt sie Autor und Vorschautext des gewählten Kommentars. Der Vorschaubereich zeigt nur den Namen des Autors.
5. Schreiben und senden Sie Ihre Antwort. Schließen Sie die Antwortleiste oder wählen Sie im Vorschaubereich **Abbrechen**, um wieder einen normalen Hauptkommentar zu schreiben.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-reply-2026-10-12.webp"><img src="/screenshots/file-comment-reply-2026-10-12.webp" alt="dosya-Kommentarverlauf mit der Leiste Replying to Maya Chen über dem Nachrichtenfeld." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfen Sie vor dem Senden, ob die Antwortleiste die gewünschte Person nennt. Die fertige Antwort enthält ein kurzes Zitat ihres übergeordneten Kommentars. <a href="/screenshots/file-comment-reply-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Kommentar bearbeiten oder löschen

1. Zeigen Sie auf eine Ihrer eigenen Nachrichtenblasen.
2. Wählen Sie **Bearbeiten**, ändern Sie den Text und wählen Sie **Speichern**. Die Nachricht erhält die Kennzeichnung **(bearbeitet)**.
3. Wählen Sie **Löschen**, um Ihren eigenen Kommentar zu entfernen.
4. Die Kommentarseite und der Vorschaubereich zeigen **Bearbeiten** und **Löschen** nur bei Ihren eigenen Kommentaren. Workspace-Inhaber und Admins können fremde Kommentare zusätzlich über eine direkte API-Anfrage `DELETE /api/comments/{id}` löschen, doch keine der beiden Ansichten bietet dafür ein Bedienelement. Andere Mitglieder können fremde Kommentare weder bearbeiten noch löschen.
5. Prüfen Sie Antworten vor dem Löschen eines Hauptkommentars. Mit dem Kommentar werden auch die zugehörigen Antworten entfernt.

<figure class="help-screenshot">
  <a href="/screenshots/file-comment-author-controls-2026-10-12.webp"><img src="/screenshots/file-comment-author-controls-2026-10-12.webp" alt="dosya-Dateidiskussion mit Reply, Edit und Delete neben dem erfundenen Kommentar der angemeldeten Person." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Auf der Kommentarseite lässt sich auf jeden sichtbaren Kommentar antworten. Bearbeiten und Löschen erscheinen nur bei Ihren eigenen Nachrichten. <a href="/screenshots/file-comment-author-controls-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Sichtbarkeit und Berechtigungsgrenzen

Das Lesen und Schreiben von Kommentaren richtet sich nach dem Workspace-Zugriff auf Datei oder Ordner. Das Mitglied muss weiterhin dem Workspace angehören, Zugriff auf Dateien haben, innerhalb seiner Ordnerbeschränkung bleiben und die Prüfungen auf ausgeblendete Elemente sowie übergeordnete Ordnersperren bestehen.

Für das Ändern eines bereits geschriebenen Kommentars gilt eine eigene Regel: Sie müssen ihn selbst verfasst haben und weiterhin Mitglied des Workspaces sein. Wer später beschränkt oder ausgesperrt wurde, kann eigene Texte weiterhin korrigieren oder löschen. Eine neue Erwähnung durchläuft jedoch erneut alle Zugriffsprüfungen. Löscht ein Inhaber oder Admin einen fremden Kommentar, genügt diese Workspace-Rolle.

Die eigene Passwortsperre einer Datei macht Kommentare nicht öffentlich. Sie bleiben eine Workspace-Funktion mit Anmeldung. Empfänger öffentlicher Freigaben erhalten diese Workspace-Diskussion nicht über den Freigabelink.

Kommentartext erscheint als Klartext mit Zeilenumbrüchen. Eine eingegebene URL ist kein besonderer Freigabeweg und ändert den Zugriff auf ihr Ziel nicht.

## Erwartetes Ergebnis

Die neue Nachricht erscheint in der Diskussion der ausgewählten Datei. Antworten verweisen auf ihren übergeordneten Kommentar, bearbeitete Nachrichten tragen den Zusatz **(bearbeitet)**. **Bearbeiten** und **Löschen** erscheinen nur bei Ihren eigenen Nachrichten. Andere berechtigte Mitglieder sehen denselben Verlauf nach dem Neuladen.

## Fehlerbehebung

**Kommentare fehlt.** Prüfen Sie, ob Sie die aktuelle Dateiansicht geöffnet haben und Ihre Rolle darauf zugreifen darf. Öffnen Sie das Dateimenü oder wählen Sie die Kommentaranzahl.

**Die Diskussion meldet, dass die Datei nicht gefunden wurde.** Die Datei könnte außerhalb Ihrer zulässigen Ordnerstruktur liegen, vor Ihnen verborgen oder entfernt worden sein. Fragen Sie den Dateiinhaber nach dem aktuellen Speicherort und der Sichtbarkeit.

**Die Diskussion meldet einen gesperrten Ordner.** Entsperren Sie den übergeordneten Ordner und öffnen Sie die Diskussion erneut. Auch Kommentare können Dateidetails enthalten. Daher gilt die Prüfung der übergeordneten Ordnersperre auch hier.

**Bearbeiten oder Löschen fehlt.** Beide Aktionen erscheinen nur bei Ihren eigenen Kommentaren. Zum Löschen fremder Nachrichten brauchen Sie die Inhaber- oder Adminrolle und eine direkte API-Anfrage.

**Ein langer Kommentar lässt sich nicht senden.** Kürzen Sie ihn auf höchstens 5.000 Zeichen. Halten Sie ausführliche Arbeit in der Datei selbst fest und erläutern Sie im Kommentar die gewünschte Aktion.

**Eine Nachricht ist nicht erschienen.** Prüfen Sie die Verbindung und laden Sie den Verlauf neu. Senden Sie denselben Text nicht wiederholt, solange unklar ist, ob die erste Anfrage erfolgreich war.

## Häufige Fragen

### Kann ich meinen eigenen Kommentar bearbeiten oder löschen?

Ja. Zeigen Sie auf Ihre Nachricht, um **Bearbeiten** und **Löschen** zu sehen. Änderungen werden markiert. Mit einem Hauptkommentar werden auch seine Antworten gelöscht.

### Wer kann einen Dateikommentar sehen?

Workspace-Mitglieder mit Zugriff auf das betreffende Element können den Verlauf lesen. Verbergung, Ordnerbeschränkung und gesperrte übergeordnete Ordner können den Zugriff entziehen.

### Gehören Fragen im Hilfecenter zu diesem Verlauf?

Nein. Dateikommentare dienen der Zusammenarbeit im Workspace. Fragen im Hilfecenter sind ein separater, moderierter Supportbereich.

## Weitere Anleitungen

- [Dateien sperren oder verbergen und Zugriff verstehen](/files/lock-and-hide)
- [Versionsverlauf nutzen und ältere Versionen wiederherstellen](/files/version-history)
- [Dateien mit Ordnern, Favoriten und Gruppen organisieren](/files/organize-files)
- [Support mit hilfreichen Angaben kontaktieren](/troubleshooting/contact-support)
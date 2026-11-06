---
{
  "articleId": "hc-request-password",
  "locale": "de",
  "revision": 1,
  "title": "Dateianfrage mit Passwort schützen",
  "summary": "Setzen, ändern oder entfernen Sie ein Anfragepasswort. Verstehen Sie Entsperrversuche, Browserfreigaben, Empfängerzuordnung und sofortigen Zugriffsstopp.",
  "category": "sharing",
  "articleSlug": "request-password",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/file-requests.tsx, apps/web/src/components/file-request-edit-dialog.tsx, src/pages/upload-request/[token].astro, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/[id].ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/lib/upload-request/access.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/rate-limit.ts sowie Erstellungs-, Berechtigungs-, Entsperr- und Repository-Tests geprüft. Bestätigt: Trimmen/acht Zeichen, verschiedene E-Mail-/Link-Abschlüsse, Erstellen/Ändern/Entfernen, Upload-Berechtigung für Zugriffsregeln, fünf Versuche je Token/IP in 15 Minuten, signierte 30-Minuten-Freigabe, unabhängiges Empfängertoken und Widerruf. Vorhandene Einstellungs-/Entsperraufnahmen bleiben zutreffend.",
  "related": [
    "hc-file-request",
    "hc-request-manage",
    "hc-request-recipients",
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "Dateianfragepasswort",
    "passwortgeschützte Dateianfrage",
    "Anfragepasswort ändern",
    "Anfragepasswort entfernen",
    "Anfrage entsperrt nicht",
    "sicherer Kunden-Upload",
    "30 Minuten Upload-Zugriff"
  ],
  "sourceRevision": 3,
  "sourceHash": "21c5a08c1bc3ba0a164321b445b0a08590f7434bbce9f6499770ad42269d4b61"
}
---
Ein Anfragepasswort verbirgt Nachricht, Regeln und Upload-Aktionen bis zum Entsperren dieser Anfrage. Es ist gemeinsam bekanntes Wissen, getrennt von dosya-Kontopasswörtern. Es identifiziert keine Person.

Nutzen Sie E-Mail-Einladungen für Zustellung und Einreichungszuordnung. Nutzen Sie ein Passwort, wenn die URL allein weder Anweisungen noch Upload ermöglichen soll.

## Neue Anfrage schützen

1. Öffnen Sie **Dateianfragen** → **Neue Anfrage**.
2. Wählen Sie **Per E-Mail** für erfasste Einladungen oder **Per Link** zur eigenen URL-Zustellung.
3. Setzen Sie Titel, Nachricht, Gültigkeit und **Upload-Ziel**.
4. Geben Sie unter **Passwort (optional)** das Geheimnis ein. Rand-Leerzeichen werden entfernt. Es braucht danach mindestens acht Zeichen.
5. Setzen Sie nötige **Weitere Einstellungen**.
6. **Zustellweg abschließen.** Bei **Per E-Mail** wählen Sie **Anfrage senden**. Der Dialog schließt mit **Anfrage gesendet**. Für die Test-URL wählen Sie an der neuen Zeile unter **Dateianfragen** **Link kopieren**. Bei **Per Link** wählen Sie **Link erstellen**, kopieren den eingeblendeten **Anfragelink** und wählen **Fertig**.
7. **Privat testen.** Öffnen Sie die URL in einem neuen privaten Fenster.
8. **Sperransicht prüfen.** Sie muss den Anfragenden nennen, falls verfügbar, und das Ziel zeigen. Nachricht und Regeln bleiben verborgen.
9. Geben Sie unter **Password** das Passwort ein, lösen Sie gegebenenfalls die Menschenprüfung und wählen Sie **Unlock**.

Der Ersteller muss Mitglied mit Upload-Berechtigung sein. Die Anfrage überträgt diese Fähigkeit an Gäste. Ordnerbeschränkung gilt auch hier. Vollständig gesperrtes Ziel oder Vorfahren blockieren öffentliche Anfragen trotz persönlichem Entsperren.

<figure class="help-screenshot">
  <a href="/screenshots/request-password-settings-2026-10-12.webp"><img src="/screenshots/request-password-settings-2026-10-12.webp" alt="Anfragedialog für Brand asset collection mit verdecktem Passwort, sieben Tagen Gültigkeit und aktiven Personenordnern." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Geben Sie das reine Anfragepasswort vor <strong>Anfrage senden</strong> oder <strong>Link erstellen</strong> ein. <a href="/screenshots/request-password-settings-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/request-password-unlock-2026-10-12.webp"><img src="/screenshots/request-password-unlock-2026-10-12.webp" alt="Gesperrte öffentliche Anfrageseite mit Password, Unlock und dem Namen des Ziel-Workspace darunter." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Vor Entsperren ist der Zielkontext sichtbar. Nachricht, Dateiregeln und Auswahl bleiben hinter der Passwortprüfung. <a href="/screenshots/request-password-unlock-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Passwort einer aktiven Anfrage ändern

1. Wählen Sie in **Dateianfragen** an der richtigen Zeile **Bearbeiten**.
2. Das Kontrollkästchen **Passwort entfernen** muss abgewählt bleiben.
3. **Ersatz setzen.** Geben Sie nach Rand-Leerzeichen mindestens acht Zeichen ein.
4. Wählen Sie **Speichern**. Warten Sie auf **Anfrage aktualisiert — Ihre Änderungen wurden gespeichert.**
5. **URL testen.** Versuchen Sie privat erst das alte, dann das neue Passwort.
6. **Neues Passwort zustellen.** Nutzen Sie einen vertrauenswürdigen Weg, keine gemeinsame öffentliche Nachricht mit der URL.

Für Zugriffsregeln brauchen Sie zusätzlich zur Anfrageverwaltung die Upload-Berechtigung. **view_all_shares** gilt für fremde, **view_own_shares** nur für eigene Anfragen. Wird die Upload-Berechtigung entzogen, bleiben Textänderung und Widerruf bei vorhandener Verwaltung möglich. Passwort, Gültigkeit, Ziel und Upload-Grenzen lassen sich dann nicht ändern.

Das Passwort wird gehasht und nicht eingeblendet. Setzen Sie bei Verlust ein neues.

## Passwort entfernen

Öffnen Sie **Bearbeiten**, wählen Sie **Passwort entfernen** und speichern Sie. Ohne dieses Häkchen behält ein leeres Passwortfeld das bisherige Passwort.

Ohne Schutz nutzt jeder mit der noch aktiven URL die Anfrage, begrenzt durch Gültigkeit, Dateien, Zielzustand und Workspace-Speicher. Testen Sie privat vor erneuter Verteilung.

## Entsperrgrenzen und Browserfreigabe

Der öffentliche Endpunkt zum Entsperren erlaubt fünf Versuche je Anfragetoken und Client-IP in 15 Minuten. Bei Erreichen erscheint **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.**

Ein richtiges Passwort erstellt eine signierte Browserfreigabe für 30 Minuten. Sie gilt nur für dieses Anfragetoken, nicht für andere Anfragen oder Freigabelinks.

Endet die Freigabe mit übrigen Dateien, erscheint **Your access timed out**. Geben Sie das aktuelle Passwort ein und wählen Sie **Unlock and continue**. Erfasste Dateien bleiben im Empfangsbeleg. Die restliche lokale Warteschlange läuft weiter.

Eine Passwortänderung oder -entfernung entwertet bestehende Freigaben nicht. Zuvor entsperrte Browser können bis zum Ende ihrer 30 Minuten weiterarbeiten. Widerrufen Sie die Anfrage, um den Zugriff sofort zu stoppen.

## Passwort und persönliche Einladung sind getrennt

Bei **Per E-Mail** enthält die persönliche URL einen Parameter. Er ordnet fertige Uploads der eingeladenen Adresse zu. Die Dateianfrage sendet keinen Einmalcode per E-Mail und belegt keine Postfachkontrolle. Ein vorhandenes Passwort gilt trotzdem.

Wer Empfänger-URL und Passwort erhält, kann unter dieser Adresse hochladen. Wer Basis-URL und Passwort hat, lädt ohne Empfängerzuordnung hoch. Deshalb:

- Senden Sie jedem seine eigene Einladung.
- Verstehen Sie **Hochgeladen** als Tokenzuordnung, nicht als geprüfte Identität.
- Leiten Sie persönliche URLs nicht weiter.
- Prüfen Sie echte Dateinamen und Anzahl in der Dateitabelle im Empfangsbeleg.

Eingeschränkte Dateifreigabelinks prüfen dagegen einen sechsstelligen E-Mail-Code. Dateianfragen nutzen dieses Verfahren bewusst nicht.

## Sofort schließen und endgültige Folgen

Wählen Sie **Widerrufen** bei offengelegter URL oder Passwort, wenn Sie nicht bis zum Ende der Browserfreigabe warten können. Der Widerruf ist für dieses Token endgültig. Die öffentliche Seite zeigt **This request was closed**. Weitere Dateien brauchen eine neue Anfrage.

Widerruf löscht keine fertige Einreichung. Sie bleibt im Ziel und Register. Inhaber können nach **Gelöscht** löschen. Öffentliches Entfernen durch den ursprünglichen Uploader zieht dagegen endgültig zurück, gibt Speicher und Anfrageplatz frei und bietet keinen Papierkorb.

## Fehlerbehebung

**Das Passwort muss mindestens 8 Zeichen haben.** Zählen Sie nach Trimmen. Ergänzen Sie Zeichen statt Rand-Leerzeichen.

**Incorrect password.** Prüfen Sie aktuelles Geheimnis und Groß-/Kleinschreibung mit dem Anfragenden. Die URL muss zur richtigen Anfrage gehören.

**Ein offener Browser lädt nach Passwortänderung weiter hoch.** Seine frühere 30-Minuten-Freigabe gilt noch. Widerrufen Sie für sofortigen Stopp.

**Anfragender oder Workspace ist unerwartet.** Geben Sie kein Passwort ein. Prüfen Sie die URL über einen bekannten Weg mit dem Absender.

**Entsperrt, aber Datei abgelehnt.** Passwortzugriff umgeht keine Erweiterungs-, Größen-, Anzahl-, Ziel- oder Speicherregel. Folgen Sie der Meldung unter dem Dateinamen.

## Erwartetes Ergebnis

Ohne gültige Freigabe erscheint die Sperransicht. Richtiges Eingeben zeigt Nachricht, Upload-Regeln und Auswahl bis zu 30 Minuten in diesem Browser. Falsches Eingeben zeigt diese Details nicht.

## Weitere Anleitungen

- [Dateianfrage für Kunden erstellen](/sharing/file-request)
- [Dateianfrage bearbeiten oder schließen](/sharing/manage-file-request)
- [Einladen und Einreichungen prüfen](/sharing/request-recipients)
- [Über Dateianfrage hochladen](/sharing/request-upload)
- [Abgelehnten oder unvollständigen Upload beheben](/sharing/troubleshoot-file-request)

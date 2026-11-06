---
{
  "articleId": "hc-password-link",
  "locale": "de",
  "revision": 1,
  "title": "Freigabelink mit einem Passwort schützen",
  "summary": "Erstellen und testen Sie Links für Dateien, Ordner oder Bündel mit Passwort und Empfängerprüfung. Beachten Sie Grenzen beim Entsperren und beheben Sie Fehler durch Workspace-Richtlinien.",
  "category": "sharing",
  "articleSlug": "password-link",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/share-modal.tsx, src/components/share/ShareShell.astro, apps/api/src/lib/share/create.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/auth.ts, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/pages/api/share/[token]/request-code.ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/pages/api/files/[id]/share.ts, apps/api/src/pages/api/folders/[id]/share.ts sowie gezielten Tests für Erstellung, Entsperren, Empfängercodes und Zugriff am Quellcode geprüft. Bestätigt: Berechtigung zur Linkerstellung, mindestens acht Zeichen nach Entfernen äußerer Leerzeichen, Passwortpflicht und vollständige Sperre, fünf Passwortversuche je Token und IP in 15 Minuten, separate Empfängerprüfung mit 15 Minuten gültigen Codes und fünf Fehlversuchen, getrennte 30-minütige Zugriffsfreigaben für Empfänger und Passwort sowie formatabhängige Bildauslieferung bei Nur ansehen. Vorhandene Aufnahmen aus Web-App und Empfängeransicht sind weiterhin korrekt.",
  "related": [
    "hc-create-link",
    "hc-share-change-password",
    "hc-named-recipients",
    "hc-revoke-link",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "Dateien mit Passwort freigeben",
    "sicherer Freigabelink Passwort",
    "privater Freigabelink",
    "Freigabepasswort falsch",
    "Bestätigungscode Empfänger",
    "30 Minuten Freigabezugriff",
    "Sicherheit bei Dateifreigaben"
  ],
  "sourceRevision": 3,
  "sourceHash": "b86e54b5870eeb382c1051e6ce9316148d4fa749e1530d67fa07eff726e27738"
}
---
Legen Sie das Passwort fest, bevor Sie einen Freigabelink erstellen oder senden. Jeder Link hat eigene Einstellungen. Ein Passwort für einen neuen Link ändert ältere Links zur selben Datei oder zum selben Ordner nicht.

Das Passwort steuert den Zugriff über dieses öffentliche Token. Es verschlüsselt die gespeicherte Datei nicht, identifiziert keinen Empfänger, ändert keine Workspace-Mitgliedschaft und ruft keine bereits heruntergeladene Kopie zurück.

## Schritte: öffentlichen Link mit Passwort erstellen

1. Öffnen Sie **Dateien** und suchen Sie die Datei, den Ordner oder das ausgewählte Bündel.
2. Öffnen Sie **Teilen** und wählen Sie **Per Link**.
3. Prüfen Sie **Gültig für**. Gültigkeit und Passwort sind unabhängig voneinander.
4. Öffnen Sie **Weitere Einstellungen**.
5. Tragen Sie das Passwort unter **Link-Passwort (optional)** ein. Der Platzhalter lautet **Mind. 8 Zeichen**.
6. Wählen Sie weitere nötige Einstellungen, etwa **Nur ansehen.**, **Remove photo metadata.** oder **Download-Obergrenze (optional)**.
7. Wählen Sie **Link erstellen**.
8. Kopieren Sie unter **Freigabelink erstellt** die URL und wählen Sie **Fertig**.

dosya entfernt äußere Leerzeichen aus dem Passwort. Bleiben ein bis sieben Zeichen übrig, erscheint **Password must be at least 8 characters**.

Die Rolle des Mitglieds benötigt die Berechtigung **create_share_links**. Die Workspace-Richtlinie kann die Erstellung mit **Share links are disabled for this workspace** ablehnen. Ist ein Passwort vorgeschrieben und das Feld leer, erscheint **Für alle Freigabelinks in diesem Workspace ist ein Passwort erforderlich.**. Auch ein **full_lock**-Link benötigt ein Passwort.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full sharing-dialog password screenshot"><img src="/screenshots/share-password-2026-10-10.webp" width="454" height="748" loading="lazy" decoding="async" alt="Freigabedialog mit geöffneten Advanced options, verdeckter Eingabe im Feld Password und Generate link zum Erstellen des gesicherten Links." /></a>
  <figcaption>Füllen Sie <strong>Password (optional)</strong> aus, bevor Sie <strong>Generate link</strong> wählen. Das Passwort gilt nur für die neu erstellte URL. <a href="/screenshots/share-password-2026-10-10.webp" target="_blank" rel="noopener noreferrer">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Den ersten Zugriff eines Empfängers testen

1. Öffnen Sie ein neues privates Browserfenster, in dem diese URL noch nie geöffnet wurde.
2. Fügen Sie den vollständigen Link ein. Bei einer Datei steht auf der gesperrten Seite **This file is password protected**.
3. Geben Sie das Passwort unter **Password** ein.
4. Bestätigen Sie gegebenenfalls, dass Sie ein Mensch sind, und wählen Sie **Unlock**.
5. Prüfen Sie, ob die erwartete Datei, der Ordner oder das Bündel erscheint.
6. Prüfen Sie Vorschau und Download gemäß den Linkeinstellungen. Ein Testdownload kann eine der begrenzt verfügbaren Nutzungen des Freigabelinks verbrauchen.

Das richtige Passwort erteilt diesem Browser eine signierte, 30 Minuten gültige Zugriffsfreigabe für das Link-Token. Solange sie gilt, bleibt der Zugriff nach dem Neuladen ohne erneute Abfrage möglich. Nutzen Sie ein neues privates Fenster, um den ersten Zugriff nachzustellen.

<figure class="help-screenshot">
  <a href="/screenshots/password-recipient-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full recipient password-prompt screenshot"><img src="/screenshots/password-recipient-2026-10-10.webp" width="660" height="600" loading="lazy" decoding="async" alt="Öffentliche Dateiseite mit This file is password protected, markiertem Eingabefeld Password und Aktion Unlock." /></a>
  <figcaption>Der Empfänger gibt das Link-Passwort ein und wählt <strong>Unlock</strong>. Dies ist von der Anmeldung bei einem dosya-Konto unabhängig. <a href="/screenshots/password-recipient-2026-10-10.webp" target="_blank" rel="noopener noreferrer">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/password-unlocked-2026-10-10.webp" target="_blank" rel="noopener noreferrer" aria-label="Open the full unlocked-file header screenshot"><img src="/screenshots/password-unlocked-2026-10-10.webp" width="400" height="80" loading="lazy" decoding="async" alt="Kopfbereich der entsperrten öffentlichen Dateiseite mit project-notes.txt nach erfolgreicher Passworteingabe." /></a>
  <figcaption>Prüfen Sie nach dem Entsperren den Namen, damit Sie das kopierte Passwort am richtigen Freigabelink testen. <a href="/screenshots/password-unlocked-2026-10-10.webp" target="_blank" rel="noopener noreferrer">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Grenzen für Passwortversuche

Der Passwort-Endpunkt erlaubt je Freigabetoken und Client-IP fünf Versuche in 15 Minuten. Eine zusätzliche Sperre bei aufeinanderfolgenden Fehlversuchen schützt den Freigabelink vor verteilten Versuchen über mehrere IP-Adressen. Mögliche Meldungen sind **Incorrect password** und **Too many attempts, try again later.**

Raten Sie bei einem falschen Passwort nicht weiter. Klären Sie URL und Passwort über einen bekannten privaten Kanal mit dem Absender. Weitere Versuche können auch den berechtigten Empfänger aussperren, bis die Sperre endet oder der Inhaber das Passwort über die API ersetzt.

Beim Passwort zählt die Groß- und Kleinschreibung. Äußere Leerzeichen werden vor der Prüfung entfernt.

## Passwort und Zugriff für benannte Empfänger kombinieren

Unter **Freigabe → Per E-Mail** kann der Absender **Only these people can open it.** wählen. Der Link ist dann eingeschränkt. URL und Passwort allein reichen nicht:

1. Der Empfänger gibt die Adresse ein, an die die Freigabe gesendet wurde.
2. **Send code** zeigt immer dieselbe Meldung, unabhängig davon, ob die Adresse eingeladen ist. So bleibt die Empfängerliste verborgen.
3. Eine eingeladene Adresse erhält einen sechsstelligen Code, der 15 Minuten gilt.
4. Beim Code sind fünf Fehlversuche erlaubt. Ist er nicht mehr gültig oder gab es fünf Fehlversuche, muss ein neuer angefordert werden.
5. Die erfolgreiche Prüfung erteilt eine separate Empfängerfreigabe für 30 Minuten.
6. Hat der Freigabelink auch ein Passwort, fragt die Seite danach und erteilt eine eigene Passwortfreigabe für 30 Minuten.

Die beiden Freigaben nutzen getrennte Cookies und signierte Subjekte. Die E-Mail-Prüfung ersetzt kein Passwort. Eine Passwortfreigabe umgeht die Prüfung benannter Empfänger nicht.

Öffentliche Dateianfragen verwenden ein anderes Einladungsmodell. Ihre Empfänger-URL wird einer Adresse zugeordnet, ohne diese per E-Mail-Code zu bestätigen.

## Zugangsdaten sicher senden und aufbewahren

Senden Sie die getestete URL und das genaue Passwort möglichst über getrennte, vertraute Kanäle. Wer beides erhält, kann beides weitergeben, sofern der Link nicht auch auf benannte Empfänger beschränkt ist.

Öffnen Sie nach dem Versand **Freigabe → Von mir**. Prüfen Sie Ziel, Passwortanzeige, Gültigkeit, Zugriffsart und Downloads. Prüfen Sie auch ältere Links zum selben Eintrag. Widerrufen Sie alle, die nicht mehr gelten sollen. Das beendet das Token sofort und lässt sich nicht rückgängig machen.

Ein Passwort entfernt keine beim Empfänger gespeicherten Downloads. **Nur ansehen.** entfernt normale Download-Aktionen und zeigt geeignete Inhalte direkt an. JPEG, PNG und HEIC werden als WebP neu kodiert, mit maximal 1.600 px an der längsten Kante. WebP, AVIF, GIF, SVG, BMP und ICO können direkt als unveränderte Originaldaten ausgeliefert werden. Nur ansehen garantiert daher nicht, dass die Quelldaten bei jeder Bildvorschau zurückgehalten werden. Sichtbare Inhalte lassen sich weiterhin aufnehmen.

## Passwort später ändern oder entfernen

Die Web-App ändert das Passwort bestehender Links derzeit nicht. Widerrufen Sie dort die alte URL und erstellen Sie einen Link mit dem neuen Passwort. Der alte Zugriff endet durch den Widerruf sofort; der neue Link nutzt ein anderes Token.

Die API kann einen bestehenden Link ändern. Neue Entsperrversuche erfordern das neue Passwort. Eine bereits erteilte Passwortfreigabe kann bis zum Ende ihrer 30 Minuten gültig bleiben. Die API darf das Passwort nicht entfernen, wenn die Workspace-Richtlinie es verlangt oder der Link vollständig gesperrt ist.

Beide Möglichkeiten beschreibt [Passwort eines Freigabelinks ändern](/sharing/share-change-password).

## Fehlerbehebung

**Die Passwortabfrage fehlt.** Nutzen Sie ein neues privates Fenster. Prüfen Sie, ob Sie die geschützte URL kopiert haben und keinen älteren Link ohne Passwort.

**Trotz richtigem Passwort erscheint ein Fehler zum privaten Link.** Bestätigen Sie zuerst die E-Mail-Adresse des benannten Empfängers. Der Server prüft die Empfängerberechtigung vor dem Passwort.

**Der Link bleibt nach der Passwortänderung per API offen.** Der Browser kann noch eine 30 Minuten gültige Freigabe haben. Widerrufen Sie den Link, um den Zugriff sofort zu beenden.

**Der geschützte Link ist abgelaufen oder widerrufen.** Ein Passwort öffnet ihn nicht wieder. Der Absender muss einen änderbaren aktiven Link verlängern oder nach dem Widerruf einen neuen erstellen.

**Die Seite meldet, dass der Eintrag nicht verfügbar ist.** Das Ziel wurde eventuell gelöscht, vollständig gesperrt oder vor dem Ersteller verborgen. Der Inhaber muss diesen Zustand beheben oder einen neuen Link erstellen.

## Erwartetes Ergebnis

Beim ersten öffentlichen Zugriff muss der Empfänger das Link-Passwort eingeben, bevor dosya Inhalte zeigt. Sind beide Prüfungen aktiv, muss ein eingeschränkter Empfänger zuerst den Zugriff auf ein eingeladenes Postfach bestätigen und dann das Passwort eingeben.

## Verwandte Anleitungen

- [Sicheren Freigabelink erstellen](/sharing/create-link)
- [Passwort eines Freigabelinks ändern](/sharing/share-change-password)
- [Link auf benannte Empfänger beschränken](/sharing/named-recipients)
- [Freigabelink widerrufen](/sharing/revoke-link)
- [Link in einem privaten Browserfenster testen](/sharing/share-preflight-private-window)

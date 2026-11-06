---
{
  "articleId": "hc-request-recipients",
  "locale": "de",
  "revision": 1,
  "title": "Dateianfrage-Empfänger einladen und Uploads prüfen",
  "summary": "Senden Sie persönliche Upload-Einladungen. Verstehen Sie Ausstehend und Hochgeladen, erneutes Senden, Weiterleitung, Entfernen und Zustellgrenzen.",
  "category": "sharing",
  "articleSlug": "request-recipients",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/file-requests.tsx, apps/web/src/pages/file-request-detail.tsx, src/pages/upload-request/[token].astro, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/[id]/recipients.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/uploads.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/lib/repo/repo-d1/requests.ts und gezielten Repository-/Endpunkttests geprüft. Bestätigt: erste 100 Adressen, spätere Einzelzugaben ohne eigene Gesamtgrenze, Kleinschreibung bei Duplikaten, begrenzte Zustellaussage, Tokenzuordnung ohne Postfachprüfung, erster Abschluss, Weiterleitung und Entfernen. Vorhandene Empfängeraufnahmen bleiben zutreffend.",
  "related": [
    "hc-file-request",
    "hc-request-password",
    "hc-request-uploader-confirm-invite",
    "hc-request-upload",
    "hc-request-manage"
  ],
  "keywords": [
    "Dateianfrage-Empfänger",
    "Kunden zum Hochladen einladen",
    "Dateieinreichungen prüfen",
    "offene Dateianfrage",
    "Upload-Einladung erneut senden",
    "Empfänger-Uploadstatus",
    "Dateisammlung per E-Mail"
  ],
  "sourceRevision": 3,
  "sourceHash": "4c04358f55750354845212e44f6da83ae802c92285f35cf46caef8811b2eb474"
}
---
Wählen Sie **Per E-Mail** für persönliche URLs je hochladender Person. dosya ordnet die erste abgeschlossene Einreichung der Adresse zu. Das liefert Zustell- und Zuordnungssignale. Die Anfrage bleibt öffentlich und der Postfachbesitz wird nicht geprüft.

Setzen Sie ein Anfragepasswort, wenn die URL allein keinen Uploadzugriff erlauben soll.

## Erste Empfängerliste senden

1. Öffnen Sie **Dateianfragen** → **Neue Anfrage**.
2. Lassen Sie **Per E-Mail** ausgewählt.
3. **Empfänger hinzufügen.** Geben Sie eine Adresse ein, dann Enter, Komma oder Leerzeichen. Rand-Leerzeichen entfallen, Buchstaben werden kleingeschrieben. Bereits eingegebene Duplikate werden ignoriert.
4. Setzen Sie erkennbaren Titel und Nachricht.
5. Wählen Sie Gültigkeit, **Upload-Ziel** und **Eigener Ordner pro hochladender Person**.
6. Setzen Sie nötigenfalls Passwort oder **Weitere Einstellungen**.
7. Wählen Sie **Anfrage senden**.
8. Prüfen Sie unter **Empfänger** an der neuen Zeile die erfassten Adressen.

Beim Erstellen zählen gültige Adressen der Reihe nach, höchstens die ersten 100. Die API legt Empfängereinträge nur an, wenn der E-Mail-Transport eingerichtet ist. Die Produktionszustellung erfolgt asynchron. Eine erfasste Einladung oder Sendezeit belegt nicht, dass der E-Mail-Anbieter die Nachricht im Postfach abgelegt hat.

Jeder erhält dasselbe Basis-Anfragetoken mit eigenem Empfängerwert in der URL. Die E-Mail nennt Absender und Anfrage, gegebenenfalls Nachricht und Gültigkeit.

## Nach Erstellung jemanden hinzufügen

1. Öffnen Sie **Empfänger** an der Anfragezeile.
2. Geben Sie unter **E-Mail-Adresse hinzufügen …** eine Adresse ein.
3. Wählen Sie **Hinzufügen und senden**.
4. Die Adresse muss als **Ausstehend** erscheinen.

Spätere Ergänzungen werden einzeln verarbeitet: Pro Aktion ist eine Adresse möglich. Dafür gelten weder die anfängliche Begrenzung auf die ersten 100 Adressen noch eine eigene Gesamtgrenze. Nutzen Sie diese Funktion für gezielte Ergänzungen, nicht für Massenmailings.

Groß-/Kleinschreibung spielt beim Adressvergleich keine Rolle. Ist die Adresse bereits vorhanden, erscheint **This email is already a recipient**. Senden Sie die Zeile erneut, statt die Schreibweise zu ändern. Ungültige Eingaben meldet der Dialog mit **Geben Sie eine gültige E-Mail-Adresse ein.** oder die API mit **Valid email is required**.

Zum Hinzufügen brauchen Sie die Berechtigung zur Anfrageverwaltung und die Workspace-Upload-Berechtigung, da dadurch Uploadzugriff delegiert wird. **view_all_shares** erlaubt alle, **view_own_shares** nur eigene Anfragen. Ordnerbeschränkte Mitglieder verwalten nur Anfragen mit einem Ziel in ihrem Umfang.

<figure class="help-screenshot">
  <a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Empfängerdialog: eine Adresse mit Upload, zwei offene, Hinzufügen und senden, Alle erneut senden und einzelne Wiederholungen." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Fügen Sie eine Adresse hinzu oder senden Sie eine offene Zeile erneut. Empfängerstatus und letzte erfasste Sendezeit sind getrennte Felder. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Einladung erneut senden

Wählen Sie **Erneut senden** je Adresse oder **Alle erneut senden** für alle Empfänger ohne Zeitpunkt unter **Hochgeladen**. Die Web-App sendet Erinnerungen nacheinander.

Nach Rückkehr des E-Mail-Helfers aktualisiert der Endpunkt die Sendezeit. Der Helfer kehrt auch dann zurück, wenn eine Adresse unterdrückt oder ein E-Mail-Anbieter- oder Netzwerkfehler behandelt wurde. Die erfasste Zeit belegt also weder die Annahme durch den E-Mail-Anbieter noch den Eingang im Postfach. Eine normale Ausnahme liefert **Failed to send email** ohne Zeitänderung. Workspace-Migrationsfehler werden weitergegeben und führen zu HTTP 503; die Anfrage kann erneut versucht werden. **Alle erneut senden** meldet die Zahl der versuchten offenen Zeilen und fährt nach Einzelfehlern fort. Öffnen und prüfen Sie die Zeilen erneut. Die Sammelmeldung ist kein Zustellbeleg.

Erneutes Senden behält das Empfängertoken. Es erstellt keine neue Anfrage, setzt keine Frist zurück, ändert kein Passwort und ersetzt keine verbrauchten Plätze.

## Ausstehend und Hochgeladen verstehen

Eine gültige Empfänger-URL zeigt **Sending as** mit der erfassten Adresse und verbirgt das optionale E-Mail-Feld. Es wird kein sechsstelliger Code gesendet oder verlangt. Das Empfängertoken dient als Zugangsdaten für die Zuordnung.

**Ausstehend** heißt: Der Zeile ist keine fertige Datei zugeordnet. Der Status sagt nichts darüber aus, ob die Einladung gelesen, zugestellt oder ignoriert wurde.

**Hochgeladen** wird beim ersten erfassten kleinen Upload oder fertigen Multipart-Upload über das Token gesetzt. Der erste Zeitpunkt bleibt. Spätere Dateien erzeugen keinen weiteren Empfängerstatus.

Vergleichen Sie in den Details Empfängerübersicht und Dateitabelle. Eine Adresse kann mehrere Dateien senden. Empfänger mit Upload und empfangene Dateien sind daher verschiedene Zahlen.

<figure class="help-screenshot">
  <a href="/screenshots/request-recipient-status-2026-10-12.webp"><img src="/screenshots/request-recipient-status-2026-10-12.webp" alt="Anfragedetails mit offenem Empfängerbereich, einer hochgeladenen und zwei offenen Adressen sowie drei zugeordneten Dateien." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfen Sie per Empfängerstatus, wer mindestens eine Übertragung abgeschlossen hat. Die Dateitabelle zeigt, was wirklich einging. <a href="/screenshots/request-recipient-status-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Identität und Weiterleitung

Eine Empfängereinladung ist eine Zugangs-URL, keine Kontoanmeldung oder Postfachprüfung. Wer eine weitergeleitete URL erhält, kann:

- **Sending as** mit der eingeladenen Adresse sehen;
- Dateien dieser Adresse zuordnen;
- frühere Dateien zu diesem Token sehen;
- sichtbare Einreichungen bei aktiver Anfrage zurückziehen.

**Your name** ist optionaler Freitext. Er benennt Person oder Team, prüft aber keine Identität.

Nutzen Sie ein Passwort und stellen Sie es getrennt zu, wenn versehentliche Weiterleitung ein Risiko ist. Es ergänzt eine gemeinsame Zugangssperre. Das Empfängertoken erhält die Zuordnung. Beides belegt nicht, welche Person das Gerät hielt.

Eingeschränkte Dateifreigabelinks senden dagegen per E-Mail einen sechsstelligen Code, erlauben fünf falsche Versuche und gewähren eine Empfängerfreigabe für 30 Minuten. Dateianfragen nutzen diesen Weg nicht.

## Empfänger entfernen oder Zugriff schließen

Entfernen unter **Empfänger** löscht den Erfassungseintrag. Es bewirkt nicht:

- Widerruf des Basistokens;
- Schließen der Uploadseite;
- Löschen empfangener Dateien;
- Rückruf zugestellter E-Mails;
- sicheren Zugriffsstopp über kopierte persönliche URLs.

Nach dem Entfernen ordnet der alte Empfängerwert keine Uploads mehr dieser Adresse zu. Da die Basisanfrage öffentlich bleibt, lässt sich die URL weiterhin anonym öffnen und kann Uploads ohne frühere Zuordnung ermöglichen, sofern keine andere Regel greift.

Widerrufen Sie für sofortigen vollständigen Zugriffsstopp. Das ist endgültig und informiert erfasste Empfänger. Fertige Dateien bleiben beim Workspace-Inhaber. Ändern oder ergänzen Sie das Passwort, wenn Sie nur das gemeinsame Zugangsgeheimnis ersetzen möchten, ohne das Token zu schließen.

## Einreichungen entfernen und aufbewahren

Beim Entfernen eines Empfängers bleiben fertige Dateien im Ziel und im Register erhalten. Der Inhaber verwaltet sie unter **Dateien**. Der Inhaber nutzt dafür wiederherstellbares Löschen: Die Dateien werden nach **Gelöscht** verschoben, der Anfragezähler sinkt dabei nicht.

Öffentliches Entfernen ist anders. Zieht dasselbe Empfängertoken oder Besucher-Cookie eine Datei auf der aktiven Seite zurück, entfernt dosya sie endgültig, senkt den Zähler und gibt Speicher frei. Es gibt keinen Papierkorbweg.

## Fehlerbehebung

**Keine Einladung erhalten.** Prüfen Sie Adresse und Spam. Nach früherer Abmeldung kann der Empfänger über den alten Abmeldelink **Undo, and start receiving them again** wählen. Senden Sie dann erneut. Steigt die Zeit ohne Zustellung, stoppen Sie weitere Versuche und fragen [dosya-Support](https://dosya.dev/contact/) mit Anfragetitel, Adresse, Versuchszeit und Zeitzone. Senden Sie weder Anfrage-URL noch Passwort. Nutzen Sie den Basislink manuell nur bei akzeptablem Zuordnungsverlust.

**Adresse bereits erfasst.** Suchen Sie die kleingeschriebene Zeile und senden Sie erneut. Schreibvarianten werden nicht hinzugefügt.

**Jemand meldet einen Upload, aber der Status bleibt Ausstehend.** Prüfen Sie die persönliche URL und den fertigen Empfangsbeleg. Die Basis-URL, ein Abbruch oder die URL eines anderen Empfängers markiert die gewünschte Adresse nicht.

**Ein entfernter Empfänger kann die URL weiterhin öffnen.** Das ist bei der öffentlichen Zugangs-URL normal. Setzen oder ändern Sie ein Passwort oder widerrufen Sie die Anfrage, um den Zugriff sofort zu beenden.

**Absender oder Anfrage stimmt nicht.** Fordern Sie die hochladende Person auf, vor der Dateiauswahl anzuhalten und Absender sowie Anfrage über einen bekannten Kanal zu prüfen.

## Erwartetes Ergebnis

Der Inhaber sieht jede Adresse, letzte Sendezeit und ersten fertigen Upload. Die Details zeigen wirkliche Dateien und Zuordnungen. Eingeladene Personen laden ohne dosya-Konto hoch.

## Weitere Anleitungen

- [Dateianfrage für Kunden erstellen](/sharing/file-request)
- [Anfragepasswort setzen](/sharing/request-password)
- [Einladung vor Upload prüfen](/sharing/request-uploader-confirm-invite)
- [Über Dateianfrage hochladen](/sharing/request-upload)
- [Dateianfrage bearbeiten oder widerrufen](/sharing/manage-file-request)

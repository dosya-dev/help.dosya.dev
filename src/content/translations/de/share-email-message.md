---
{
  "articleId": "hc-share-email-message",
  "locale": "de",
  "revision": 1,
  "title": "Freigabelink mit einer Nachricht per E-Mail senden",
  "summary": "Senden Sie bis zu 50 Personen per E-Mail einen Freigabelink mit einer Nachricht von höchstens 500 Zeichen. Im Web sehen Sie Zustelldetails, mobil eine einfachere Bestätigung.",
  "category": "sharing",
  "articleSlug": "share-email-message",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/share-modal.tsx, apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/hooks.ts, apps/api/src/lib/share/email.ts, apps/api/src/pages/api/files/[id]/share-email.ts, apps/api/src/pages/api/files/share-message-cap.unit.test.ts geprüft. Keine E-Mail in Produktion versandt.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "Freigabelink mit E-Mail-Nachricht",
    "Cloud-Datei per E-Mail senden",
    "Empfänger einer Dateifreigabe",
    "dosya-E-Mail-Freigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "874a252ad81f323f577bf9272123dddf4765654a136a06f9adaa54ac3b2e1f01"
}
---
dosya kann eine Freigabe-URL erstellen, an eine Empfängerliste senden und eine persönliche Nachricht beifügen. Die Nachricht gibt Kontext. Gültigkeit, Passwort, reine Ansicht, Download-Obergrenze und Empfängerbestätigung regeln weiterhin den Zugriff.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-email-message-workflow-map-2026-10-14.webp" alt="Freigabe per E-Mail: Empfänger eingeben, kurze persönliche Nachricht schreiben, Linkregeln prüfen und Versandergebnis lesen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Geben Sie den Empfängern im Nachrichtenfeld Kontext. Übermitteln Sie sensible Geheimnisse getrennt und legen Sie den Zugriff über die Linkeinstellungen fest. <a class="workflow-map-full" href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-email-message-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-email-message-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Grenzen und Zustellung

Ein Freigabelink erlaubt höchstens 50 normalisierte eindeutige E-Mail-Adressen. Die optionale Nachricht darf nach Entfernen äußerer Leerzeichen höchstens 500 Zeichen enthalten. Längere Texte lehnt die API vor der Erstellung des Freigabelinks mit **Message is too long (max 500 characters)** ab. Schreiben Sie hier nie Linkpasswort, Bestätigungscode oder vertrauliche Inhalte: Alle ausgewählten Empfänger erhalten den Text.

Versand erfordert **Freigabelinks erstellen** und Zugriff auf das Ziel. Workspace-Freigaberegeln und Grenzen des Free-Tarifs gelten weiter. Registrierte Empfänger können zusätzlich App-Posteingangseintrag und Push-Benachrichtigung erhalten. Externe Empfänger erhalten die E-Mail mit URL.

## Schritte

1. Öffnen Sie für die Datei oder den Ordner die Aktion **Teilen**. Im Web können Sie mehrere Dateien für einen Bündellink wählen.
2. Wählen Sie im Webdialog **Per E-Mail**, mobil **Per E-Mail senden**.
3. Fügen Sie die Adressen unter **Empfänger** oder **An** hinzu. Entfernen Sie jeden Adresseintrag außerhalb des endgültigen Empfängerkreises.
4. Schreiben Sie unter **Nachricht** eine kurze Nachricht, etwa mit gewünschter Handlung und Frist. Halten Sie höchstens 500 Zeichen ein.
5. Legen Sie fest, ob **Nur diese Personen können den Link öffnen.** gelten soll. Ist die Einstellung aktiviert, muss jede eingeladene Adresse den Zugriff bestätigen. Ist sie deaktiviert, kann jede Person mit der weitergeleiteten URL den Link nutzen.
6. Prüfen Sie **Gültig für** oder **Gültig bis** und richten Sie Passwort und Download-Beschränkungen ein.
7. Wählen Sie im Web **Senden**, mobil **An N Personen senden**.
8. Lesen Sie vor Schließen die Bestätigung. Vollständiger Web-Versand meldet **Mit N Empfängern geteilt.**, Teilversand nennt nicht erreichte Adressen. Mobil folgt auf jede erfolgreiche HTTP-Antwort **E-Mail gesendet**.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Linkanalyse nach E-Mail-Freigabe: Empfängerbestätigung, Aufrufe und Downloads statt E-Mail-Transport prüfen." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Analyse beginnt bei Empfängerbestätigung und Linkzugriff. Sie ist kein Zustellbeleg für die persönliche E-Mail-Nachricht. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Versandergebnis einordnen

Im Web meldet eine beschränkte Zustellung **Private Freigabe gesendet**, eine öffentliche **Freigabe gesendet**. Scheitern nur einzelne Nachrichten, folgt **Versand erfolgreich: X von N. Nicht erreichbar: ...**. Das hebt weder erfolgreiche Zustellungen noch den erstellten Link auf.

Mobil werden Versandanzahl und Liste nicht erreichter Adressen aus der Antwort verworfen. Nach erfolgreicher HTTP-Antwort erscheint auch bei Teilzustellung **E-Mail gesendet**. Nutzen Sie das Web, wenn Sie die gescheiterten Adressen kennen müssen. Scheitert alles, liefert der Server an beide Clients **Could not send email**. Prüfen Sie vor erneutem Senden **Freigabe**: Der Link entsteht vor dem E-Mail-Versand.

**Zugriffsprotokoll** auf Inhaberseite erfasst Aufrufe und Downloads, keine SMTP-Zustellung. Bei beschränktem Link wechselt **Eingeladen** nach Codebestätigung von **Ungeöffnet** zu **Verifiziert**. Eine öffentliche Freigabe per E-Mail belegt nicht, welcher Postfachinhaber eine weitergeleitete URL genutzt hat.

## Erwartetes Ergebnis

Jede erfolgreich angeschriebene Adresse erhält dieselbe geregelte Freigabe-URL mit der Nachricht. Im Web sehen Sie vollständige oder teilweise Zustelldetails, mobil nur den Anfrageerfolg. Spätere Analyse beginnt mit Empfängerbestätigung, Aufruf oder Download.

## Weitere Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Linkaktivität prüfen](/sharing/link-activity)

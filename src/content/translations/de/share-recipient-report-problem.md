---
{
  "articleId": "hc-share-recipient-report-problem",
  "locale": "de",
  "revision": 1,
  "title": "Zugriffsfehler bei einem Freigabelink melden",
  "summary": "Notieren Sie den genauen Seitenzustand ohne Geheimnisse. Kontaktieren Sie Absender oder dosya oder nutzen Sie das vorbefüllte Missbrauchsformular. Geben Sie keine Passwörter oder Codes weiter.",
  "category": "sharing",
  "articleSlug": "share-recipient-report-problem",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelles Quellverhalten am 2026-10-14 lokal geprüft; Produktionsbereitstellung nicht verifiziert. Quellen: src/components/share/ShareShell.astro, src/pages/report-abuse.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts. Begrenzte Korrektur am 2026-10-23 anhand von src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/lib/share/apply-update.ts: aktuelle Bündel-ZIP-Auslieferung und Netzfehlerbehandlung abgeglichen. Fehlende Antworten belegen keine unbearbeiteten Anfragen; Passwortänderung setzt den unabhängigen Token/IP-Zähler nicht zurück. Vollständiges Prüfdatum und Aufnahmeumfang beibehalten. Keine Empfängeraktion in Produktion ausgeführt.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "Freigabelink-Zugriffsfehler als Empfänger melden",
    "Empfängerzugriff auf Freigabelinks",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "289b7c3886bfa66b3dd9044a90bb3441f811a4ae682795e8df846f9766010427"
}
---
Melden Sie sichtbaren Titel, Zeit, Browser und Freigabe-URL ohne Geheimnisse. Die öffentliche Seite bietet **Contact** und ein mit dem aktuellen Link vorbefülltes **Report abuse**-Formular.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" alt="Vier Schritte: sicheren Fehlerbericht erstellen, vorübergehenden Fehler einmal wiederholen, Kontakt öffnen oder schädlichen Inhalt melden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Halten Sie genaue Angaben ohne Geheimnisse fest. Nutzen Sie den passenden Meldeweg, ohne Passwort, E-Mail-Code oder öffentliche Zugangs-URL offenzulegen. <a class="workflow-map-full" href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Notieren Sie genauen Fehlertitel und Beschreibung, Zeit mit Zeitzone, Gerät, Browserversion und ob der Fehler vor oder nach E-Mail- oder Passwortbestätigung auftrat.
2. Sichern Sie die vollständige URL vertraulich für Absender oder dosya-Support. Veröffentlichen Sie sie nicht. Wer eine öffentliche Zugangs-URL hat, kann den Inhalt womöglich öffnen.
3. Prüfen Sie die Verbindung. Versuchen Sie bei **Could not reach the server. Try again.**, **Could not load that folder.** oder **Something went wrong** einmal erneut. Eine fehlende Antwort beweist keine unbearbeitete Anfrage. Vermeiden Sie wiederholte Passwort- oder Codeeingaben. Halten Sie endgültige Zustände wie **Link expired**, **Link revoked**, **File deleted** oder **Region restricted** ohne weitere Versuche fest.
4. Kontaktieren Sie zuerst den Absender bei abgelaufenem oder widerrufenem Link, falscher eingeladener Adresse, Passwort, reiner Ansicht, ausgeschöpfter Download-Obergrenze oder gelöschter Quelle. Nur der Inhaber kann das ändern.
5. Wählen Sie bei einer dosya-Dienststörung unten **Contact**. Fügen Sie die sicheren Angaben aus Schritt 1 bei, nie Passwort oder sechsstelligen E-Mail-Code.
6. Wählen Sie bei schädlichem oder unbefugtem Inhalt **Report abuse**. Prüfen Sie die vorbefüllte aktuelle URL, ergänzen Sie die angeforderte Beschreibung und senden Sie über dieses Formular.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Empfängerprüfung, deren genaue Passwort- oder Codemeldung vor Kontakt mit dem Absender notiert werden kann." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Erfassen Sie den angezeigten Titel und Meldungstext der Prüfung, nie das eingegebene Passwort oder den sechsstelligen Code. <a href="/screenshots/password-recipient-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Absender oder dosya erhalten den genauen Zustand ohne Geheimnisse zur Untersuchung. Passwörter und Einmalcodes bleiben außerhalb des Berichts.

Mit **Copy link** kopieren Sie die URL für einen vertraulichen Bericht. Bei öffentlichen Links kann Weiterleitung den Zugriff erweitern.
**Screenshots können Dateinamen, Absender-Branding oder Empfänger-E-Mail zeigen. Schwärzen Sie nicht benötigte Angaben.**

## Weitere Anleitungen

- [Nicht verfügbaren Link prüfen](/sharing/unavailable-link)
- [Empfängerbestätigung verwenden](/sharing/share-recipient-verification)

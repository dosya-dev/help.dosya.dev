---
{
  "articleId": "hc-share-recipient-password",
  "locale": "de",
  "revision": 1,
  "title": "Freigabelink-Passwort sicher eingeben",
  "summary": "Nutzen Sie das getrennt erhaltene Passwort. Beheben Sie Netzfehler, beachten Sie Versuchsgrenzen und verstehen Sie 30-Minuten-Freigabe sowie vollständige Sperre.",
  "category": "sharing",
  "articleSlug": "share-recipient-password",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelles Quellverhalten am 2026-10-14 lokal geprüft; Produktionsbereitstellung nicht verifiziert. Quellen: src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/share/apply-update.ts. Begrenzte Korrektur am 2026-10-23 anhand von src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/lib/share/apply-update.ts: aktuelle Bündel-ZIP-Auslieferung und Netzfehlerbehandlung abgeglichen. Fehlende Antworten belegen keine unbearbeiteten Anfragen; Passwortänderung setzt den unabhängigen Token/IP-Zähler nicht zurück. Vollständiges Prüfdatum und Aufnahmeumfang beibehalten. Keine Empfängeraktion in Produktion ausgeführt.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "Freigabelink-Passwort als Empfänger",
    "Empfängerzugriff auf Freigabelinks",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 6,
  "sourceHash": "763f66b10734627a22a5f10f4ac22999261f79c29fb50a3e906e7a6fd663b77e"
}
---
Das Freigabepasswort ist unabhängig vom dosya-Konto. Die Seite entfernt äußere Leerzeichen, begrenzt Versuche und gewährt dem aktuellen Browser nach Entsperren 30 Minuten Zugriff.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" alt="Vier Schritte: Passwortprüfung erkennen, Geheimnis getrennt erhalten, Fünf-Versuche-Sperre vermeiden und 30-Minuten-Zugriff prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Geben Sie das getrennt erhaltene Passwort ohne wiederholtes Raten ein. Prüfen Sie den Inhalt während der signierten Browserfreigabe. <a class="workflow-map-full" href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie bei **This file is password protected** oder **This file is fully locked** das Branding des Absenders. Vollständige Sperre hält Dateiangaben bis zum Entsperren zurück.
2. Erfragen Sie das Passwort über den getrennten vereinbarten Kanal und fügen Sie es in **Password** ein. Äußere Leerzeichen entfallen.
3. Wählen Sie **Unlock** einmal. Falsche Werte melden **Incorrect password** oder ersatzweise **That password is not correct.** **Could not reach the server. Try again.** bedeutet eine nicht abgeschlossene/gelesene Antwort, nicht eine garantiert unbearbeitete Anfrage. Prüfen Sie die Verbindung vor einem späteren Versuch.
4. Raten Sie nicht. Fünf Versuche je Freigabetoken und IP in 15 Minuten sind erlaubt. Fünf falsche Versuche hintereinander sperren zusätzlich den Link selbst für 15 Minuten.
5. Bei **Too many attempts, try again later.** warten Sie die Sperre ab oder bitten den Absender um mobile Passwortänderung. Diese setzt die gespeicherte Linksperre zurück, nicht den getrennten Token/IP-Zähler.
6. Prüfen Sie nach Erfolg den Inhalt. Ein signierter Browser-Cookie gewährt 30 Minuten Zugriff; Neuladen überspringt bis dahin die Prüfung, ein neues privates Fenster muss erneut entsperren.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Empfänger-Passwortprüfung vor Anzeige der geschützten Freigabe." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Geben Sie hier das getrennt erhaltene Passwort ein. Vollständig gesperrte Links zeigen vorher keine Dateimetadaten. <a href="/screenshots/password-recipient-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das richtige Passwort zeigt den gewünschten Inhalt und erlaubt nur diesem Browser vorübergehenden Zugriff. Wiederholte Fehler enden mit der benannten 15-Minuten-Sperre.

**Empfängerbeschränkte Links mit Passwort verlangen zuerst E-Mail-Bestätigung.**
**Fügen Sie das Passwort nie einem Fehlerbericht hinzu und senden Sie es nicht zusammen mit der Freigabe-URL.**

## Weitere Anleitungen

- [Nicht verfügbaren Link prüfen](/sharing/unavailable-link)
- [Empfängerbestätigung verwenden](/sharing/share-recipient-verification)

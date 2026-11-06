---
{
  "articleId": "hc-share-recipient-open-link",
  "locale": "de",
  "revision": 1,
  "title": "Einen dosya-Freigabelink erstmals öffnen",
  "summary": "Öffnen Sie die vollständige dosya.dev-URL. Unterscheiden Sie Empfänger- und Passwortprüfung von endgültigen Linkfehlern und prüfen Sie den sichtbaren Inhalt vor Nutzung.",
  "category": "sharing",
  "articleSlug": "share-recipient-open-link",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Aktuelles Quellverhalten am 2026-10-14 lokal geprüft; Produktionsbereitstellung nicht verifiziert. Quellen: src/pages/s/[token].astro, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/meta.ts.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "Freigabelink als Empfänger öffnen",
    "Empfängerzugriff auf Freigabelinks",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 5,
  "sourceHash": "e4f656d098689b905f091ac8259ca4e3074f50aab24d89d2de51ad494af85dcf"
}
---
Öffentliche dosya-Freigaben nutzen `/s/<token>`, ohne Konto. Behandeln Sie die vollständige URL vertraulich. Folgen Sie der tatsächlich angezeigten Zugriffsprüfung oder dem endgültigen Zustand.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" alt="Vier Schritte: vollständige dosya-Freigabe-URL prüfen, E-Mail und Passwort in der richtigen Reihenfolge bestätigen und sichtbares Element prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie die genaue Zugangs-URL ohne Konto. Erfüllen Sie nur die angezeigten Prüfungen und prüfen Sie die Freigabe vor Vorschau oder Download. <a class="workflow-map-full" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie `dosya.dev/s/` und das vollständige lange Token. In E-Mail-Zeilen gebrochene Links führen oft zu **Invalid share link** oder **Link unavailable**.
2. Öffnen Sie in einem aktuellen Browser. Ein dosya-Konto ist unnötig; Suchmaschinen indexieren diese Seite absichtlich nicht.
3. Bei **This file was shared privately** geben Sie die eingeladene E-Mail ein und bestätigen den Code. Bei Empfängerbeschränkung und Passwort kommt die E-Mail-Prüfung zuerst.
4. Erfragen Sie **Password** über den getrennten vereinbarten Kanal und wählen Sie **Unlock**. Vollständige Sperre verbirgt bis dahin Dateinamen, Größe, Anzahlen und Absender.
5. Bei **Link expired**, **Link revoked**, **File deleted** oder **Region restricted** stoppen Sie weitere Versuche. Senden Sie den genauen Titel an den Inhaber; nur er kann einen anderen nutzbaren Link oder Inhalt bereitstellen.
6. Prüfen Sie danach Name, Größe, Typ, Gültigkeit und Absender oben vor Vorschau/Download. Nutzen Sie **Copy link** nur bei erlaubter Weiterleitung.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Empfängerseite mit Passwort- oder Bestätigungsprüfung vor Anzeige einer geschützten Freigabe." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Folgen Sie der angezeigten Prüfung. Bei Empfängerbeschränkung und Passwort wird zuerst die E-Mail bestätigt. <a href="/screenshots/password-recipient-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Browser zeigt die gewünschte Freigabe mit aktuellen Bedienelementen oder einen genauen endgültigen Zustand, der dem Absender die nötige Änderung nennt.

**Something went wrong** mit **Could not load the shared file.** und der Aufforderung zum Neuladen weist auf Netz- oder Dienstfehler hin.
**Öffentliche Zugangslinks kann jede Person mit der URL öffnen.**

## Weitere Anleitungen

- [Nicht verfügbaren Link prüfen](/sharing/unavailable-link)
- [Empfängerbestätigung verwenden](/sharing/share-recipient-verification)

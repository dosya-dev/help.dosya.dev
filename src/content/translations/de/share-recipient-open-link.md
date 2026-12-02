---
{
  "articleId": "hc-share-recipient-open-link",
  "locale": "de",
  "revision": 2,
  "title": "Einen dosya-Freigabelink erstmals öffnen",
  "summary": "Öffnen Sie die vollständige dosya.dev-URL, unterscheiden Sie Empfänger- und Passwortprüfung von endgültigen Linkfehlern und prüfen Sie den angezeigten Inhalt, bevor Sie ihn nutzen.",
  "category": "sharing",
  "articleSlug": "share-recipient-open-link",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Am 2026-10-14 lokal anhand des aktuellen Quellcodeverhaltens geprüft; die Bereitstellung in der Produktivumgebung wurde nicht geprüft. Quellen: src/pages/s/[token].astro, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/meta.ts.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "Freigabelink als Empfänger öffnen",
    "Empfängerzugriff auf Freigabelinks",
    "dosya-Hilfe",
    "Dateien teilen"
  ],
  "sourceRevision": 6,
  "sourceHash": "2817ad5e397f637114a492d796b7c2c0f01f47f78272fa46a49bf3da68a1e1e5"
}
---
Öffentliche dosya-Freigaben liegen unter `/s/<token>` und lassen sich ohne Konto öffnen. Behandeln Sie die vollständige URL vertraulich. Folgen Sie der Zugriffsprüfung oder dem Endstatus, den die Seite anzeigt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" alt="Vier Schritte: vollständige dosya-Freigabe-URL prüfen, E-Mail und Passwort in der richtigen Reihenfolge bestätigen und angezeigtes Element prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie die Zugangs-URL unverändert, ein Konto brauchen Sie nicht. Durchlaufen Sie nur die angezeigten Prüfungen und kontrollieren Sie die Freigabe, bevor Sie sie ansehen oder herunterladen. <a class="workflow-map-full" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie, ob der Link `dosya.dev/s/` und das vollständige lange Token enthält. In E-Mails umbrochene Links führen oft zu **Invalid share link** oder **Link unavailable**.
2. Öffnen Sie den Link in einem aktuellen Browser. Ein dosya-Konto brauchen Sie nicht. Suchmaschinen indexieren diese Seite absichtlich nicht.
3. Erscheint **This file was shared privately**, geben Sie die eingeladene E-Mail-Adresse ein und bestätigen Sie den Code. Sind Empfängerbeschränkung und Passwort aktiv, kommt zuerst die E-Mail-Prüfung.
4. Fragt die Seite nach dem **Password**, erfragen Sie es beim Absender auf einem separat vereinbarten Weg und wählen Sie **Unlock**. Bei vollständiger Sperre bleiben Dateinamen, Größe, Anzahl und Absender bis dahin verborgen.
5. Bei **Link expired**, **Link revoked**, **File deleted** oder **Region restricted** versuchen Sie es nicht erneut. Schicken Sie dem Inhaber den genauen Wortlaut der Meldung. Nur er kann einen anderen funktionierenden Link oder Inhalt bereitstellen.
6. Prüfen Sie danach oben Name, Größe, Typ, Gültigkeit und Absender, bevor Sie eine Vorschau öffnen oder herunterladen. Nutzen Sie **Copy link** nur, wenn Sie den Link weitergeben dürfen.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Empfängerseite mit Passwortabfrage oder Empfängerbestätigung, bevor eine geschützte Freigabe angezeigt wird." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Folgen Sie der angezeigten Prüfung. Sind Empfängerbeschränkung und Passwort aktiv, wird zuerst die E-Mail-Adresse bestätigt. <a href="/screenshots/password-recipient-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Der Browser zeigt die gewünschte Freigabe mit den aktuellen Bedienelementen oder einen eindeutigen Endstatus, aus dem der Absender ablesen kann, was er ändern muss.

Erscheinen **Something went wrong** und **Could not load the shared file.** mit der Aufforderung, die Seite neu zu laden, liegt ein Netzwerk- oder Dienstfehler vor.
**Öffentliche Zugangslinks kann jede Person mit der URL öffnen.**

Haben Sie ein dosya-Konto, können Sie eine eigene Kopie der freigegebenen Datei behalten. Siehe [Freigegebene Datei im eigenen dosya-Konto speichern](/sharing/share-recipient-save-to-dosya).

## Weitere Anleitungen

- [Nicht verfügbaren Link öffnen](/sharing/unavailable-link)
- [Empfängerbestätigung verwenden](/sharing/share-recipient-verification)

---
{
  "articleId": "hc-extension-popup-not-opening",
  "locale": "de",
  "revision": 1,
  "title": "Erweiterungs-Popup öffnet sich nicht",
  "summary": "Stellen Sie das Popup Save to dosya mit browserspezifischen Aktivierungsprüfungen wieder her. Bewahren Sie lokale Aufnahmen auf, deren Upload noch nicht sicher abgeschlossen ist.",
  "category": "extension",
  "articleSlug": "extension-popup-not-opening",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von src/lib/extension-stores.ts, apps/extension/README.md, apps/extension/wxt.config.ts, apps/extension/src/entrypoints/popup/App.tsx, apps/extension/src/lib/auth/sign-in.ts geprüft. Produktivverhalten zu „Erweiterungs-Popup öffnet sich nicht“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "Erweiterungs-Popup öffnet nicht",
    "Fehlerbehebungsdetails der Browser-Erweiterung",
    "Dosya-Hilfe",
    "Datei im Browser hochladen"
  ],
  "sourceRevision": 5,
  "sourceHash": "9d4337cd7126a3af71c4264dc82bfdb77b141ec60c5e403a40e94f8a934a01e5"
}
---
Ein nie geladenes Popup kann keine Dosya-Diagnose anzeigen. Prüfen Sie zuerst, ob die installierte Erweiterung zu Browser und Profil gehört. Bewahren Sie unfertige lokale Aufnahmen vor dem Zurücksetzen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" alt="Vier Felder: Browserprofil prüfen, Erweiterung aktivieren und anheften, Safari-Anforderungen anwenden und Aufnahmen vor dem Zurücksetzen bewahren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Stellen Sie das Popup über browserspezifische Aktionen wieder her. Notieren Sie den Kontext, bevor das Zurücksetzen lokale Aufnahmen entfernt. <a class="workflow-map-full" href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-popup-not-opening-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie, ob das aktive Browserprofil **Save to dosya** Version 0.1.3 aus dem veröffentlichten Eintrag für Chrome, Edge, Firefox oder Safari enthält.
2. Öffnen Sie in Chrome das Erweiterungsmenü, aktivieren Sie die Erweiterung und heften Sie sie an. In Edge aktivieren Sie sie unter **Extensions** und heften das Symbol an.
3. Nutzen Sie Firefox 140 oder neuer, aktivieren Sie das Add-on und heften Sie es an. Für Chrome und Edge ist lokal keine Mindestversion festgelegt.
4. Nutzen Sie unter Safari macOS 13 oder neuer. Öffnen Sie einmal die installierte zugehörige App und aktivieren Sie dann **Save to dosya** unter **Safari Settings → Extensions**.
5. Wählen Sie in einem normalen Tab das Symbol. Eine funktionierende Installation öffnet das konfigurierte Popup mit 360 × 560 und **Save to dosya** oben.
6. Fehlt es weiter, notieren Sie Browser, Version und Profil vor der Deaktivierung oder Neuinstallation. Setzen Sie nicht zurück, wenn die Symbolanzeige oder das zuvor geöffnete Popup unfertige Speichervorgänge gemeldet haben.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Dosya-Verbindungsseite nach erfolgreichem Öffnen der Anmeldung der Browser-Erweiterung im Browser." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Die Verbindungsseite belegt, dass die installierte Erweiterung ihren unterstützten Autorisierungsweg öffnen kann. <a href="/screenshots/extension-consent-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die Symbolaktion öffnet das Popup im richtigen Profil. Browseraktivierung oder Plattformanforderungen erklären Fehler. Beziehen Sie sich nur auf Fehlermeldungen, die tatsächlich angezeigt wurden.

Abmelden löscht lokal eingereihte Zeilen und aufgenommene Datenobjekte. Fertige Dosya-Dateien bleiben in der Web-App verfügbar.

## Verwandte Anleitungen

- [Browser-Erweiterung neu verbinden](/extension/extension-reconnect)
- [Erweiterungsberechtigungen prüfen](/extension/extension-permissions)

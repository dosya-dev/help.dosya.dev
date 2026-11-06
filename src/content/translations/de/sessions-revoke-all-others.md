---
{
  "articleId": "hc-sessions-revoke-all-others",
  "locale": "de",
  "revision": 1,
  "title": "Alle anderen aktiven Sitzungen widerrufen",
  "summary": "Behalten Sie Ihre aktuellen Dosya-Zugangsdaten. Widerrufen Sie andere Browser-, App- und verknüpfte Gerätesitzungen und prüfen Sie danach die Liste und den Zugriff.",
  "category": "account",
  "articleSlug": "sessions-revoke-all-others",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/web/src/pages/profile/sessions.tsx, apps/api/src/pages/api/me/sessions/index.ts und apps/api/src/lib/notifications/catalog.ts geprüft. Das Sitzungsverhalten in der Produktion wurde nicht getestet. Gezielte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts und apps/api/src/lib/kv-cache.ts geprüft. Der Sammelwiderruf wurde um erhaltene Verknüpfungen des aufrufenden Geräts und die Cache-Ausbreitung präzisiert. Das bisherige Prüfdatum des Gesamtartikels und die Aufnahmen behalten ihren ursprünglichen Umfang. Es wurde keine Kontoaktion in der Produktion ausgeführt.",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "alle anderen Sitzungen widerrufen",
    "aktive Sitzungen verwalten",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "4850c04d558014106f4519ae2554543e6b7ff95dcfa10dac942c37d8ac834089"
}
---
**Alle anderen Sitzungen beenden** entfernt andere aktive Browsersitzungen und mobile Zugangsdaten. Die anfragenden Zugangsdaten und direkt verknüpfte Zugangsdaten desselben Geräts bleiben erhalten. Die Schaltfläche erscheint nur, wenn die geladene Liste mehr als eine Zeile enthält.

<figure class="help-screenshot"><a href="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp" alt="Vier Schritte: aktive Sitzungen öffnen, andere Sitzungen widerrufen, verbleibende eigene Sitzung prüfen und Ansicht neu laden." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Die Abbildung zeigt das Öffnen der aktiven Sitzungen, das Prüfen und Ausführen der Sammelaktion sowie die Kontrolle der verbleibenden eigenen Sitzung nach erneutem Öffnen. <a href="/screenshots/sessions-revoke-all-others-help-workflow-2026-10-14.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie auf dem Gerät, das angemeldet bleiben soll, **Profil → Sitzungen**. Prüfen Sie die grüne Markierung **Aktuell**.
2. Prüfen Sie die anderen Zeilen. Bleibt nur das aufrufende Gerät, wird die Sammelaktion ausgeblendet.
3. Wählen Sie **Alle anderen Sitzungen beenden**. Während der Anfrage ist die Schaltfläche deaktiviert.
4. Bei Erfolg erscheint **Sitzungen widerrufen — Sie sind jetzt überall sonst abgemeldet.** Die Liste wird neu geladen.
5. Erscheint **Widerruf nicht möglich.**, bewahren Sie den Serverfehler auf. Die Ersatzmeldung lautet **Die anderen Sitzungen ließen sich nicht widerrufen.** Ohne gültiges Cookie oder Bearer-Token erhält der Aufrufende **No active session**.
6. Prüfen Sie, ob das gewünschte aktuelle Gerät und seine verknüpften Erweiterungen weiter funktionieren. Andere Sitzungscookies werden gelöscht und mobile Tokens widerrufen. Danach beginnt die Cache-Invalidierung. Andere Worker-Isolate oder Edge-Caches können kurzzeitig noch Zugriff erlauben. Prüfen Sie nach Wirksamwerden der Invalidierung mit einer neuen authentifizierten Anfrage auf einem Gerät unter Ihrer Kontrolle, dessen Zugangsdaten widerrufen wurden, ob der Zugriff verweigert wird.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Sitzungsseite mit „Revoke all other sessions“, zwei „Unknown device“-Browserzeilen und „Current“ in der zweiten Zeile." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Im Bild steht die Sammelaktion über zwei Browsersitzungen. Der untere Eintrag ist mit „Current“ markiert. <a href="/screenshots/sessions-review-2026-10-10.webp">Bildschirmaufnahme in voller Größe öffnen</a>.</figcaption></figure>

Diese Aktion löscht weder Cloud-Dateien noch Workspace-Inhalte oder bereits heruntergeladene Kopien. Der Widerruf dieser Zugangsdaten lässt sich nicht rückgängig machen. Auf entfernten Geräten ist eine Neuanmeldung nötig.

## Erwartetes Ergebnis

Der aktuelle Browser oder die App und direkt verknüpfte lokale Zugangsdaten funktionieren weiter. Andere Geräte verlieren nach wirksamer Cache-Invalidierung den angemeldeten Zugriff. Dosya sendet die verpflichtende Sicherheitsmitteilung **All sessions were signed out**. Die darin genannte Anzahl umfasst Browsersitzungen und mobile Tokens.

## Weitere Anleitungen

- [Aktive Sitzungen prüfen](/account/sessions)
- [Andere Sitzungen widerrufen](/account/revoke-other-sessions)

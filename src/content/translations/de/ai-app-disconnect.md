---
{
  "articleId": "hc-ai-app-disconnect",
  "locale": "de",
  "revision": 1,
  "title": "Eine KI-App trennen",
  "summary": "Widerrufen Sie die KI-Freigabe. Warten Sie die einminütige Cache-Frist ab und prüfen Sie den Zugriffsentzug. Sichern Sie API-Schlüssel, Sitzungen und schon kopierte Daten gesondert.",
  "category": "integrations",
  "articleSlug": "disconnect-ai-app",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/profile/shared.tsx, apps/web/src/pages/profile/index.tsx, apps/web/src/pages/profile/ai-apps.tsx, apps/web/src/pages/profile/ai-apps.test.tsx, apps/api/src/pages/api/me/ai-connections/index.ts, apps/api/src/pages/api/me/ai-connections/[id].ts, apps/api/src/lib/oauth/connections.ts, apps/api/src/lib/oauth/connections.unit.test.ts, apps/api/src/lib/oauth/token-cache.ts, apps/api/src/lib/oauth/token-cache.unit.test.ts und apps/api/src/lib/oauth/server.ts im Quellcode geprüft. Auflisten, Widerruf und einminütigen Cache validierter Token anhand von Repository-Code und Tests geprüft. Keine Produktionsfreigabe widerrufen.",
  "related": [
    "hc-ai-app-connect",
    "hc-sessions"
  ],
  "keywords": [
    "KI-App trennen",
    "App-Zugriff widerrufen",
    "Verbundene Apps",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "c54272846e7b04050cf6454deb2edd928e551d4909e424a1b55a048be2ecd0fd"
}
---
Das Trennen der Verbindung löscht eine OAuth-Freigabe. Ein in einem laufenden Worker-Isolat bereits validiertes Token kann bis zu 60 Sekunden weiter funktionieren. Danach scheitert eine erneute Validierung. Das Trennen der Verbindung meldet keine Browsersitzungen ab, widerruft keine API-Schlüssel, berührt keine anderen KI-Einträge und löscht keine außerhalb dosya kopierten Daten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" alt="KI-Zugriff widerrufen: Client und Workspace zuordnen, eine Freigabe trennen und die frühere Verbindung testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie App und Workspace vor **Verbindung trennen**. Lassen Sie vor dem abschließenden Zugriffstest den Cache validierter Token auslaufen. <a class="workflow-map-full" href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Zugriffsentzug

- Stoppen Sie laufende Vorgänge im Client, wenn ein unvollständiger Lesezugriff zu Verwirrung führen würde. Ein in diesem Worker-Isolat bereits validiertes Token kann nach dem Widerruf noch höchstens 60 Sekunden akzeptiert werden.
- Notieren Sie den zu entfernenden Eintrag. Die Liste zeigt App-Name, Workspace-Name, relative Verbindungszeit und Berechtigungen, neueste Verbindung zuerst.
- Sichern Sie benötigte Inhalte im Client selbst. dosya kontrolliert die Freigabe, nicht den Chatverlauf, den lokalen Cache, Exporte oder gespeicherte Kopien der App.
- Diese Einstellung erfordert eine interaktive angemeldete Sitzung. API-Schlüssel oder App-Token dürfen andere Freigaben weder auflisten noch verwalten.

## Schritte

1. Öffnen Sie das Kontomenü und **Profil**.
2. Wählen Sie in der Profilnavigation **Verbundene KI-Apps**. Die direkte Route ist `/profile/ai-apps`.
3. Suchen Sie den Eintrag der zu widerrufenden Verbindung nach App und Workspace. Prüfen Sie bei ähnlichen Namen **Lesezugriff auf Dateien** und optional **Tarif und Speicher**.
4. Wählen Sie dort **Verbindung trennen**. Es folgt kein zweiter Bestätigungsdialog. Mit diesem Klick widerrufen Sie die Freigabe.
5. Warten Sie auf **App getrennt**. Die Meldung nennt den Client und bestätigt den fehlenden Lesezugriff auf den Workspace. Danach lädt die Liste neu.
6. Warten Sie mindestens 60 Sekunden. Lesen Sie im KI-Client erneut eine unkritische Datei. Er sollte eine neue Autorisierung verlangen oder fehlenden Zugriff melden.
7. Nutzt der Client auch einen dosya-API-Schlüssel, behandeln Sie ihn unter **Profil → API-Schlüssel** gesondert. Prüfen Sie bei Verdacht auf unbefugte Anmeldung außerdem **Sitzungen**.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="API-Schlüsselbeschränkungen zur Unterscheidung wiederverwendbarer API-Zugangsdaten von einer getrennten KI-OAuth-Freigabe." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Das Trennen der OAuth-Verbindung widerruft keine hier erstellten API-Schlüssel. Entfernen Sie einen separaten API-Schlüssel nur, wenn derselbe Client auch damit eingerichtet war. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Nach dem Neuladen verschwindet der gewählte Eintrag. Andere Clients und Workspaces bleiben unverändert. Der Server hat die Freigabe entfernt. Sobald der Validierungscache innerhalb von 60 Sekunden verfällt, scheitern zuvor ausgestellte Token. dosya protokolliert außerdem ein erfolgreiches `mcp_grant_revoked`-Ereignis in diesem Workspace.

Dieselbe Freigabe lässt sich nicht wiederherstellen. Starten Sie im KI-Client eine neue Verbindung und prüfen Sie erneut die Zustimmung. Sie können andere optionale Berechtigungen wählen. Bereits durch die alte Verbindung empfangene Daten lassen sich so weder zurückholen noch begrenzen.

## Wenn das Trennen nicht abgeschlossen wird

- **Verbindung ließ sich nicht trennen · Not found** bedeutet, dass die Freigabe in der Liste dieses Kontos fehlte. Möglicherweise wurde sie bereits entfernt oder die Seite ist veraltet. Laden Sie vor der Wahl eines anderen Eintrags neu.
- **Could not disconnect right now. Try again in a moment.** erscheint bei Fehlern beim Auflisten oder Widerrufen durch den Dienst. Behandeln Sie den Eintrag als aktiv, bis ein neuer Versuch gelingt und er verschwindet.
- **Connected apps could not be loaded. Try again in a moment.** bedeutet, dass die Liste nicht geladen wurde. Die Leermeldung wird dann bewusst nicht gezeigt.
- **Keine KI-Apps verbunden.** erscheint erst nach erfolgreichem Laden ohne Freigaben und zeigt auch die MCP-Adresse für späteres Verbinden.
- Liest der frühere Client direkt nach dem erfolgreichen Trennen weiter, warten Sie mehr als 60 Sekunden und testen Sie einen neuen Lesezugriff. Danach fortbestehender Zugriff deutet auf einen anderen Eintrag, separaten API-Schlüssel, gespeicherten Dateiinhalt oder ein anderes dosya-Konto hin.

## Weitere Anleitungen

- [KI-App verbinden](/integrations/ai-app-connect)
- [Sitzungen prüfen](/account/sessions)

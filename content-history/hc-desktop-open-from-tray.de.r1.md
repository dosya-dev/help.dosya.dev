---
{
  "articleId": "hc-desktop-open-from-tray",
  "locale": "de",
  "revision": 1,
  "title": "Dosya über Infobereich oder Menüleiste öffnen",
  "summary": "Öffnen oder erzeugen Sie Dosyas Fenster über den Windows-/Linux-Infobereich oder die macOS-Menüleiste neu. Die Synchronisierung bleibt im Hintergrundprozess aktiv.",
  "category": "desktop",
  "articleSlug": "desktop-open-from-tray",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal in apps/desktop/src/main/tray.ts, apps/desktop/src/main/index.ts, apps/desktop/src/main/window-show.ts, apps/desktop/src/main/window-reclaim.ts und apps/desktop/src/main/window-reclaim.test.ts geprüft. Native Infobereiche in Produktion wurden nicht gesteuert.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "Desktop aus dem Infobereich öffnen",
    "Desktop-Navigation und Mitteilungen",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "55e7850db770091be3f89ba10ade9e5772cd91d5d258202b521c5150432502e5"
}
---
Das Schließen des Dosya-Fensters blendet es normalerweise aus und beendet die App nicht. Das Symbol im Infobereich oder in der Menüleiste kann es wieder einblenden und zeigt den Synchronisierungsstatus auch bei ausgeblendetem Renderer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" alt="Vier Felder: Symbolhinweis lesen, Open dosya wählen, nach fünfminütiger Speicherfreigabe ein Fenster neu erzeugen und nur zum Stoppen des Prozesses Quit dosya nutzen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie das Fenster nach normalem Schließen oder einer Speicherfreigabe über den Infobereich. Nutzen Sie Quit dosya nur zum Beenden des Prozesses. <a class="workflow-map-full" href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Start**

- Suchen Sie das **dosya**-Symbol im Windows-/Linux-Infobereich oder in der macOS-Menüleiste.
- Zeigt ein Linux-Desktop kein Symbol, fordert ein erneuter Dosya-Start die laufende Einzelinstanz auf, das verborgene Fenster einzublenden oder neu zu erzeugen.

## Schritte

1. Prüfen Sie den Symbolhinweis. Solange der Status noch nicht verfügbar ist, zeigt er **dosya**, nach einer Statusmeldung des Synchronisierungsmoduls `dosya - _sync summary_`.
2. Klicken Sie einmal auf das Symbol oder wählen Sie **dosya öffnen** in seinem Menü. Windows akzeptiert auch einen Doppelklick.
3. Warten Sie, bis das Hauptfenster erscheint und den Fokus erhält. Wurde sein verborgener Renderer nach der standardmäßigen Wartezeit von fünf Minuten zur Speicherfreigabe beendet, erzeugt Dosya ein neues Fenster, statt den alten Renderer wiederherzustellen.
4. Prüfen Sie danach das erwartete Konto und den Workspace. Fensterposition und -größe werden gespeichert. Authentifizierung und Synchronisierungsmodul im Hauptprozess überdauern normales Ausblenden und Speicherfreigabe.
5. Prüfen Sie bei Bedarf die Synchronisierungsaktionen: **Fortsetzen** oder **Pausieren**, **Alles synchronisieren** und **Synchronisierungsordner öffnen** erscheinen bei vorhandenen Paaren. **Datei hochladen…** öffnet die Upload-Seite.
6. Nutzen Sie **dosya beenden** nur, wenn der Prozess stoppen soll. Das Schließen des sichtbaren Fensters lässt unterstützte Builds im Hintergrund weiterlaufen und führt den Vorgang zum Beenden nicht aus.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktopübersicht nach erneutem Öffnen des Hauptfensters über Infobereich oder Menüleiste." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie, dass das neu erzeugte oder eingeblendete Fenster zum gewünschten Workspace des angemeldeten Kontos zurückkehrt. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Dosya wird sichtbar und erneuert nach dem Einblenden seinen Synchronisierungsstatus. Die Hintergrundsynchronisierung kann weitergelaufen sein, obwohl der verborgene Renderer nach fünf Minuten zur Speicherfreigabe beendet wurde.

Fehlt nach dem Schließen das Symbol, starten Sie Dosya erneut. Unter Windows und Linux fordert die Einzelinstanz-Steuerung den laufenden Prozess zum Einblenden oder erneuten Erzeugen seines Fensters auf. macOS nutzt seine normale Aktivierung.

## Verwandte Anleitungen

- [Desktop-Infobereich nutzen](/desktop/desktop-system-tray)
- [Nach Desktop-Updates suchen](/desktop/desktop-check-updates)


---
{
  "articleId": "hc-desktop-restart-safely",
  "locale": "de",
  "revision": 1,
  "title": "Die Desktop-App sicher neu starten",
  "summary": "Beenden Sie Dosya regulär und öffnen Sie es erneut. So bleiben Synchronisierungsdaten erhalten, unterbrochene Vorgänge werden neu eingereiht und Empfangsteildateien entfernt.",
  "category": "desktop",
  "articleSlug": "desktop-restart-safely",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/desktop/src/main/index.ts, apps/desktop/src/main/quit-state.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/lan-receive.ts und apps/desktop/src/main/vault-save.ts geprüft. Kein Client-Prozess in Produktion wurde neu gestartet.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "Desktop sicher neu starten",
    "Desktop-App: Start, Betrieb und Beenden",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "52fc8499bd8b636c3bac2970c1ad74fe391addeaad5d712835b020fd8904ec80"
}
---
Das Schließen des Fensters blendet Dosya meist in den Infobereich aus. Nutzen Sie für einen vollständigen Neustart **dosya beenden** oder den Beenden-Befehl der App. So erhalten Synchronisierungsmodul und Empfangsdateien begrenzte Zeit zur Bereinigung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" alt="Vier Felder: Synchronisierungsstatus notieren, Quit dosya wählen, fünf Sekunden Bereinigung zulassen und nach Neustart neu eingereihte Vorgänge prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Beenden Sie die App ausdrücklich. Lassen Sie die begrenzte Bereinigung zu und prüfen Sie danach, ob unterbrochene Vorgänge wieder zur Bearbeitung anstehen. <a class="workflow-map-full" href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Start**

- Speichern Sie Ihre Arbeit in anderen Editoren. Dosya kann ungespeicherte Änderungen anderer Apps nicht erhalten.
- Notieren Sie den Status des betroffenen Paars und gegebenenfalls die Anzahl `N files not synced`, um nach dem Neustart vergleichen zu können.

## Schritte

1. Prüfen Sie **Synchronisierung → Übersicht**. Notieren Sie aktive Übertragungen, Paarstatus und Dateifehlerzahlen. Sie können bewusst pausieren. Für die laufende Speicherung der Änderungen durch das Modul ist das aber nicht nötig.
2. Wählen Sie **dosya beenden** im Infobereichs- oder Menüleistenmenü oder nutzen Sie den Beenden-Befehl des Betriebssystems für die App. Das geschlossene Fenster beweist nicht, dass der Prozess beendet ist.
3. Lassen Sie bis zu fünf Sekunden zum Herunterfahren zu. Dosya stoppt Dateiüberwachung und Abfragen, gibt Ordnerzugriffe frei, bricht den LAN-Empfang und den Empfang von Vault-Klartextdateien ab und beendet sich innerhalb der Frist.
4. Starten Sie Dosya erneut. Melden Sie sich an, falls die Sitzung ungültig ist. Ohne Sitzung startet das Synchronisierungsmodul nicht. Ein Kontowechsel entfernt veraltete Paare, um Datenoffenlegung zwischen Konten zu verhindern.
5. Kehren Sie zu **Synchronisierung → Übersicht** zurück. Datenbankvorgänge, die der beendete Prozess als `running` hinterließ, werden beim Start auf ausstehend gesetzt. Aktivierte Paare laufen weiter, sofern die Synchronisierung nicht global pausiert ist.
6. Prüfen Sie den vorherigen Paarstatus und die Fehleraufstellung. Teildateien unterbrochener LAN- oder Vault-Übertragungen sollten nicht zurückbleiben und fälschlich als vollständig erscheinen. Wiederholen Sie noch nicht zugestellte Quellvorgänge.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktopübersicht nach vollständigem Beenden und Neustart zur Prüfung von Sitzung und fortgesetzter Synchronisierung." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vergleichen Sie nach dem Neustart Konto, Workspace, Paarstatus und ausstehende Arbeit mit den vor dem Beenden notierten Werten. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Abgeschlossene Synchronisierungsänderungen bleiben erfasst, da das Modul Änderungen laufend speichert. Unterbrochene Warteschlangenvorgänge werden aus dem ausstehenden Zustand fortgesetzt und hängen nicht von einer Speicherung beim Prozessende ab.

Verschwindet Dosya nur in den Infobereich, wählen Sie erneut **dosya beenden**. Erzwungenes Beenden durch das Betriebssystem kann die normale fünfsekündige Bereinigung umgehen. Beim nächsten Start werden dennoch als laufend hinterlassene Datenbankvorgänge neu eingereiht.

## Verwandte Anleitungen

- [Desktop-App installieren und anmelden](/desktop/install-and-sign-in)
- [Nach Desktop-Updates suchen](/desktop/desktop-check-updates)


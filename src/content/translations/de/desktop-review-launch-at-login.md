---
{
  "articleId": "hc-desktop-review-launch-at-login",
  "locale": "de",
  "revision": 1,
  "title": "Das Startverhalten bei der Anmeldung prüfen",
  "summary": "Prüfen Sie Dosyas gespeicherten Start bei der Anmeldung bei unterstützten Desktop-Builds. Testen Sie eine Systemanmeldung und klären Sie fehlende oder abgewiesene Starteinstellungen.",
  "category": "desktop",
  "articleSlug": "desktop-review-launch-at-login",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Startunterstützung und Übernahme des angewandten Status in `apps/desktop/src/main/login-item.ts`, `ipc.ts`, `window-show.ts` und zugehörigen Tests am 2026-10-14 geprüft. Kein Anmeldezyklus in Produktion durchgeführt.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "Desktop-Start bei Anmeldung prüfen",
    "Desktop-App: Start, Betrieb und Beenden",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "21108d4aa1eddff11edddbfa541c56f4546f707149419af700cc349949ada9cf"
}
---
Prüfen Sie **Bei Anmeldung starten**, wenn Dosya unerwartet startet, nicht startet oder den gespeicherten Schalter zu ignorieren scheint. Die Einstellung gehört zum Betriebssystem-Benutzerkonto. Sie hängt weder vom aktiven Dosya-Workspace noch vom Abonnement oder der Workspace-Rolle ab.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp" alt="Prüfablauf: Launch at login ablesen, eine Betriebssystemanmeldung testen und das angewandte Ergebnis vergleichen." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfen Sie Schalter, Vertriebskanal und Startergebnis mit einer kontrollierten Systemanmeldung, bevor Sie andere Desktop-Einstellungen ändern. <a href="/screenshots/desktop-review-launch-at-login-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Vor dem Start

- Öffnen Sie **Synchronisierung → Einstellungen** und suchen Sie den Abschnitt **Desktop-App**.
- Notieren Sie Vertriebskanal und Betriebssystemversion. Der Mac-App-Store-Build unterstützt den Schalter ab macOS 13. Unter macOS 12 oder wenn der Build keine unterstützte Systemversion lesen kann, ist er ausgeblendet.
- Beenden oder pausieren Sie wichtige Übertragungen vor dem Abmelden am Computer. Die Abmeldung unterbricht laufende Arbeit.
- Schließen Sie doppelte Dosya-Fenster. Prüfen Sie, ob ein weiterer manuell angelegter Autostarteintrag des Betriebssystems die App ebenfalls startet.

## Schritte

1. Lesen Sie **Bei Anmeldung starten** und die Beschreibung **dosya bei der Anmeldung automatisch starten**. Der Schalter zeigt den vom Betriebssystem angewandten Status des Anmeldeobjekts, nicht nur eine lokale Einstellungsdatei.
2. Schalten Sie einmal um und warten Sie, bis der Schalter seinen endgültigen Zustand zeigt. Schließen und öffnen Sie die Einstellungen erneut. Die App fordert die Änderung beim Betriebssystem an und liest den angewandten Status zurück. Lehnt das System die Registrierung ab, kann der Schalter aus bleiben.
3. Melden Sie sich einmal tatsächlich am Betriebssystem ab und wieder an. Das Beenden und Neuöffnen von Dosya ist kein Test des Anmeldeobjekts.
4. Warten Sie unter macOS oder Windows einige Sekunden auf die Initialisierung der Hintergrund-App. Öffnen Sie Dosya dann über das Symbol im Infobereich oder in der Menüleiste. Anmeldestarts sind bewusst verborgen: macOS meldet `wasOpenedAsHidden`, Windows registriert das Argument `--hidden`. Das Hauptfenster sollte nicht den Fokus übernehmen.
5. Linux und Vertriebskanäle außerhalb des Apple-Stores nutzen Electrons regulären Hilfsmechanismus zur Registrierung. Die ausdrückliche Erkennung verborgener Starts ist für macOS und Windows implementiert. Prüfen Sie unter Linux daher, ob Dosya startet. Erwarten Sie kein identisches Infobereichsverhalten.
6. Kehren Sie zu **Synchronisierung → Einstellungen** zurück. Prüfen Sie, dass der Schalter weiter Ihrem gewünschten Ergebnis entspricht und **Übersicht** die erwarteten Paare zeigt.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktopübersicht nach dem Test des Starts bei der Anmeldung zur Prüfung, ob App und Synchronisierungs-Workspace geladen wurden." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Öffnen Sie nach der Betriebssystemanmeldung die Hintergrund-App. Prüfen Sie den erwarteten Workspace und Paarstatus. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Bei Aktivierung in einem unterstützten Build registriert sich Dosya einmal für das aktuelle Betriebssystemkonto und startet bei dessen nächster Anmeldung. Unter macOS oder Windows bleibt es verborgen, bis Sie es über Infobereich oder Menüleiste öffnen. Ausschalten entfernt diesen angeforderten Anmeldestart. Es meldet Sie nicht von Dosya ab, entfernt keine Synchronisierungspaare und löscht keine Dateien.

## Fehlerbehebung

**Der Schalter fehlt.** Ein Mac-App-Store-Build in der Sandbox blendet ihn unter macOS 12 oder bei unlesbarer Systemversion aus. Installieren Sie macOS 13 oder neuer oder starten Sie Dosya manuell. Workspace-Berechtigungen machen den Schalter nicht sichtbar.

**Der Schalter springt auf aus zurück.** Die App zeigt den vom Betriebssystem akzeptierten Status. Prüfen Sie dessen Anmeldeobjekte und Sicherheitsrichtlinien. Versuchen Sie es dann noch einmal. Eine Neuinstallation ist erst nötig, wenn Sie eine Ablehnung durch das System ausgeschlossen haben.

**Es scheinen zwei Kopien zu starten.** Entfernen Sie zusätzliche Verknüpfungen, geplante Aufgaben oder manuell ergänzte Anmeldeobjekte. Nutzen Sie dann nur den App-Schalter zur Registrierung. Die Windows-Abfrage erkennt auch einen älteren Programmeintrag zum Anmeldestart. Das kann eine alte Einrichtung erklären.

**Dosya startet unter macOS oder Windows ohne Fenster.** Das ist der beabsichtigte verborgene Anmeldestart. Öffnen Sie die App über das Symbol im Infobereich oder in der Menüleiste. Prüfen Sie dann Synchronisierung → Übersicht auf Fehler.

## Verwandte Anleitungen

- [Desktop-App installieren und anmelden](/desktop/install-and-sign-in)
- [Nach Desktop-Updates suchen](/desktop/desktop-check-updates)


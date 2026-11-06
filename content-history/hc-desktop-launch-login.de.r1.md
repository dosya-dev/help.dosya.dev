---
{
  "articleId": "hc-desktop-launch-login",
  "locale": "de",
  "revision": 1,
  "title": "dosya nach der Systemanmeldung automatisch starten",
  "summary": "Aktivieren Sie den Start von dosya bei der Systemanmeldung. Prüfen Sie den Hintergrundstart unter macOS oder Windows, damit Synchronisierungspaare ohne manuelles Öffnen bereitstehen.",
  "category": "desktop",
  "articleSlug": "desktop-launch-login",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Einstellungslabel und Registrierung des Anmeldeobjekts am 2026-10-14 anhand von `apps/desktop/src/renderer/pages/SyncPage.tsx`, `main/ipc.ts` und `main/window-show.ts` geprüft. Produktivstart weiterhin nicht erprobt.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "Desktop bei Anmeldung starten",
    "Desktop-App starten und beenden",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "c57b16ce234b0f25f132364e4d4ecd3a1653c7035cc7d4bdbf2a9f018e560bb2"
}
---
Aktivieren Sie **Bei Anmeldung starten**, wenn dieser Computer dosya nach der Betriebssystemanmeldung automatisch starten soll. Unter macOS und Windows erfolgt der Start bewusst im Hintergrund, damit die Synchronisierung starten kann, ohne das Hauptfenster in den Vordergrund zu holen.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" alt="Desktop-Schritte zum Aktivieren von Launch at login und Prüfen des dosya-Hintergrundstarts nach erneuter Anmeldung." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Aktivieren Sie das Anmeldeobjekt in den dosya-Einstellungen. Prüfen Sie es mit einer Systemanmeldung und sehen Sie anschließend unter Sync Overview nach. <a class="workflow-map-full" href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-launch-login-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Vor dem Start

- Melden Sie sich in der dosya-Desktop-App an und prüfen Sie, ob deren Synchronisierungspaare auf diesem Computer laufen sollen.
- Verwenden Sie das Betriebssystemkonto, für das das Anmeldeobjekt eingerichtet werden soll. Die Einstellung gilt je Computerbenutzer, nicht je dosya-Workspace.
- Die Mac-App-Store-Version benötigt macOS 13 oder neuer. Direkte macOS-Downloads und Versionen außerhalb des Apple-Stores nutzen den regulären Anmeldehelfer.
- Speichern Sie offene Arbeit vor der Testabmeldung. Pausieren Sie die Synchronisierung zuvor, wenn sich Dateien gerade ändern.

## Schritte

1. Öffnen Sie **Synchronisierung** in der Desktop-Seitenleiste, wählen Sie **Einstellungen** und scrollen Sie zu **Desktop-App**.
2. Aktivieren Sie **Bei Anmeldung starten**. Darunter steht **dosya bei der Anmeldung automatisch starten**. Der Schalter wirkt sofort. Die separate Schaltfläche **Einstellungen speichern** speichert Synchronisierungswerte wie Parallelität und ist für die Startregistrierung nicht nötig.
3. Verlassen Sie die Einstellungen und öffnen Sie sie erneut. Prüfen Sie, ob der Schalter eingeschaltet bleibt. Die App liest den Zustand vom Betriebssystem zurück. Ein ausgeschalteter Schalter bedeutet, dass die Registrierung nicht übernommen wurde.
4. Melden Sie sich von der Betriebssystemsitzung ab und wieder an. Unter macOS und Windows bleibt das Hauptfenster beim automatischen Start verborgen.
5. Öffnen Sie dosya über das Symbol im Infobereich oder der Menüleiste. Prüfen Sie unter **Synchronisierung → Übersicht** den Zustand jedes Synchronisierungspaars. **Synchronisiert**, **Läuft**, **Pausiert**, **Offline**, **Wartet**, **Aktion erforderlich** und **Berechtigung nötig** sind unterschiedliche Zustände. Automatischer Start hebt keine Pause und keinen Fehler auf.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="dosya-Desktop-Workspace nach automatischem Start mit Navigation zu Sync Overview und dem Status der Synchronisierungspaare." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Öffnen Sie nach der Anmeldung die im Hintergrund laufende App. Prüfen Sie den Workspace, bevor Sie sich auf automatische Synchronisierung verlassen. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

dosya startet einmal nach der Betriebssystemanmeldung. Unter macOS oder Windows bleibt die App bis zum Öffnen im Infobereich oder der Menüleiste. Bestehende aktivierte Synchronisierungspaare stehen dem Synchronisierungsmodul bereit. Modus, Berechtigungen, Akkueinstellung, Netzwerk und gespeicherte Pausen gelten weiter. Das Aktivieren des Starts erstellt kein neues Paar und verschiebt selbst keine Datei.

Schalten Sie **Bei Anmeldung starten** später aus, betrifft das nur künftige Systemanmeldungen. Der Prozess läuft weiter. Gespeicherte Synchronisierungspaare bleiben aktiviert, die dosya-Sitzung bleibt gültig und lokale sowie Cloud-Inhalte bleiben erhalten.

## Fehlerbehebung

**Der Schalter für automatischen Start fehlt.** Die Mac-App-Store-Version kann ihren erforderlichen Dienst unter macOS 12 nicht registrieren und blendet den Schalter aus. Aktualisieren Sie auf macOS 13 oder neuer oder öffnen Sie dosya nach der Anmeldung manuell.

**Der Schalter bleibt nicht eingeschaltet.** Das Betriebssystem meldet das Anmeldeobjekt nicht als aktiv. Prüfen Sie dessen Einstellungen für Anmeldeobjekte oder Start-Apps sowie die Geräterichtlinie. Wiederholen Sie dann die Aktion in der App.

**Die Synchronisierung bleibt pausiert.** Eine manuelle globale Pause bleibt bestehen. Wählen Sie **Alle fortsetzen**. Eine zeitlich begrenzte Pause von 30 Minuten, 1 Stunde, 4 Stunden oder 8 Stunden endet zum gespeicherten Zeitpunkt. Der Start hebt sie nicht auf.

**Die App öffnet sich nach der Anmeldung im Vordergrund.** Die unterstützten Startwege unter macOS und Windows senden ein Signal zum Hintergrundstart. Prüfen Sie, ob das registrierte Anmeldeobjekt dosya gestartet hat oder eine andere Verknüpfung bzw. ein Startprogramm.

## Weitere Anleitungen

- [Desktop-App installieren](/desktop/install-and-sign-in)
- [Desktop-Synchronisierung untersuchen](/desktop/sync-issues)

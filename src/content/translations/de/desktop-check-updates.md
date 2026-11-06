---
{
  "articleId": "hc-desktop-check-updates",
  "locale": "de",
  "revision": 1,
  "title": "Nach Updates für die Desktop-App suchen",
  "summary": "Prüfen Sie die direkt heruntergeladene Desktop-App auf Updates, verfolgen Sie den Download und installieren Sie unter Windows, macOS oder Linux, ohne Arbeit zu verlieren.",
  "category": "desktop",
  "articleSlug": "desktop-check-updates",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/updater.ts, apps/desktop/src/main/update-install.ts und apps/desktop/src/main/update-install.test.ts geprüft. Aktuelle Steuerelemente und Statusmeldungen, Beendigungsschutz bei ungespeicherten Editorinhalten, Anzeige des Linux-AppImage zur manuellen Installation, Start-/Vierstundenprüfungen und Absturzschleifenschutz untersucht. Produktive Update-Feeds und Installer nicht aufgerufen; keine Produktivaktion ausgeführt.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "Desktop auf Updates prüfen",
    "Desktop-App starten und beenden",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 8,
  "sourceHash": "bca5e253f1b46da2512843e88eb7b1432ea507c076f5ac2472d9520e3b9b77ab"
}
---
Eine direkt heruntergeladene dosya-App prüft den dosya-Update-Feed automatisch und auf Anfrage. Starten Sie die manuelle Prüfung unter **Profil → Über**. Store-Versionen blenden diese Steuerelemente aus und erhalten Updates über ihren Store.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" alt="Update der direkt heruntergeladenen Desktop-App: Prüfung, Download, Neustart und Versionskontrolle." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verfolgen Sie den aktuellen Update-Status. Installieren Sie erst, wenn laufende Übertragungen einen sicheren Stand erreicht haben. <a class="workflow-map-full" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Öffnen Sie **Profil → Über**. Prüfen Sie vor der Update-Suche App-Namen und aktuelle **Version {version}**.
- Speichern Sie Editorinhalte und warten Sie vor dem Neustart, bis Uploads, Downloads und Synchronisierungsänderungen einen sicheren Stand erreicht haben. Updates stehen angemeldeten Konten aller Tarife offen und benötigen keine Workspace-Rolle.
- Diese Anleitung gilt für direkte Downloads unter Windows, macOS und Linux. Store-Versionen blenden die Update-Steuerelemente aus. Für Microsoft Store, Mac App Store oder Snap lesen Sie die Anleitung zum Update-Kanal.
- Ermöglichen Sie Netzwerkzugriff auf **api.dosya.dev**. Die gepackte App prüft den Feed 5 Sekunden nach jedem Start. Außerhalb des Absturzschleifenschutzes prüft sie im Betrieb zusätzlich alle 4 Stunden.

## Schritte

1. Wählen Sie unter **Profil → Über** die Aktion **Nach Updates suchen**. Der Status wechselt zu **Prüfung läuft…**.
2. Ist ein Update verfügbar, erscheint **Download läuft: {percent} %**. Warten Sie, bis der Download abgeschlossen ist.
3. Prüfen Sie unter Windows oder macOS, ob alle Editorinhalte gespeichert sind. Wählen Sie dann **Installieren, neu starten** und folgen Sie der Abfrage zu ungespeicherter Arbeit. Beim Installationsbeginn erscheint **Version {version} wird installiert. dosya wird gleich neu gestartet.**. Die App schließt sich, installiert und startet neu.
4. Wählen Sie bei einem Linux-AppImage **Datei anzeigen**. Der Status erklärt, dass die heruntergeladene Version manuell installiert werden muss. Ersetzen Sie das aktive AppImage, sorgen Sie für dessen Ausführungsberechtigung und starten Sie die neue Datei.
5. Kehren Sie nach dem Neustart zu **Profil → Über** zurück. Prüfen Sie, ob **Version {version}** die gewünschte Version zeigt und die Synchronisierungspaare wieder den erwarteten Zustand haben.
6. Bei **Sie verwenden die neueste Version.** ist kein Neustart nötig. Bei **Update nicht möglich: {message}** notieren Sie die Meldung vor dem nächsten Versuch.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="dosya-Desktop-Workspace zur Prüfung von installierter Version und Synchronisierung nach dem Neustart." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie nach der Installation denselben Workspace. Prüfen Sie App-Version und Zustand der Synchronisierung. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Status, Zeitabstände und Schutzmaßnahmen

Unter **Profil → Über** zeigt die Update-Schaltfläche **Nach Updates suchen**, **Prüfung läuft…**, **Download läuft: {percent} %** oder **Installieren, neu starten**. Der Statusbereich meldet **Version {version} kann jetzt installiert werden**, **Sie verwenden die neueste Version.** oder **Update nicht möglich: {message}**. Unter Linux erscheint **Datei anzeigen** mit dem Hinweis auf manuelle Installation. Diese Seite bietet keine Liste früherer Versionen.

Vor dem Neustart unter Windows oder macOS prüft die App auf ungespeicherte Editorinhalte. Die Abfrage bietet **Weiter bearbeiten** oder **Trotzdem beenden**. Wählen Sie **Weiter bearbeiten**, speichern Sie Ihre Arbeit und versuchen Sie es erneut. Blockiert ein Fenster die Installation weiter, kann ein Überwachungsmechanismus es nach 15 Sekunden zwangsweise schließen. Linux zeigt stattdessen das heruntergeladene AppImage zum manuellen Ersetzen an.

Der Absturzschleifenschutz prüft die letzten Starts. Liegen drei frühere Startprotokolle noch innerhalb von 30 Sekunden, deaktiviert der nächste Start den automatischen Download und die Installation sowie nur die wiederkehrende Vierstundenprüfung. Die Prüfung fünf Sekunden nach dem Start läuft weiterhin. Nach 60 Sekunden im stabilen Betrieb wird der Eintrag gelöscht. Eine manuelle Diagnose ist sicherer als wiederholte Neustarts einer abstürzenden Version.

## Fehlerbehebung

- **Update nicht möglich: {message}** enthält den Fehlertext des Updaters. Prüfen Sie den Netzwerkzugriff auf den Update-Feed, notieren Sie die Meldung und versuchen Sie es einmal erneut.
- Fehlt **Installieren, neu starten**, warten Sie auf den Bereit-Status. Store-Versionen blenden die Steuerelemente für direkte Updates aus.
- Wählen Sie unter Linux **Datei anzeigen**, ersetzen Sie das aktive AppImage und sorgen Sie für die Ausführungsberechtigung. Starten Sie die neue Datei, bevor Sie die vorherige löschen.
- Informationen zur Version finden Sie über **Versionshinweise** unter dosya.dev/changelog.

## Erwartetes Ergebnis

Die direkt heruntergeladene App meldet **Sie verwenden die neueste Version.** oder lädt das Update für die installierte Plattform herunter. Windows und macOS installieren und öffnen die neue Version. Linux zeigt das AppImage zum manuellen Ersetzen an. Prüfen Sie die Version abschließend unter **Profil → Über**.

## Weitere Anleitungen

- [Desktop-App installieren](/desktop/install-and-sign-in)
- [Desktop-Synchronisierung untersuchen](/desktop/sync-issues)

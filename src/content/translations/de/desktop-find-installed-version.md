---
{
  "articleId": "hc-desktop-find-installed-version",
  "locale": "de",
  "revision": 1,
  "title": "Die installierte Dosya-Desktop-Version ermitteln",
  "summary": "Ermitteln Sie die genaue Dosya-Desktop-Version, den Vertriebskanal, die Systemarchitektur, die Engine-Versionen, das angemeldete Konto und die aktuelle Synchronisierungsübersicht.",
  "category": "desktop",
  "articleSlug": "desktop-find-installed-version",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Im lokalen Quellcode unter apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/about-window.ts und apps/desktop/src/main/menu-template.ts geprüft. Die veröffentlichten Desktop-Pakete wurden nicht in Produktion gestartet.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "Installierte Desktop-Version ermitteln",
    "Desktop-App: Start, Betrieb und Beenden",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c0c19c101223a82fa57786f36a1b582ea2c0dfd51eee5292fa0ee8f7ceb30f6"
}
---
**Über dosya** ist die maßgebliche App-Ansicht für den laufenden Client. Sie unterscheidet App-Version und Vertriebskanal und bietet einen kopierbaren Infoblock für den Support.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" alt="Vier Felder: About dosya öffnen, laufende Version ablesen, installierten Channel bestimmen und Copy Details mit Copied bestätigen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bestimmen Sie unter About dosya das laufende Programm und die Zuständigkeit für Updates. Kopieren Sie den Support-Infoblock in eine private Notiz. <a class="workflow-map-full" href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Start**

- Öffnen Sie den laufenden Desktop-Client, dessen Version Sie benötigen. Verlassen Sie sich nicht auf einen Installernamen oder einen alten Download.
- Diese lokale Abfrage erfordert weder Workspace-Rolle noch Update-Prüfung oder Änderung in Produktion.

## Schritte

1. Wählen Sie **Über dosya** im Anwendungsmenü. Das eigene Fenster misst 400 mal 540 Pixel und öffnet sich über dem Hauptfenster, sofern dieses existiert.
2. Lesen Sie die erste Zeile `Version _version_`. Sie kennzeichnet das aktuell laufende Programm, auch nach abgeschlossenem Update.
3. Lesen Sie **Kanal**: **Direkter Download**, **Mac App Store**, **Microsoft Store** oder **Snap Store**. Diese Zeile gehört zu den geladenen Angaben unter Über dosya und ist keine optionale Versionskennzeichnung.
4. Notieren Sie **System** für Plattform und CPU-Architektur sowie **Engine** für Electron- und Chromium-Versionen. Benötigt der Support die Kernel-Version, nutzen Sie die Diagnosedaten des Fehlerberichts.
5. Prüfen Sie **Angemeldet als** und **Synchronisierung**, um die Version der beobachteten Sitzung zuzuordnen. Die Synchronisierung kann **Keine Ordner**, **Pausiert**, Fehler, laufende Synchronisierung, nicht synchronisierte Dateien oder **Alles synchronisiert** melden.
6. Wählen Sie **Details kopieren**. Prüfen Sie, dass 1,5 Sekunden lang **Kopiert** erscheint. Fügen Sie den Block in eine private Notiz oder einen Support-Bericht ein. Entfernen Sie unnötige Kontodaten.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktopübersicht hinter dem About-Fenster für den gerade bestimmten installierten Client." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie Über dosya im laufenden Client, damit die notierte Version zum aktuell genutzten Programm gehört. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die kopierte Notiz kennzeichnet die laufende Dosya-Version, den Kanal, die Systemarchitektur, die Engines, das Konto und die Synchronisierungsübersicht. Die optionale Zeile **Speicherort im Finder** kann auch den Speicherort der macOS-App kennzeichnen.

Lädt Über dosya nicht, notieren Sie die noch sichtbaren Angaben. Nutzen Sie **Hilfe → Problem melden…** für Diagnosedaten. Ersetzen Sie die Version des laufenden Programms nicht durch die eines heruntergeladenen Installers.

## Verwandte Anleitungen

- [Desktop-App installieren und anmelden](/desktop/install-and-sign-in)
- [Nach Desktop-Updates suchen](/desktop/desktop-check-updates)


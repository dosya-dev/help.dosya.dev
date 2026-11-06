---
{
  "articleId": "hc-desktop-store-updates",
  "locale": "de",
  "revision": 1,
  "title": "Ein Update aus einem App-Store installieren",
  "summary": "Aktualisieren Sie Microsoft-Store-, Mac-App-Store- oder Snap-Installationen über ihren Store. Prüfen Sie danach die installierte dosya-Version und die Synchronisierung.",
  "category": "desktop",
  "articleSlug": "desktop-store-updates",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal anhand von apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/renderer/lib/store-surfaces.ts, apps/desktop/src/main/distribution.ts und apps/desktop/src/main/updater.ts geprüft. Store-Steuerelemente, Kanalerkennung und Update-Handler untersucht. Produktive Stores nicht geöffnet; keine Produktivaktion ausgeführt.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "Desktop-Updates aus dem Store",
    "Desktop-App starten und beenden",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 8,
  "sourceHash": "1643431a3d5223586f8f3813074cd8fe7a1b3ca04c4d5115e0b5412805df6aff"
}
---
Microsoft-Store-, Mac-App-Store- und Snap-Installationen werden vom Store verwaltet. In diesen Versionen deaktiviert dosya den eigenen Updater, damit nicht zwei Update-Systeme dieselbe Installation gleichzeitig ersetzen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" alt="Desktop-Updates über Microsoft Store, Mac App Store und Snap." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nutzen Sie die unter About dosya angezeigte Store-Aktion. Kehren Sie anschließend zurück und prüfen Sie die installierte Version. <a class="workflow-map-full" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Öffnen Sie **Über dosya** und lesen Sie **Kanal** und **Version**, um Ihre Installation einzuordnen. Microsoft-Store- und Mac-App-Store-Versionen bieten eine Aktion zur Update-Seite ihres Stores. Snap bietet keine Store-Aktion in der App.
- Speichern Sie offene Arbeit und lassen Sie laufende Übertragungen vor dem Store-Update abschließen.
- Updates über den Store erfordern keinen bestimmten dosya-Tarif und keine Workspace-Rolle. Das Store-Konto des Betriebssystems, Verwaltungsrichtlinien und Paketmanager-Berechtigungen bestimmen, ob die Installation erlaubt ist.
- Überschreiben Sie die Store-Version nicht mit einem direkten Download. Store-Versionen verbergen die Steuerelemente für direkte Updates unter **Profil → Über**.

## Schritte

1. Notieren Sie unter **Über dosya** die angezeigte **Version** und den **Kanal**.
2. Wählen Sie für Microsoft Store **Microsoft Store öffnen**. dosya öffnet die Store-Update-Seite. Suchen Sie dort nach Updates und installieren Sie den dosya-Eintrag.
3. Wählen Sie für Mac App Store **Mac App Store öffnen**. dosya öffnet die Update-Seite des App Store. Installieren Sie die verfügbare dosya-Version mit der Apple ID, der die App gehört.
4. Für Snap Store gibt es keine Store-Schaltfläche. Snapd aktualisiert installierte Snaps nach eigenem Zeitplan. Für ein sofortiges Update führen Sie **snap refresh dosya** im Terminal mit den erforderlichen Berechtigungen aus.
5. Warten Sie auf den Abschluss im Store oder Terminal. Beenden Sie dosya vollständig und öffnen Sie die App erneut, falls die Plattform sie nicht neu startet.
6. Öffnen Sie erneut **Über dosya** und vergleichen Sie **Version** mit dem vor dem Update notierten Wert.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Erneut geöffneter dosya-Desktop-Workspace zur Prüfung der Store-Version und fortgesetzter Dateiaktivität." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie die neue Version in dosya und kontrollieren Sie den erwarteten Workspace und die Übertragungen. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Was der Store steuert

Eine Store-Version meldet intern **store-managed**. Die appinternen Aktionen zum Prüfen, Installieren und Anzeigen der Update-Datei haben keine Wirkung. Der Updater kontaktiert den dosya-Feed für ausführbare Dateien nicht. Microsoft-Store- und Mac-App-Store-Versionen können ihre nativen Update-Seiten öffnen. Snap nutzt snapd und bietet keine anklickbare Seite.

Der Store bestimmt Downloadgröße, Auslieferungszeitpunkt, Bestätigungsabfragen, Verfügbarkeit älterer Versionen zur Wiederherstellung und mögliche Sperren durch eine Organisation. dosya zeigt die installierte Version, kann aber eine verzögerte Store-Auslieferung nicht beschleunigen.

## Fehlerbehebung

- Ist die neue Version nach der Store-Aktion nicht verfügbar, starten Sie dosya vollständig neu und prüfen Sie erneut **Über dosya**, bevor Sie von einem Installationsfehler ausgehen.
- Öffnet sich Microsoft Store oder Mac App Store ohne dosya-Update, laden Sie die Update-Liste neu. Prüfen Sie, ob die App mit demselben Store-Konto installiert wurde. Eine gestaffelte Auslieferung ist für dieses Gerät möglicherweise noch nicht verfügbar.
- Meldet **snap refresh dosya** fehlende Berechtigung, nutzen Sie das genehmigte Verwaltungsverfahren des Computers. Ersetzen Sie den Snap nur durch ein AppImage, wenn Sie bewusst den Vertriebskanal wechseln möchten.
- Zeigt die Seite Steuerelemente für direkte Downloads, wurde die Installation als **direct** erkannt. Nutzen Sie die Anleitung für direkte Updates.
- Ändert sich die Version, aber die Synchronisierung bleibt gestoppt, öffnen Sie den betreffenden Workspace und untersuchen Sie die Synchronisierung separat. Die Store-Installation verändert keine Cloud-Dateien.

## Erwartetes Ergebnis

Der zuständige Store ersetzt das App-Paket und die Seite About dosya zeigt die installierte Version. Bestehende Cloud-Daten bleiben im Konto. Für die Rückkehr zur vorherigen Version gelten die Store-Regeln. Sichern Sie nicht synchronisierte lokale Arbeit vor jedem Paketaustausch.

## Weitere Anleitungen

- [Desktop-App installieren](/desktop/install-and-sign-in)
- [Desktop-Synchronisierung untersuchen](/desktop/sync-issues)

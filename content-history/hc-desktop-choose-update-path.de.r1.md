---
{
  "articleId": "hc-desktop-choose-update-path",
  "locale": "de",
  "revision": 1,
  "title": "Den passenden Update-Weg für die Desktop-App wählen",
  "summary": "Nutzen Sie für den installierten Dosya-Vertriebskanal den passenden Update-Weg: direkter Download, Microsoft Store, Mac App Store, Snap oder Linux-AppImage. Vermischen Sie die Quellen nicht.",
  "category": "desktop",
  "articleSlug": "desktop-choose-update-path",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/desktop/src/main/distribution.ts, apps/desktop/src/main/updater.ts, apps/desktop/src/main/update-install.ts, apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/renderer/lib/store-surfaces.ts und apps/desktop/src/main/menu-template.ts geprüft. Untersucht: direkte Update-Steuerung unter Profil → Über, separate Store-Aktionen unter Über dosya, Snap-Verhalten, Beenden-Schutz beim Installieren und plattformspezifische Update-Wege. Store-Seiten, Live-Update-Feeds und Produktionsinstaller wurden nicht geöffnet.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "Desktop-Update-Weg wählen",
    "Desktop-App: Start, Betrieb und Beenden",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "0bdc90ef1551c5206957cf7f1d80f3ec3bed671a7dc3c0066b1a85d7378a30e2"
}
---
Dosya wählt den Update-Weg nach dem installierten Vertriebskanal. Lesen Sie zuerst **Kanal** unter **Über dosya**: Direkte Builds nutzen Dosyas Updater, Microsoft-Store- und Mac-App-Store-Builds ihren jeweiligen Store. Snap-Updates laufen in der Snap-Installationsumgebung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" alt="Vier Felder: Version und Channel unter About dosya ablesen, einen Direct download-Build prüfen, ein Linux-AppImage ersetzen und den zuständigen App-Store öffnen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie zuerst den installierten Kanal. Nutzen Sie dann den passenden Update-Weg: direkt, per AppImage oder über den Store. <a class="workflow-map-full" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Start**

- Öffnen Sie **Über dosya** und lesen Sie **Kanal**. Der Wert ist **Direkter Download**, **Microsoft Store**, **Mac App Store** oder **Snap Store**.
- Speichern Sie offene Änderungen vor jedem Installationsneustart direkter Windows- oder macOS-Builds. Für die Prüfung oder ein Update des Desktop-Clients ist weder eine Workspace-Rolle noch ein bezahlter Tarif erforderlich.

## Schritte

1. Öffnen Sie **Über dosya** im Anwendungsmenü. Notieren Sie **Version** und **Kanal**. Sie kennzeichnen den ausgelieferten Build, nicht Ihren Workspace oder Ihr Konto.
2. Bei **Direkter Download** öffnen Sie **Profil → Über** und wählen Sie **Nach Updates suchen**. Warten Sie auf Prüfung und Download des Updates.
3. Speichern Sie bei direkten Windows- oder macOS-Builds alle Editoränderungen. Wählen Sie **Installieren, neu starten** und beachten Sie die Bestätigung zu ungespeicherter Arbeit. Die App schließt sich und öffnet sich nach der Installation wieder.
4. Wählen Sie bei einem direkten Linux-AppImage **Datei anzeigen**, sobald das Update bereitsteht. Ersetzen Sie das alte AppImage manuell, behalten Sie die Ausführungsberechtigung bei und starten Sie den Ersatz.
5. Bei **Microsoft Store** oder **Mac App Store** öffnen Sie **Über dosya** und wählen Sie **Microsoft Store öffnen** oder **Mac App Store öffnen**. Der Store verwaltet seinen Build. Unter Profil → Über ist die direkte Update-Steuerung ausgeblendet.
6. Führen Sie bei **Snap Store** `snap refresh dosya` in der Snap-Installationsumgebung aus. Snap bietet keine Update-Aktion in der App.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktopübersicht zur Prüfung nach dem Update, ob sich das erwartete Konto und der Workspace wieder öffnen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Öffnen Sie Dosya nach dem Update über den passenden Vertriebskanal erneut. Prüfen Sie, dass der Client zu einem nutzbaren Workspace zurückkehrt. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

**Kanal** unter **Über dosya** kennzeichnet den installierten Vertriebskanal. Direkte Windows- und macOS-Builds öffnen sich mit der neuen Version. Linux startet das ersetzte AppImage. Jeder Store meldet sein eigenes Update-Ergebnis.

Fehlt das erwartete Bedienelement, prüfen Sie **Über dosya** und **Profil → Über**. Microsoft-Store- und Mac-App-Store-Builds zeigen Store-Schaltflächen unter Über dosya. Im Profil ist die direkte Update-Steuerung ausgeblendet. Snap bietet keine Update-Aktion in der App.

## Verwandte Anleitungen

- [Desktop-App installieren und anmelden](/desktop/install-and-sign-in)
- [Nach Desktop-Updates suchen](/desktop/desktop-check-updates)


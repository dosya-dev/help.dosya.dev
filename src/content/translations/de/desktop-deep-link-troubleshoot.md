---
{
  "articleId": "hc-desktop-deep-link-troubleshoot",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-Deep-Link: Fehler beheben",
  "summary": "Prüfen Sie Dosyas Anmelde- und Synchronisierungsordnerlinks unter macOS, Windows und Linux. Nicht unterstützte, abgelaufene oder unsichere Ziele werden abgewiesen.",
  "category": "desktop",
  "articleSlug": "desktop-deep-link-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/desktop/src/main/deep-link.ts, apps/desktop/src/main/deep-link-path.ts, apps/desktop/src/main/index.ts, apps/desktop/build/installer.nsh und apps/desktop/tests/e2e/deep-link-protocol.spec.ts geprüft. Produktions-OAuth-Callbacks und die Protokollregistrierung im Betriebssystem wurden nicht getestet.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "Desktop-Deep-Link: Fehler beheben",
    "Desktop-Navigation und Mitteilungen",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "33c143526e88f88c16fab0c7462e0bd5972a78b69949bb8076dd8a5c5492ab75"
}
---
Nutzen Sie den kanonischen Link `dosya://auth/callback` zur Authentifizierung und `dosya://sync?path=…` für einen lokalen Synchronisierungsordner. Nicht unterstützte Ziele haben keinen Browser-Ersatzweg. Klären Sie zuerst, welcher Link nicht funktioniert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" alt="Vier Felder: Deep-Link einordnen, Betriebssystemübergabe an den installierten Build wiederholen, abgelaufenen Callback neu starten und sicheren absoluten Synchronisierungspfad prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Unterscheiden Sie Protokollübergabe, einmalig nutzbaren Anmeldestatus und strenge Prüfung des Synchronisierungspfads. <a class="workflow-map-full" href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-deep-link-troubleshoot-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Vor dem Start**

- Halten Sie den vollständigen Link privat. Ein Anmelde-Callback kann ein Token enthalten.
- Stellen Sie sicher, dass Dosya installiert ist. Synchronisierungsaktivitäten erfordern eine Anmeldung. Der Anmelde-Callback selbst gehört zum Anmelden.

## Schritte

1. Vergleichen Sie den Link mit den kanonischen Formen `dosya://auth/callback?token=…&state=…` und `dosya://sync?path=…`. Der Client verarbeitet Anmelde- und Synchronisierungsziele. Nutzen Sie beim Erstellen oder erneuten Aufrufen diese dokumentierten Formen.
2. Startet nichts, öffnen Sie Dosya einmal und versuchen Sie es erneut. Ausgelieferte Builds registrieren das Schema. Windows repariert beim Start zusätzlich die Protokollzuordnung. macOS nutzt `open-url`, Windows/Linux erhalten URL-Argumente.
3. Starten Sie bei einem Anmelde-Callback die Anmeldung neu, statt eine alte URL erneut zu nutzen. Der Callback benötigt den ausstehenden, einmalig nutzbaren `state`. Ein fehlender oder unpassender Wert wird abgewiesen.
4. Prüfen Sie nach einem gültigen Callback, dass der Client die angemeldete Übersicht erreicht. Das Sitzungscookie gilt 30 Tage. Fügen Sie das Callback-Token keinem Bericht hinzu.
5. Prüfen Sie beim Synchronisierungslink, dass `path` einen bestehenden absoluten Ordnerpfad benennt. Der dekodierte Wert darf höchstens 1.000 Zeichen und keine Steuerzeichen, NUL oder `..`-Pfadsegmente enthalten.
6. Rufen Sie den geprüften Link erneut auf. Prüfen Sie, dass Dosya `/sync?localPath=…` öffnet. Links beim Kaltstart warten auf den Renderer. Nicht unterstützte oder fehlerhafte Ziele werden nicht ersatzweise zum Browser umgeleitet.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktopübersicht nach gültigem Anmelde-Callback oder vor dem Öffnen eines unterstützten Synchronisierungsordnerlinks." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie unterstützte benutzerdefinierte Links am erreichten angemeldeten App-Zustand, nicht am Browser-Tab. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ein gültiger Callback schließt die ausstehende Anmeldung ab. Ein gültiger Synchronisierungslink öffnet die Seite Synchronisierung mit dem geprüften lokalen Ordner. Mehrfach kodierte Pfade werden vor der Abweisung höchstens fünfmal dekodiert.

Öffnet das Betriebssystem nach einmaligem Dosya-Start ein anderes Programm oder nichts, reparieren Sie den ausgelieferten Client für Ihr System oder installieren Sie ihn neu. Die App bietet keinen Ersatzweg „Im Browser öffnen“.

## Verwandte Anleitungen

- [Desktop-Infobereich nutzen](/desktop/desktop-system-tray)
- [Nach Desktop-Updates suchen](/desktop/desktop-check-updates)


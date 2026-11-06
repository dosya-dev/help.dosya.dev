---
{
  "articleId": "hc-mobile-backup-charging",
  "locale": "de",
  "revision": 1,
  "title": "Fotosicherung beim Aufladen ausführen",
  "summary": "Nutzen Sie „Nur beim Aufladen“ für automatische Sicherungen. Erfahren Sie, welche Regel ein manueller Lauf umgeht und wie die fünfminütige Ladepause funktioniert.",
  "category": "files",
  "articleSlug": "mobile-backup-charging",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/policy.ts, apps/mobile/src/backup/orchestrator.ts und apps/mobile/app/(tabs)/backup.tsx geprüft. Produktivverhalten nicht erprobt; Veröffentlichung dieser Fassung steht aus. Gezielte Beschriftungsprüfung am 2026-10-23: apps/mobile/src/backup/ui/CoverageRing.tsx verwendet common.action.startBackup (Start backup) für den manuellen Start; Verhalten unverändert.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "mobile Sicherung beim Aufladen",
    "mobile Sicherung steuern",
    "dosya-Hilfe",
    "Dateiübertragung"
  ],
  "sourceRevision": 7,
  "sourceHash": "104db1ca23abb4f97bb0fc4328d0ac5272933a2fd3f10335132986f0939a86e0"
}
---
**Nur beim Aufladen** steuert automatische Starts und Ladepausen während eines Laufs. Ein manueller Test mit **Sicherung starten** umgeht diese Ladepflicht für den aktuellen Sicherungslauf.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" alt="Vier Schritte im hellen Design: mobile Sicherungseinstellungen, Laderegel, Prüfung des Sicherungszustands und erneutes Laden." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Darstellung zeigt, wie Sie die mobilen Sicherungseinstellungen öffnen, die Laderegel ändern, den Hinweis zum Pausieren prüfen und die Ansicht erneut öffnen. <a class="workflow-map-full" href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Regel für automatische Starts festlegen**

Die automatische Sicherung prüft auch die Verbindung, **Nur WLAN** und ohne Stromanschluss einen Mindestladestand von 20 %. Dieser gilt beim Start. Ein Sicherungslauf pausiert nicht allein, weil der Akkustand von 20 % auf 19 % fällt.

## Schritte

1. Öffnen Sie die mobile App, wählen Sie den richtigen Workspace und öffnen Sie **Sicherungseinstellungen**.
2. Aktivieren Sie unter **Sicherungszeitpunkt** die Einstellung **Nur beim Aufladen**. Lassen Sie **Automatische Sicherung** aktiviert, wenn geplante Sicherungen nach dieser Regel starten sollen.
3. Trennen Sie vor einem automatischen Start die Stromversorgung und prüfen Sie, ob der Start ausbleibt. Die Regel meldet **waiting-for-charge**; die aktive Sicherungsansicht zeigt **Pausiert bis zum Aufladen**.
4. Schließen Sie ein Ladegerät an, das vom Gerät erkannt wird. Netzwerk- und Mediathekszugriff müssen verfügbar bleiben. Das Betriebssystem bestimmt den nächsten Hintergrundtermin. Laden garantiert keinen sofortigen Start.
5. Trennen Sie während eines kleinen automatischen Sicherungslaufs die Stromversorgung. Die Uploadsteuerung wechselt zu **Pausiert bis zum Aufladen** und wartet bis zu fünf Minuten. Ohne erneute Stromversorgung endet der Lauf geordnet. Offene Einträge im Sicherungsregister können in späteren Sicherungsläufen weiterverarbeitet werden.


**Ausnahme für manuelle Sicherungsläufe**

**Sicherung starten** umgeht die Ladepflicht für diesen Sicherungslauf, ohne die gespeicherte Einstellung zu ändern. So können Sie bewusst ohne Stromanschluss fortfahren. Auch eine einmalige Mobilfunkausnahme für die WLAN-Beschränkung kann angeboten werden. Lesen Sie die Abfrage, bevor Sie fortfahren.

Anhalten oder Zeitablauf löscht keine ungesicherten Quellmedien. Prüfen Sie die gesicherten Dateien unter **Dateien**, bevor Sie die Funktion zum Löschen nach der Sicherung nutzen oder Originale selbst entfernen.

## Erwartetes Ergebnis

Automatische Sicherungen starten entsprechend der gespeicherten Laderegel. Ein unterbrochener Lauf zeigt die Ladepause und endet nach fünf Minuten. Die manuelle Sicherung bleibt eine ausdrückliche Ausnahme.

## Weitere Anleitungen

- [Mobile Sicherung einrichten](/files/mobile-photo-backup)
- [Sicherungseinstellungen ändern](/files/mobile-backup-settings)

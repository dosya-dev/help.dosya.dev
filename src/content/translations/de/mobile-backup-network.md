---
{
  "articleId": "hc-mobile-backup-network",
  "locale": "de",
  "revision": 1,
  "title": "WLAN oder Mobilfunk für die Sicherung wählen",
  "summary": "Steuern Sie Mobilfunk, WLAN, Ladepflicht und das Verhalten bei niedrigem Akkustand. Eine Ausnahme für einen Lauf ändert die Regeln späterer automatischer Sicherungen nicht.",
  "category": "files",
  "articleSlug": "mobile-backup-network",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/mobile/app/backup-settings.tsx, app/(tabs)/backup.tsx, src/backup/policy.ts, background.ts, orchestrator.ts, upload/pacing.ts und gezielten Tests geprüft. Keine Produktionsinstanz wurde abgefragt; Veröffentlichung steht aus. Gezielte Beschriftungsprüfung am 2026-10-23: apps/mobile/src/backup/ui/CoverageRing.tsx nutzt common.action.startBackup (Start backup) für den manuellen Start; Verhalten unverändert.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "Netzwerk der mobilen Sicherung",
    "Fotosicherung über WLAN",
    "Sicherung über Mobilfunk",
    "Cloud-Speicher",
    "Dateisicherung"
  ],
  "sourceRevision": 7,
  "sourceHash": "d34974b68d3e9fa0237616ab2b9afb76646ac08578b89246374440882eb69194"
}
---
Die Regeln der mobilen Sicherung bestimmen, ob ein automatischer Sicherungslauf starten darf und wann eine Übertragung warten muss. Ein manueller Lauf kann eine einmalige Mobilfunk- oder Ladeausnahme nutzen, ohne künftige Automatikregeln zu lockern.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" alt="Netzwerkregeln: automatisches Warten auf WLAN und manuelle Bestätigung mobiler Daten im Vergleich." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie die festen Regeln in den Sicherungseinstellungen. Entscheiden Sie getrennt, ob ein manueller Lauf einmal davon abweichen darf. <a class="workflow-map-full" href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Einstellungen → Sicherung** und suchen Sie **Sicherungszeitpunkt**.
2. Lassen Sie **Nur WLAN** an, um automatische Starts über mobile Daten zu verhindern. Schalten Sie es nur aus, wenn regelmäßige Mobilfunknutzung in Ordnung ist. Die Änderung wird sofort gespeichert.
3. Aktivieren Sie **Nur beim Aufladen**, damit automatische Läufe auf Stromzufuhr warten. Auch ohne diesen Schalter startet ein nicht angeschlossenes Gerät unter der festen Akkugrenze von 20 % keinen neuen Lauf.
4. Kehren Sie zum Tab Sicherung zurück und prüfen Sie den Hinweistext. **Warten auf WLAN** heißt: Die Automatik pausiert im Mobilfunknetz. Bei **Sie sind offline** geht sie weiter, sobald die Verbindung zurückkehrt.
5. Für einen einmaligen Mobilfunklauf bei aktivem **Nur WLAN**: Tippen Sie auf **Sicherung starten**, prüfen Sie **Diesmal über mobile Daten sichern?** und wählen Sie **Mobile Daten nutzen**. Der Dialog erklärt die Ausnahme nur für diesen Lauf.
6. Ein manueller Start über **Sicherung starten** ignoriert für diesen Lauf auch **Nur beim Aufladen**. Das Stoppen oder das Ende der Warteschlange beendet die Ausnahme; spätere automatische Sicherungsläufe nutzen wieder die gespeicherten Schalter.

Fällt bei einem betroffenen Lauf die Verbindung, das WLAN oder die Stromzufuhr aus, pausieren Uploads mit **Offline**, **Warten auf WLAN** oder **Pausiert bis zum Aufladen**. Der Scanner wartet bis zu 5 Minuten. Bleibt der Zustand bestehen, endet der Lauf sauber; offene Einträge im Sicherungsregister bleiben ausstehend und werden später fortgesetzt.

Die 20-%-Akkuregel gilt nur vor dem Start ohne Stromanschluss. Sie unterbricht keine laufende Übertragung, wenn der Akkustand auf 19 % sinkt. Das Betriebssystem kann Hintergrundarbeit trotzdem nach eigenen Akku- und Zeitplanungsregeln verzögern oder stoppen.

Bei aktiver App nutzt Android einen Vordergrunddienst zur Datensynchronisierung für die Sicherung. Auf dem iPhone können unterstützte Uploads mit **Upload bei gesperrtem Bildschirm** an den nativen Hintergrundtransport übergeben werden. Expo Go bietet diesen nativen iOS-Transport nicht.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Dosya-Plattformkarten zum Beziehen der nativen App mit netzwerkabhängigen Sicherungseinstellungen." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Die veröffentlichte native App liefert die von diesen Einstellungen genutzten Netzwerk-, Akku- und Hintergrund-APIs. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ein automatischer Lauf beginnt nur bei erlaubter Verbindung und Stromversorgung. Ein manueller Lauf mit bestätigter Ausnahme nutzt Mobilfunk oder läuft ohne Ladegerät; **Nur WLAN** und **Nur beim Aufladen** behalten ihre gespeicherten Werte für den nächsten automatischen Lauf.

Meldet **Sicherung starten** **Erlauben Sie zuerst den Zugriff auf Fotos. Die Liste steht oben auf diesem Bildschirm.**, korrigieren Sie vor dem Netzwerktest die Mediatheksberechtigung. **Die Sicherung konnte nicht abgeschlossen werden: <message>** kennzeichnet einen Fehler auf Anfrageebene. Fehler bei Speicher, Mitgliedschaft oder Uploadberechtigung können die Automatik ebenfalls bis zur Korrektur und Wiederholung pausieren.

## Verwandte Anleitungen

- [Telefonsicherung vorrangig über WLAN starten](/files/mobile-photo-backup)
- [Alle Sicherungseinstellungen prüfen](/files/mobile-backup-settings)

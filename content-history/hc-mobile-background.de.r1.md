---
{
  "articleId": "hc-mobile-background",
  "locale": "de",
  "revision": 1,
  "title": "Pausierte mobile Hintergrundsicherung beheben",
  "summary": "Stellen Sie die Fotosicherung nach Unterbrechungen durch Berechtigungen, Netzwerk, Strom, Workspace, Speicher, manuelles Stoppen oder die Zeitplanung des Betriebssystems wieder her.",
  "category": "troubleshooting",
  "articleSlug": "mobile-background-backup",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellenprüfung am 2026-10-14 anhand von apps/mobile/src/backup/background.ts; apps/mobile/src/backup/policy.ts; apps/mobile/src/backup/settings.ts; apps/mobile/src/backup/runState.ts; apps/mobile/src/backup/ui/engineStatus.ts; apps/mobile/src/backup/ui/CoverageRing.tsx; apps/mobile/src/backup/orchestrator.ts; apps/mobile/src/backup/ledger.ts; apps/mobile/src/onboarding/permissions.ts; apps/mobile/src/upload/uploadBlock.ts. Kein Hintergrundlauf auf einem physischen Gerät durchgeführt. Nur lokale Repository-Nachweise; keine Anfrage an die Produktionsumgebung.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-progress",
    "hc-storage-usage"
  ],
  "keywords": [
    "Mobile Sicherung pausiert",
    "Fotosicherung im Hintergrund",
    "Warten auf WLAN",
    "dosya-Sicherung läuft nicht"
  ],
  "sourceRevision": 6,
  "sourceHash": "b9f19b917a473df4c9550fb7df09671ff45a29d3b96d69246b9b0d71ba3d9e77"
}
---
Prüfen Sie zuerst, ob ein Foto bei geöffneter dosya-App hochgeladen wird. Gelingt das nicht, prüfen Sie Berechtigung, Konto, Workspace, Speicher und Dateiregeln. Gelingt es, gibt es aber bei geschlossener App keinen Fortschritt, prüfen Sie die Zeitplanung und Hintergrundbeschränkungen des Betriebssystems.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" alt="Abhilfe bei mobiler Sicherung: Backup-Status prüfen, Fotozugriff und Wartezustände klären, einen Upload im Vordergrund abschließen und spätere Hintergrundstarts testen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie zuerst eine neue Cloud-Kopie. So unterscheiden Sie eine verweigerte Übertragung von einer Verzögerung durch die Zeitplanung des Betriebssystems, bevor Sie die geschlossene App testen. <a class="workflow-map-full" href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

Öffnen Sie **Sicherung** und prüfen Sie den Workspace oben. Die Beschriftung in der Mitte zeigt, was Sie als Nächstes prüfen sollten:

- **Pausiert, bis WLAN verfügbar ist**: Verbinden Sie das Gerät mit WLAN oder schalten Sie die WLAN-Beschränkung aus.
- **Pausiert bis zum Aufladen**: Schließen Sie ein Ladegerät an oder deaktivieren Sie die Ladepflicht.
- **Pausiert (offline)**: Stellen Sie vor dem Wiederholen die Netzwerkverbindung wieder her.
- **Abkühlphase…**: Entlasten Sie das Gerät und lassen Sie es abkühlen. Der Lauf kann automatisch weitergehen.
- **Pausiert** mit **Zum Wiederholen tippen**: Ein blockierender Uploadzustand wurde gespeichert. Beheben Sie die angezeigte Ursache und tippen Sie einmal zum Entsperren und Wiederholen.
- **Bereit**: Die Automatik ist aus. Aktivieren Sie sie oder starten Sie manuell.
- **Geschützt**: Die Sicherung ist aktiviert und ruht. Prüfen Sie Sicherungsabdeckung und letzte Aktivität. Eine ständige Uploadanzeige ist nicht zu erwarten.

Haben Sie zuvor **Sicherung anhalten** gewählt, bleiben automatische Auslöser gestoppt, bis Sie wieder starten. Ein Neustart der App allein hebt diese Wahl nicht auf.

## Fotozugriff und Auswahl korrigieren

dosya muss Fotos oder Videos lesen dürfen, um sie hochzuladen. Gewähren Sie in den App-Einstellungen des Betriebssystems Zugriff auf Photos/Media. Auf dem iPhone sichert **Limited Access** nur die für dosya ausgewählten Elemente. Ergänzen Sie das fehlende Element oder erweitern Sie den Zugriff, wenn Sie das möchten.

Prüfen Sie unter **Sicherung → Was gesichert wird** die Album-, Medientyp-, Datums- und Größenfilter. Ausgeschlossene Elemente zählen nicht zur gesamten Sicherungsabdeckung und werden nicht als ausstehend erfasst. Nicht verfügbare Mediathekselemente, etwa iCloud-Originale oder neuerdings eingeschränkte Fotos, werden später erneut versucht und als Hinweis angezeigt.

## Strom- und Netzwerkregeln prüfen

Standardmäßig wird nur WLAN genutzt. Ein Ladegerät ist nicht erforderlich; ohne Stromanschluss startet die Sicherung erst ab 20 % Akku. Dieser Mindeststand gilt nur für den Start. Laufende Uploads warten, wenn sich Verbindung, WLAN oder die Erfüllung der Ladepflicht ändern. Ein Unterschreiten der Akkugrenze allein pausiert keine aktive Übertragung.

Das Betriebssystem bestimmt den tatsächlichen Hintergrundstart. dosya fordert regelmäßige Arbeit mit mindestens 15 Minuten Abstand an. Android und iOS können sie wegen Akku, Temperatur, Netzwerk oder Zeitplanung verzögern. Die 15 Minuten sind ein angeforderter Mindestabstand und garantieren keinen Start zu diesem Zeitpunkt.

Erlauben Sie in den Geräteeinstellungen Hintergrundaktivität und Datennutzung für dosya. Ist Ihnen eine durchgehende Sicherung wichtig, deaktivieren Sie Akkusparregeln, die geplante Arbeit der App verhindern. Auf dem iPhone können unterstützte Uploads nach dem Sperren des Geräts nativ im Hintergrund weiterlaufen. Android nutzt während der Übertragung den Sicherungsdienst im Vordergrund. Erzwungenes Beenden oder Betriebssystembeschränkungen können spätere Hintergrundstarts verhindern.

## Upload im Vordergrund nachweisen

1. Lassen Sie dosya unter **Sicherung** geöffnet, mit einer erlaubten Netzwerkverbindung und ausreichend Strom.
2. Wählen Sie ein neues, nicht vertrauliches Foto innerhalb der aktuellen Filter.
3. Starten oder wiederholen Sie die Sicherung einmal. Beobachten Sie **Scan läuft…**, die Warteschlange und den Uploadzustand je Datei.
4. Wird der Upload wegen Speicher, Mitgliedschaft, Uploadberechtigung, gesperrter Erweiterung oder Dateigröße abgelehnt, beheben Sie die Ursache im genannten Workspace. Die Hintergrundplanung umgeht keine Serverregel.
5. Warten Sie, bis das Element weder aussteht noch in der Warteschlange ist. Öffnen Sie **Dateien** im selben Workspace und dort die Cloud-Kopie.

Für jedes wiederholt unlesbare oder fehlerhafte Element gibt es automatisch höchstens fünf Versuche. Danach bleibt es in der Fehlerzahl, bis Sie es in der Fehleransicht ausdrücklich erneut versuchen. **zu groß** wird erst nach einer Änderung des Größenfilters oder der Quelle erneut versucht. Bei unverändertem Limit wird dieselbe Dateigröße auch durch Wiederholen nicht zulässig.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Mobile dosya-Verfügbarkeitsseite zum Ermitteln der installierten iPhone- oder Android-App vor Prüfung der plattformspezifischen Hintergrundeinstellungen." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Nutzen Sie die Betriebssystemanleitung für die installierte mobile Plattform. Berechtigungseinstellungen im Browser steuern keine native Fotosicherung. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Lassen Sie nach erfolgreichem Vordergrundtest die automatische Sicherung aktiviert und erstellen Sie ein neues, unbedenkliches Foto innerhalb der Filter. Sperren oder verlassen Sie die App normal, ohne das Beenden zu erzwingen. Öffnen Sie dosya später erneut. Im Vordergrund werden abgeschlossene Hintergrundaufgaben verbucht und ausstehende Aufgaben geprüft. Prüfen Sie **Aktivität** und öffnen Sie die neue Cloud-Kopie unter **Dateien**.

Ein Hintergrundlauf entfällt bei abgemeldetem Konto, ausgeschalteter Automatik, fehlendem Ziel-Workspace, manuell gestoppter Sicherung, blockierenden Regeln oder einer Uploadsperre, die manuelles Wiederholen erfordert. Gelingt die Kopie im Vordergrund, aber wiederholt keine Hintergrundarbeit, nennen Sie in einem privaten Support-Ticket: Telefonmodell, Betriebssystem- und dosya-Version, angezeigten Sicherungszustand, Workspace, Strom- und Netzwerkregeln, ungefähre Testzeit und ob die App erzwungen beendet wurde. Fügen Sie private Fotoinhalte nur bei, wenn der Support eine genehmigte Übertragungsmethode nennt.

## Verwandte Anleitungen

- [Mobile Berechtigungen verwalten](/account/mobile-permissions)
- [Sicherungsfortschritt überwachen](/files/mobile-backup-progress)
- [Speichernutzung verstehen](/uploading/storage-usage)

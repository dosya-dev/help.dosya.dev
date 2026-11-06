---
{
  "articleId": "hc-desktop-sync-reconnect",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-Synchronisierung nach Ruhezustand oder Netzwechsel fortsetzen",
  "summary": "Beheben Sie WLAN-, Ruhezustands-, Proxy- oder Sitzungsunterbrechungen. Prüfen Sie automatische Wiederholungszeiten und fortgesetzte Dateien auf beiden Seiten.",
  "category": "desktop",
  "articleSlug": "desktop-sync-reconnect",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Wiederverbindungszustand anhand von `apps/desktop/src/main/sync/network-errors.ts`, `remote-client.ts`, `index.ts`, `remote-poller.ts` und Aktionen der Synchronisierungsübersicht am 2026-10-14 geprüft. Keine Wiederherstellung im Produktivbetrieb durchgeführt.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "Desktop-Synchronisierung erneut verbinden",
    "Erweiterte Desktop-Synchronisierung",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "894c2dfbab5522d377e3c6bf959ad40f3e3c53995f28204ad5620076e070f380"
}
---
Erreicht dosya den Dienst nicht, versetzt die App das betroffene Paar in **Offline**. Bei wiederhergestellter Verbindung fährt es fort. Die genaue Meldung lautet **Derzeit keine Verbindung zu dosya.dev. Die Synchronisierung wird automatisch fortgesetzt, sobald wieder eine Verbindung besteht.** Lassen Sie die App laufen, während Sie die Netzwerkverbindung wiederherstellen.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" alt="Schritte zur Wiederverbindung: Verbindung herstellen, automatische Prüfung abwarten und fortgesetzte Synchronisierungsaktivität prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Stellen Sie zuerst die Verbindung wieder her. Lassen Sie das angehaltene Paar prüfen und fortfahren, bevor Sie einen weiteren Durchlauf erzwingen. <a class="workflow-map-full" href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Bevor Sie beginnen

- Prüfen Sie, ob der lokale Ordner bzw. das externe Laufwerk weiterhin eingebunden ist. Eine Netzverbindung behebt keinen fehlenden lokalen Pfad.
- Notieren Sie vor Neustarts den Zeilenstatus und den vollständigen Fehler-Tooltip. **Offline**, **Wartet**, **Berechtigung nötig**, **Aktion erforderlich** und **Fehler** erfordern unterschiedliche Schritte.
- Lassen Sie teilweise heruntergeladene lokale Dateien und temporäre dosya-Daten bestehen. Durch das Entfernen kann der fortsetzbare Download-Zustand verloren gehen.
- Workspace- und Dateiberechtigungen gelten nach der Wiederverbindung weiter. WLAN behebt keinen unzureichenden Zugriff eines angemeldeten Mitglieds.

## Schritte

1. Öffnen Sie **Synchronisierung → Übersicht**. Erkennen Sie das Paar an Cloud-Ordner und lokalem Pfad. Lässt sich schon der Status nicht laden, erscheinen **Synchronisierungsstatus unlesbar.** und **Die App konnte das Synchronisierungsmodul nicht erreichen. Starten Sie dosya neu.** Wählen Sie vor einem Neustart **Wiederholen**.
2. Stellen Sie WLAN, Ethernet, VPN oder Proxy-Zugriff wieder her. Prüfen Sie in einer normalen Workspace-Ansicht, ob dosya erreichbar ist. Legen Sie kein Ersatzpaar an.
3. Lassen Sie den Desktop-Prozess laufen. Wiederholbare Netzfehler werden nach etwa **1, 3 und 8 Sekunden** erneut versucht. Ein angehaltenes Offline-Paar wird im **30-Sekunden**-Zyklus des Moduls geprüft.
4. Ein Browserereignis `online` oder das Aufwachen fordert sofort eine Wiederherstellungsprüfung an und leert die gespeicherte Proxy-Entscheidung. Andernfalls kann eine geänderte Proxy-Route bis zu **60 Sekunden** im Cache bleiben.
5. Achten Sie unter **Aktivität** auf **Connection restored - resuming sync**. Je nach Modus starten Dateiüberwachung und Abfragedienst erneut, eventuell mit neuem Scan. Erst wenn ein aktiver Durchlauf über 30 Sekunden keinen Fortschritt macht, kommt der Eintrag **Still working:** infrage. Die Prüfung im nächsten 30-Sekunden-Takt erzeugt den Eintrag normalerweise etwa 30–60 Sekunden nach dem letzten Fortschritt.
6. Wählen Sie für einen neuen Durchlauf erst bei funktionierender Verbindung **Jetzt synchronisieren** in der Zeile. Fehlt einem eingerichteten Paar seine Laufzeitinstanz, versucht die Aktion auch, diese neu zu starten.
7. Prüfen Sie eine betroffene Datei am Ziel. Fortsetzbare Downloads nutzen eine `.dosya-sync-tmp`-Datei und Validierungswerte. Mehrteilige Uploads können fehlende Teile fortsetzen. Der endgültige Name darf erst erscheinen, wenn der fertige Download an seine Stelle tritt.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Sync Activity der dosya-Desktop-App mit jüngsten Ordneraktionen zur Prüfung der Wiederherstellung nach einer Verbindungsunterbrechung." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Ordnen Sie Einträge zur wiederhergestellten Verbindung und folgenden Übertragungen dem betroffenen Ordner zu. Prüfen Sie dann seine Zielkopie. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Erwartetes Ergebnis

Nach erfolgreicher Serverprüfung verschwindet die Offline-Warnung. Das Paar arbeitet weiter und überträgt zulässige ausstehende Änderungen gemäß dem Modus. Bereits abgeschlossene Dateien bleiben fertig. Für das Fortsetzen sollte kein neues Paar nötig sein.

Ruhezustand und Aufwachen nutzen eine vorübergehende Pause. Beim zugehörigen Aufwachen wird die Synchronisierung fortgesetzt, ohne eine manuelle globale Pause zu speichern. Bewusstes **Pausieren** oder **Alles pausieren** müssen Sie selbst aufheben. Zeitpausen behalten ihre Frist von 30 Minuten, 1, 4 oder 8 Stunden auch nach App-Neustarts.

## Fehlerbehebung

**Die Meldung lautet „Sitzung abgelaufen. Melden Sie sich erneut an.“** Melden Sie sich erneut an. Eine erneuerte Sitzung löst sofort eine Wiederherstellungsprüfung aus. Die Hintergrundschleife prüft betroffene Paare auch alle 30 Sekunden. Die Netzverbindung allein erneuert keine Anmeldung.

**Die Zeile meldet Wartet.** Beachten Sie die Wartezeit des Anfragelimits. Das Modul plant die Wiederherstellung nach dem Serverintervall plus einer Sekunde Puffer. Wiederholtes **Jetzt synchronisieren** verkürzt sie nicht.

**macOS verlangt erneut eine Berechtigung.** Wählen Sie **Ordner erneut auswählen** und denselben lokalen Ordner. Das betrifft die Sandbox-Ordnerfreigabe und keinen Netzfehler.

**Die Verbindung änderte sich ohne Offline-Zustand.** VPN- oder Unternehmensproxy-Wechsel lösen eventuell kein Online-Ereignis aus. Warten Sie den 60-Sekunden-Proxy-Cache ab oder starten Sie dosya neu, wenn die Route veraltet bleibt.

**Nach der Wiederherstellung bleiben Fehler.** Öffnen Sie **N Dateien nicht synchron**, beheben Sie jede Ursache und wählen Sie **Wiederholen** in der Liste. Die Verbindung erlaubt wieder Übertragungen, doch Sperre, Speicherlimit oder Dateisystemberechtigung können eine Datei weiter blockieren.

## Weitere Anleitungen

- [Synchronisierung prüfen](/desktop/sync-issues)
- [Modus wählen](/desktop/sync-modes)


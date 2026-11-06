---
{
  "articleId": "hc-desktop-verify-recovery-restart",
  "locale": "de",
  "revision": 1,
  "title": "Desktop-Wiederherstellung nach Neustart prüfen",
  "summary": "Lassen Sie Dosyas gespeicherte Warteschlange nach einem Neustart weiterlaufen. Prüfen Sie Aktivität und Probleme und dann ein Cloud-Ergebnis oder erfassen Sie den wiederkehrenden Fehler.",
  "category": "desktop",
  "articleSlug": "desktop-verify-recovery-restart",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-15 lokal anhand von apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/index-db.ts, apps/desktop/src/main/sync/ops-queue.test.ts, apps/desktop/src/main/sync/restart-policy.ts, apps/desktop/src/main/sync/remote-client.ts und apps/desktop/src/renderer/pages/SyncPage.tsx geprüft. Keine Wiederherstellung in Produktion erzwungen.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "Desktop-Wiederherstellung nach Neustart prüfen",
    "Desktop-Diagnose und Wiederherstellung",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a0665dc1efd8a833f600c23956b87577d2c26d8e94d1866205992db35feb377"
}
---
Dosya speichert offene Synchronisierungsvorgänge in SQLite. Beim Neustart werden als laufend markierte Vorgänge als ausstehend eingereiht und können weiterlaufen. Warten Sie die Warteschlange ab, bevor Sie einen Dateivorgang manuell wiederholen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" alt="Vier Schritte zur Wiederherstellung: ausstehende Arbeit notieren, Dosya neu starten, gespeicherte Vorgänge fortsetzen lassen und ein Ergebnis oder den wiederkehrenden Fehler prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Unterscheiden Sie anhand von Activity, Issues und einem konkreten Cloud-Nachweis eine erfolgreiche Wiederherstellung nach dem Neustart von einem dauerhaft reproduzierbaren Fehler. <a class="workflow-map-full" href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-verify-recovery-restart-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Notieren Sie betroffenes Paar, Pfad, Status, Zeitstempel und Fehler ohne vertrauliche Angaben. Bearbeiten Sie dieselbe lokale Datei nicht während des Neustarts. Eine zusätzliche manuelle Änderung kann verdecken, ob der gespeicherte Vorgang wiederhergestellt wurde.

## Schritte

1. Erfassen Sie vor dem Schließen Dosyas unter **Synchronisierung** den aktuellen **Aktivität**-Eintrag und alle Zeilen unter **N Dateien nicht synchron**.
2. Starten Sie die App einmal neu. Öffnen Sie Synchronisierung erneut und achten Sie vor weiteren Aktionen auf **Vorgänge werden fortgesetzt: N…**.
3. Lassen Sie Warteschlange und Statusprüfungen mehrteiliger Uploads laufen. Erzeugen Sie keinen doppelten Upload für denselben Pfad.
4. Bleiben Einträge bestehen, lesen Sie jeden Status **Neuer Versuch folgt** oder **Kein neuer Versuch**. Beheben Sie die Ursachen. Nutzen Sie dann die Aktion **Wiederholen** des jeweiligen Paars für alle gelisteten Fehler.
5. Nutzen Sie **Jetzt synchronisieren**, wenn das Paar einen neuen Scan statt der Wiederholung eines erfassten Fehlers benötigt.
6. Prüfen Sie Cloud-Pfad, Version und Dateigröße oder erfassen Sie denselben wiederkehrenden Fehler mit neuem Zeitstempel.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Referenz zu „Desktop-Wiederherstellung nach Neustart prüfen“: geprüfte Dosya-Desktop-Synchronisierungsaktivität mit Übertragungsstatus." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Referenz zu „Desktop-Wiederherstellung nach Neustart prüfen“: geprüfte Dosya-Desktop-Synchronisierungsaktivität mit Übertragungsstatus. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Erledigte Vorgangsdatensätze bleiben sieben Tage erhalten. Diese Bereinigung erledigter Datensätze entfernt keine gescheiterte oder ausstehende Arbeit. Mehrteilige Uploads können den Remote-Status abfragen und fehlende Teile weiterübertragen, statt die Übertragung der gesamten Datei ungeprüft neu zu starten.

Erreicht der Renderer das Modul nicht, zeigt er **Synchronisierungsstatus unlesbar.** und **Die App konnte das Synchronisierungsmodul nicht erreichen. Starten Sie dosya neu.** mit **Wiederholen**. Nach dem ersten Absturz startet das Modul sofort neu, nach einem zweiten binnen 60 Sekunden wartet es eine Sekunde. Nach einem dritten bleibt es gestoppt. 60 Sekunden fehlerfreier Betrieb setzen diese Staffelung zurück.

## Erwartetes Ergebnis

Der gespeicherte Vorgang endet und das überprüfte Cloud-Ergebnis entspricht der beabsichtigten Datei. Oder derselbe konkrete Fehler kehrt mit genügend Belegen zur Diagnose zurück. Ein fehlender Fehlereintrag ohne passendes Cloud-Ergebnis beweist keinen Erfolg.

Bleibt das Modul nach wiederholten Abstürzen gestoppt, starten Sie die App neu. Bewahren Sie die erfassten Belege für einen Fehlerbericht auf, statt ständig Wiederholen zu betätigen.

## Verwandte Anleitungen

- [Desktop-Synchronisierung: Fehler beheben](/desktop/sync-issues)
- [Desktop-Problembericht erstellen](/desktop/desktop-problem-report)


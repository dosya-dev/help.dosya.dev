---
{
  "articleId": "hc-mobile-activity-open",
  "locale": "de",
  "revision": 1,
  "title": "Workspace-Aktivität auf dem Mobilgerät öffnen",
  "summary": "Öffnen Sie das freigegebene Workspace-Aktivitätsprotokoll. Prüfen Sie Ereignisdetails, laden Sie jeweils 30 Einträge und beachten Sie die Datenschutzfilter.",
  "category": "account",
  "articleSlug": "mobile-activity-open",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Lokal am 2026-10-14 anhand von apps/mobile/app/activity.tsx, apps/mobile/src/activity/ActivityEntry.tsx, apps/mobile/src/activity/api.ts, apps/api/src/pages/api/activity.ts und apps/api/src/lib/paging.ts geprüft. Kein produktiver Workspace und kein produktiver Protokolleintrag geöffnet.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "Aktivität auf Mobilgerät öffnen",
    "Mobile Aktivität und Benachrichtigungen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "d3d0b094fd3d8630494108b20aeda258e889a232ffe9d2fc786e1f2e412bd302"
}
---
Unter **Aktivität** sehen Sie, wer eine Workspace-Aktion ausgeführt hat, welche Ressource betroffen war und wann sie stattfand. Das Aktivitätsprotokoll gilt für den ganzen Workspace und erfordert `view_activity`. Es ist kein persönliches Geräteprotokoll.

<figure class="help-screenshot"><a href="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp" alt="Activity auf dem Mobilgerät: Workspace-Auswahl, seitenweises Laden und aufgeklappte Protokolldetails." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Klappen Sie ein Ereignis direkt in der Liste auf. Sie sehen nur Felder, auf die Sie mit Ihrer aktuellen Rolle zugreifen dürfen. <a href="/screenshots/mobile-activity-open-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie den Workspace-Namen im mobilen Seitenkopf. Ist er falsch, öffnen Sie die Workspace-Auswahl und wählen Sie vor dem Fortfahren den gewünschten Eintrag.
2. Öffnen Sie **Einstellungen → Aktivität**. Im Kopf steht zunächst **Lädt …**, danach die Gesamtzahl als **1 Aktivität** oder **N Aktivitäten**.
3. Prüfen Sie die ausführende Identität, die Aktion, die Ressource und die relative Zeit. Kennzeichnungen können ein nicht erfolgreiches Ergebnis, die Quelle mobile/CLI, alte und neue Namen, E-Mail, Dateianzahl oder eine Identität „im Auftrag von“ zeigen.
4. Tippen Sie auf die Zeile, um sie dort aufzuklappen. Mögliche Detailfelder sind **Zeitpunkt**, **Herkunft**, **Gerät**, **Quelle**, **Ergebnis**, **Ressource**, **Konto** und **Sitzung**. **Zeitpunkt** enthält einen absoluten lokalen Zeitstempel und eine relative Zeit.
5. Wählen Sie **Ältere laden** für die nächste Seite. Die mobile App fragt **30 Protokolleinträge je Seite** ab. Der Server akzeptiert 10–100, diese Ansicht nutzt aber den Standardwert.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Dosya-Mobilseite als Verfügbarkeitsreferenz für die App mit aufklappbaren Workspace-Protokolleinträgen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>In der veröffentlichten mobilen App öffnen berechtigte Mitglieder Activity über Settings. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Inhaber und Admins können forensische Details anderer Mitglieder erhalten. Andere Rollen mit Aktivitätszugriff sehen ihre eigenen vollständigen Felder. Bei anderen Mitgliedern entfernt die API Quell-IP, Gerät/User-Agent, geografische Angabe, Sitzung, Anfrage-ID und nicht freigegebene Metadaten. Namen von Dateien und Ordnern, die das betrachtende Mitglied nicht öffnen kann, werden ebenfalls entfernt. Diese Datenschutzprüfungen erfolgen auf dem Server, nicht nur in der Telefonoberfläche.

## Erwartetes Ergebnis

Das neueste für Sie sichtbare Ereignis steht zuerst. Aufgeklappte Zeilen zeigen nur Details, die dieses Konto erhalten darf. In einem ungenutzten Workspace erscheint **Hier ist bisher nichts passiert.**

## Fehlerbehebung

**Die Meldung „Not a member“ erscheint.** Der Workspace wurde möglicherweise entfernt, Ihre Mitgliedschaft beendet oder Ihr Konto auf einen Ordner beschränkt. Wählen Sie einen gültigen anderen Workspace oder bitten Sie dessen Inhaber, die Mitgliedschaft zu prüfen.

**Ein Ressourcenname oder forensisches Feld fehlt.** Das kann beabsichtigt sein. Namen ausgeblendeter, gesperrter oder unerreichbarer Ressourcen entfallen. Ohne Inhaber- oder Adminrolle erhalten Sie keinen sensiblen Anfragekontext anderer Mitglieder.

**Ladefehler.** Geladene Seiten bleiben erhalten. Ist die Verbindung wiederhergestellt, wählen Sie **Erneut versuchen** unter **Weitere Aktivitäten konnten nicht geladen werden. Versuchen Sie es erneut.**

## Weitere Anleitungen

- [Mobilen Zugriff vor der Protokollprüfung prüfen](/account/mobile-permissions)
- [Lücken bei aktivitätsbezogenen Benachrichtigungen untersuchen](/troubleshooting/notifications)

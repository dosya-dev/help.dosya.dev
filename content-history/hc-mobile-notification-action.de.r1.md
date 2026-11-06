---
{
  "articleId": "hc-mobile-notification-action",
  "locale": "de",
  "revision": 1,
  "title": "Eintrag aus einer mobilen Mitteilung öffnen",
  "summary": "Nutzen Sie unterstützte Aktionen mobiler Mitteilungen. Prüfen Sie, welche Webziele mobile Entsprechungen haben und wie Sie bei nicht verfügbaren Aktionen weiterkommen.",
  "category": "account",
  "articleSlug": "mobile-notification-action",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 anhand lokaler Quellen apps/mobile/app/notifications.tsx, apps/mobile/src/notifications/actionPath.ts, apps/mobile/src/notifications/inbox.ts, apps/mobile/src/notifications/remote.ts und Aktionspfadtests geprüft. Keine produktive Mitteilungsaktion ausgeführt.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "mobile Mitteilungsaktion",
    "Mobile Aktivitäten und Mitteilungen",
    "Dosya-Hilfe",
    "sicherer Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "150f0fb7094998f5dc14414f5e5ec7ce94b768cfa21413fbb624cac15720955c"
}
---
Eine mobile Mitteilung kann bis zu zwei im Katalog definierte Aktionen enthalten. Dosya zeigt sie nur, wenn die Verarbeitung und das Ziel sicher in der mobilen App umgesetzt sind.

<figure class="help-screenshot"><a href="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp" alt="Mobile Mitteilungsaktionen: unterstützte Navigation, Lesestatus, Ausblenden und Posteingang als Ersatz." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Es erscheinen nur Aktionen mit umgesetztem mobilem Ziel. <a href="/screenshots/mobile-notification-action-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Tippen Sie auf die Glocke im Workspace-Kopfbereich und suchen Sie die Mitteilung. Der Posteingang gehört zum angemeldeten Konto, obwohl oben auch ein aktiver Workspace steht.
2. Lesen Sie den Titel, den Text, den Akteur und die relative Zeitangabe, bevor Sie eine Aktion nutzen. Derzeit sind Navigation oder Ausblenden möglich, keine direkten Dateiänderungen, Linkverlängerungen oder Sitzungswiderrufe.
3. Wählen Sie die sichtbare Aktionsbeschriftung. Eine Navigationsaktion markiert die Mitteilung als gelesen und öffnet ihr zugeordnetes mobiles Ziel. Ausblenden entfernt die Zeile aus diesem Kontoposteingang.
4. Prüfen Sie Ziel und Workspace-Mitgliedschaft, bevor Sie die verknüpfte Ressource ändern.

In der mobilen App gibt es fest zugeordnete Ziele für einzelne `/files/:id`-Einträge, Dateien, Freigaben, Team, Meine Workspaces, Profil, Benachrichtigungen und die Vault-Wurzel. Beliebige reine Webseiten, HTTPS-Ziele, verschachtelte Vault-Bereiche und nicht zugeordnete Routen lassen sich nicht öffnen. Nicht unterstützte Navigation wird ausgeblendet, statt eine leere Ansicht zu öffnen.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Mobile Dosya-Verfügbarkeit als Referenz für nativ umgesetzte Posteingangsaktionen." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Nicht unterstützte Webaktionen fehlen weiterhin in der mobilen Mitteilungszeile. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Auch das Tippen auf die Mitteilungszeile markiert sie als gelesen. Ohne mobile Zuordnung bleibt sie im Posteingang, statt zu navigieren. Wenn Sie eine System-Push-Benachrichtigung ohne unterstütztes mobiles Ziel antippen, öffnet sich die Ansicht **Benachrichtigungen**. Die Nachricht bleibt lesbar.

## Erwartetes Ergebnis

Eine unterstützte Aktion öffnet die zugehörige mobile Ansicht einmal. Die Markierung für ungelesene Mitteilungen verschwindet. Ausblenden entfernt nur den Mitteilungseintrag aus der Ansicht. Es macht weder das Ereignis rückgängig noch löscht es Datei, Link, Anfrage oder Mitgliedschaft.

## Fehlerbehebung

**Eine Aktionsschaltfläche fehlt.** Die Serverroute hat eventuell keine mobile Entsprechung. Nutzen Sie die Web-App für reine Webziele wie Abrechnung, Wartung oder detaillierte Einstellungen.

**Die Ressource öffnet nicht.** Mitteilungen können auch nach dem Ende des Zugriffs noch vorhanden sein. Möglich sind eine Datei im Papierkorb, eine widerrufene Freigabe oder eine geänderte Workspace-Mitgliedschaft. Prüfen Sie Konto und Ressourcenberechtigungen, statt wiederholt die Zeile anzutippen.

**Push öffnet nur den Posteingang.** Das ist der vorgesehene Ersatz für nicht unterstützte `link_path`-Werte. Lesen Sie die Mitteilung und nutzen Sie bei fehlendem mobilem Ziel die passende Web- oder Desktop-Oberfläche.

## Weitere Anleitungen

- [Zugriff hinter mobilen Mitteilungsaktionen prüfen](/account/mobile-permissions)
- [Mitteilungsaktion oder Meldung reparieren](/troubleshooting/notifications)

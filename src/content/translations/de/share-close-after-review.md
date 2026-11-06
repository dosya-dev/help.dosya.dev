---
{
  "articleId": "hc-share-close-after-review",
  "locale": "de",
  "revision": 1,
  "title": "Freigabelink nach abgeschlossener Prüfung widerrufen",
  "summary": "Sichern Sie benötigte Aktivitätsbelege, widerrufen Sie den richtigen Freigabelink und prüfen Sie den endgültigen Widerruf über seine URL. Die Protokolle bleiben erhalten.",
  "category": "sharing",
  "articleSlug": "share-close-after-review",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/revoke.ts, src/components/share/ShareShell.astro geprüft. Produktionsbereitstellung nicht verifiziert.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "Freigabelink nach Prüfung schließen",
    "Zustellung und Nutzung von Freigabelinks",
    "dosya-Hilfe",
    "Dateifreigabe"
  ],
  "sourceRevision": 5,
  "sourceHash": "9b8416b715249585fae2647ea5923f214f1ccd43b54750d4e095e425b5532bd9"
}
---
Ein Widerruf ist endgültig. Er deaktiviert die gewählte Freigabe-URL sofort. Analysedatensatz sowie zugehörige Datei, Ordner oder Bündel werden nicht gelöscht.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" alt="Vier Schritte: genaue Freigabe abgleichen, Analyse sichern, endgültigen Widerruf bestätigen und alte URL auf Link revoked prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sichern Sie benötigte Belege auf Inhaberseite vor dem Widerruf des genauen Tokens. Prüfen Sie danach den endgültig geschlossenen Zustand der öffentlichen URL. <a class="workflow-map-full" href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie **Freigabe** → **Von mir**, wählen Sie den genauen Link und vergleichen Sie angezeigten Namen und URL. Für den Link benötigen Sie entweder `view_all_shares` oder, wenn Sie ihn selbst erstellt haben, `view_own_shares`. Die Ordnerbeschränkung gilt weiter.
2. Prüfen Sie vor dem Widerruf die Linkanalyse. Notieren Sie den gewählten Zeitraum (7, 30 oder 90 Tage) und die neuesten Ereigniszeilen, die Sie benötigen. Der Widerruf löscht sie nicht. Ein zuvor gesicherter Kontext hilft bei späteren Prüfungen.
3. Wählen Sie auf der Analyseseite **Widerrufen**, lesen Sie **Diesen Link widerrufen?** und bestätigen Sie **Link widerrufen**. Laut Dialog verlieren alle mit der URL sofort Zugriff. Die Aktion lässt sich nicht rückgängig machen.
4. Warten Sie auf **Link widerrufen**. Die Seite wechselt zu **Widerrufen**, entfernt **Link kopieren** und bietet **Neuen Link erstellen**. Ein zweiter Widerruf meldet **Already revoked**.
5. Öffnen Sie die alte URL im privaten Fenster. Sie muss **Link revoked** und **The owner revoked this share link.** zeigen. Die öffentliche API liefert HTTP 410.
6. Kehren Sie zu **Freigabe** zurück und behalten Sie die widerrufene Zeile als Prüfbeleg. Erstellen Sie nur für erneuten Zugriff einen anderen Link. Das alte Token wird nie wieder aktiv.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Freigabebestätigung mit URL und Versandaktionen zur späteren Identifizierung des zu schließenden Links." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Notieren Sie die genaue URL bei Erstellung, damit später **Widerrufen** und der Test im privaten Fenster den richtigen Link betreffen. <a href="/screenshots/share-created-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Die alte URL ist endgültig unbrauchbar. Analysedaten und Widerrufszeitpunkt bleiben sichtbar. Die Quellinhalte bleiben im Workspace.

**Widerruf betrifft nur diesen Link. Andere Freigabelinks auf denselben Inhalt funktionieren weiter.**
**Fehlt das Ziel, kann der Widerruf auf Inhaberseite scheitern: Die Route benötigt die zugehörige Ressource.**

## Weitere Anleitungen

- [Freigabelink erstellen](/sharing/create-link)
- [Zustellung prüfen](/sharing/audit-delivery)

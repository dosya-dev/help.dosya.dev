---
{
  "articleId": "hc-cloud-import-disconnect",
  "locale": "de",
  "revision": 1,
  "title": "Ein Cloud-Importkonto trennen",
  "summary": "Entfernen Sie ein verbundenes Cloud-Konto. Tokenentfernung macht Kopien nicht rückgängig. Lassen Sie aktive Importe vorher abschließen oder brechen Sie sie ab.",
  "category": "integrations",
  "articleSlug": "disconnect-cloud-account",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/api/src/pages/api/cloud/accounts/[id].ts, apps/api/migrations/0148_control_plane_fks_to_object_tables.sql im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung. Eng begrenzte Quellkorrektur am 2026-10-23 anhand von apps/api/src/pages/api/cloud/accounts/[id].ts und apps/api/migrations/0148_control_plane_fks_to_object_tables.sql geprüft: Entfernen des verknüpften Kontos und kaskadierendes Löschen von Aufträgen und Elementen ausdrücklich als Zustand nach erfolgreichem Trennen beschrieben. Datum und Aufnahmen der gesamten Anleitung behalten ihren ursprünglichen Umfang. Keine Produktionsaktion ausgeführt.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress",
    "hc-import-google-drive",
    "hc-sessions"
  ],
  "keywords": [
    "Google Drive trennen",
    "OneDrive trennen",
    "Dropbox trennen",
    "Cloud-Konto entfernen",
    "Importzugriff widerrufen",
    "Verbundene Konten",
    "Cloud-Speicher"
  ],
  "sourceRevision": 7,
  "sourceHash": "2586853984daea0c48a1bd3ce9abb6e23ded9390ea8dd67233b5eefe87b03704"
}
---
**Verbindung trennen** entfernt die verknüpfte Dienstidentität sofort und ohne Bestätigungsdialog. Importaufträge werden beim Löschen des Kontos kaskadierend mitgelöscht. Lassen Sie aktive Importe daher vorher abschließen oder brechen Sie sie ab.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" alt="Prüfen Sie aktive Importe für die betreffende E-Mail-Adresse. Lassen Sie sie abschließen oder brechen Sie ab und warten Sie auf die Abschlussmeldung. Trennen Sie das Konto einmal und warten Sie bei deaktivierter Schaltfläche. Bestätigen Sie Erfolgsmeldung und verschwundene Kontozeile." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie aktive Importe für die betreffende E-Mail-Adresse. Lassen Sie sie abschließen oder brechen Sie ab und warten Sie auf die Abschlussmeldung. Trennen Sie das Konto einmal und warten Sie bei deaktivierter Schaltfläche. Bestätigen Sie Erfolgsmeldung und verschwundene Kontozeile. <a class="workflow-map-full" href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie unter **Dateien** und auf der Dienstseite, ob ein aktiver Import zur E-Mail-Adresse gehört, die Sie entfernen möchten.
2. Lassen Sie ihn abschließen oder wählen Sie an seiner Karte **Abbrechen**. Warten Sie auf **Abgebrochener Import**.
3. Öffnen Sie **Einstellungen → Integrationen**, suchen Sie Google Drive, OneDrive oder Dropbox und prüfen Sie die vollständige E-Mail-Adresse.
4. Wählen Sie einmal **Verbindung trennen** an dieser Zeile. Während der Anfrage ist die Schaltfläche deaktiviert und zeigt eine Ladeanzeige.
5. Bestätigen Sie **Kontoverbindung getrennt** mit **Das Konto wurde entfernt.**. Die Zeile muss verschwinden.
6. Öffnen Sie eine bereits importierte Datei. Besuchen Sie die Sicherheitseinstellungen des Dienstes separat, wenn Sie dort zusätzlich die dosya-App-Freigabe widerrufen möchten.

Scheitert das Trennen, zeigt dosya **Verbindung ließ sich nicht trennen** und die API-Meldung oder **Die Verbindung zum Konto ließ sich nicht trennen.** Bei einer veralteten oder fremden ID antwortet der Server mit **Account not found**. Nach erfolgreichem Trennen bleiben fertige Dateien normale dosya-Objekte. Das verknüpfte Konto, seine Importaufträge und unfertige Elementdatensätze werden entfernt.

## Erwartetes Ergebnis

Die gewählte Dienstadresse fehlt in den Einstellungen und auf ihrer Dienstseite. Vorhandene Kopien bleiben lesbar. Vor dem nächsten Import muss wieder ein Konto verbunden werden.

## Weitere Anleitungen

- [Cloud-Konto verbinden](/integrations/connect-cloud-account)
- [Import verfolgen](/integrations/import-progress)
- [Aus Google Drive importieren](/integrations/google-drive)
- [Aktive dosya-Sitzungen prüfen](/account/sessions)

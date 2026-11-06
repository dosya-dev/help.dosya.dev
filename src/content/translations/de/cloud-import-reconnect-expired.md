---
{
  "articleId": "hc-cloud-import-reconnect-expired",
  "locale": "de",
  "revision": 1,
  "title": "Ein abgelaufenes Cloud-Importkonto erneut verbinden",
  "summary": "Stellen Sie eine vom Quelldienst abgelehnte Verbindung mit einer neuen OAuth-Autorisierung wieder her. Prüfen Sie danach, ob Sie mit demselben Konto wieder Dateien durchsuchen können.",
  "category": "integrations",
  "articleSlug": "cloud-import-reconnect-expired",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/browse.ts, apps/api/src/lib/cloud-import/tokens.ts, apps/api/src/pages/api/cloud/callback/[provider].ts im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung. Enge Prüfung der Importbedienelemente am 2026-10-22 anhand von apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx und apps/web/src/pages/integrations/dropbox.tsx: Dienstseiten verwenden dienstspezifische Importschaltflächen. Das Prüfdatum der gesamten Anleitung bleibt unverändert.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "Cloud-Importkonto erneut verbinden",
    "Cloud-Import verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "fd35f3d0f0d9c53b7f27e612cfa9e2f6ae891c4defe892f47873d7f62ae3b3d0"
}
---
dosya fordert nur dann zur Neuverbindung auf, wenn die Dateiliste 401 mit `RECONNECT_REQUIRED` erhält. Normale Anfragelimits zeigen stattdessen eine automatische Wiederholung mit Wartezeit. Vorübergehende Listenfehler bieten **Wiederholen**. Beides ist kein Grund für OAuth.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" alt="Prüfen Sie die Aufforderung zur Neuverbindung und starten Sie die erneute Autorisierung. Bestätigen Sie dieselbe E-Mail-Adresse genau einmal unter Verbundene Konten. Suchen Sie ein bekanntes Element und prüfen Sie, ob die erneuerten Zugangsdaten durchgängig funktionieren." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie die Aufforderung zur Neuverbindung und starten Sie die erneute Autorisierung. Bestätigen Sie dieselbe E-Mail-Adresse genau einmal unter Verbundene Konten. Suchen Sie ein bekanntes Element und prüfen Sie, ob die erneuerten Zugangsdaten durchgängig funktionieren. <a class="workflow-map-full" href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-reconnect-expired-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie die Importauswahl über die dienstspezifische Schaltfläche. Prüfen Sie die genaue Meldung **Verbinden Sie dieses Konto erneut, bevor Sie Dateien importieren.**
2. Wählen Sie **Erneut verbinden**. Damit beginnt derselbe signierte OAuth-Weg wie bei einer neuen Verbindung.
3. Wählen Sie beim Quelldienst die E-Mail-Adresse der veralteten dosya-Zeile und erlauben Sie Lesezugriff.
4. Prüfen Sie nach der Rückkehr, dass **Verbundene Konten** diese Adresse genau einmal zeigt. Der Callback allein reicht nicht als Bestätigung.
5. Wählen Sie **Importieren** an dieser Zeile. Warten Sie auf die Liste unter **Stammordner** ohne Neuverbindungshinweis.
6. Suchen Sie ein bekanntes Quellelement. Schließen Sie danach die Auswahl oder testen Sie einen kleinen Import, um die erneuerten Zugangsdaten durchgängig zu prüfen.

Das Konto wird anhand der stabilen Dienstidentität angelegt oder aktualisiert, einschließlich Zugriffs- und Erneuerungstoken. Bei derselben Dienstidentität wird daher die vorhandene Kontozeile aktualisiert, statt ein Duplikat anzulegen. Eine andere Dienstidentität erhält eine eigene verbundene Kontozeile.

## Erwartetes Ergebnis

Die Auswahl zeigt den Stammordner des neu autorisierten Kontos ohne **Erneut verbinden**. Die E-Mail-Adresse bleibt die gewünschte Identität. Durchsuchen oder Testimport gelingt.

## Weitere Anleitungen

- [Cloud-Konto verbinden](/integrations/connect-cloud-account)
- [Import verfolgen](/integrations/import-progress)

---
{
  "articleId": "hc-cloud-import-browse-provider",
  "locale": "de",
  "revision": 1,
  "title": "Ein verbundenes Cloud-Konto vor dem Import durchsuchen",
  "summary": "Durchsuchen Sie ein verbundenes Cloud-Konto sicher. Verstehen Sie Beschriftungen und Seiten und behalten Sie eine genaue Auswahl beim Wechsel zwischen Quellordnern.",
  "category": "integrations",
  "articleSlug": "cloud-import-browse-provider",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/api/src/pages/api/cloud/browse.ts, apps/api/src/lib/cloud-import/types.ts im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung. Enge Prüfung der Importbedienelemente am 2026-10-22 anhand von apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx und apps/web/src/components/cloud-import/connected-accounts-card.tsx: Dienstseiten verwenden dienstspezifische Importschaltflächen. Kontozeilen verwenden Importieren. Das Prüfdatum der gesamten Anleitung bleibt unverändert.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "Cloud-Konto durchsuchen",
    "Cloud-Import verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 6,
  "sourceHash": "c224d19c7a289553024a6f70dc1033ec71c10009b31a661dab929b3f409bb048"
}
---
Die Dienstauswahl durchsucht Google Drive, OneDrive oder Dropbox nur lesend. Wenn Sie einen Ordner öffnen, wird dessen Inhalt angezeigt. Mit einem Häkchen wählen Sie den gesamten Teilbaum für den Import aus. Dafür müssen Sie nicht jeden Unterordner öffnen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" alt="Öffnen Sie die Importauswahl für den gewünschten Dienst und prüfen Sie den Dialogtitel. Vergleichen Sie die E-Mail-Adresse. Ein Kontowechsel führt zum Stammordner und leert die Auswahl. Markieren Sie nur unterstützte Elemente und beachten Sie Konvertierungen. Prüfen Sie Anzahl und Workspace-Stamm als Ziel." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Öffnen Sie die Importauswahl für den gewünschten Dienst und prüfen Sie den Dialogtitel. Vergleichen Sie die E-Mail-Adresse. Ein Kontowechsel führt zum Stammordner und leert die Auswahl. Markieren Sie nur unterstützte Elemente und beachten Sie Konvertierungen. Prüfen Sie Anzahl und Workspace-Stamm als Ziel. <a class="workflow-map-full" href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Öffnen Sie die Dienstseite und wählen Sie dort die dienstspezifische Importschaltfläche. Prüfen Sie im Dialogtitel, ob der gewünschte Dienst angezeigt wird: **Import aus Google Drive**, **OneDrive** oder **Dropbox**.
2. Vergleichen Sie vor dem Durchsuchen die E-Mail-Adresse einer angebotenen Kontoauswahl. Ein Wechsel führt zu **Stammordner** und leert die bisherige Auswahl.
3. Öffnen Sie Ordner über ihren Namen. Kehren Sie über die Pfadnavigation zu **Stammordner** zurück. Markierungen innerhalb dieses Kontos bleiben erhalten.
4. Markieren Sie nur gewünschte Elemente. **Import nicht möglich** bleibt deaktiviert. Notieren Sie die genaue Endung von Dokumenten mit **Import als …**.
5. Wählen Sie **Mehr laden**, solange es erscheint. Die Liste enthält jeweils nur eine Dienstseite. Eine leere, vollständig geladene Seite meldet **Dieser Ordner ist leer.**
6. Vergleichen Sie die ausgewählte Anzahl mit Ihrer Liste. Prüfen Sie **Import nach den Workspace-Stamm** und lassen Sie den Dialog bis zum Ende der Prüfung offen.

Bei 429 bleibt die aktuelle Ansicht erhalten. Ein Hinweis kündigt die automatische Wiederholung nach N Sekunden an. Warten Sie darauf, statt neu zu verbinden. **Ordnerinhalt ließ sich nicht laden** bietet **Wiederholen**. Bei **Verbinden Sie dieses Konto erneut, bevor Sie Dateien importieren.** wurde das gespeicherte Diensttoken abgelehnt. Nutzen Sie dafür gesondert **Erneut verbinden**.

## Erwartetes Ergebnis

Die Pfadnavigation nennt den geprüften Quellpfad. Alle Markierungen gehören zur gewählten E-Mail-Adresse. Alle Ergebnisseiten sind geladen. Der Fußzeilenzähler entspricht den gewünschten Wurzelelementen. Ein Ordner zählt als ein Element, auch wenn später seine Nachfahren ermittelt werden.

## Weitere Anleitungen

- [Cloud-Konto verbinden](/integrations/connect-cloud-account)
- [Import verfolgen](/integrations/import-progress)

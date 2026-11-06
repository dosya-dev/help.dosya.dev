---
{
  "articleId": "hc-cloud-import-disconnect-after-verify",
  "locale": "de",
  "revision": 1,
  "title": "Ein Cloud-Konto nach der Importprüfung trennen",
  "summary": "Prüfen Sie den Import vor dem Entfernen des Dienstzugriffs. Trennen Sie danach sicher. Fertige dosya-Kopien und ihre Speichernutzung bleiben erhalten.",
  "category": "integrations",
  "articleSlug": "cloud-import-disconnect-after-verify",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/profile/integrations.tsx, apps/web/src/components/cloud-import/connected-accounts-card.tsx, apps/api/src/pages/api/cloud/accounts/[id].ts, apps/api/migrations/0148_control_plane_fks_to_object_tables.sql im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "Cloud-Konto nach Prüfung trennen",
    "Cloud-Importergebnis prüfen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "24daef95b7f68269f789b8eadabed262a3eb9108bb0c219c8c16a710634c021c"
}
---
Trennen Sie erst nach einer Abschlussmeldung und nachdem Sie Stichproben geöffnet haben. Wenn Sie das verbundene Konto löschen, werden auch seine Importaufträge kaskadierend gelöscht. Dadurch gehen der Servernachweis und noch nicht abgeschlossene Arbeit verloren.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" alt="Warten Sie auf das Importende und trennen Sie keine aktive Übertragung. Prüfen Sie vorher Ordnernamen, Anzahlen und eine Datei. Öffnen Sie die Einstellungen und ordnen Sie die genaue Dienstadresse zu. Öffnen Sie die geprüfte dosya-Kopie nach dem Trennen erneut." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Warten Sie auf das Importende und trennen Sie keine aktive Übertragung. Prüfen Sie vorher Ordnernamen, Anzahlen und eine Datei. Öffnen Sie die Einstellungen und ordnen Sie die genaue Dienstadresse zu. Öffnen Sie die geprüfte dosya-Kopie nach dem Trennen erneut. <a class="workflow-map-full" href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Warten Sie auf **Abgeschlossener Import**, **Import nicht möglich** oder **Abgebrochener Import**. Trennen Sie nicht, solange eine Karte **Import wird vorbereitet.** oder **Importierte Dateien:** anzeigt.
2. Öffnen Sie den Import-Workspace-Stammordner. Vergleichen Sie erwartete oberste Ordner, Dateinamen und den Inhalt einer Datei mit der Quelle.
3. Klären Sie fehlende Elemente, Namenskonflikte und Richtlinienablehnungen, bevor Sie das zum erneuten Durchsuchen benötigte Dienstkonto entfernen.
4. Öffnen Sie **Einstellungen → Integrationen**. Suchen Sie den Dienst und die genaue beim Import genutzte E-Mail-Adresse.
5. Wählen Sie **Verbindung trennen** an dieser Zeile und warten Sie auf **Kontoverbindung getrennt — Das Konto wurde entfernt.**.
6. Öffnen Sie die geprüfte Datei unter Dateien erneut. Die dosya-Kopie muss unabhängig von der Dienstverbindung bleiben.

Bewusstes Trennen löscht das in dosya gespeicherte Konto und seine Token, ohne eine Benachrichtigung über eine erzwungene Trennung zu senden. Fertige Dateien werden weder gelöscht noch wird ihr Speicher freigegeben. Die App-Freigabe beim Dienst bleibt in dessen Sicherheitsübersicht bestehen. Verbinden Sie das Konto für spätere Importe erneut.

## Erwartetes Ergebnis

Die gewählte Adresse verschwindet aus **Verbundene Konten**. Über diese Zeile kann nicht mehr gesucht werden. Fertige dosya-Dateien bleiben lesbar. Mit dem gelöschten Konto ist auch der alte Server-Importverlauf nicht mehr verfügbar.

## Weitere Anleitungen

- [Importfortschritt verfolgen](/integrations/import-progress)
- [Ordnerstruktur prüfen](/integrations/cloud-import-verify-folders)

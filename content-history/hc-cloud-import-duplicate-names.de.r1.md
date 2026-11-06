---
{
  "articleId": "hc-cloud-import-duplicate-names",
  "locale": "de",
  "revision": 1,
  "title": "Gleiche Namen bei einem Cloud-Import behandeln",
  "summary": "Planen Sie Ordnerzusammenführung und Dateinamenskonflikte ein. Testen Sie kontrolliert und löschen Sie keine der Quellen vor einer sorgfältigen Prüfung.",
  "category": "integrations",
  "articleSlug": "cloud-import-duplicate-names",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/api/src/lib/cloud-import/transfer.repo.unit.test.ts im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "Cloud-Import gleiche Namen",
    "Cloud-Import verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "68af0b8b5d034b7917f16248c1777e82b41c6d41154cd51ea0ece5d45e98493e"
}
---
Cloud-Importe benennen nicht grundsätzlich um, um beide Dateien zu behalten. Ein bestehender, nicht gelöschter Zielordner gleichen Namens wird wiederverwendet. Ein bereits belegter Dateiname lässt das eingehende Element dagegen scheitern. Die vorhandene Datei wird weder ersetzt noch umbenannt.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" alt="Wählen Sie einen Quellordner mit einem bereits in dosya verwendeten Dateinamen. Notieren Sie Größe oder Inhalt beider Dateien vor dem Import. Prüfen Sie den Fehlerzähler am Ende. Öffnen Sie die vorhandene dosya-Datei und bestätigen Sie, dass sie unverändert blieb." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie einen Quellordner mit einem bereits in dosya verwendeten Dateinamen. Notieren Sie Größe oder Inhalt beider Dateien vor dem Import. Prüfen Sie den Fehlerzähler am Ende. Öffnen Sie die vorhandene dosya-Datei und bestätigen Sie, dass sie unverändert blieb. <a class="workflow-map-full" href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-duplicate-names-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Wählen Sie beim Dienst einen kleinen Ordner mit einem Dateinamen, der bereits im dosya-Workspace-Stamm oder passenden Zielordner besteht.
2. Notieren Sie vorher Größe oder Inhalt beider Fassungen. Gleiche Namen allein zeigen nicht, welche Datei schon in dosya liegt.
3. Markieren Sie den Testordner, prüfen Sie das Stammziel und starten Sie den Import.
4. Lesen Sie die Abschlussmeldung. Der Namenskonflikt erhöht die Fehlerzahl, auch wenn andere Elemente fertig werden.
5. Öffnen Sie den wiederverwendeten dosya-Ordner. Vergleichen Sie die vorhandene Datei gleichen Namens mit Ihrer Notiz. Sie muss unverändert sein.
6. Benennen Sie eine Seite bewusst um, bevor Sie nur die fehlenden Dateien erneut importieren, wenn beide im selben Ordner bestehen sollen.

Die Ordnerermittlung sucht unter demselben Elternordner nach einem bestehenden, nicht gelöschten Ordner gleichen Namens. Sie ordnet ihm den Quellteilbaum zu. Bei Dateien gilt die Eindeutigkeitsregel des Ziels. Ein Konflikt führt nach Freigabe der Speicherreservierung zum Elementfehler. Die Cloud-Importfunktion ergänzt nicht automatisch `(2)`.

## Erwartetes Ergebnis

Vorhandene Inhalte bleiben erhalten. Kinder ohne Konflikt landen im neuen oder wiederverwendeten Ordner. Die gleichnamige Datei zählt als gescheitert. Nach bewusstem Umbenennen kann ein neuer Import eine eigene Datei anlegen, ohne eine Fassung zu überschreiben.

## Weitere Anleitungen

- [Cloud-Konto verbinden](/integrations/connect-cloud-account)
- [Import verfolgen](/integrations/import-progress)

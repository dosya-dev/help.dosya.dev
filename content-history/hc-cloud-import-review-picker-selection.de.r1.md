---
{
  "articleId": "hc-cloud-import-review-picker-selection",
  "locale": "de",
  "revision": 1,
  "title": "Eine Cloud-Importauswahl prüfen",
  "summary": "Prüfen Sie vor dem Absenden alle gewählten Wurzelelemente, Ergebnisseiten und Exporte. Ein markierter Ordner zeigt nicht automatisch alle Nachfahren an.",
  "category": "integrations",
  "articleSlug": "cloud-import-review-picker-selection",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/web/src/components/cloud-import/use-cloud-browser.ts, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/lib/cloud-import/discover.ts im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "Cloud-Import Auswahl prüfen",
    "Cloud-Import Dienstauswahl",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "de9fb5924b335e604f63d49c7aa3abd53956eb25bd4e766b19a356bdfd985269"
}
---
Beim Wechsel zwischen Ordnern desselben Kontos bleiben gewählte Wurzelelemente erhalten. Ein markierter Ordner zeigt seine Nachfahren jedoch nicht automatisch als vollständige Vorschau. Die rekursive Ermittlung beginnt erst nach dem Importstart. Prüfen Sie wichtige Ordnerinhalte vorher manuell.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" alt="Prüfen Sie Dienstadresse und Stammordner. Laden Sie alle Seiten und notieren Sie nicht unterstützte oder konvertierte Elemente. Entfernen Sie falsche Markierungen und prüfen Sie den sofort geänderten Zähler. Importieren Sie erst, wenn Adresse, Wurzelelemente und Workspace-Stammziel stimmen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie Dienstadresse und Stammordner. Laden Sie alle Seiten und notieren Sie nicht unterstützte oder konvertierte Elemente. Entfernen Sie falsche Markierungen und prüfen Sie den sofort geänderten Zähler. Importieren Sie erst, wenn Adresse, Wurzelelemente und Workspace-Stammziel stimmen. <a class="workflow-map-full" href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-picker-selection-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Prüfen Sie die E-Mail-Adresse über der Dateiliste. Beginnen Sie für eine geordnete Prüfung bei **Stammordner**.
2. Besuchen Sie jeden möglichen Quellordner. Nutzen Sie **Mehr laden** bis zur letzten Seite. Notieren Sie nicht unterstützte Zeilen und Exportendungen von Dienstdokumenten.
3. Kehren Sie über die Pfadnavigation zurück und markieren Sie den gewünschten Quellordner. Ein Häkchen umfasst seinen ganzen Teilbaum.
4. Entfernen Sie jede falsche Datei- oder Ordnermarkierung. Der Fußzeilenzähler muss sich sofort ändern.
5. Vergleichen Sie ihn mit Ihrer Liste der Wurzelelemente. Die Fußzeile muss **Import nach den Workspace-Stamm** nennen.
6. Wählen Sie **Importieren** erst, wenn Quelladresse, Auswahl und Ziel übereinstimmen. Wählen Sie sonst **Abbrechen** und beginnen Sie mit einer leeren Auswahl.

Pro Anfrage sind höchstens 500 Wurzelelemente erlaubt. Ohne Auswahl meldet der Dienst **Select at least one file or folder**. Die Grenze gilt nicht für Nachfahren markierter Ordner. Beim erneuten Öffnen oder beim Kontowechsel werden Navigation und Auswahl geleert.

## Erwartetes Ergebnis

Abgesendete Wurzelelemente entsprechen genau der Liste. Sie haben Konvertierungen eingeplant und bei rekursiven Ordnern keinen Bereich ungeprüft gelassen. Die Startmeldung nennt das verwendete Konto.

## Weitere Anleitungen

- [Cloud-Konto verbinden](/integrations/connect-cloud-account)
- [Dateien des Dienstes durchsuchen](/integrations/cloud-import-browse-provider)

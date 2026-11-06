---
{
  "articleId": "hc-workspace-storage-change-allocation",
  "locale": "de",
  "revision": 1,
  "title": "Workspace-Speicherzuteilung sicher ändern",
  "summary": "Ändern Sie die Workspace-Obergrenze in ganzen GB innerhalb des Inhaberanspruchs. Verstehen Sie Überschreitungen und prüfen Sie Speichern ohne Dateilöschung.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-change-allocation",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/settings.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/api/src/lib/workspace.ts, apps/api/src/lib/storage-allowance/revoke.ts und packages/test-harness/tests/workspaces.int.test.ts geprüft. Keine Produktionsobergrenze geändert.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "Workspace-Speicherzuteilung ändern",
    "Workspace-Speichersteuerung",
    "dosya-Hilfe",
    "Cloud-Speicher im Team"
  ],
  "sourceRevision": 5,
  "sourceHash": "968d2c945914f1899ba8d84dc83f7105be36e51aebdd5920efb36242c4d9570e"
}
---
**Gesamte Workspace-Speicherobergrenze** begrenzt neue zusätzliche Bytes. Eine Grenze unter bisheriger Belegung blockiert weitere Uploads, löscht aber keine vorhandenen Inhalte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" alt="Vier Schritte: Hard limits, GB left to allocate, Limit updated und ein entbehrlicher Testupload an der neuen Grenze." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Speichern Sie ganze GB oder einen leeren Wert innerhalb des Inhaberspeichers. Prüfen Sie danach gespeicherte Einstellung und Uploadwirkung. <a class="workflow-map-full" href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

- Die handelnde Person braucht **Einstellungen aufrufen** und **Gesamte Speicherobergrenze ändern**.
- Prüfen Sie Workspace-Belegung, Inhaberanspruch und alle gesetzten Obergrenzen eigener Workspaces.
- Das Leeren des Felds entfernt nur diese Workspace-Grenze. Konto- und Mitgliedergrenzen bleiben bestehen.

## Schritte

1. Öffnen Sie **Workspace-Einstellungen → Obergrenzen** und **Gesamte Workspace-Speicherobergrenze**.
2. Notieren Sie Belegung, gespeicherte Grenze und **Noch zuzuteilen: … GB**.
3. Geben Sie einen ganzzahligen Wert ab 1 GB ein oder leeren Sie das Feld, um diese Grenze zu entfernen.
4. Speichern Sie die Zeile und warten Sie auf **Limit geändert — Ihre feste Obergrenze wurde gespeichert.**
5. Laden Sie die Einstellungen neu. Prüfen Sie den gespeicherten Wert und gegebenenfalls die Warnung, falls die Belegung bereits höher ist.
6. Testen Sie mit einem kleinen, entbehrlichen Upload, ohne den gesamten verbleibenden Speicher aufzubrauchen.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Referenz für sichere Workspace-Zuteilungsänderung: dosya-Aufteilung zeigt belegte und freie Speicherkapazität." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Referenz für sichere Änderung der Workspace-Speicherzuteilung: Die dosya-Aufteilung zeigt belegte und freie Kapazität. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Zuteilungsregeln und Folgen

Alle gesetzten Obergrenzen eigener Workspaces zusammen dürfen den wirksamen Kontoanspruch nicht übersteigen. Beim Bearbeiten wird zuerst die bisherige Zuteilung freigegeben und dann der Ersatzwert geprüft. Werte werden auf ganze GB gerundet und dürfen den tarifgedeckten Speicher nicht übersteigen.

Eine engere Grenze kann eine nicht mehr passende temporäre Speicherfreigabe widerrufen. Ein befugter Admin kann die Änderung zurücknehmen. Uploads, die wegen einer Überschreitung abgewiesen wurden, starten jedoch nicht automatisch neu.

## Erwartetes Ergebnis

Die gespeicherten ganzen GB erscheinen nach dem Neuladen wieder. Dateien bleiben erhalten. Je nachdem, welche Workspace- oder Kontogrenze enger ist, werden weitere Bytes zugelassen oder abgewiesen.

## Fehlerbehebung

**All … GB of your plan is already allocated to workspace limits.** Senken Sie eine andere gesetzte Grenze oder erhöhen Sie den Speicheranspruch.

**You can allocate at most … GB more.** Tragen Sie höchstens den angezeigten Rest ein.

**Neue Uploads sind gesperrt, bis die Nutzung wieder darunter liegt.** Leeren Sie genug Papierkorbinhalt endgültig oder erhöhen Sie die Grenze. Verschieben in den Papierkorb genügt nicht.

## Weitere Anleitungen

- [Speicherzuteilung prüfen](/workspaces/storage-allocation)
- [Speichernutzung verstehen](/uploading/storage-usage)

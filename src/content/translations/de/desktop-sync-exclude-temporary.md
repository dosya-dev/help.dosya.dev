---
{
  "articleId": "hc-desktop-sync-exclude-temporary",
  "locale": "de",
  "revision": 1,
  "title": "Temporäre Dateien von der Desktop-Synchronisierung ausschließen",
  "summary": "Schließen Sie Cache-, Build-, Protokoll- und temporäre Pfade beim Anlegen eines Paars aus. Beachten Sie feste Ausnahmen und Grenzen beim erneuten Anlegen bestehender Paare.",
  "category": "desktop",
  "articleSlug": "desktop-sync-exclude-temporary",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal mit apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/ignore-rules.ts, apps/desktop/src/main/sync/ignore-rules.test.ts, apps/desktop/src/main/sync/ipc-handlers.ts und apps/desktop/src/main/sync/index.ts geprüft. Keine Konfiguration eines Produktivpaars wurde geändert.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "Temporäre Dateien von Desktop-Synchronisierung ausschließen",
    "Desktop-Synchronisierung vorbereiten",
    "dosya-Hilfe",
    "Cloud-Speicher der Desktop-App"
  ],
  "sourceRevision": 5,
  "sourceHash": "93595c164dadf0641f9e93d7e7ee119f528ebf07b60ffeab22924c66f346393d"
}
---
In der veröffentlichten Desktop-App lassen sich Ausschlüsse nur beim Anlegen eines Synchronisierungspaars festlegen. Bestehende Paare haben keinen Editor für Ausschlussmuster. Um Muster zu ändern, müssen Sie das Paar entfernen und neu anlegen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" alt="Vier Ansichten zeigen Advanced, die mitgelieferten Ausschlüsse, ein eng gefasstes unterstütztes Muster und das Entfernen und Neuanlegen eines bestehenden Paars." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Legen Sie Regeln für temporäre Dateien vor Start syncing fest. Eine Änderung bestehender Paare löscht deren gespeicherte Konfiguration und Indexzustand. <a class="workflow-map-full" href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

**Bevor Sie beginnen**

- Bestimmen Sie genau, welche Cache-, Build-, Protokoll- oder temporäre Datei bzw. welchen Ordner Sie ausschließen möchten. Prüfen Sie, ob darin Quelldateien liegen, die in die Cloud gehören.
- Das Entfernen eines bestehenden Paars löscht seinen lokalen Synchronisierungsindex und Konfliktzustand, aber weder den lokalen Ordner noch Cloud-Dateien.

## Schritte

1. Wählen Sie **Synchronisierung → Synchronisierungsordner hinzufügen**, den Cloud- und lokalen Speicherort sowie den Synchronisierungsmodus. Öffnen Sie dann **Erweitert**.
2. Prüfen Sie zuerst **Ausgeschlossene Dateien und Ordner**. Sichtbare Vorgaben erfassen bereits etwa `node_modules`, `.git`, `.env`, `*.log`, `*.part` und fest verankerte Systempfade.
3. Geben Sie das engste unterstützte Muster ein und wählen Sie **Hinzufügen**: einen genauen Namen, eine Endung wie `*.log`, einen Namensanfang mit abschließendem `*` oder einen absoluten Pfad wie `/bin`. Beliebige Glob-Muster werden nicht unterstützt.
4. Entfernen Sie Vorgaben, wenn sie gewünschte Dateien ausschließen, oder stellen Sie mit **Auf Standardwerte zurücksetzen** die mitgelieferte Liste wieder her. `/proc`, `/sys`, `/dev` und `/run` bleiben unabhängig davon ausgeschlossen.
5. Wählen Sie **Synchronisierung starten**. Interne `.dosya-sync-`-Dateien, Office-/LibreOffice-Sperrdateien, Editor-Sicherungen mit der Endung `~` und AppleDouble-Metadaten bleiben technische Ausnahmen außerhalb der bearbeitbaren Liste.
6. Wählen Sie bei bestehenden Paaren im Menü **Entfernen**. Legen Sie das Paar mit korrigierter Liste unter **Erweitert** neu an. Das Entfernen löscht sofort die Paarkonfiguration und den Indexzustand. Danach erfolgt ein neuer Scan.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Die Moduswahl geht den Ausschlüssen unter Advanced voraus. Diese bestimmen, welche temporären Einträge in das neue Paar gelangen." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Wählen Sie erst das Übertragungsverhalten. Schließen Sie das neue Paar dann mit der genauen Ausschlussliste ab. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Das neue Paar speichert die gewählten Ausschlussmuster und überspringt passende Einträge beim Scannen und Überwachen. Nach erfolgreichem Anlegen erscheint **Synchronisierungsordner hinzugefügt**.

Für bestehende Paare gibt es weder eine Speicheraktion noch einen Editor für Ausschlussmuster. Beim Entfernen bleiben lokale und Cloud-Dateien erhalten. Alter lokaler Index, Warteschlangenzustand und Konflikte lassen sich aus dem Paardatensatz jedoch nicht wiederherstellen.

## Weitere Anleitungen

- [Modus wählen](/desktop/sync-modes)
- [Synchronisierungsordner einrichten](/desktop/sync-folder)


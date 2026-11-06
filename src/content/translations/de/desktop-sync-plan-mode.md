---
{
  "articleId": "hc-desktop-sync-plan-mode",
  "locale": "de",
  "revision": 1,
  "title": "Synchronisierungsmodus für einen Desktop-Ordner wählen",
  "summary": "Wählen Sie aus fünf Synchronisierungsmodi: Welche Seite darf Änderungen auslösen, welche Löschungen werden übertragen und wie löst der beidseitige Modus Konflikte?",
  "category": "desktop",
  "articleSlug": "desktop-sync-plan-mode",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode lokal am 2026-10-15 anhand von apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/types.ts und apps/desktop/src/main/sync/planner.ts geprüft. Destruktive Modusfolgen wurden nicht im Produktivbetrieb erprobt.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "Desktop-Synchronisierungsmodus festlegen",
    "Desktop-Synchronisierung vorbereiten",
    "dosya-Hilfe",
    "Cloud-Speicher der Desktop-App"
  ],
  "sourceRevision": 5,
  "sourceHash": "45105cb6d19a11eb1a43f2e52d0e60faab537887e67fa03c33180385235f2c63"
}
---
Der Synchronisierungsmodus bestimmt, welche Änderungen übertragen werden und ob eine Löschung auf einer Seite auch die Datei auf der anderen Seite entfernt. Wählen Sie ihn nach dem maßgeblichen Datenbestand, bevor Sie **Synchronisierung starten** wählen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" alt="Vier Schritte zur Moduswahl: maßgebliche Seite wählen, Löschregeln der Upload- und Download-Modi vergleichen und Konfliktbehandlung für Full Sync festlegen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Stimmen Sie Quelle der Änderungen, Löschregeln und Konfliktregel für die beidseitige Synchronisierung darauf ab, welche Seite für den Ordner maßgeblich sein soll. <a class="workflow-map-full" href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

Wählen Sie unter **Synchronisierung** → **Synchronisierungsordner hinzufügen** den Cloud- und lokalen Ordner. Der Desktop-Assistent bietet derzeit alle fünf Modi. Die Liste hängt nicht von einem gesonderten Schalter für den Abonnementtarif ab.

- **Beidseitig** spiegelt Änderungen und Löschungen in beide Richtungen.
- **In die Cloud laden** überträgt lokale Änderungen und Löschungen. Cloud-Änderungen werden lokal ignoriert.
- **Schützen & hochladen** lädt lokale Dateien hoch, löscht aber nie Cloud-Inhalte.
- **Aus der Cloud laden** lädt Cloud-Änderungen herunter und wendet Cloud-Löschungen lokal an. Lokale Änderungen werden ignoriert.
- **Auf Gerät speichern** lädt Cloud-Dateien herunter, löscht aber nie lokale Inhalte.

## Schritte

1. Entscheiden Sie, ob der lokale Ordner, der Cloud-Ordner oder beide Ordner Änderungen auslösen dürfen.
2. Entscheiden Sie gesondert, ob lokale Löschungen Cloud-Daten und Cloud-Löschungen lokale Daten entfernen dürfen.
3. Wählen Sie **Schützen & hochladen** für einen lokalen Ausgangsbestand, der keine Cloud-Dateien löschen darf. Wählen Sie **In die Cloud laden**, wenn lokale Löschungen übertragen werden sollen.
4. Wählen Sie **Auf Gerät speichern** für eine geschützte lokale Kopie oder **Aus der Cloud laden**, wenn Cloud-Löschungen auch die entsprechenden Dateien auf dem Gerät entfernen sollen.
5. Wählen Sie **Beidseitig**, wenn beide Seiten maßgeblich sind. Wählen Sie dann **Beide Kopien behalten** oder **Neueste Version behalten** für Konflikte am selben Pfad.
6. Beginnen Sie mit einer entbehrlichen Datei und einem Löschtest. Prüfen Sie Übertragungsrichtung und erlaubtes Löschverhalten des Modus.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Beispiel für „Synchronisierungsmodus für einen Desktop-Ordner wählen“: Moduswahl der Desktop-App für lokalen Ordner und Ziel-Workspace." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Beispiel für „Synchronisierungsmodus für einen Desktop-Ordner wählen“: Moduswahl der Desktop-App für lokalen Ordner und Ziel-Workspace. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Einseitige Modi filtern Übertragungs- und Löschaktionen. Ein Konflikt am selben Pfad kann dennoch Ihre Aufmerksamkeit erfordern. **Schützen & hochladen** ist die Vorgabe im Assistenten und beschränkt bei neuen Paaren die Auswirkungen auf bestehende Cloud-Daten am stärksten.

## Erwartetes Ergebnis

Die Teständerung wird nur in der vom Modus erlaubten Richtung übertragen. Eine Löschung betrifft die Gegenseite nur, wenn der Modus das Übertragen von Löschungen ausdrücklich einschließt.

Verhält sich der Test anders, pausieren oder entfernen Sie das Paar, bevor Sie weitere Daten hinzufügen. Das Entfernen der Zuordnung stoppt künftige Synchronisierungen. Bestehende lokale und Cloud-Dateien bleiben erhalten.

## Weitere Anleitungen

- [Modus wählen](/desktop/sync-modes)
- [Synchronisierungsordner einrichten](/desktop/sync-folder)


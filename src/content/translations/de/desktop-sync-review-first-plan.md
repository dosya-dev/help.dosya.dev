---
{
  "articleId": "hc-desktop-sync-review-first-plan",
  "locale": "de",
  "revision": 1,
  "title": "Den ersten Desktop-Abgleichplan prüfen",
  "summary": "Prüfen Sie vor dem Start Ordner, Modus, Konflikte, Ausschlüsse und Größenschätzung. dosya bietet keine Probelaufliste der geplanten Aktionen.",
  "category": "desktop",
  "articleSlug": "desktop-sync-review-first-plan",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode lokal am 2026-10-15 anhand von apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/folder-estimate.ts und apps/desktop/src/main/sync/planner.ts geprüft. Der veröffentlichte Assistent wurde im Produktivbetrieb nicht erneut durchlaufen.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "Ersten Desktop-Abgleichplan prüfen",
    "Desktop-Synchronisierung vorbereiten",
    "dosya-Hilfe",
    "Cloud-Speicher der Desktop-App"
  ],
  "sourceRevision": 6,
  "sourceHash": "f4162c94e71b965f3f206e55bfd12db0a064716ac47a38612e9c5f78f7a3670f"
}
---
dosya bietet keine Probelaufansicht mit allen geplanten Uploads, Downloads, Konflikten oder Löschungen. Prüfen Sie im Assistenten **Synchronisierungsordner hinzufügen** die Einstellungen und führen Sie dann eine kleine kontrollierte erste Übertragung aus.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" alt="Vier Schritte vor der ersten Synchronisierung: beide Ordnerpfade bestätigen, Löschverhalten des Modus benennen, Ausschlüsse prüfen und erste Aktionen unter Activity ansehen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prüfen Sie Pfade, Löschverhalten und Ausschlüsse, bevor Sie Start syncing wählen. Prüfen Sie dann die ersten Aktionen unter Activity. <a class="workflow-map-full" href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

Sichern Sie wertvolle lokale Daten. Nutzen Sie ein Cloud-Ziel mit bekanntem Inhalt. Bereiten Sie einen kleinen Testordner vor, wenn das vollständige Paar umfangreiche Übertragungen oder Löschungen verursachen könnte.

Die geschätzte Datei- und Ordnerzahl ist ein Hinweis, keine Größenprognose in Byte. Ab 50.000 Dateien oder bei unvollständigem Scan warnt dosya und verlangt **Trotzdem synchronisieren**. Die Schätzung endet nach 200.000 Einträgen oder fünf Sekunden, ignoriert Symlinks und zählt unlesbare Ordner nicht mit. Angezeigte Zahlen können daher unvollständig sein.

## Schritte

1. Bestätigen Sie unter **Synchronisierungsordner hinzufügen** die genauen Pfade für **Cloud-Ordner** und **Lokaler Ordner**. Prüfen Sie auch, ob **Gesamter Workspace** als Cloud-Ziel gewählt ist.
2. Wählen Sie einen der aufgeführten Modi. Machen Sie sich vor dem Fortfahren das Löschverhalten klar: **Beidseitig**, **In die Cloud laden**, **Schützen & hochladen**, **Aus der Cloud laden** oder **Auf Gerät speichern**.
3. Wählen Sie bei **Beidseitig** die Regel **Beide Kopien behalten** für unabhängige Dateien am selben Pfad oder **Neueste Version behalten** nur bei verlässlichen Zeitstempeln.
4. Prüfen Sie **Ausgeschlossene Dateien und Ordner**. Ergänzen Sie Ausschlussmuster für erzeugte Daten, Geheimnisse, Caches oder andere auszuschließende Pfade.
5. Lesen Sie die geschätzte Datei- und Ordnerzahl. Prüfen Sie bei einem großen oder unvollständigen Scan den lokalen Ordnerbaum, bevor Sie **Trotzdem synchronisieren** aktivieren.
6. Wählen Sie **Synchronisierung starten** nur für den kontrollierten Umfang. Prüfen Sie dann unter **Aktivität** und **Probleme** die tatsächlichen ersten Aktionen.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Beispiel für „Den ersten Desktop-Abgleichplan prüfen“: Moduswahl der Desktop-App für lokalen Ordner und Ziel-Workspace." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Beispiel für „Den ersten Desktop-Abgleichplan prüfen“: Moduswahl der Desktop-App für lokalen Ordner und Ziel-Workspace. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Schaltfläche legt das Paar an und beginnt sofort mit der Arbeit. Dazwischen gibt es keine Liste zum Bestätigen. Erst eine entbehrliche Testauswahl zeigt das Verhalten des Modus verlässlich, bevor Sie ihn auf wertvolle Inhalte anwenden.

## Erwartetes Ergebnis

Die erste Testübertragung entspricht der gewählten Richtung, Löschregel, Konfliktregel und den Ausschlüssen. **Aktivität** liefert den Nachweis nach dem Start; **Probleme** zeigt Arbeit, die einen Eingriff erfordert.

Wirkt die Schätzung unplausibel klein, prüfen Sie unzugängliche Ordner und Symlinks. Gehen Sie nicht von einem vollständigen Bestand aus. Brechen Sie den Assistenten ab und grenzen Sie den Stammordner vor jeder Übertragung enger ein.

## Weitere Anleitungen

- [Modus wählen](/desktop/sync-modes)
- [Synchronisierungsordner einrichten](/desktop/sync-folder)


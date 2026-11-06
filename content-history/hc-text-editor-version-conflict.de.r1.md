---
{
  "articleId": "hc-text-editor-version-conflict",
  "locale": "de",
  "revision": 1,
  "title": "Einen Textbearbeitungskonflikt beheben",
  "summary": "Sichern Sie Ihren Text bei möglicher neuer Version: Bewahren Sie den Entwurf, öffnen Sie den neuesten Inhalt, führen Sie Änderungen bewusst zusammen und speichern Sie einmal.",
  "category": "files",
  "articleSlug": "text-editor-version-conflict",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Anhand von apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts und apps/api/src/pages/api/upload/init.ts am 2026-10-14 geprüft. Produktivbetrieb nicht abgefragt; Fassung wartet auf Veröffentlichung. Gezielte Quellprüfung am 2026-10-23 anhand von apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts und Upload-Initialisierung: Vollseiteneditor für Klartext/Markdown von der Vorschauüberlagerung unterschieden, samt Laden aktueller Inhalte, Speicheraktionen, Entwürfen und clientseitigen Konfliktprüfungen. Ursprüngliches Datum der Gesamtprüfung beibehalten; Produktivbetrieb nicht abgefragt.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "Versionskonflikt im Texteditor",
    "Textbearbeitung im Browser",
    "dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "1a4a529da8907cb9aaf34c268afbab12d7d8223377a10f54b1d598f60a5e8c39"
}
---
Der Vollseiteneditor für `.txt`, `.md` und `.markdown` prüft vor dem Speichern aktuelle Dateidetails und warnt gegebenenfalls **Die Datei wurde seit dem Öffnen geändert.** Die Vorschauüberlagerung für andere Textdateien prüft dies nicht. Keiner der beiden Editoren sendet `expected_version` für atomisches Schreiben. Auch nach der Vollseitenprüfung kann sich die Datei zwischen Prüfung und Upload erneut ändern.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" alt="Vier Schritte im App-Design: ungespeicherten Entwurf kopieren, ohne Speichern schließen, neueste Version öffnen und vor Save version zusammenführen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Die Darstellung zeigt, wie Sie Entwürfe manuell sichern und zusammenführen. Die Vorschauüberlagerung erfordert dieses Vorgehen; auch zusätzlich zur Konfliktprüfung des Vollseiteneditors ist es hilfreich. <a class="workflow-map-full" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Stoppen Sie die Bearbeitung, wenn ein anderer Client dieselbe Datei gespeichert hat. Meldet der Vollseiteneditor eine Änderung, wählen Sie zur Prüfung **Abbrechen**. Wählen Sie nicht automatisch **Überschreiben**.
2. Kopieren Sie den gesamten Entwurf in einen lokalen Editor oder eine sichere temporäre Datei. Die Überlagerung hält ungespeicherten Text nur im Arbeitsspeicher. Entwürfe des Vollseiteneditors im verfügbaren Browserspeicher sind weder in der Cloud gespeichert noch ist ihre Wiederherstellung garantiert.
3. Prüfen Sie **Versionen** und den aktuellen Inhalt. Im Vollseiteneditor sichert **Als Kopie speichern** den Entwurf als separate Datei im selben Ordner und öffnet sie. Sichern Sie ihn andernfalls vor dem Verlassen lokal. Bei ungespeicherten Änderungen bietet der Vollseiteneditor **Weiter bearbeiten**/**Änderungen verwerfen**; Verwerfen löscht auch den lokalen Entwurf.
4. Öffnen Sie **Bearbeiten** erneut mit aktuellem Inhalt. Führen Sie nur die gewünschten Änderungen zusammen. Der Vollseiteneditor lädt immer aktuelle Dateidaten. Wählen Sie für die Überlagerung vorher **Neueste** in der Vorschau.
5. Wählen Sie **Speichern** im Vollseiteneditor oder **Version speichern** in der Überlagerung. Im Vollseiteneditor speichert **Überschreiben** den Entwurf nach einer Konfliktwarnung bewusst als neue aktuelle Version; es führt keine Dokumente zusammen. Bewahren Sie bei Fehlern den Entwurf auf. Prüfen Sie bei ungewisser Antwort den aktuellen Inhalt, bevor Sie es erneut versuchen.
6. Öffnen Sie **Versionen** erneut und prüfen Sie in der neuen **Neueste**-Zeile, ob die akzeptierten Änderungen und Ihre zusammengeführten Ergänzungen vorhanden sind.

**Warum Abstimmung nötig bleibt.** Die Upload-API unterstützt `expected_version` und kann veraltete Clients mit `409 version_conflict` ablehnen. Kein Browsereditor sendet diesen Wert. Die separate Vorprüfung des Vollseiteneditors hilft, bietet aber keine atomare Garantie. Die Überlagerung gibt keine entsprechende Warnung aus. Stimmen Sie Bearbeitungen ab und prüfen Sie das Endergebnis.

**Nach versehentlichem Speichern.** Sehen Sie eine frühere Version innerhalb der Aufbewahrungs- und Versionsgrenzen an und vergleichen Sie sie mit der neuesten. Führen Sie die Inhalte in einer neuen Version zusammen oder nutzen Sie **Wiederherstellen**. Dies erzeugt eine weitere Version, statt den Verlauf zu löschen.

## Erwartetes Ergebnis

Die neueste Version enthält die bewusst akzeptierten Änderungen, oder Ihr Entwurf bleibt als separate Kopie erhalten. Sie haben den aktuellen Inhalt geprüft und sich nicht auf die clientseitige Konfliktprüfung als atomare Schreibgarantie verlassen.

## Weitere Anleitungen

- [Text mit den aktuellen Browseraktionen bearbeiten](/files/edit-text)
- [Dateiversionsverlauf mit zusätzlichen Versionen nutzen](/files/version-history)



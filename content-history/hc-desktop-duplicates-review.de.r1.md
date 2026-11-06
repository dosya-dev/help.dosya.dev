---
{
  "articleId": "hc-desktop-duplicates-review",
  "locale": "de",
  "revision": 1,
  "title": "Duplikate in der Desktop-App prüfen",
  "summary": "Prüfen Sie inhaltsgleiche Duplikatgruppen nach Pfad, Alter, Kopienzahl und freigebbaren Bytes. Entscheiden Sie danach, welche Cloud-Dateien im jeweiligen Workspace bleiben sollen.",
  "category": "desktop",
  "articleSlug": "desktop-duplicates-review",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Duplikatgruppierung und Sichtbarkeit am 2026-10-14 anhand von `apps/desktop/src/renderer/pages/DuplicatesPage.tsx`, `renderer/lib/duplicates.ts` und API `duplicates.ts`/`lib/duplicates/group.ts` geprüft. Produktiver Scan-Stand nicht abgefragt.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "Desktop-Duplikate prüfen",
    "Desktop-Karte, Duplikate und Medien",
    "dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "cafb083de791f234c616ad05bfb1dd972889415cc5767b13c622c29b290ffa1b"
}
---
Öffnen Sie **Duplikate**, um aktive Dateien mit gleichem Inhaltshash zu prüfen. Die Gruppierung erfolgt nach Inhalt, nicht nach Dateiname. Eine Gruppe kann daher unterschiedlich benannte Dateien enthalten. Gleichnamige Dateien mit unterschiedlichen Bytes bleiben getrennt.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp" alt="Duplikate prüfen: inhaltsgleiche Gruppen, Ordnerpfade, Neueste-Markierung und freigebbare Bytes vergleichen." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfen Sie jede inhaltsgleiche Gruppe und öffnen Sie ihre Ordnerlinks, bevor Sie die Kopie wählen, die Sie behalten möchten. <a href="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Vor dem Start

- Wählen Sie den richtigen Workspace. Die Ergebnisse verbinden niemals Dateien aus verschiedenen Workspaces.
- Sie brauchen Zugriff auf die Dateiseite. Mitglieder mit Ordnerbeschränkung sehen nur Duplikate im erlaubten Teilbaum. Für sie ausgeblendete Dateien werden vor der Gruppenbildung entfernt.
- Warten Sie auf den Abschluss der Prüfung, bevor Sie den Workspace für duplikatfrei halten. Die Berechnung der Inhaltshashes liest Dateiinhalte und läuft asynchron.
- Beachten Sie geschäftliche, rechtliche und betriebliche Zusammenhänge. Identische Bytes bedeuten nicht, dass zwei Pfade denselben Zweck erfüllen.

## Schritte

1. Öffnen Sie **Duplikate** in der Desktop-Navigation. Der Untertitel lautet **Inhaltsgleiche Dateien, unabhängig vom Namen**.
2. Lassen Sie bei **N Dateien werden noch geprüft. Die Liste wird dabei ergänzt.** die Seite geöffnet. Solange Kandidaten warten, lädt sie alle **15 Sekunden** neu.
3. Lesen Sie **N Duplikatgruppen · X freigebbar**. Die gesamte freigebbare Menge setzt voraus, dass je Gruppe eine Kopie erhalten bleibt. Die Gruppen sind nach freigebbarer Menge absteigend sortiert. Es erscheinen höchstens **100 Gruppen**, obwohl die Zusammenfassung alle Ergebnisse umfasst.
4. Vergleichen Sie Kopienzahl und freigebbare Bytes pro Karte. Die neueste Kopie steht zuerst und trägt **neueste**. Das bezeichnet die Erstellungszeit und sagt nichts über Korrektheit oder den bevorzugten Ordner aus.
5. Wählen Sie einen angezeigten Ordnerpfad wie **Workspace-Stammordner**, um die Datei im Detailbereich zu öffnen. Prüfen Sie vor dem Ankreuzen Name, hochladende Person, Pfad und Zweck.
6. Wählen Sie gegebenenfalls **Alle außer der neuesten wählen**. Dadurch werden in jeder angezeigten Gruppe alle Einträge nach dem neuesten ausgewählt. Prüfen Sie jede gewählte Zeile. **Leeren** verwirft die Auswahl, ohne Dateien zu ändern.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="dosya-Desktop-Oberfläche zum Öffnen von Duplicates im aktiven Workspace und Prüfen der Dateispeicherorte." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfen Sie den aktiven Workspace, denn Duplikatgruppen umfassen nur die dort für dieses Mitglied sichtbaren Dateien. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

Dateien über **256 MiB** markiert der aktuelle Hash-Scanner als zu groß. In dieser Version berechnet er für sie keinen Inhaltshash. Nach **3 Versuchen** werden Kandidaten nicht mehr erneut geprüft. Daher können vermeintlich identische Dateien in gemeinsamen Gruppen fehlen.

## Erwartetes Ergebnis

Jede sichtbare Karte enthält mindestens zwei aktive Dateien mit gleichem Inhaltshash sowie Ordnerpfade, Alter und die berechnete freigebbare Menge. Wählen Sie nur Kopien aus, die Sie selbst geprüft haben. Erst **Löschen** und die Bestätigung im Papierkorbdialog verändern Dateien.

**Keine Duplikate** bedeutet, dass für den sichtbaren Bereich dieses Mitglieds aktuell keine Duplikatgruppe zurückgegeben wird. Die Prüfung wird je Workspace eingeschaltet. Die Desktop-Seite zeigt das API-Flag `scan_enabled` nicht. Eine deaktivierte Prüfung kann daher wie ein leeres Ergebnis aussehen. Bei ausstehender oder deaktivierter Prüfung, ausgeschöpften Versuchen oder übersprungenen zu großen Dateien können Sie nicht davon ausgehen, dass jedes gespeicherte Objekt verglichen wurde.

## Fehlerbehebung

**Die Seite meldet „Duplikate konnten nicht geprüft werden.“** Wählen Sie **Wiederholen**. Prüfen Sie, ob Workspace und Sitzung noch bestehen und Ihre Rolle Zugriff auf Dateien erlaubt.

**Eine verborgene Kopie fehlt.** Die API nutzt vor der Gruppierung dieselben Sichtbarkeitsregeln wie die Dateiseite. Bitten Sie einen berechtigten Workspace-Admin um Prüfung. Die Duplikatseite gibt keine ausgeblendeten Pfade preis.

**Die automatische Auswahl behält die falsche Kopie.** Wählen Sie **Leeren** und dann einzelne Zeilen. Die Neueste-Markierung beruht auf `created_at`. Bei gleicher Erstellungszeit sorgt die ID für eine feste Reihenfolge.

**Die Zusammenfassung zählt mehr als die Anzeige.** Es erscheinen nur die 100 Gruppen mit den meisten freigebbaren Bytes. Bereinigen Sie geprüfte Gruppen und laden Sie die Seite neu, um weitere Ergebnisse zu sehen.

## Weitere Anleitungen

- [Inhaltsgleiche Duplikate prüfen](/files/review-duplicates)
- [Gelöschte Dateien wiederherstellen](/files/restore-deleted)

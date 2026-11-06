---
{
  "articleId": "hc-cloud-import-verify-folders",
  "locale": "de",
  "revision": 1,
  "title": "Importierte Ordnerstrukturen prüfen",
  "summary": "Prüfen Sie die Hierarchie von der Quelle bis dosya. Beachten Sie zusammengeführte Namen, übersprungene Objekte, Konvertierungen und Abschlusszahlen.",
  "category": "integrations",
  "articleSlug": "cloud-import-verify-folders",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/web/src/lib/cloud-import-toasts.ts im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "Cloud-Import Ordner prüfen",
    "Cloud-Import verwalten",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "a44337d0388b0d5c83d9b5bc8e2cdfac91da0be9c535ab52232af919d1b406ce"
}
---
Prüfen Sie die Ordnerstruktur nach der Abschlussmeldung. Während der Ermittlung wachsen die Gesamtzahlen noch. Nutzen Sie Prüfpunkte auf mehreren Ebenen, statt sich auf eine einzige Anzahl im obersten Ordner zu verlassen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" alt="Notieren Sie Quellprüfpunkte am Stamm, in einem mittleren Ordner und im tiefsten sinnvollen Zweig. Sichern Sie die Abschlusszahlen für fertige, übersprungene und gescheiterte Elemente. Vergleichen Sie Namen und Konvertierungen an allen drei Zielen. Öffnen und prüfen Sie dort jeweils eine Datei." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Notieren Sie Quellprüfpunkte am Stamm, in einem mittleren Ordner und im tiefsten sinnvollen Zweig. Sichern Sie die Abschlusszahlen für fertige, übersprungene und gescheiterte Elemente. Vergleichen Sie Namen und Konvertierungen an allen drei Zielen. Öffnen und prüfen Sie dort jeweils eine Datei. <a class="workflow-map-full" href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-verify-folders-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Notieren Sie die gewählten Quellwurzeln und Kinderzahlen am Stamm, in einem mittleren Ordner und im tiefsten sinnvollen Zweig.
2. Warten Sie auf **Abgeschlossener Import** oder eine andere Abschlussmeldung. Sichern Sie fertige, übersprungene und gescheiterte Anzahlen.
3. Öffnen Sie den aktiven dosya-Workspace-Stamm. Ordnen Sie jeden gewählten Quellordner seinem neuen oder wiederverwendeten obersten Ordner zu.
4. Verfolgen Sie alle drei Prüfpunkte. Vergleichen Sie Namen, nicht unterstützte Übersprünge und Exportendungen von Dienstdokumenten.
5. Öffnen Sie an jedem Punkt mindestens eine Datei und prüfen Sie ihren Inhalt. Ein sichtbarer Dateiname allein belegt keine Übertragungsintegrität.
6. Untersuchen Sie fehlende Dateien auf Namenskonflikte und Workspace-Richtlinien, bevor Sie das Dienstkonto trennen oder Quelldaten löschen.

Ein gewählter Ordner wird vor der Ermittlung seiner Nachfahren zugeordnet. Bestehende, nicht gelöschte Ordner gleichen Namens unter demselben Elternordner werden wiederverwendet. Dienstzeitstempel werden gespeichert, soweit verfügbar. Dropbox liefert für Ordner keine Zeitstempel. Auch direkt gewählte Wurzelelemente übermitteln keine Zeitstempel. Die Web-UI behält Endkarten nicht als Verlauf.

## Erwartetes Ergebnis

Jeder geprüfte Quellpfad führt zum gewünschten dosya-Ordner. Unterstützte Dateien öffnen sich. Unterschiede sind durch Konvertierung, Überspringen, Namenskonflikt, Abbruch oder Richtlinien erklärt. Der Dienst bleibt bis zu diesem Abgleich verbunden.

## Weitere Anleitungen

- [Cloud-Konto verbinden](/integrations/connect-cloud-account)
- [Import verfolgen](/integrations/import-progress)

---
{
  "articleId": "hc-cloud-import-retry-failed-items",
  "locale": "de",
  "revision": 1,
  "title": "Nur gescheiterte Cloud-Importdateien erneut importieren",
  "summary": "Holen Sie gescheiterte Dateien mit einer Auswahl nur fehlender Quellen nach. Die Web-App hat weder eine Wiederholungsschaltfläche je Element noch eine Problemliste.",
  "category": "integrations",
  "articleSlug": "cloud-import-retry-failed-items",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/api/src/lib/cloud-import/transfer.ts, apps/api/src/pages/api/cloud/imports/[id]/index.ts, apps/web/src/lib/cloud-import-toasts.ts, apps/web/src/components/cloud-import/provider-picker-dialog.tsx im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "Cloud-Import nur Fehler wiederholen",
    "Cloud-Importergebnis prüfen",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "20f248d0162706ac947e037ef6e1579867fbb743651d482d564855be0b755a5a"
}
---
Die veröffentlichte UI bietet kein **Retry failed items**. Gewöhnliche Elementfehler werden intern bis zu drei Versuche lang wiederholt. Eindeutige Richtlinienablehnungen sind sofort endgültig. Abschlusszahlen erscheinen in der Importmeldung.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" alt="Notieren Sie gescheiterte und übersprungene Elemente vor dem Verschwinden der Meldung. Beheben Sie zuerst Speicher-, Richtlinien-, Namens- oder Zugriffsfehler. Wählen Sie nur gescheiterte oder fehlende Quellen, nicht den ursprünglichen Ordner. Prüfen Sie die nachgeholten Dateien und schließen Sie fertige Originale aus." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Notieren Sie gescheiterte und übersprungene Elemente vor dem Verschwinden der Meldung. Beheben Sie zuerst Speicher-, Richtlinien-, Namens- oder Zugriffsfehler. Wählen Sie nur gescheiterte oder fehlende Quellen, nicht den ursprünglichen Ordner. Prüfen Sie die nachgeholten Dateien und schließen Sie fertige Originale aus. <a class="workflow-map-full" href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Notieren Sie gescheiterte und übersprungene Elemente aus **Abgeschlossener Import**, bevor die Meldung verschwindet. Ein Auftragsfehler zeigt stattdessen **Import nicht möglich** mit Fehlertext.
2. Beheben Sie zuerst die Ursache: Speicher freigeben, endgültige Endung erlauben, Dateigrößenobergrenze erhöhen, Namenskonflikt lösen oder Dienst neu verbinden.
3. Vergleichen Sie die Quellauswahl mit dem dosya-Workspace-Stamm. Listen Sie nur fehlende oder nachweislich gescheiterte Dateien auf.
4. Öffnen Sie dasselbe Dienstkonto. Wählen Sie jede fehlende Quelle direkt, statt den ursprünglichen Ordner erneut zu markieren.
5. Starten Sie einen neuen Import und verfolgen Sie seine Karte. Es ist ein eigener Auftrag, keine Fortsetzung des alten Nachweises.
6. Öffnen Sie nach seiner Abschlussmeldung jede nachgeholte Datei. Bereits fertige Originale dürfen nicht erneut in Namenskonflikte ausgewählt worden sein.

Die API kann bis zu 50 gescheiterte oder übersprungene Problemzeilen je Auftrag liefern. Der aktuelle Web-Client zeigt diesen Endpunkt nicht an. Dienstantworten 429 und Workspace-Migrationen lösen eine Wartezeit für den Auftrag aus, ohne einen Elementversuch zu verbrauchen. Andere vorübergehende Fehler verbrauchen einen Versuch. Scheitert ein Element auch beim dritten Versuch, ist der Fehler endgültig.

## Erwartetes Ergebnis

Ein neuer, eng ausgewählter Auftrag importiert die zuvor fehlenden Dateien nach Behebung ihrer Ursache. Fertige Elemente bleiben Einzelkopien, da sie von der neuen Auswahl ausgeschlossen waren.

## Weitere Anleitungen

- [Importfortschritt verfolgen](/integrations/import-progress)
- [Ordnerstruktur prüfen](/integrations/cloud-import-verify-folders)

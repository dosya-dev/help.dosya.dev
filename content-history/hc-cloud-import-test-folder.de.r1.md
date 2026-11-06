---
{
  "articleId": "hc-cloud-import-test-folder",
  "locale": "de",
  "revision": 1,
  "title": "Einen Cloud-Ordner probeweise importieren",
  "summary": "Testen Sie mit einem kleinen Cloud-Ordner rekursive Ermittlung, Konvertierung, Berechtigungen und Zielregeln vor einem größeren Umzug.",
  "category": "integrations",
  "articleSlug": "cloud-import-test-folder",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts im Quellcode geprüft. Produktionsverhalten nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "Cloud-Import Testordner",
    "Cloud-Import Dienstauswahl",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "b8de872ee1b772b52d24a329979fcae1d6549c8442a2b8b26e6dc202bf949a9b"
}
---
Ein guter Testordner enthält wenige kleine normale Dateien, einen Unterordner und bei Bedarf ein Dokument des Dienstes. Geben Sie dem Testordner einen eindeutigen Namen. Veröffentlichte Dienstimporte gehen in den aktiven Workspace-Stammordner.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" alt="Wählen Sie einen kleinen, nicht vertraulichen Dienstordner mit bekannter Anzahl. Wechseln Sie zum Ziel-Workspace und prüfen Sie Upload-Zugriff. Markieren Sie den Ordner und bestätigen Sie 1 ausgewähltes Element mit Workspace-Stammziel. Prüfen Sie die dosya-Kopie und öffnen Sie Stichproben vor größeren Importen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie einen kleinen, nicht vertraulichen Dienstordner mit bekannter Anzahl. Wechseln Sie zum Ziel-Workspace und prüfen Sie Upload-Zugriff. Markieren Sie den Ordner und bestätigen Sie ein ausgewähltes Element mit Workspace-Stammziel. Prüfen Sie die dosya-Kopie und öffnen Sie Stichproben vor größeren Importen. <a class="workflow-map-full" href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-test-folder-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Erstellen oder wählen Sie einen nicht vertraulichen Quellordner mit eindeutigem Namen und bekannter Anzahl von Kindern. Halten Sie den Umfang klein genug für manuelle Prüfung.
2. Wechseln Sie zum gewünschten dosya-Workspace. Ihre Rolle muss die benötigte Berechtigung `upload_files` haben.
3. Öffnen Sie das passende Dienstkonto und prüfen Sie den Testordner. Notieren Sie Konvertierungshinweise und **Import nicht möglich**.
4. Kehren Sie zum übergeordneten Ordner zurück und wählen Sie den Testordner selbst. Bestätigen Sie **`1 ausgewählt · Import nach den Workspace-Stamm`** und wählen Sie **Importieren**.
5. Verfolgen Sie die Ermittlung ab **Import wird vorbereitet.** bis zur Übertragung. Notieren Sie fertige, übersprungene und gescheiterte Elemente der Abschlussmeldung.
6. Öffnen Sie den neuen Stammordner in dosya. Durchlaufen Sie den Unterordner und laden Sie jede Stichprobe herunter oder öffnen Sie ihre Vorschau, bevor Sie den Umfang erhöhen.

Rekursive Ermittlung erhält den Quellbaum durch Erstellen oder Wiederverwenden gleichnamiger Ordner. Nicht unterstützte Objekte werden übersprungen. Exportierte Dienstdokumente erhalten die angezeigte Office- oder PDF-Endung. Endungs-, Dateigrößen- und Speicherregeln des Workspaces gelten für jede gefundene Datei.

## Erwartetes Ergebnis

Der eindeutig benannte Testordner erscheint im aktiven Workspace-Stamm. Seine Unterordnerstruktur bleibt erhalten. Jede unterstützte Stichprobe lässt sich öffnen. Vor einem größeren Import sind alle Übersprünge und Fehler erklärt.

## Weitere Anleitungen

- [Cloud-Konto verbinden](/integrations/connect-cloud-account)
- [Dateien des Dienstes durchsuchen](/integrations/cloud-import-browse-provider)

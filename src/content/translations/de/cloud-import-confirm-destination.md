---
{
  "articleId": "hc-cloud-import-confirm-destination",
  "locale": "de",
  "revision": 1,
  "title": "Ein Cloud-Importziel bewusst wählen",
  "summary": "Bestätigen Sie vor dem Import den aktiven Workspace und das Stammziel der Auswahl. Prüfen Sie danach jedes gewählte Wurzelelement in dosya-Dateien.",
  "category": "integrations",
  "articleSlug": "cloud-import-confirm-destination",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/pages/integrations/google.tsx, apps/web/src/pages/integrations/onedrive.tsx, apps/web/src/pages/integrations/dropbox.tsx, apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/imports/index.ts im Quellcode geprüft. Keine Produktionsziele verändert.",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "Cloud-Import Ziel",
    "In Workspace-Stamm importieren",
    "Cloud-Speicher-Migration Ordner",
    "dosya aktiver Workspace"
  ],
  "sourceRevision": 5,
  "sourceHash": "7f3093c51253549a8ded6260ef4db74443e0882e3685c1156d540cb0553956d9"
}
---
Die veröffentlichten Integrationsseiten für Google Drive, OneDrive und Dropbox importieren in den **Stamm des aktiven dosya-Workspace**. Ihre Dienstauswahl bietet derzeit keine Auswahl eines dosya-Zielordners. Die Pfadnavigation führt durch das Dienstkonto. Sie wählt keinen dosya-Ordner.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp" alt="Zielprüfung mit aktivem dosya-Workspace, gewählten Dienstelementen und Fußzeile, die den Workspace-Stamm als Importziel bestätigt." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Wechseln Sie vor dem Öffnen der Dienstauswahl zum Ziel-Workspace. Lesen Sie dann die Fußzeile mit dem Stammziel. <a href="/screenshots/cloud-import-confirm-destination-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Sie müssen Mitglied im Ziel-Workspace sein und Ihre Rolle muss Datei-Uploads erlauben. Ohne Mitgliedschaft meldet die Startanfrage **Not a member of this workspace**, ohne Berechtigung zum Hinzufügen von Dateien **No upload permission**.

Bereinigen oder benennen Sie vorhandene Zielordner um, die sonst unbeabsichtigt mit gewählten Quellordnern verschmelzen. Der Import verwendet gleichnamige Ordner unter demselben Elternordner wieder. Er legt kein getrenntes Migrationsabbild je Auftrag an.

## Schritte

1. Wählen Sie in der dosya-Workspace-Auswahl den Ziel-Workspace, bevor Sie die Integration öffnen.
2. Öffnen Sie **Integrationen**, wählen Sie Google Drive, OneDrive oder Dropbox und beim gewünschten verbundenen Konto **Importieren**.
3. Durchsuchen Sie die Ordnerstruktur des Dienstes. Prüfen Sie bei mehreren Konten die E-Mail-Adresse in der Kontoauswahl, bevor Sie etwas markieren.
4. Markieren Sie benötigte Dateien und Wurzelordner. Ein markierter Ordner umfasst seinen ganzen Teilbaum, auch ohne Aufklappen im Dialog.
5. Lesen Sie vor dem Absenden die Fußzeile. Sie muss **N ausgewählt · Import nach den Workspace-Stamm** zeigen. `N` zählt markierte Wurzelelemente, nicht die spätere Dateianzahl.
6. Wählen Sie **Importieren**. Während der Anfrage erscheint **Wird gestartet…**, danach **Import gestartet** mit **Von account@example.com**, sofern das Konto bekannt ist.
7. Kehren Sie nach **Abgeschlossener Import** zu **Dateien** zurück. Prüfen Sie den Workspace-Stamm. Direkt gewählte Dateien gehören dorthin. Jeder gewählte Ordner wird einem benannten Wurzelordner zugeordnet. Ein vorhandener, nicht gelöschter gleichnamiger Ordner kann wiederverwendet werden.

<figure class="help-screenshot"><a href="/screenshots/import-google-picker-selected-2026-10-11.webp"><img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="Google Drive-Auswahl mit markierten Quellen und Fußzeile, die den dosya-Workspace-Stamm als Ziel nennt." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Die Pfadnavigation des Dienstes bezeichnet die Quelle. Die Fußzeile der Auswahl nennt das aktuelle dosya-Ziel. <a href="/screenshots/import-google-picker-selected-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Unterordner als Ziel

Leiten Sie aus der Pfadnavigation des Dienstes keinen dosya-Pfad ab. Die Integrationsseite übergibt `workspace root` als Ziel. Diese Funktion hat keine veröffentlichte Unterordnerauswahl. Importieren Sie eine kontrollierte Auswahl in den richtigen Workspace und prüfen Sie den Abschluss. Verschieben Sie dann gelieferte Dateien und Wurzelordner unter **Dateien** mit Ihren üblichen Verschiebeberechtigungen.

Beim Start werden Workspace und Ziel des Auftrags gespeichert. Ein späterer Wechsel des sichtbaren Workspaces lenkt den laufenden Import nicht um. Kehren Sie zur Überwachung und Prüfung in den ursprünglich gewählten Workspace zurück.

## Fehlerbehebung

- Bei **Import ließ sich nicht starten** mit **No upload permission** muss die Rolle geändert werden. Erneutes Verbinden des Dienstes ändert keine dosya-Berechtigungen.
- **Destination folder not found** betrifft API-Aufrufe mit Ordner-ID. Die aktuellen Dienstintegrationsseiten übergeben keine und nutzen den Stamm.
- **Verbinden Sie dieses Konto erneut, bevor Sie Dateien importieren.** bedeutet eine veraltete Dienstfreigabe. Wählen Sie **Erneut verbinden**, schließen Sie die Anmeldung beim Dienst ab und öffnen Sie die Auswahl erneut.
- Bei zu vielen Anfragen zeigt der Hinweis **In N s wird es automatisch erneut versucht.** Warten Sie den Zähler ab, statt doppelte Aufträge zu erstellen.

Späteres Verschieben ist eine eigene Änderung in der Cloud. Prüfen Sie den verschobenen Baum, bevor Sie doppelte Quell- oder Zieldaten löschen. Der Import selbst liest beim Dienst und entfernt dort keine Daten.

## Erwartetes Ergebnis

Das gewählte Dienstkonto importiert in den Stamm des beim Absenden aktiven Workspaces. dosya-Dateien zeigt direkt gewählte Dateien im Stamm und jeden gewählten Quellordner unter seinem lokalen Wurzelordner. Dazu zählt gegebenenfalls die bewusste Wiederverwendung eines bestehenden gleichnamigen Ordners.

## Weitere Anleitungen

- [Cloud-Konto verbinden](/integrations/connect-cloud-account)
- [Dateien des Dienstes durchsuchen](/integrations/cloud-import-browse-provider)

---
{
  "articleId": "hc-cloud-import-verify-hierarchy",
  "locale": "de",
  "revision": 1,
  "title": "Die importierte Ordnerhierarchie prüfen",
  "summary": "Prüfen Sie die Hierarchie importierter Wurzelordner und Unterordner. Beachten Sie umbenannte, vereinte, exportierte, übersprungene oder gescheiterte Elemente.",
  "category": "integrations",
  "articleSlug": "cloud-import-verify-hierarchy",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/web/src/components/cloud-import/provider-picker-dialog.tsx, apps/api/src/pages/api/cloud/imports/index.ts, apps/api/src/lib/cloud-import/discover.ts, apps/api/src/lib/cloud-import/discover-d1.ts, apps/api/src/lib/cloud-import/transfer.ts, apps/web/src/components/file-detail-panel.tsx im Quellcode geprüft. Kein Produktionskonto eines Quelldienstes verwendet.",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "Cloud-Import Hierarchie prüfen",
    "Cloud-Ordnerstruktur erhalten",
    "Google Drive Ordner importieren",
    "Cloud-Speicher-Migration"
  ],
  "sourceRevision": 5,
  "sourceHash": "f42b96f17f2ba06b20f71f8c9e33110a8bd25285189fc0cfd13b7912c1aa8269"
}
---
Ein gewählter Quellordner wird als eigener Wurzelordner unter dem dosya-Ziel importiert. Der Import durchläuft seine Nachfahren. Sie müssen vor dem Markieren nicht jede Ordnerebene aufklappen. Eine separat gewählte Datei landet dagegen direkt im Ziel.

<figure class="help-screenshot"><a href="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp"><img src="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp" alt="Hierarchieprüfung: zwei gewählte Quellordner und ihre verschachtelten Ordner im Vergleich mit der entstandenen dosya-Dateistruktur." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Verfolgen Sie jeden gewählten Wurzelordner durch mindestens einen tiefen Zweig. Unterscheiden Sie erhaltene Verschachtelung von bewussten Namens- oder Formatänderungen. <a href="/screenshots/cloud-import-verify-hierarchy-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Notieren Sie ein kleines Quellmanifest mit dem Namen jedes gewählten Wurzelordners, einem repräsentativen Unterpfad und einem Enddateinamen. Nehmen Sie möglichst zwei Wurzelordner mit gleichnamigen Unterordnern auf. So prüfen Sie, ob die Zweige unter ihren Eltern getrennt bleiben.

Warten Sie auf **Abgeschlossener Import** oder notieren Sie Anzahlen für **Fehler** und **übersprungen**. Abbrechen oder Schließen nach Teilfortschritt entfernt keine gelieferten Dateien. Ein nur teilweise fertiger Auftrag belegt daher nicht die vollständige Hierarchie.

## Schritte

1. Öffnen Sie **Dateien** im Workspace, der beim Importstart aktiv war. Die aktuellen Dienstintegrationsdialoge übergeben dessen Stamm als Ziel.
2. Suchen Sie jeden markierten Quellordner auf oberster dosya-Ebene. Ein vorhandener, nicht gelöschter gleichnamiger Ordner kann wiederverwendet werden. Prüfen Sie den importierten Zweig anhand seiner Nachfahren. Direkt gewählte Dateien sollten daneben im Workspace-Stamm liegen.
3. Öffnen Sie jeden importierten Wurzelordner. Folgen Sie dem Beispielpfad Ihres Manifests Ebene für Ebene. Vergleichen Sie jeweils den Elternordner, statt nur den Enddateinamen zu suchen.
4. Enthalten zwei Wurzelordner etwa `2026`, muss jeder Unterordner unter seinem eigenen importierten Elternordner bleiben. Die Zuordnung nutzt Dienstidentität und lokalen Elternordner. Getrennte Bäume dürfen nicht zu einem wurzelübergreifenden Ordner zusammenfallen.
5. Öffnen Sie bei unklarer Zuordnung die Detailansicht einer gelieferten Datei. **Quelle** und **Konto** nennen Dienst und verbundenes Importkonto.
6. Vergleichen Sie fehlende Elemente mit den Anzahlen für **Fehler** und **übersprungen** in der Abschlussmeldung, bevor Sie einen weiteren Auftrag starten.

<figure class="help-screenshot"><a href="/screenshots/import-google-import-result-2026-10-11.webp"><img src="/screenshots/import-google-import-result-2026-10-11.webp" alt="Importierte Google Drive-Ordner unter dosya-Dateien zur Prüfung von Eltern-Kind-Pfaden und repräsentativen Enddateien." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Das dosya-Ziel sollte jeden gewählten Wurzelordner mit dem ermittelten Pfad seiner Nachfahren enthalten. <a href="/screenshots/import-google-import-result-2026-10-11.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartete Unterschiede

dosya bereinigt importierte Ordnernamen vor der Erstellung. Schrägstriche beider Richtungen werden zu Bindestrichen. Führende Punkte, Bindestriche und Leerraum werden entfernt. Ein leeres Ergebnis wird `Untitled`. Ordnernamen sind auf **255 Zeichen** begrenzt. Vergleichen Sie Namen nach diesen Regeln, statt jede Normalisierung als Datenverlust zu werten.

Besteht unter demselben Elternordner bereits ein nicht gelöschter gleichnamiger Ordner, wird er wiederverwendet. Neue Inhalte können daher in einen bestehenden Zielordner einfließen. Es entsteht kein neuer Abbildordner. Prüfen Sie vorhandene Inhalte vor dem Import in einen gefüllten Workspace.

Diensteigene Dokumente werden in das Format neben dem Auswahleintrag exportiert, etwa PDF oder Microsoft Office. Nicht unterstützte Nachfahren werden übersprungen. Eine gleichnamige Datei im Zielordner wird nicht überschrieben. Der Namenskonflikt lässt die Übertragung scheitern; anschließend wird die Datei im Fehlerzähler aufgeführt.

## Fehlerbehebung

- Ein Wurzelordner fehlt, aber Kinder liegen im Workspace-Stamm: Prüfen Sie, ob Sie einzelne Dateien statt des Ordners markiert haben.
- Ein Zweig endet früh: Prüfen Sie die abschließenden Zahlen zu übersprungenen und gescheiterten Elementen. War das Diensteintragformat nicht unterstützt oder der Zieldateiname schon belegt?
- Inhalte liegen in einem älteren gleichnamigen Ordner: Das Suchen oder Erstellen verwendet passende, nicht gelöschte Ordner unter demselben Elternordner bewusst wieder.
- Ein Quellordner änderte sich nach der Auswahl: Der laufende Auftrag durchläuft den aktuellen Dienstzustand. Nutzen Sie Ihr notiertes Manifest. Starten Sie für spätere Dienständerungen einen neuen kontrollierten Import.

## Erwartetes Ergebnis

Jeder gewählte Ordner entspricht seinem benannten dosya-Wurzelordner, der auch ein vorhandener Ordner sein kann. Unterstützte Nachfahren behalten ihre Eltern-Kind-Beziehungen. Jede Ausnahme ist durch Namensbereinigung, Wiederverwendung, Konvertierung, Überspringen oder Fehler erklärt.

## Weitere Anleitungen

- [Importfortschritt verfolgen](/integrations/import-progress)
- [Ordnerstruktur prüfen](/integrations/cloud-import-verify-folders)

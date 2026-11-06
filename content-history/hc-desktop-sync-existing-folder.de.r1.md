---
{
  "articleId": "hc-desktop-sync-existing-folder",
  "locale": "de",
  "revision": 1,
  "title": "Einen bestehenden lokalen Ordner sicher synchronisieren",
  "summary": "Verbinden Sie einen bestehenden Ordner mit der Cloud. Wählen Sie Modus und Konfliktregel, sichern Sie zuerst Ihre Daten und prüfen Sie das Ergebnis des ersten Abgleichs.",
  "category": "desktop",
  "articleSlug": "desktop-sync-existing-folder",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode lokal am 2026-10-15 anhand von apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/planner.ts, apps/desktop/src/main/sync/first-sync.test.ts, apps/desktop/src/main/sync/system-paths.ts und apps/desktop/src/renderer/pages/SyncPage.tsx geprüft. Dieser erste Synchronisierungsablauf wurde nicht im Produktivbetrieb erprobt.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "Bestehenden Ordner mit der Desktop-App synchronisieren",
    "Desktop-Synchronisierung vorbereiten",
    "dosya-Hilfe",
    "Cloud-Speicher der Desktop-App"
  ],
  "sourceRevision": 5,
  "sourceHash": "cd9823cfd447ca0867f8f2c017705bb60adbf6febe0aa3c3567fe7d8694c2e67"
}
---
Wenn Sie zwei bereits gefüllte Ordner verbinden, werden ihre Inhalte zusammengeführt. Vor **Synchronisierung starten** zeigt dosya keinen Probelauf. Sichern Sie daher unersetzliche lokale Daten und wählen Sie Lösch- und Konfliktregeln, bevor Sie das Paar anlegen.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" alt="Vier Schritte für einen bestehenden Ordner: lokal sichern, beide Pfade wählen, Protect & Upload oder Full Sync wählen und eine bekannte Datei prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sichern Sie den lokalen Ordner. Bestätigen Sie beide Pfade und die maßgebliche Seite. Prüfen Sie dann ein bekanntes Ergebnis in der Cloud. <a class="workflow-map-full" href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

Öffnen Sie **Synchronisierung** in der aktuellen Desktop-App und melden Sie sich für den vorgesehenen Workspace an. Lokale Ordner dürfen sich mit keinem Synchronisierungsstammordner überschneiden. dosya lehnt dies ab und fordert Sie auf, das bestehende Paar zu entfernen oder einen anderen Ordner zu wählen.

Für lokale Inhalte, die in die Cloud gelangen müssen, ist **Schützen & hochladen** der sicherste Einstieg. Der Modus lädt lokale Änderungen hoch und löscht nie Cloud-Dateien. Nutzen Sie **Beidseitig** nur, wenn lokale und Cloud-Änderungen samt Löschungen in beide Richtungen übertragen werden sollen.

## Schritte

1. Kopieren Sie den wichtigen lokalen Ordner an einen separaten Sicherungsort außerhalb aller dosya-Synchronisierungsstammordner.
2. Wählen Sie unter **Synchronisierung** → **Synchronisierungsordner hinzufügen** das Ziel unter **Cloud-Ordner** und den bestehenden Pfad unter **Lokaler Ordner**.
3. Wählen Sie **Schützen & hochladen**, wenn der lokale Ordner maßgeblich ist. Wählen Sie **Beidseitig** nur, wenn ausschließlich in der Cloud vorhandene Inhalte heruntergeladen und Löschungen gespiegelt werden sollen.
4. Lassen Sie bei **Beidseitig** die Wahl **Beide Kopien behalten** bestehen, wenn unabhängige Dateien denselben Pfad haben können. Wählen Sie **Neueste Version behalten** erst nach Prüfung der Zeitstempel.
5. Prüfen Sie Ausschlüsse und Ordnergröße. **Synchronisierung starten** legt das Paar an und beginnt sofort mit der Arbeit.
6. Prüfen Sie **Aktivität**, **Probleme**, den lokalen Ordner und das Cloud-Ziel, bis Pfad und Inhalt einer kleinen bekannten Datei stimmen.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Beispiel für „Einen bestehenden lokalen Ordner sicher synchronisieren“: Moduswahl der Desktop-App für lokalen Ordner und Ziel-Workspace." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Beispiel für „Einen bestehenden lokalen Ordner sicher synchronisieren“: Moduswahl der Desktop-App für lokalen Ordner und Ziel-Workspace. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Beim ersten beidseitigen Abgleich werden nur lokal vorhandene Dateien hoch- und nur in der Cloud vorhandene heruntergeladen. Belegen beide Seiten unabhängig denselben Pfad, benennt **Beide Kopien behalten** die lokale Version automatisch in eine Konfliktkopie mit Datum und Gerätenamen um und lädt sie hoch. Der nächste Durchlauf stellt die Cloud-Version am Originalpfad wieder her. Ein Hinweis bestätigt, dass beide Versionen erhalten sind. **Neueste Version behalten** vergleicht dagegen Cloud-Änderungszeit und lokale Bearbeitungszeit und überträgt die neuere Seite.

## Erwartetes Ergebnis

Das Paar erscheint unter **Synchronisierung**, die Testdatei erreicht ihr vorgesehenes Ziel. Beim ersten Abgleich gelten reine Cloud-Inhalte nicht als Löschung. **Beide Kopien behalten** lässt zwei benannte Dateien bestehen und verwirft keine Version.

Meldet dosya, dass der Ordner in einem anderen Synchronisierungsordner liegt, ihn enthält oder mit ihm identisch ist, entfernen Sie das überlappende Paar oder wählen Sie einen nicht überlappenden lokalen Pfad. Das Entfernen stoppt die Synchronisierung, löscht aber auf keiner Seite Dateien.

## Weitere Anleitungen

- [Modus wählen](/desktop/sync-modes)
- [Synchronisierungsordner einrichten](/desktop/sync-folder)


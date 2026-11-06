---
{
  "articleId": "hc-upload-confirm-workspace",
  "locale": "de",
  "revision": 1,
  "title": "Vor dem Upload den richtigen Workspace und Ordner wählen",
  "summary": "Wechseln Sie zum richtigen Dosya-Workspace, wählen Sie einen beschreibbaren Cloud-Ordner und prüfen Sie einen fertigen Testupload, bevor Sie wichtige Dateien übertragen.",
  "category": "uploading",
  "articleSlug": "upload-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/web/src/components/layout/dashboard-sidebar.tsx, apps/web/src/router.tsx, apps/web/src/pages/uploads.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/hooks/use-permissions.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/pages/api/upload/init.ts und apps/api/src/lib/access/scope.ts geprüft. Bestätigt: zweisekündiger Workspace-Wechsel, Routing zum aktiven Workspace, Labels Uploads und Upload files, Zielverhalten Root, Ordnersuche und -erstellung, Prüfungen access_upload und upload_files, Ordnerbeschränkung, genaue Berechtigungsablehnungen, Abschlussaktionen und Ablage bei Gruppen-Uploads. Bestehende Zielaufnahme geprüft; weiterhin zutreffend.",
  "related": [
    "hc-upload-files",
    "hc-switch-workspaces",
    "hc-upload-destination-locked",
    "hc-upload-test-one-file"
  ],
  "keywords": [
    "Workspace für Cloud-Upload wählen",
    "Upload-Zielordner wählen",
    "Dateien in richtigen Workspace hochladen",
    "Root oberste Upload-Ebene",
    "Ordner in Cloud-Speicher hochladen",
    "Dosya-Uploads-Ziel"
  ],
  "sourceRevision": 3,
  "sourceHash": "3cd00f7e6eb42df2f1b0a4018ca99b88cd72c64d5d7a74ea7393129dd8670a12"
}
---
Jeder Upload gehört zum Workspace, der bei der Erstellung seines Warteschlangeneintrags aktiv war. Wählen Sie den Workspace vor der Dateiauswahl und stellen Sie dann **Ordner** unter **Upload-Einstellungen** ein. Ein gleichnamiger Ordner in einem anderen Workspace ist ein anderes Ziel.

## Bevor Sie beginnen

- Melden Sie sich mit dem Konto des empfangenden Workspaces an.
- Hat jemand anderes das Ziel vorgegeben, fragen Sie den Inhaber nach dem genauen Workspace und Ordnerpfad.
- Bereiten Sie eine kleine, nicht vertrauliche Datei mit eindeutigem Namen vor, etwa `destination-check-2026-10-14.txt`.
- Ihre Rolle muss **Uploads** öffnen und Daten hinzufügen dürfen. Das sind getrennte Fähigkeiten: `access_upload` zeigt die Seite, `upload_files` erlaubt die Übertragung.

## Schritte

### Zum richtigen Workspace wechseln

1. Lesen Sie oben in der linken Seitenleiste den Workspace-Namen.
2. Öffnen Sie die Workspace-Auswahl und wählen Sie den gewünschten Workspace.
3. Dosya zeigt mindestens zwei Sekunden **Workspace wird gewechselt…** und öffnet dann dessen Übersicht.
4. Lesen Sie den Namen erneut. Daten unter **Dateien**, **Uploads**, **Freigabe**, **Team** und den Workspace-Einstellungen gehören nun zum aktiven Workspace.
5. Fehlt er, prüfen Sie die angemeldete E-Mail-Adresse und ob Sie die Einladung angenommen haben. Bitten Sie den Inhaber um Bestätigung der Mitgliedschaft, statt in einen ähnlich benannten Workspace hochzuladen.

Der Wechsel verlässt absichtlich die bisherige Workspace-Seite. Öffnen Sie danach **Uploads** neu, statt einer alten Zielauswahl in einem anderen Tab zu vertrauen.

### Zielordner wählen

1. Wählen Sie **Uploads** in der Seitenleiste. Die Überschrift lautet **Dateien hochladen**.
2. Suchen Sie vor der Dateiauswahl unter **Upload-Einstellungen** die Aktion **Ordner**.
3. **Oberste Ebene** ist die oberste für dieses Mitglied verfügbare Ebene. Mitglieder mit Ordnerbeschränkung werden ihrem Ankerordner zugeordnet und können nicht in den unbeschränkten Workspace-Stamm schreiben.
4. Öffnen Sie die Ordnerauswahl. Dialogtitel und Bestätigungsaktion lauten **Ordner auswählen**.
5. Durchsuchen Sie die Ordnerstruktur oder nutzen Sie **Ordner suchen…**. Suchergebnisse zeigen zur Unterscheidung gleicher Namen ihren Pfad.
6. Wählen Sie den Zielordner und **Ordner auswählen**. Dosya meldet **Upload an diesen Speicherort** und dass neue Dateien im gewählten Ordner landen.
7. Dürfen Sie Ordner erstellen, nutzen Sie **New folder at root** oder **New folder in „_name_“**, geben Sie den Namen ein und wählen Sie **Erstellen**. Bei Erfolg erscheint **Ordner erstellt**.

<figure class="help-screenshot">
  <a href="/screenshots/upload-destination-2026-10-10.webp"><img src="/screenshots/upload-destination-2026-10-10.webp" alt="Dosya-Seite Upload files mit Datei- und Ordnerauswahl und Ziel Root top level." width="1160" height="570" loading="lazy" decoding="async" /></a>
  <figcaption>Prüfen Sie vor der Quelldateiauswahl <strong>Folder</strong>. <strong>Root (top level)</strong> gehört zum gerade in der Seitenleiste benannten Workspace. <a href="/screenshots/upload-destination-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

### Ziel mit einer Datei prüfen

1. Wählen Sie bei sichtbarem Workspace und Ordner **Dateien auswählen** und die unbedenkliche Testdatei.
2. Beobachten Sie ihre Zeile unter **Upload-Warteschlange**. **Eingereiht** oder Prozentfortschritt belegen keine gespeicherte Kopie.
3. Warten Sie auf **Erledigt**.
4. Öffnen Sie mit **Datei ansehen** das Ergebnis oder mit **Speicherort öffnen** den Ordner, in dem die Datei liegt.
5. Vergleichen Sie den genauen Namen und die Größe. Öffnen Sie dann **Uploads** und wählen Sie für die wichtige Übertragung dasselbe Ziel erneut.

Auch aus einer Gruppenansicht gewählte Dateien landen in einem echten Ordner. Zeigt die Kopfzeile an, dass Dateien auf oberster Ebene landen und einer Gruppe hinzugefügt werden, prüfen Sie den Cloud-Speicherort und die Gruppenzuordnung.

## Berechtigungen und Ordnerregeln

- Ohne `access_upload` hat die Rolle weder Zugriff auf die Uploads-Route noch einen Seitenleisteneintrag.
- Erreicht eine Rolle ohne `upload_files` die Seite, sieht sie **Ihre Rolle erlaubt keine Datei-Uploads.** und **Wenden Sie sich an einen Inhaber oder Admin des Workspaces, um hier Dateien hinzufügen zu können.**
- Ändert sich die Rolle nach dem Laden, kann der Server **You don't have access to the upload page** oder **You don't have upload permission in this workspace** melden.
- Benennt die Anfrage ein Ziel außerhalb des zugewiesenen Teilbaums, erhalten Mitglieder mit Ordnerbeschränkung **This folder is outside the folder you're confined to**.
- Verborgene, gelöschte oder fremde Ordner sind keine nutzbaren Ziele. Bei vollständiger Sperre wird der Sperrstatus gemeldet, statt darunter zu schreiben.
- Regeln zu Workspace-Speicher, Dateigröße, Endungen, Mitgliederspeicher und parallelen Uploads gelten auch nach der Zielauswahl.

## Bei falscher Zielauswahl

Starten Sie keine weitere Kopie, bevor der Abschluss der ersten geklärt ist. Nutzen Sie **Datei ansehen** oder **Speicherort öffnen** der Zeile oder suchen Sie unter **Dateien** in deren aufgezeichnetem Workspace. Verschieben Sie das fertige Element, wenn Ihre Rolle es erlaubt. Sonst bitten Sie den Inhaber oder einen Admin darum. Das Löschen vor der Prüfung der Korrektur kann die einzige erfolgreiche Übertragung entfernen.

## Erwartetes Ergebnis

Die Testzeile erreicht **Erledigt** und die Datei erscheint einmal im richtigen Ordner des richtigen Workspaces. Starten Sie dann die wichtige Übertragung mit demselben geprüften Ziel. Jede fertige Zeile lässt sich an ihrem aufgezeichneten Speicherort öffnen.

## Fehlerbehebung

**Nach dem Wechsel ist der falsche Workspace aktiv.** Warten Sie das Ende von **Workspace wird gewechselt…** ab und lesen Sie den Namen in der Seitenleiste. Schließen Sie alte Tabs, wenn zwei Workspaces leicht zu verwechseln sind.

**Die Ordnersuche findet nichts.** Prüfen Sie den aktiven Workspace und die Schreibweise. Ihre Rolle kann auf einen anderen Teilbaum beschränkt sein. Der Ordner kann auch verborgen, verschoben oder gelöscht sein.

**New folder funktioniert nicht.** Ihrer Rolle fehlt eventuell die Berechtigung zur Ordnererstellung, der übergeordnete Ordner ist gesperrt oder der Name schon belegt. Wählen Sie ein vorhandenes beschreibbares Ziel oder bitten Sie einen Admin, es zu erstellen.

**Die fertige Datei liegt nicht am erwarteten Ziel.** Prüfen Sie **Oberste Ebene**, den Workspace der Warteschlangenzeile und **Speicherort öffnen**, bevor Sie erneut hochladen. Die erste Kopie kann bereits in einem anderen Ordner vorliegen.

## Verwandte Anleitungen

- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [Sicher zwischen Workspaces wechseln](/account/switch-workspaces)
- [Am Ziel blockierten Upload beheben](/uploading/upload-destination-locked)
- [Beispielupload prüfen](/uploading/upload-test-one-file)
- [Direkten Download oder ZIP-Archiv wählen](/uploading/download-choose-method)

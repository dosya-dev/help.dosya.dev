---
{
  "articleId": "hc-download-clean-up-local-copy",
  "locale": "de",
  "revision": 1,
  "title": "Heruntergeladene Datei von einem gemeinsam genutzten Computer entfernen",
  "summary": "Löschen Sie Downloads, entpackte Kopien und Browserspuren vom gemeinsam genutzten Computer. Das Cloud-Original in Dosya bleibt erhalten.",
  "category": "uploading",
  "articleSlug": "download-clean-up-local-copy",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Dosya-Download- und Abmeldeverhalten am 2026-10-14 lokal anhand von apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/pages/files.download.test.tsx, apps/web/src/components/layout/profile-menu.tsx und apps/web/src/lib/logout.ts im Quelltext geprüft. Lokales Löschen sowie Schritte zu Papierkorb und Recycle Bin sind als Betriebssystemaktionen gekennzeichnet. Bestätigt: Dosya-Downloads erstellen separate lokale Daten; lokales Löschen ruft keine Cloud-Löschroute auf. Bestehenden Einzeldatei-Screenshot geprüft; keine Bilddatei geändert.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive",
    "hc-sessions"
  ],
  "keywords": [
    "heruntergeladene Datei vom gemeinsam genutzten Computer entfernen",
    "lokale Kopie nach Cloud-Download löschen",
    "gemeinsam genutzten Computer bereinigen",
    "heruntergeladene Dateien löschen",
    "Datenschutz bei Dosya-Downloads"
  ],
  "sourceRevision": 3,
  "sourceHash": "e95acfa449f1ee588646d9751e7be1a2ae5eeee6d027c240908df6a5b8d8311b"
}
---
Beim Herunterladen einer Cloud-Datei entsteht eine eigene Kopie auf dem Computer. Deren Entfernung löscht das Original in Dosya nicht. Prüfen Sie auf gemeinsam genutzten oder öffentlichen Computern vor dem Verlassen die heruntergeladene Datei, entpackte Archivinhalte und die angemeldete Browsersitzung.

## Bevor Sie beginnen

- Nutzen Sie für vertrauliche Dateien möglichst ein vertrauenswürdiges eigenes Gerät. Öffentliche Computer können auf nicht überprüfbare Weise verwaltet oder überwacht werden.
- Merken Sie sich den Download-Zielordner des Browsers. Meist ist es **Downloads**, doch der Browser kann nach einem anderen Ordner fragen oder sich einen anderen Speicherort merken.
- Laden Sie nur das herunter, was Sie benötigen. Mehrere Dosya-Dateien können ein ZIP-Archiv ergeben. Dann bleiben womöglich Archiv und entpackte Kopien auf dem Computer.
- Gehört der Computer anderen Personen oder Organisationen, befolgen Sie deren Vorgaben zu Aufbewahrung und sicherem Löschen.

## Schritte: Lokale Kopie herunterladen und erkennen

1. Öffnen Sie in Dosya **Dateien** im richtigen Workspace.
2. Öffnen Sie das Drei-Punkte-Menü der Datei oder klicken Sie sie mit rechts an und wählen Sie **Herunterladen**.
3. Warten Sie auf die Fertigmeldung des Browsers. Ein Dateiname in der Download-Liste belegt erst nach Übertragungsende, dass die vollständige Datei vorliegt.
4. Öffnen Sie den Speicherordner über die Download-Liste. Prüfen Sie Dateiname, Endung, Größe und Änderungszeit, um die zu entfernende lokale Datei genau zu bestimmen.
5. Notieren Sie bei einem ZIP den Archivnamen und den Ordner, in den Sie es entpacken.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="Dosya-Seite Files mit Kontextmenü einer Beispiel-PDF und sichtbarer Aktion Download unter View." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Die Dosya-Aktion <strong>Download</strong> erstellt eine lokale Kopie. Wenn Sie diese Kopie später entfernen, bleibt die Cloud-Datei erhalten. <a href="/screenshots/download-single-action-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Heruntergeladene Daten entfernen

1. Schließen Sie die Datei im Browser, Vorschauprogramm, Dokumenteditor oder Mediaplayer. Eine offene Anwendung kann die Datei sperren.
2. Löschen Sie den Download aus seinem tatsächlichen Ordner. Haben Sie ein Archiv entpackt, löschen Sie das Original-ZIP und den entpackten Ordner, sofern Sie sie nicht aufbewahren dürfen.
3. Prüfen Sie alle bewusst genutzten **Download-Zielordner**, etwa Desktop, Dokumente, USB-Laufwerk oder temporären Arbeitsordner.
4. Leeren Sie **Papierkorb** unter macOS oder **Recycle Bin** unter Windows, sofern die Geräterichtlinie es erlaubt. Das Verschieben dorthin lässt sich rückgängig machen und entfernt die lokale Kopie nicht sofort.
5. Entfernen Sie den Eintrag aus der Browser-Download-Liste, wenn der Dateiname für die nächste Person unsichtbar sein soll. Das löscht nur einen Browsereintrag, nicht die Datei auf dem Datenträger.
6. Öffnen Sie das Kontomenü und wählen Sie **Abmelden**. Schließen Sie alle Dosya-Tabs, damit die nächste Person nicht über den Browserverlauf auf eine authentifizierte Seite zurückkehrt.
7. Haben Sie auf einem fremden Gerät ein normales Browserprofil genutzt, löschen Sie Dosya-Cookies und Websitedaten in dessen Datenschutzeinstellungen. Das meldet das Profil ab, löscht aber keine Downloads.

## Erwartetes Ergebnis

Öffnen Sie den bisherigen Download-Ordner erneut und suchen Sie auf dem Computer nach dem genauen Dateinamen. Prüfen Sie, dass Datei, ZIP-Archiv und entpackter Ordner fehlen. Prüfen Sie auch Papierkorb oder Recycle Bin. Öffnen Sie dann Dosya auf einem vertrauenswürdigen Gerät und prüfen Sie, ob das Cloud-Original im richtigen Workspace noch vorhanden ist.

Je nach Browser kann eine private Sitzung nach dem Schließen aller privaten Fenster verworfen werden. Dateien in Downloads, anderen Ordnern oder angeschlossenen Laufwerken werden dadurch nicht automatisch entfernt.

## Einschränkungen und wichtige Details

- Das Leeren des Download-Verlaufs im Browser löscht nicht die heruntergeladene Datei.
- Die Abmeldung bei Dosya beendet den Zugriff in diesem Browser, entfernt aber keine bereits gespeicherten Dateien.
- Das Leeren von Papierkorb oder Recycle Bin lässt sich über die normale Wiederherstellung nicht rückgängig machen. Durch Sicherungen, Snapshots oder die Überwachung verwalteter Geräte können weitere Kopien außerhalb Ihrer Kontrolle erhalten bleiben.
- Haben Sie in einen synchronisierten lokalen Ordner heruntergeladen, kann ein anderer Speicherdienst bereits eine Kopie erstellt haben. Entfernen Sie sie auch über den dafür freigegebenen Weg des Dienstes.
- Nutzen Sie hierfür nicht die Dosya-Aktion **Löschen**. Sie verändert die Cloud-Datei und kann Mitwirkende betreffen.

## Fehlerbehebung

**Die Datei lässt sich nicht löschen.** Schließen Sie alle Apps und Browser-Tabs, die sie nutzen. Warten Sie das Entpacken oder den Virenscan ab und versuchen Sie es erneut. Meldet das Gerät die Nutzung durch einen anderen Prozess, wenden Sie sich an die Geräteverwaltung, statt Bereinigungssoftware zu installieren.

**Die heruntergeladene Datei fehlt.** Öffnen Sie die Browser-Downloads und nutzen Sie **Im Ordner anzeigen** oder eine gleichwertige Aktion. Prüfen Sie auch den eingestellten Download-Speicherort und suchen Sie den genauen Dateinamen.

**Der Browsereintrag ist entfernt, aber die Datei öffnet sich noch.** Verlaufseintrag und Datei sind getrennt. Suchen Sie die Datei im Finder oder im Windows-Dateimanager, löschen Sie sie dort und leeren Sie bei Bedarf Papierkorb oder Recycle Bin.

**Der Dateiname steht noch unter zuletzt verwendeten Dateien.** Schließen Sie die verwendete Anwendung und entfernen Sie deren Verlaufseintrag, sofern die Richtlinie es erlaubt. Eine solche Verknüpfung ist von den heruntergeladenen Daten getrennt.

**Die Datei liegt in einem synchronisierten Ordner.** Befolgen Sie Lösch- und Aufbewahrungsregeln des Dienstes im Konto, das die Kopie erhalten hat. Wenn Sie nur den lokalen Platzhalter auf dem gemeinsam genutzten Computer löschen, kann die beim Dienst gespeicherte Kopie erhalten bleiben.

**Das Dosya-Original wurde versehentlich gelöscht.** Ändern Sie die lokalen Kopien nicht weiter und nutzen Sie so bald wie möglich die Wiederherstellung im Dosya-Papierkorb.

## Verwandte Anleitungen

- [Eine oder mehrere Dateien herunterladen](/uploading/download-files)
- [Heruntergeladenes Archiv prüfen](/uploading/verify-downloaded-archive)
- [Kontositzungen prüfen und widerrufen](/account/sessions)

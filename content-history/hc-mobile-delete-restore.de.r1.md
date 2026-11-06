---
{
  "articleId": "hc-mobile-delete-restore",
  "locale": "de",
  "revision": 1,
  "title": "Cloud-Datei mobil löschen und wiederherstellen",
  "summary": "Verschieben Sie eine Datei mobil in den Papierkorb von dosya und stellen Sie sie wieder her. Erfahren Sie, wann endgültiges Löschen sie aus dem Cloud-Speicher entfernt.",
  "category": "files",
  "articleSlug": "mobile-delete-restore",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Am 2026-10-14 anhand aktueller lokaler Produktquellen zu mobilen Dateiaktionen, Papierkorb, Wiederherstellungsänderung, Bestätigung endgültigen Löschens und aktivem Workspace geprüft.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "Gelöschte Datei mobil wiederherstellen",
    "Cloud-Speicher-Papierkorb",
    "Cloud-Datei löschen",
    "Mobile Dateiwiederherstellung",
    "dosya-Datei wiederherstellen"
  ],
  "sourceRevision": 2,
  "sourceHash": "c3f5f76243ef0328a47d5b5c3f8dfd7327a510c53c03f7c8ab7a7327fc44a959"
}
---
Wenn Sie eine Datei in dosya löschen, landet sie zunächst im **Papierkorb** des aktiven Workspace. Solange sie dort bleibt, können Sie sie mobil wiederherstellen. Die separate Aktion zum endgültigen Löschen entfernt sie aus dem Cloud-Speicher und lässt sich nicht rückgängig machen.

<figure class="help-screenshot"><a href="/screenshots/mobile-trash-restore-map-2026-10-14.webp"><img src="/screenshots/mobile-trash-restore-map-2026-10-14.webp" alt="Oberflächengrafik: mobiler Restore-Pfeil im Unterschied zum endgültigen Löschen." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Oberflächengrafik: Nutzen Sie in der mobilen Ansicht Trash den Restore-Pfeil zur Wiederherstellung und das rote Papierkorbsymbol nur zum endgültigen Löschen. <a href="/screenshots/mobile-trash-restore-map-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Bevor Sie beginnen

Prüfen Sie den aktiven Workspace, den genauen Dateinamen sowie Ihre Berechtigung zum Löschen und Wiederherstellen. Nutzen Sie für den ersten Test ein entbehrliches Element.

## Schritte: Datei in den Papierkorb legen

1. Öffnen Sie den Tab **Dateien** und prüfen Sie den Workspace im Kopfbereich.
2. Suchen Sie die Datei und prüfen Sie Name, Größe und Ordner.
3. Öffnen Sie ihr Aktionsmenü und wählen Sie **Löschen**.
4. Bestätigen Sie, falls Sie dazu aufgefordert werden. Nach erfolgreicher Anfrage meldet dosya **Im Papierkorb**.
5. Kehren Sie zur Dateiliste zurück. Prüfen Sie, ob die Datei aus ihrem ursprünglichen Ordner verschwunden ist.

Bei einem Live Photo kann die App fragen, ob Sie das Begleitvideo behalten oder beide Teile löschen möchten. Lesen Sie die Abfrage sorgfältig: Standbild und Begleitvideo können getrennt gespeicherte Dateien sein.

## Datei mobil wiederherstellen

1. Öffnen Sie **Einstellungen** und dann **Papierkorb**.
2. Prüfen Sie, ob Sie noch im Workspace der gelöschten Datei sind. Der Papierkorb gilt für den aktiven Workspace.
3. Suchen Sie die Datei anhand von Name, Größe und Datum.
4. Tippen Sie neben der Datei auf den farbig hervorgehobenen Pfeil (Aktion **wiederherstellen**). Das benachbarte rote Papierkorbsymbol löscht endgültig.
5. Warten Sie auf **Wiederhergestellt**, öffnen Sie wieder **Dateien** und laden Sie den ursprünglichen Ordner neu.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Die dosya-Ansicht Deleted mit Dateien und Ordnern, die bis zum endgültigen Löschen im Cloud-Speicher bleiben." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Die Desktop-Ansicht Deleted zeigt denselben Workspace-Papierkorb. Elemente darin belegen bis zum endgültigen Löschen weiter Cloud-Speicher. <a href="/screenshots/deleted-items-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Eine wiederhergestellte Datei kehrt normalerweise an ihren ursprünglichen Speicherort zurück. Fehlt der frühere übergeordnete Ordner, kann der Server sie im Workspace-Stammordner wiederherstellen. Suchen Sie nach dem genauen Dateinamen, wenn sie nicht am erwarteten Platz erscheint.

## Datei endgültig löschen

Tippen Sie unter **Papierkorb** neben einer Datei auf das rote Papierkorbsymbol, um **Endgültig löschen?** zu öffnen. Der Dialog weist darauf hin, dass sich das Entfernen aus dem Speicher nicht rückgängig machen lässt. **Leeren** oben entfernt nach einer gesonderten Bestätigung alle Elemente, die derzeit im Papierkorb dieses Workspace aufgeführt sind.

Endgültiges Löschen kann Workspace-Speicher freigeben. Beim Wiederherstellen entsteht keine zweite Dateikopie und die Dateigröße wird beim Speicherverbrauch nicht doppelt gezählt. Der Zustand des gespeicherten Elements wird wieder auf aktiv gesetzt.

## Erwartetes Ergebnis

Die Datei erscheint wieder aktiv im ursprünglichen Ordner oder, falls dieser nicht mehr existiert, im Workspace-Stammordner.

## Fehlerbehebung

**Die Datei fehlt im Papierkorb.** Prüfen Sie den aktiven Workspace und ob die Löschanfrage erfolgreich war. Hat jemand das Element bereits endgültig gelöscht, lässt es sich in dosya nicht wiederherstellen.

**Wiederherstellen wird verweigert.** Ihre Workspace-Rolle erlaubt eventuell kein Löschen und Wiederherstellen von Dateien, oder eine Aufbewahrungssperre einer Sicherung blockiert Änderungen. Lassen Sie den Workspace-Inhaber Ihre Berechtigungen prüfen. Versuchen Sie es nach Freigabe der Sperre erneut.

**Die wiederhergestellte Datei ist schwer zu finden.** Suchen Sie im Workspace nach ihrem genauen Namen. Prüfen Sie den Workspace-Stammordner und den ursprünglichen Ordner.

## Grenzen und wichtige Details

Der Papierkorb gilt je Workspace. Endgültiges Löschen lässt sich nicht rückgängig machen. Elemente im Papierkorb belegen bis zum endgültigen Löschen weiter Workspace-Speicher.

## Verwandte Anleitungen

- [Mobile Dateien durchsuchen](/files/mobile-browse-files)
- [Mobile Berechtigungen verwalten](/account/mobile-permissions)

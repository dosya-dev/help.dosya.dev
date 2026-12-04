---
{
  "articleId": "hc-lan-transfer",
  "locale": "de",
  "revision": 2,
  "title": "Dateien zwischen Geräten im selben Netzwerk senden",
  "summary": "Verbinden Sie zwei Browser mit einem Raumcode, speichern Sie empfangene Dateien und beheben Sie Verbindungsprobleme.",
  "category": "sharing",
  "articleSlug": "lan-transfer",
  "status": "published",
  "lastReviewed": "2026-12-04",
  "verification": "Deutsche Übersetzung am 08.11.2026 mit englischer Revision 1, deutscher Terminologieliste und deutschem UI-Katalog abgeglichen. Die Produktquellen und Grenzen der Quellprüfung stehen in der englischen Fassung. Kein zusätzlicher Test mit einem echten Konto oder Dienst.",
  "related": [
    "hc-share-file-bundle",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "dateien zwischen geräten im selben netzwerk senden"
  ],
  "sourceRevision": 1,
  "sourceHash": "135237ed447f822ce30a56de261df3bab64a9d7d0bdf1567eaf42e0ab004ba03"
}
---
Öffnen Sie [LAN File Transfer](https://dosya.dev/lan-transfer/) im Browser auf beiden Geräten, um lokale Dateien im selben Netzwerk zu senden. Ein dosya-Konto ist nicht nötig. Verbinden Sie die Browser mit einem Raumcode. Es gibt keine Liste benachbarter Geräte.

Die Dateiinhalte werden direkt zwischen den Geräten übertragen. Die Server von dosya stellen Raum und Verbindung her. Während der Verbindung ist daher Internetzugriff nötig. Empfangene Dateien werden vom Browser gespeichert und nicht in Ihren dosya-Workspace hochgeladen.

## Schritte: Datei senden und empfangen

1. Verbinden Sie beide Geräte mit demselben Netzwerk und öffnen Sie auf beiden [LAN File Transfer](https://dosya.dev/lan-transfer/).
2. Wählen Sie auf dem sendenden Gerät **Send Files**.
3. Teilen Sie der empfangenden Person den angezeigten Raumcode mit. Nutzen Sie bei Bedarf **Copy code**.
4. Wählen Sie auf dem empfangenden Gerät **Receive Files**, geben Sie den Code unter **Enter Room Code** ein und wählen Sie **Connect**.
5. Warten Sie, bis auf beiden Geräten **Connected** erscheint.
6. Wählen Sie auf dem sendenden Gerät **Drop files here or click to select** und die Dateien. Auf einem Computer können Sie Dateien auch in diesen Bereich ziehen.
7. Lassen Sie beide Seiten während der Übertragung geöffnet. Sobald eine empfangene Datei **Done** zeigt, prüfen Sie den Download- oder Speicherdialog des empfangenden Browsers und öffnen Sie die Datei.
8. Wählen Sie anschließend **Disconnect**.

Das sendende Gerät wählt Dateien über seine Dateiauswahl. Wenn eine Datei nur in Ihrem Cloud-Workspace liegt, laden Sie sie vor diesem Ablauf auf das Gerät herunter.

## Wenn das andere Gerät keine Verbindung herstellt

**Kein Gerät in der Nähe erscheint.** Dieses Werkzeug verwendet einen gemeinsamen Raumcode statt automatischer Gerätesuche. Erstellen Sie den Raum mit **Send Files** und nutzen Sie auf dem zweiten Gerät **Receive Files**.

**Room not found. Check the code and try again.** Kopieren Sie den vollständigen Code erneut. Ein ungenutzter Raum läuft nach ungefähr zehn Minuten ab. Erstellen Sie dann einen neuen Raum. Der Code kann Buchstaben und Ziffern enthalten.

**Someone has already joined this room. Ask the sender for a new code.** Ein Raum nimmt nur eine empfangende Person auf. Erstellen Sie für eine andere Person einen neuen Raum.

**Der Raum wartet weiter oder die Verbindung scheitert.** Prüfen Sie, dass beide Geräte im selben Netzwerk sind und nicht eines WLAN und das andere mobile Daten nutzt. Ein Gast- oder verwaltetes Netzwerk kann direkte Verbindungen zwischen Geräten blockieren. Nutzen Sie ein Netzwerk, das sie erlaubt, oder einen Freigabelink. Diese Seite bietet keine Einstellung für einen Relay-Server, wenn das Netzwerk die Verbindung blockiert.

**Übertragung gestoppt oder Download fehlt.** Lassen Sie beide Seiten geöffnet, prüfen Sie die Downloads im empfangenden Browser und versuchen Sie es nach einer neuen Verbindung erneut. Große Dateien brauchen genügend Browserspeicher, um die empfangene Datei zusammenzusetzen. Falls der Browser nicht fertig wird, nutzen Sie eine kleinere Datei oder einen Cloud-Freigabelink.

## Erwartetes Ergebnis

Beim Empfänger erscheint **Done** und die vom Browser gespeicherte Datei lässt sich öffnen. Die LAN-Übertragung lädt nichts in einen Cloud-Workspace hoch.

## Weitere Anleitungen

- [Mehrere Dateien als Paket freigeben](/sharing/share-file-bundle)
- [Desktop-Ordner synchronisieren](/desktop/sync-folder)

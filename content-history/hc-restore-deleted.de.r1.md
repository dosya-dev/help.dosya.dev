---
{
  "articleId": "hc-restore-deleted",
  "locale": "de",
  "revision": 1,
  "title": "Gelöschte Dateien und Ordner wiederherstellen",
  "summary": "Suchen Sie gelöschte Elemente im Workspace und stellen Sie sie wieder her. Beachten Sie Ordnerwiederherstellung und Aufbewahrungsfristen.",
  "category": "files",
  "articleSlug": "restore-deleted",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Dateiwiederherstellung am 2026-10-10 in der echten Web-App mit isolierter lokaler API geprüft. Screenshots zeigen das Menü unter Gelöscht und die wiederhergestellte Datei. Ordnerwiederherstellung und Aufbewahrung anhand des aktuellen Produktverhaltens geprüft. Produktionsablauf nicht getestet.",
  "related": [
    "hc-version-history",
    "hc-upload-files"
  ],
  "keywords": [
    "Wiederherstellen",
    "Gelöschte Elemente",
    "Papierkorb",
    "Wiederherstellung",
    "Ordner",
    "Aufbewahrung"
  ],
  "sourceRevision": 1,
  "sourceHash": "c71323d5dd5e2ce960e38228fd2829066e9a296027e0037d26aa1e88030389a2"
}
---
Öffnen Sie **Dateien** und wählen Sie **Gelöscht** in der Dateiseitenleiste. Wählen Sie im Dreipunktmenü des gelöschten Elements **Wiederherstellen**. Stellen Sie zuerst den gelöschten Ordner wieder her, wenn die benötigte Datei darin lag.

## Vor dem Start

- Melden Sie sich in [der dosya-App](https://app.dosya.dev) an und wählen Sie den Workspace des gelöschten Elements.
- Ihre Rolle muss die Wiederherstellung erlauben. Dafür verwendet dosya ebenfalls die Löschberechtigung für eigene oder fremde Dateien. Hat Ihre Rolle keine dieser Berechtigungen, kann **Gelöscht** fehlen.
- Das Element muss noch unter Gelöscht stehen. Bereits endgültig entfernte Dateien sind über diesen Vorgang nicht verfügbar.
- Stellen Sie zügig wieder her. Die Aufbewahrung richtet sich nach dem Inhabertarif: 7 Tage bei Free, 30 Tage bei bezahlten Tarifen.

## Schritte: einzelne Datei wiederherstellen

1. Öffnen Sie **Dateien** in der App-Navigation.
2. Wählen Sie **Gelöscht** in der Dateiseitenleiste. Zeigen Sie bei eingeklappter Seitenleiste mit **Ausklappen** die Beschriftungen an. Sie erreichen die Ansicht auch über [Dateien → Gelöscht](https://app.dosya.dev/files?filter=deleted).
3. Suchen Sie den Dateinamen. Wurde die Datei mit einem Ordner gelöscht, suchen Sie zuerst diesen. Sie können einen gelöschten Ordner öffnen und verbliebene gelöschte Inhalte sehen.
4. Wählen Sie im Dreipunktmenü der Datei **Wiederherstellen**. Auf Geräten mit Kontextmenü können Sie auch mit der rechten Maustaste klicken und **Wiederherstellen** wählen. Ein einfacher Klick wählt eine gelöschte Datei nur aus und stellt sie nicht wieder her.
5. Warten Sie auf **Wiederhergestellt**. Beim Neuladen der Liste verschwindet die Datei aus Gelöscht.
6. Kehren Sie zu **Alle** zurück und öffnen Sie den ursprünglichen Ordner. Prüfen Sie die Datei durch Öffnen oder Herunterladen, um sicherzustellen, dass Sie das richtige Element wiederhergestellt haben.

<figure class="help-screenshot">
  <a href="/screenshots/deleted-restore-2026-10-10.webp">
    <img src="/screenshots/deleted-restore-2026-10-10.webp" alt="Ansicht Deleted mit offenem Dateimenü. Markierung 1 zeigt Deleted in der Seitenleiste, Markierung 2 Restore über Delete permanently." width="1440" height="650" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Öffnen Sie Deleted in der Dateiseitenleiste. <strong>2.</strong> Wählen Sie Restore im Elementmenü. <a href="/screenshots/deleted-restore-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/restored-file-2026-10-10.webp">
    <img src="/screenshots/restored-file-2026-10-10.webp" alt="Files nach der Wiederherstellung: Markierung 1 zeigt restore-example.txt neben den übrigen verfügbaren Dateien." width="1140" height="570" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>1.</strong> Die wiederhergestellte Datei ist unter Files wieder verfügbar. <a href="/screenshots/restored-file-2026-10-10.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Ordner oder mehrere Elemente wiederherstellen

Suchen Sie den als Ganzes gelöschten Ordner und wählen Sie im Dreipunktmenü **Wiederherstellen**. Dies bringt ihn und die verbliebenen Dateien und Unterordner dieses Löschvorgangs zurück. Ein mit seinem übergeordneten Ordner gelöschter Unterordner hat keine eigene Aktion **Wiederherstellen**. Stellen Sie den übergeordneten Ordner wieder her.

Fehlt der ursprüngliche Zielordner, kehrt der Ordner in den Workspace-Stamm zurück. Die Meldung **Wiederhergestellt** weist darauf hin. Belegt ein aktiver Ordner am Ziel den ursprünglichen Namen, wählt dosya einen freien Namen, etwa mit Zahlenzusatz. Lesen Sie den wiederhergestellten Namen in der Meldung.

Wählen Sie für mehrere Elemente deren Kontrollkästchen unter Gelöscht. Prüfen Sie die Anzahl und wählen Sie **Wiederherstellen** in der Auswahlleiste. Lesen Sie die Ergebnismeldung: Einige Elemente können zurückkehren, während für andere Fehler gemeldet werden. Ist der übergeordnete Ordner noch gelöscht, stellen Sie ihn wieder her, bevor Sie erneut versuchen, die Datei wiederherzustellen.

## Erwartetes Ergebnis

Eine wiederhergestellte Datei ist wieder im ursprünglichen Ordner unter ihrem bisherigen Namen verfügbar. Ein Ordner kehrt mit den verbliebenen Elementen seines Löschvorgangs am oben beschriebenen Ziel und unter dem genannten Namen zurück. Vorher einzeln gelöschte Dateien bleiben bis zur eigenen Wiederherstellung unter Gelöscht.

## Einschränkungen

- **Endgültig löschen** lässt sich nicht rückgängig machen. Endgültig entfernte Dateien lassen sich über Gelöscht nicht zurückholen.
- Gelöschte Dateien zählen bis zum endgültigen Entfernen weiter zum Speicher. Das Wiederherstellen fügt dem Gesamtwert keine zweite Kopie hinzu.
- Ein gelöschter Ordner kann sichtbar bleiben, obwohl Dateien daraus schon ihre Aufbewahrungsfrist überschritten haben. Das Wiederherstellen holt keine bereits endgültig entfernten Dateien zurück.

## Fehlerbehebung

**Die App verlangt zuerst die Ordnerwiederherstellung.** Der übergeordnete Ordner steht noch unter Gelöscht. Stellen Sie ihn wieder her und prüfen Sie, ob die Datei mit zurückkam. War sie separat gelöscht, stellen Sie sie anschließend separat wieder her.

**Im Unterordnermenü fehlt Wiederherstellen.** Gehen Sie zum als Ganzes gelöschten Ordner zurück. Ein mit ihm gelöschter Unterordner wird zusammen mit ihm wiederhergestellt. Fehlt die Aktion auch dort, bitten Sie den Workspace-Inhaber, Ihre Berechtigungen zu prüfen.

**Die Datei fehlt unter Gelöscht.** Prüfen Sie Workspace, Suchfilter und gelöschten Zielordner. Die Datei kann nach Ende der Aufbewahrungsfrist oder durch endgültiges Löschen bereits entfernt worden sein. Nutzen Sie **Endgültig löschen** nicht, wenn Sie Inhalte zurückholen möchten.

Wird weiterhin **Wiederherstellung nicht möglich.** angezeigt, wenden Sie sich an den [privaten Support](https://app.dosya.dev/support). Nennen Sie Workspace, ungefähre Löschzeit und genauen Fehler. Private Dateien und Kontodaten gehören nicht in öffentliche Fragen.

## Häufige Fragen

### Kann ich eine Datei nach ihrer Aufbewahrungsfrist wiederherstellen?

Eine Wiederherstellung ist nur möglich, solange die gelöschte Datei noch verfügbar ist. Nach der tarifabhängigen Frist werden die Dateien automatisch entfernt. Verlassen Sie sich nicht auf eine spätere Wiederherstellung. Veröffentlichte Fristen stehen in der [Richtlinie zu fairer Nutzung und Aufbewahrung](https://dosya.dev/fair-use/).

### Kehrt beim Wiederherstellen alles zurück, was je im Ordner lag?

Zurück kommen die verbliebenen Elemente, die mit diesem Ordner gelöscht wurden. Früher gelöschte Elemente und bereits endgültig entfernte Dateien kehren nicht automatisch zurück.

### Wie hole ich eine ältere Fassung einer noch aktiven Datei zurück?

Nutzen Sie den [Versionsverlauf](/files/version-history). Gelöscht stellt entfernte Elemente wieder her. Der Versionsverlauf wählt eine frühere gespeicherte Fassung einer aktiven Datei.

## Weitere Anleitungen

- [Versionsverlauf und frühere Fassungen wiederherstellen](/files/version-history)
- [Dateien und Ordner hochladen](/uploading/files-and-folders)
- [Vorhandenes Tutorial zur Dateiwiederherstellung ansehen](https://dosya.dev/tutorials/restore-a-deleted-file/)

---
{
  "articleId": "hc-download-retry-prepared-archive",
  "locale": "de",
  "revision": 1,
  "title": "Gescheiterten Archivdownload wiederholen",
  "summary": "Stellen Sie nach einem Fehler die Auswahl in Dateien erneut zusammen und starten Sie einen neuen ZIP-Datenstrom. Dosya speichert keinen befristeten Archivauftrag zum erneuten Öffnen.",
  "category": "uploading",
  "articleSlug": "download-retry-prepared-archive",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-15 lokal geprüft. Produktivverhalten für diese Revision nicht erprobt. Geprüfte Quellen: apps/web/src/lib/archive-download.ts; apps/web/src/pages/files.tsx; apps/web/src/pages/files.download.test.tsx; apps/api/src/pages/api/files/download-archive.ts.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "vorbereiteten Archivdownload wiederholen",
    "Download-Vorbereitung und Prüfung",
    "Dosya-Hilfe",
    "Datei hochladen"
  ],
  "sourceRevision": 5,
  "sourceHash": "81b69200ece67f48f7fa7378ef7706ddb483fb6fc28828304fb1674e0b63977c"
}
---
Dosya überträgt ZIPs direkt als Datenstrom an den Browser. Es gibt keinen gespeicherten Vorbereitungsauftrag, keine wiederverwendbare Abschlussseite und keinen Archiv-Gültigkeits-Countdown. Zeigt der Tab einen Fehler oder scheitert die Übertragung, stellen Sie in der aktuellen Ansicht Dateien eine neue Auswahl zusammen.

Eine Auswahl mit mehr als 300 IDs wird in Teile mit höchstens 300 IDs geteilt. Eine Aktion startet höchstens 20 ZIP-Downloads. Ordner- und Datei-IDs werden getrennt aufgeteilt. Die genaue Teilezahl kann deshalb höher sein als die Gesamtzahl geteilt durch 300.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" alt="Ablaufkarte zur Archivwiederholung: Fehler sichern, aktuelle Auswahl verkleinern, automatische Teilstarts bis 11,6 Sekunden abwarten und reine Fehleranzahlen prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Starten Sie mit kleinerer Auswahl einen neuen Datenstrom und warten Sie, bis die automatische Folge beendet ist. Vergleichen Sie die ZIP-Inhalte: Der Fehlerhinweis nennt Anzahlen, keine Teilgruppen. <a class="workflow-map-full" href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Notieren Sie vor dem nächsten Versuch die genaue Fehlerantwort. Schließen Sie dann den Fehler-Tab oder brechen Sie die gescheiterte Browser-Übertragung ab.
2. Öffnen Sie unter **Dateien** erneut den ursprünglichen Ordner, damit die Auswahl nur noch vorhandene und für Ihre Rolle sichtbare Elemente enthält.
3. Wählen Sie die Quellzeilen erneut aus. Nannte die Antwort die Grenze von 10.000 Einträgen oder 5 GiB, teilen Sie die Inhalte in kleinere Ordner oder Gruppen.
4. Wählen Sie einmal **ZIP herunterladen**. Lehnt Dosya die Aktion wegen mehr als 20 erforderlicher Browser-Downloads ab, wählen Sie weniger IDs und wiederholen Sie nach Abschluss der kleineren Gruppe.
5. Lassen Sie bei aufgeteilter Auswahl die automatische Browserfolge laufen: Teile starten im Abstand von 400 Millisekunden. Der letzte verborgene Frame wird vier Sekunden nach seinem Start geschlossen. Das dauert `(N - 1) × 400 ms + 4 s`, bei höchstens 20 Teilen etwa 11,6 Sekunden.
6. Prüfen Sie die Browser-Download-Liste, öffnen Sie jedes fertige ZIP und vergleichen Sie die Inhalte mit der Auswahl. Scheitert ein Teil, nennt Dosya nur Anzahlen. Wiederholen Sie eine bewusst kleinere, bekannte Teilmenge, um fehlende Inhalte zu erkennen.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Dosya-Auswahlleiste in Files mit zwei ausgewählten Elementen und Download ZIP zum Start eines neuen ZIP-Datenstroms." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Stellen Sie in Files die Auswahl erneut zusammen und nutzen Sie <strong>Download ZIP</strong>. Eine frühere Browser-Übertragung ist kein gespeicherter Dosya-Archivauftrag. <a href="/screenshots/download-multi-select-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Jeder angenommene Teil erscheint als neuer Browser-Download. Bei einem Teil lautet die Meldung **Ihr ZIP-Archiv wird vom Browser vorbereitet.** Bei mehreren: **Too many items for one file - arriving as N ZIPs.**

**That selection would need N separate downloads, and 20 is the most one action will start** ist eine Ablehnung durch den Client: Verkleinern Sie die Auswahl. **X of N downloads started** bedeutet, dass mindestens ein Archivteil statt eines Downloads einen Fehler ergab. Die Meldung nennt weder die betroffene Teilgruppe noch Quell-IDs. Vergleichen Sie die Inhalte fertiger ZIPs mit der ursprünglichen Auswahl oder wiederholen Sie bewusst kleinere bekannte Gruppen. Ein erneuter Start kann ein weiteres vollständiges ZIP erzeugen. Entfernen Sie lokale Duplikate erst, nachdem Sie sie geöffnet und verglichen haben.

## Verwandte Anleitungen

- [Neuen Download aus Dateien starten](/uploading/download-files)
- [Heruntergeladenes Dosya-ZIP-Archiv prüfen](/uploading/verify-downloaded-archive)

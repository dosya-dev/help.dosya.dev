---
{
  "articleId": "hc-download-choose-method",
  "locale": "de",
  "revision": 1,
  "title": "Direkten Download oder ZIP-Archiv wählen",
  "summary": "Laden Sie eine Cloud-Datei direkt herunter oder bündeln Sie Ordner und gewählte Elemente als einen oder mehrere ZIP-Datenströme innerhalb der Dosya-Archivgrenzen.",
  "category": "uploading",
  "articleSlug": "download-choose-method",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/lib/archive-download.test.ts, apps/web/src/pages/files.download.test.tsx, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/download-archive.ts, apps/api/src/pages/api/files/download-archive.access.unit.test.ts, apps/api/src/pages/api/files/download-archive.get.unit.test.ts, apps/api/src/pages/api/files/download-archive.repo.unit.test.ts, apps/api/src/lib/archive-stream.ts und apps/api/src/lib/archive-stream.unit.test.ts geprüft. Geprüft: Aktionen für Einzeldatei und Download ZIP, Archiv-Streaming, Grenzen aufgeteilter Anfragen, Server-Archivgrenzen, stilles Filtern unzugänglicher Einträge, übliche 404-Antwort bei vollständig unzugänglicher Auswahl und Fehlhinweise nur bei Objekt-Lesefehlern. Aktuelle Aufnahme des Einzeldateimenüs geprüft. Allgemeine Ablaufkarte entfernt, statt sie als Produktoberfläche auszugeben. Gezielte Quellprüfung am 2026-10-23: Bestätigt, dass Download im Dateimenü von apps/web/src/pages/files.tsx von download_files abhängt, während apps/api/src/pages/api/files/[id]/download.ts Nur-ansehen-Dateien und andere unzugängliche Ziele separat ablehnt. Fehlende Aktion von sichtbarer, aber abgelehnter Aktion unterschieden. Ursprünglicher Prüftermin des vollständigen Artikels beibehalten; kein produktiver Download.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive",
    "hc-folder-download-troubleshoot",
    "hc-download-clean-up-local-copy"
  ],
  "keywords": [
    "direkter Dateidownload",
    "ZIP-Archiv herunterladen",
    "Cloud-Ordner herunterladen",
    "Cloud-Sammeldownload",
    "ZIP-Archivgrenze",
    "Dosya ZIP herunterladen"
  ],
  "sourceRevision": 6,
  "sourceHash": "b8c54a2263b0aecba2d37f5146670593141dab3091e6ea5cef09028f583ff954"
}
---
Nutzen Sie **Herunterladen** im Menü einer Datei für deren aktuelle Daten und Namen ohne zusätzliches Archiv. Nutzen Sie den Ordnerdownload oder wählen Sie mehrere Elemente und **ZIP herunterladen**, wenn Sie ein gemeinsames Archiv mit erhaltener Ordnerstruktur benötigen. Eine große Auswahl kann als mehrere ZIPs heruntergeladen werden.

## Schritte

### Passende Methode wählen

| Bedarf | Aktion | Ergebnis |
| --- | --- | --- |
| Eine aktuelle Datei | Im Dateimenü **Herunterladen** wählen | Die Datei selbst mit aktuellem Namen |
| Ein Ordner | Im Ordnermenü die Download-Aktion wählen | ZIP mit erreichbaren Ordnerinhalten |
| Mehrere gewählte Dateien oder Ordner | Kontrollkästchen auswählen und **ZIP herunterladen** wählen | Ein oder mehrere ZIP-Datenströme |
| Eine ältere Dateiversion | Versionsverlauf öffnen und diese Version herunterladen | Die gewählte ältere Version, über einen anderen Weg als die Seite Dateien |

Auch bei nur einer per Kontrollkästchen gewählten Datei fordert **ZIP herunterladen** ein Archiv an. Öffnen Sie für die direkte Originaldatei deren Drei-Punkte- oder Rechtsklickmenü.

### Vor dem Download

- Öffnen Sie **Dateien** im Workspace, dem die Inhalte gehören.
- Ihre Rolle muss die Download-Berechtigung haben. Ohne `download_files` verbirgt Dosya die normalen Download-Aktionen.
- Prüfen Sie den freien Gerätespeicher und den eingestellten Download-Speicherort des Browsers.
- Prüfen Sie vor dem Start die Mehrfachauswahl. Ordner werden auf dem Server zu ihren herunterladbaren Unterelementen aufgelöst. Eine Zeile kann daher für Tausende Dateien stehen.
- Behalten Sie Cloud-Dateien bis zur Prüfung des lokalen Ergebnisses bei. Herunterladen erstellt eine lokale Kopie und entfernt das gespeicherte Element nicht.

### Eine Datei direkt herunterladen

1. Suchen Sie die Datei unter **Dateien** und prüfen Sie den aktiven Workspace und die Pfadleiste.
2. Öffnen Sie das Drei-Punkte- oder Rechtsklickmenü der Zeile und suchen Sie **Herunterladen**.
3. Wählen Sie **Herunterladen** für die angezeigte Datei.
4. Beachten Sie die Speichereinstellungen des Browsers. Er fragt eventuell nach einem Speicherort oder speichert im eingestellten Downloads-Ordner.
5. Öffnen Sie das Ergebnis und vergleichen Sie Dateiname und Bytegröße mit der Cloud-Datei.

Ein direkter Download erspart das Entpacken und eignet sich am besten für eine Datei. Der Browser bestimmt den lokalen Speicherort. Dosya speichert das Ergebnis nicht in einem anderen Cloud-Ordner.

### Ordner oder Auswahl als ZIP herunterladen

1. Wählen Sie unter **Dateien** die gewünschten Zeilen. Prüfen Sie die Anzahl der Elemente auf oberster Ebene in der Auswahlleiste vor **ZIP herunterladen**.
2. Wählen Sie **ZIP herunterladen**.
3. Bei einer Archivanfrage meldet Dosya **Ihr ZIP-Archiv wird vom Browser vorbereitet.**
4. Muss die Auswahl aufgeteilt werden, meldet Dosya **Too many items for one file - arriving as _N_ ZIPs.** Erlauben Sie mehrere Downloads nur, wenn die Anzahl zu Ihrer Aktion passt.
5. Warten Sie auf alle angekündigten Archive. Öffnen Sie jedes ZIP und vergleichen Sie seine Ordnerstruktur mit der Auswahl.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="Dosya-Zeilenmenü in Files für annual-report.pdf mit sichtbarer direkter Aktion Download." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Das Zeilenmenü von <strong>annual-report.pdf</strong> bietet <strong>Download</strong> und liefert damit die Datei selbst. Schließen Sie das Menü und wählen Sie Kontrollkästchen nur, wenn Sie ein ZIP-Paket wünschen. <a href="/screenshots/download-single-action-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption>
</figure>

## Archivgrenzen und Aufteilung

- Die Web-App übermittelt höchstens 300 gewählte IDs pro Archivanfrage.
- Ein Klick startet höchstens 20 getrennte Downloads. Wären mehr nötig, nennt die Seite die benötigte Teilezahl und fordert eine kleinere Auswahl.
- Jedes Server-ZIP enthält höchstens 10.000 Einträge und 5 GiB Quelldaten. Ein Ordner kann nach dem Zählen seiner Unterelemente jede dieser Grenzen überschreiten.
- ZIPs werden als Datenstrom an den Browser gesendet. Die Vorbereitung erstellt keine zweite gespeicherte Kopie im Dosya-Workspace.
- Archiveinträge nutzen den Speichermodus ohne erneute Medienkomprimierung. Erwarten Sie kein wesentlich kleineres ZIP als die Quelldateien.

Scheitert ein Teil, wiederholen Sie eine kleinere Gruppe statt der gesamten Auswahl. Auch ein einzelner Ordner kann die Archivgrenze überschreiten. Öffnen Sie ihn und laden Sie kleinere Unterordner oder Dateigruppen herunter.

## Erwartetes Ergebnis

Prüfen Sie bei Einzeldateien den lokalen Namen, die Größe und die Anwendung, mit der sie geöffnet werden. Prüfen Sie bei Archiven jeden ZIP-Teil, entpacken Sie ihn in einen temporären Ordner und vergleichen Sie Eintragsliste und Ordnerpfade mit allen gewünschten Dateien, die Sie herunterladen dürfen.

Ein Texteintrag **MISSING -** bedeutet: Das Element bestand die Zugriffsprüfung, sein Objekt ließ sich beim ZIP-Streaming aber nicht aus dem Speicher lesen. Verborgene, gesperrte oder sonst unzugängliche Elemente werden vorher gefiltert. Sie können deshalb ohne **MISSING -** in einem erfolgreichen ZIP fehlen. Behalten Sie Archive mit diesem Hinweis und versuchen Sie den direkten Download der genannten Datei. Scheitert auch das, kontaktieren Sie den Support.

## Fehlerbehebung

**Herunterladen fehlt im Menü.** Prüfen Sie Ihre Download-Berechtigung und ob Sie sich in der Ansicht Dateien befinden. Eine sichtbare Download-Aktion belegt nicht, dass Sperr-, Ausblendungs-, Rollen- und übergeordnete Ordnerprüfungen bestanden werden. Auch bei einer Nur-ansehen-Datei kann die Aktion sichtbar sein und dann abgelehnt werden. Bitten Sie den Inhaber oder einen Admin, Rolle und Dateistatus zu prüfen.

**Die ZIP-Anfrage meldet `Too many files to archive at once (max 10000)`.** Teilen Sie Ordner oder Auswahl in Gruppen mit weniger aufgelösten Einträgen.

**Der Browser zeigt `Archive too large (max 5 GiB)`.** Wählen Sie insgesamt weniger Quelldaten. Die Grenze gilt pro ZIP-Anfrage, nicht für die Größe nach Komprimierung.

**Die Anfrage liefert `No items found`.** Nach den aktuellen Zugriffsprüfungen ist kein herunterladbares Element übrig oder die IDs sind veraltet. Prüfen Sie Workspace und Auswahl. Bitten Sie den Inhaber darum, Ausblendungen und eingestellte Sperren zu prüfen. Bei ausschließlich unzugänglichen Elementen erscheint normalerweise diese 404-Antwort, ohne den blockierenden Zustand offenzulegen.

**Nur einige angekündigte ZIPs kamen an.** Prüfen Sie die Berechtigung für automatische Downloads und die Download-Anzeige des Browsers. Wiederholen Sie nur die fehlende Gruppe mit kleinerer Auswahl.

**Das ZIP öffnet sich, aber ein gewünschtes Element fehlt.** Vergleichen Sie Eintragsliste und Auswahl. Ein unzugängliches Element kann gefiltert werden, während zulässige Dateien ein erfolgreiches ZIP ohne **MISSING -** ergeben. Ein sichtbarer **MISSING -**-Hinweis bezeichnet dagegen einen Objekt-Lesefehler nach den Zugriffsprüfungen.

## Verwandte Anleitungen

- [Eine oder mehrere Cloud-Dateien herunterladen](/uploading/download-files)
- [Heruntergeladenes Archiv prüfen](/uploading/verify-downloaded-archive)
- [Fehlerbehebung beim Ordnerdownload](/uploading/folder-download-troubleshoot)
- [Download-Kopie von einem gemeinsam genutzten Computer entfernen](/uploading/download-clean-up-local-copy)
- [Upload-Workspace und Ordner prüfen](/uploading/upload-confirm-workspace)

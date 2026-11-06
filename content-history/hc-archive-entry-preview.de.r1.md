---
{
  "articleId": "hc-archive-entry-preview",
  "locale": "de",
  "revision": 1,
  "title": "Eine Datei innerhalb eines Archivs in der Vorschau ansehen",
  "summary": "Sehen Sie unterstützte ZIP-, ISO- oder IMG-Einträge in der Vorschau an. Beachten Sie Textgrenzen, blockierte Komprimierungsverfahren und die Regeln für Nur ansehen in dosya.",
  "category": "files",
  "articleSlug": "archive-entry-preview",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal anhand von apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/web/src/lib/text-detect.ts, apps/api/src/pages/api/files/[id]/archive/entry.ts und apps/api/src/lib/container/refusals.ts geprüft. Das Produktivverhalten wurde nicht erneut getestet.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "Vorschau eines Archiveintrags",
    "Archivwerkzeuge",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 6,
  "sourceHash": "eff85f1fbda37ff5f20107db5aaa0a66d3f695389bd23c147fa59497b5b5bd4e"
}
---
Die Archivansicht stellt unterstützte Einträge dar, ohne sie vorher als separate dosya-Datei zu speichern. So können Sie Inhalte prüfen. Dadurch erhalten Sie aber keine Download-Berechtigung und der Container bleibt unverändert.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" alt="Archiveintragsvorschau: Eine Dateizeile wird über ihren Index gewählt und ihr Inhalt im Vorschaufenster dargestellt." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Bestimmen Sie anhand von Zeilenname und Größe den gewählten Eintrag. Vergleichen Sie beides dann mit der Beschriftung im Vorschaufenster. <a class="workflow-map-full" href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-entry-preview-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Unterstützte Vorschauen

Browser- und Desktop-Archivansichten zeigen Bilder, PDF-Dokumente, Videos, Audiodateien und lesbaren Text. Für die Texterkennung zählt bei Archiveinträgen nur der Name: übliche Endungen für Quellcode, Konfiguration, Auszeichnung, Untertitel und Klartext sowie erkannte endungslose Namen wie `README` und `Dockerfile`. Die Archivansicht übergibt dieser Prüfung keinen MIME-Typ.

Texteinträge über 2 MiB werden nicht für die Inline-Vorschau abgerufen. Die Karte meldet **Zu groß für die Vorschau in der App (size).** und bietet **Diese Datei herunterladen**. Bei geeignetem Text ruft dosya den ganzen Eintrag ab, zeigt aber höchstens 200.000 Zeichen. Bei einer Kürzung erscheint **Die ersten 200.000 Zeichen werden angezeigt. Laden Sie die Datei herunter, um den Rest zu sehen.**

## Schritte

1. Öffnen Sie ZIP, ISO oder IMG im Browser oder in der Desktop-App.
2. Durchsuchen Sie **Archivinhalte** oder grenzen Sie die Namen mit **Einträge filtern** ein.
3. Wählen Sie eine Dateizeile mit Größenangabe. Ordnerzeilen werden auf- oder zugeklappt und nicht für die Vorschau ausgewählt.
4. Prüfen Sie den Eintragsnamen in der Auswahlleiste. Bei Bildern, Medien und Text nennt die Beschriftung den bereinigten Dateinamen und die unkomprimierte Größe.
5. Nutzen Sie bei Bedarf die nativen Steuerelemente der PDF-, Video- oder Audiovorschau. Bei nicht unterstützten Dateitypen erscheint eine Download-Karte statt irreführender Inhalte.
6. Schließen Sie nach der Prüfung die Dateiansicht. Dafür müssen Sie das Archiv nicht entpacken.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Unterstütztes Bild als Beispiel für den sichtbaren Inhalt nach Wahl eines Bildeintrags aus einem Archiv." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Ein unterstütztes Bild öffnet sich direkt im Vorschaufenster. Bei gleichen Basisnamen bleibt die Identität der Archivzeile entscheidend. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Zugriff und Fehlerverhalten

Vorschauanfragen nutzen die Berechtigungsprüfung zum Ansehen von Dateien. Ein Nur-ansehen-Archiv oder übergeordneter Ordner kann die Anzeige erlauben, während **Herunterladen** und **In dosya speichern** später an strengeren Prüfungen scheitern. Vollständige Sperren, ausgeblendete Inhalte und Ordner außerhalb des dem Mitglied zugewiesenen Bereichs bleiben unzugänglich.

Nur STORE- und DEFLATE-Einträge öffnen sich. Ein passwortgeschützter Eintrag meldet **Dieser Eintrag ist passwortgeschützt**. Andere Verfahren liefern etwa **This entry uses Deflate64 compression, which is not supported.** Weicht die Datenlänge von der deklarierten Größe ab, gilt der Container als fehlerhaft. dosya streamt keine ungeprüften Bytes.

**Eintrag ließ sich nicht öffnen.** bedeutet einen Abruf- oder Dekodierungsfehler in der Textansicht. Wählen Sie die Zeile einmal erneut und prüfen Sie die geöffnete Archivversion. Tritt bei derselben Vorschau weiter ein Fehler auf, laden Sie das ganze Archiv herunter und öffnen Sie es mit einem vertrauenswürdigen lokalen Werkzeug. Eintragsantworten können 3.600 Sekunden im privaten Cache bleiben. Versionsbezogene URLs verhindern, dass Einträge verschiedener Versionen verwechselt werden.

## Erwartetes Ergebnis

Die Vorschau zeigt den genau gewählten Eintrag oder erklärt mit einem Download-Hinweis bzw. einer Ablehnung, warum die Inline-Darstellung fehlt. Das gespeicherte Archiv erhält keine neue Version und es entsteht kein entpackter Cloud-Eintrag.

## Weitere Anleitungen

- [Archive prüfen](/files/archive-preview)
- [Dateivorschau](/files/preview-files)

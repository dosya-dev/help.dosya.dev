---
{
  "articleId": "hc-mobile-preview-code-markdown",
  "locale": "de",
  "revision": 1,
  "title": "Quellcode oder Markdown mobil in der Vorschau ansehen",
  "summary": "Sehen Sie Code oder Markdown mobil bis 200 KiB Textgröße an. Nutzen Sie Umbruch, Kopieren und Teilen und beachten Sie den unterstützten Markdown-Umfang.",
  "category": "files",
  "articleSlug": "mobile-preview-code-markdown",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Lokal am 2026-10-14 anhand der Quelldateien apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/TextStage.tsx, apps/mobile/src/viewer/codeHighlight.ts, apps/mobile/src/viewer/stages/MarkdownStage.tsx und apps/mobile/src/viewer/markdown.ts geprüft. Das Produktionsverhalten wurde nicht getestet; diese Fassung ist noch unveröffentlicht.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "Mobile Code- und Markdown-Vorschau",
    "Mobile Dokumentvorschau",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 5,
  "sourceHash": "7e77c60349ea6d1e54d37bef4cf15b51394ca4bcadc4b2c7dd463e5271130ff3"
}
---
Textdateien zeigt Dosya nur bei deklarierter Größe bis 200 × 1.024 Bytes direkt an. Größere Dateien zeigen den Zustand für zu große Dateien und bei erlaubten Downloads **Aufs Handy speichern**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" alt="Code- und Markdown-Vorschau: Dateieinordnung, 200-KiB-Grenze, Syntax- oder Markdown-Ansicht, Umbruch und Scrollen sowie Save als Ausweichmöglichkeit." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Code- und Markdown-Vorschau: Öffnen Sie eine unterstützte Textdatei, prüfen Sie Ansicht und Zeilenzahl, nutzen Sie Umbruch oder Scrollen, prüfen Sie Darstellungsgrenzen und speichern Sie bei Bedarf. <a class="workflow-map-full" href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Quellcodedateien zeigen Festbreitenschrift, Zeilennummern und einfache Syntaxhervorhebung. Markdown erscheint als formatiertes Dokument statt als roher Quelltext.

## Schritte

1. Öffnen Sie die Datei und prüfen Sie Dateiendung, Größe, Sperrmarkierung und Zeilenzahl.
2. Prüfen Sie bei Code die sprachabhängigen Syntaxfarben; nutzen Sie **Lange Zeilen umbrechen** oder horizontales Scrollen.
3. Nutzen Sie **Kopieren** oder **Teilen** in der Codeleiste erst, nachdem Sie den vollständig geladenen Inhalt geprüft haben.
4. Vergleichen Sie Markdown-Überschriften, Hervorhebungen, Listen, Zitate, Links, Trennlinien, Inline-Code und abgetrennte Codeblöcke mit der Absicht des Quelltexts.
5. Erwarten Sie bei nicht unterstützten Markdown-Strukturen einfachen Absatztext, keine vollständige CommonMark-Darstellung.
6. Bei mehr als 200 KiB oder bei einem Vorschaufehler speichern Sie die Datei, wenn erlaubt, und öffnen Sie sie in einem eigenen Editor.

### Codeeinordnung

Dosya erkennt gängiges Markup, JavaScript/TypeScript, CSS, Java/Kotlin/Swift/C-Familie, Go/Rust, JSON, SQL, YAML/TOML/INI, Shell, Python/Ruby/Lua und viele Klartexterweiterungen. Die Syntaxhervorhebung arbeitet zeilenweise ohne gespeicherten Parserzustand. Mehrzeilige Zeichenketten oder Kommentare können daher ungenau eingefärbt sein. Sie dient dem Lesen, nicht dem Kompilieren.

### Unterstütztes Markdown

Unterstützt werden Überschriften der Stufen 1–3, Absätze, Fett- und Kursivschrift, Inline-Code, sichere externe Links, abgetrennte Codeblöcke, Blockzitate, geordnete und ungeordnete Listen und Trennlinien. Höhere Überschriften werden im Stil von Stufe 3 dargestellt. Tabellen, Bilder und verschachtelte Strukturen werden nicht als formatierte Blöcke geparst; sie erscheinen als lesbarer Text.

Nur sichere externe URLs werden im Systembrowser geöffnet. Dateien mit reinem Lesezugriff lassen sich lesen, nicht speichern. Eingeschränkte Bytes bleiben außerhalb des persistenten Datenträger-Caches.

## Erwartetes Ergebnis

Unterstützte Dateien bis einschließlich 200 KiB öffnen sich als lesbarer hervorgehobener Code oder formatiertes Markdown im App-Design. Lange oder nicht unterstützte Inhalte bleiben per Scrollen, Klartextdarstellung oder erlaubtem externen Speichern zugänglich.

## Verwandte Anleitungen

- [Mobile Dateien durchsuchen](/files/mobile-browse-files)
- [Mobil herunterladen](/files/mobile-download-file)

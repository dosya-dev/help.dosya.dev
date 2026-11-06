---
{
  "articleId": "hc-extension-save-selection",
  "locale": "de",
  "revision": 1,
  "title": "Markierten Text einer Webseite speichern",
  "summary": "Speichern Sie markierten Seitentext als Textdatei mit Titel und Quellkontext. Prüfen Sie in Dosya das auf eine Million Zeichen begrenzte Ergebnis.",
  "category": "extension",
  "articleSlug": "extension-save-selection",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Quelltext am 2026-10-14 lokal anhand von apps/extension/src/entrypoints/popup/components/Actions.tsx, apps/extension/src/lib/background/menus.ts, apps/extension/src/lib/capture/selection.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/lib/background/handlers.ts geprüft. Produktivverhalten zu „Markierten Text einer Webseite speichern“ nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save"
  ],
  "keywords": [
    "Textauswahl mit Erweiterung speichern",
    "Dateiabläufe der Browser-Erweiterung",
    "Dosya-Hilfe",
    "Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "a9ce9898daba4a2468f515579d5af46c88f6bb67dfbdf2122f99ebf1ecb3da54"
}
---
Die Textaufnahme speichert reinen Text mit Seitentitel und Quell-URL. HTML, Bilder, Farben und visuelle Seitenformatierung bleiben nicht erhalten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" alt="Vier Felder: Seitentext markieren, Save selection wählen, erzeugte Textdatei abwarten und Title, Source sowie Inhalt prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Speichern Sie eine begrenzte reine Textauswahl samt Seitenkontext und prüfen Sie die erzeugte Textdatei in Dosya. <a class="workflow-map-full" href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Markieren Sie genau den gewünschten nicht vertraulichen Seitentext. Eine Auswahl nur aus Leerraum lässt sich nicht speichern.
2. Prüfen Sie unter **Save to dosya** das Ziel **Saving to** und wählen Sie **Save selection**. Der Hinweis lautet **Select text on the page first**.
3. Alternativ wählen Sie per Rechtsklick auf die Markierung **Save selection to dosya**. Auch der globale Kurzbefehl speichert eine nicht leere Auswahl.
4. Bei **Select some text first** markieren Sie auf einer unterstützten Seite erneut sichtbaren Text und wiederholen Sie den Speichervorgang einmal.
5. Warten Sie auf die fertige Zeile `<page title>.txt`. Der Auswahltext wird auf 1.000.000 Zeichen begrenzt.
6. Öffnen Sie die Datei und prüfen Sie das genaue Format: `Title: <document title>`, `Source: <page URL>`, eine Leerzeile und dann den aufgenommenen Text.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya mit Save selection und gewähltem Ziel." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Save selection erstellt eine Textdatei mit Kontext ohne separate Formatierungs- oder Vorschaustufe. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Dosya enthält eine Datei mit der Endung `.txt` im gewählten Ziel mit Seitentitel, Seiten-URL und markiertem Text. Der Inhalt bleibt reiner Text innerhalb der Grenze von einer Million Zeichen.

Findet der globale Kurzbefehl keine Auswahl, nimmt er stattdessen einen sichtbaren Screenshot auf. Nutzen Sie **Save selection**, wenn die gewünschte Ausgabe eindeutig sein muss.

## Verwandte Anleitungen

- [Erweiterung verbinden](/extension/install-and-connect)
- [Aus dem Browser speichern](/extension/save-from-browser)

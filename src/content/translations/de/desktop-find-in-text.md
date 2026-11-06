---
{
  "articleId": "hc-desktop-find-in-text",
  "locale": "de",
  "revision": 1,
  "title": "Text in einer Desktop-Dateivorschau suchen",
  "summary": "Durchsuchen Sie die Desktop-Textvorschau ohne Beachtung der Groß-/Kleinschreibung. Wechseln Sie zwischen Treffern; an den Grenzen geht es am anderen Ende weiter. Vorschaugrenze: 2 MiB, Syntaxhervorhebung bis 300 Ki-Zeichen.",
  "category": "desktop",
  "articleSlug": "desktop-find-in-text",
  "status": "published",
  "lastReviewed": "2026-10-27",
  "verification": "Quellcode am 2026-10-14 lokal anhand von apps/desktop/src/renderer/components/files/FileViewer.tsx, apps/desktop/src/renderer/components/files/TextFindBar.tsx, apps/desktop/src/renderer/lib/use-in-file-find.ts und apps/desktop/src/renderer/lib/find-matches.ts geprüft. Bestätigt: nicht überlappende Treffer ohne Groß-/Kleinschreibung, umlaufende Navigation, genaue Labels, 2-MiB-Vorschaugrenze, Syntaxhervorhebung bis 300 × 1.024 UTF-16-Codeeinheiten und Binärprüfung der ersten 8.192 Zeichen. Kein eigener Desktop-Textsuchtest gefunden. Verhalten in Produktion nicht erneut getestet.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "Desktop: in Text suchen",
    "Desktop-Dateiansicht",
    "Dosya-Hilfe",
    "Desktop-Cloud-Speicher"
  ],
  "sourceRevision": 6,
  "sourceHash": "82e38fe9c16c0c509a2fb2ee9ac611b2292dc092f1155848175ee96368944e8a"
}
---
Die Suche durchsucht nur den dargestellten Inhalt der Desktop-Textansicht. Sie ignoriert Groß-/Kleinschreibung, hebt nicht überlappende Treffer hervor und ändert nie die Cloud-Datei.

<figure class="help-screenshot"><a href="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp" alt="Textvorschau mit Find-Leiste, Suchfeld, aktuellem Trefferzähler sowie Vor- und Zurück-Steuerung." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Find markiert Treffer im angezeigten Text ohne Beachtung der Groß-/Kleinschreibung. Am Ende springt die Navigation zum Anfang, am Anfang zum Ende. <a href="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vor dem Start

Öffnen Sie eine Text- oder Codedatei bis **2 MiB**, etwa TXT, JSON, XML, Protokolle, YAML, TOML, INI, gängige Quellcodedateien, HTML oder CSS. Syntaxhervorhebung gibt es nur bis zu **300 × 1.024 UTF-16-Codeeinheiten** angezeigten Texts. Größere vorschaufähige Texte bleiben ohne Syntaxhervorhebung durchsuchbar. Markdown nutzt eine eigene Darstellungs-/Quelltextansicht, CSV die Office-Vorschau. Beide bieten diese Dateisuchleiste nicht.

## Schritte

1. Wählen Sie bei offener Vorschau **Bearbeiten → Suchen…** oder drücken Sie **Ctrl+F** unter Windows/Linux bzw. **Command+F** unter macOS.
2. Tippen Sie in **In Datei suchen**. Der Zähler zeigt `current/total`. Ohne Treffer erscheint **Keine Treffer**.
3. **Enter** oder **Weiter** führt vorwärts, **Shift+Enter** oder **Zurück** rückwärts. Nach dem letzten bzw. ersten Treffer geht es am anderen Ende weiter.
4. **Esc** schließt die Suche und entfernt die Hervorhebungen.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Dosya-Desktop-Dateiliste zum Öffnen einer unterstützten Textdatei bis zur Vorschaugrenze von 2 MiB." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Find wird erst aktiv, wenn diese Datei erfolgreich als Textvorschau angezeigt wird. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

Die Treffersuche läuft im angezeigten Dokument. Die Suchabfrage wird nicht als Dateiänderung übermittelt. Beim Verlassen der Ansicht werden auch die temporären Markierungsbereiche entfernt.

## Erwartetes Ergebnis

Jede sichtbare Fundstelle des Suchtexts wird markiert. Der aktive Treffer folgt der Dokumentreihenfolge; an den Grenzen geht es am anderen Ende weiter.

## Fehlerbehebung

Ist **Suchen…** nicht verfügbar, nutzt die Datei möglicherweise Markdown, Office-Vorschau oder eine andere Spezialansicht statt der Textansicht. Bei Textdateien über 2 MiB wird ein Download angeboten, statt durchsuchbaren Inhalt anzuzeigen.

**„Diese Datei lässt sich nicht als Text anzeigen.“** bedeutet Binärdaten in den ersten 8.192 Zeichen. **„Der Dateiinhalt ließ sich nicht laden.“** meldet eine gescheiterte Rohtextanfrage. Prüfen Sie Zugriff und Verbindung und öffnen Sie die Datei erneut.

## Verwandte Anleitungen

- [Desktop-App installieren](/desktop/install-and-sign-in)
- [Dateivorschau nutzen](/files/preview-files)


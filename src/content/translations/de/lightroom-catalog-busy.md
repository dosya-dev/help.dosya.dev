---
{
  "articleId": "hc-lightroom-catalog-busy",
  "locale": "de",
  "revision": 1,
  "title": "Bei belegtem Lightroom-Katalog erneut versuchen",
  "summary": "Beheben Sie konkurrierende Schreibzugriffe auf den Lightroom-Katalog. Wiederholen Sie keine fertigen Uploads und erhalten Sie verschobene lokale Katalogänderungen.",
  "category": "integrations",
  "articleSlug": "lightroom-catalog-busy",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Diese Lightroom-Anleitung wurde am 2026-10-14 lokal anhand von apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua quellengeprüft. Das Verhalten in Produktion wurde nicht erprobt. Diese Fassung wartet auf Veröffentlichung.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom-Katalog belegt",
    "Lightroom Fehlerbehebung bei Verbindung und Veröffentlichung",
    "dosya-Hilfe",
    "Cloud-Speicher-Integration"
  ],
  "sourceRevision": 5,
  "sourceHash": "e81253f8bc85dde325561b6272e54ae8e21c4b7007ee938a58dd54491d61020c"
}
---
Die Meldung „Catalog busy“ bedeutet, dass Lightroom Classic den Katalog vorübergehend nicht beschreiben kann. Sie betrifft etwa die Synchronisierung der Kundenauswahl oder Markierungen zur Neuveröffentlichung hochgeladener Fotos. Das bedeutet nicht zwingend, dass der Netzwerk-Upload gescheitert ist.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" alt="Vier Schritte: Die vollständige Meldung zum belegten Katalog lesen und die verschobene Aktion bestimmen. Die Lightroom-Aufgabe mit Schreibzugriff beenden. Kundenauswahl erneut synchronisieren und aktuelle Galeriewerte abrufen. Markierungen oder Galerieregistrierung und eine geleerte Warteschlange prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Das Diagramm beginnt mit „Die vollständige Meldung zum belegten Katalog lesen und die verschobene Aktion bestimmen“ und endet mit „Markierungen oder Galerieregistrierung und eine geleerte Warteschlange prüfen“. <a class="workflow-map-full" href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Schritte

1. Lesen Sie den vollständigen Dialog zum belegten Katalog. Ermitteln Sie, ob die Kundenauswahl noch nicht in den Katalog geschrieben wurde oder hochgeladene Fotos nicht zur Neuveröffentlichung markiert wurden.
2. Beenden Sie eine andere Lightroom-Aktion, die den Schreibzugriff auf den Katalog halten könnte, etwa Metadaten speichern, Importieren, Veröffentlichen oder eine andere Plugin-Aufgabe.
3. Warten Sie kurz, ohne den Katalog zu schließen. Wählen Sie dann dieselbe dosya-Sammlung oder denselben Befehlskontext wie bei der gescheiterten Aktion.
4. Führen Sie für die Auswahl-Synchronisierung **Sync client selections from dosya** erneut aus. Das Plugin ruft die Galeriewahl vor einem neuen Katalog-Schreibzugriff frisch ab.
5. Prüfen Sie bei einer Veröffentlichungswarnung **Modified Photos to Re-Publish** und **New Photos to Publish**. Wählen Sie erneut **Publish**, wie die Meldung verlangt.
6. Prüfen Sie die verschobene Katalogänderung: Kundenmarkierungen erscheinen oder hochgeladene Fotos werden in der Galerie registriert und aus der Neuveröffentlichungswarteschlange entfernt.

Die genaue Fehlermeldung der Auswahl-Synchronisierung lautet **Lightroom's catalog is busy, so the client selections were not written. Try again in a moment.** Beim Veröffentlichen kann stattdessen eine Warnung erscheinen, dass hochgeladene Dateien nicht zur Neuveröffentlichung markiert wurden. Ihre Bytes können schon in dosya liegen. Löschen oder manuelles erneutes Hochladen kann dann verwirren. Wiederholen Sie den genannten Lightroom-Befehl.

## Erwartetes Ergebnis

Endet die konkurrierende Nutzung, wird die verschobene Katalogänderung gespeichert. Synchronisierte Kundenauswahlfelder und Sammlungen entsprechen dem Server. Oder die nächste Veröffentlichung registriert bereits hochgeladene Fotos und hebt deren Neuveröffentlichungszustand auf.

## Weitere Anleitungen

- [Lightroom verbinden](/integrations/lightroom-connect-catalog)
- [Eine Lightroom-Galerie veröffentlichen](/integrations/lightroom-publish-gallery)

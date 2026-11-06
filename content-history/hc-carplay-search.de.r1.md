---
{
  "articleId": "hc-carplay-search",
  "locale": "de",
  "revision": 1,
  "title": "dosya-Audio in CarPlay suchen",
  "summary": "Nutzen Sie die Siri-Suche für dosya-Audio im Auto. Verstehen Sie eindeutige Treffer und klären Sie stille mehrdeutige, leere oder abgemeldete Suchergebnisse.",
  "category": "files",
  "articleSlug": "carplay-search",
  "status": "published",
  "lastReviewed": "2026-10-26",
  "verification": "Am 2026-10-14 lokal anhand von apps/mobile/src/incar/search.ts, voice.ts, apps/mobile/src/player/queue.ts, controller.ts, apps/mobile/src/files/api.ts, apps/mobile/app.config.ts und apps/api/src/pages/api/search.ts geprüft. Produktions-Siri und CarPlay nicht aufgerufen.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay-Audiosuche",
    "Audiowiedergabe im Auto",
    "dosya-Hilfe",
    "Cloud-Speicher",
    "Dateiverwaltung"
  ],
  "sourceRevision": 7,
  "sourceHash": "815520cdad8eac9be26ce8a1b338d633451b9108825df1d60d777bea969a2117"
}
---
dosya hat keine **Suche** mit Texteingabe oder CarPlay-Suchansicht. Siri-Suche im Auto gehört nur zu einem freigeschalteten iOS-Build mit `DOSYA_CARPLAY=1`. Standardbuilds lassen Siri- und CarPlay-Anbindungen ohne Apples beschränktes CarPlay-Audio-Entitlement weg. Bei Aktivierung durchsucht der Siri-Intent den aktiven Workspace und spielt nur einen eindeutigen Audiotreffer.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-search-workflow-map-2026-10-14.webp" alt="Siri-Audiosuche: aktiven Workspace durchsuchen, auf Audio filtern, eindeutigen Treffer spielen und bei Mehrdeutigkeit nichts ändern." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Wählen Sie eine eindeutige Workspace-Suchanfrage, die genau eine Audiodatei und keinen Ordner findet, bevor Wiedergabe startet. <a class="workflow-map-full" href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Suchregeln

Die native Siri-Anbindung nimmt Anfragen bei laufender App und beim Kaltstart entgegen. Vor dem Lesen des aktiven Workspace stellt dosya die gespeicherte Sitzung wieder her.

Für die Workspace-Suche ist in der Rolle die Berechtigung `access_files` erforderlich. Die erste Ergebnisseite umfasst höchstens 50 Datei- und 50 Ordnertreffer. Ordner bleiben erhalten, Dateien werden auf erkannte Audiodateien gefiltert. Nur genau eine Audiodatei ohne Ordnertreffer löst einen Wiedergabeversuch mit einem Titel unter **Suchergebnisse** aus.

Mehrere Audiotreffer, ein Audio samt Ordner oder nur Ordner sind mehrdeutig. Ohne Ordner und Audio fehlt ein Treffer. Ohne Auswahlliste oder Ansage bleibt Wiedergabe in beiden Fällen unverändert. Dieser Siri-Weg lädt keine zweite Seite. Treffer hinter den ersten 50 Datei- oder 50 Ordnertreffern beeinflussen die Entscheidung nicht.

Der einzige Audiotreffer muss außerdem entsperrt sein. Die Suche kann eine Datei mit gesetztem `lock_mode` liefern. Die Sprachverarbeitung meldet intern trotzdem `played`. Der Player entfernt den gesperrten Titel daraufhin, lässt die Wiedergabe unverändert und zeigt am Telefon **Diese Datei lässt sich nicht abspielen.** an.

## Schritte

1. Melden Sie sich auf dem iPhone an. Wählen Sie den Workspace und eine Rolle mit der Berechtigung `access_files`.
2. Nutzen Sie einen markanten Teil eines entsperrten Audionamens, der nicht zugleich ein Ordnername ist.
3. Rufen Sie im Stand die dosya-Audiosuche über Siri auf und sprechen Sie Ihre Anfrage.
4. Warten Sie, bis der eindeutige Treffer startet.
5. Vergleichen Sie die native Wiedergabeansicht mit dem erwarteten Namen.
6. Wenn nichts zu hören ist, präzisieren Sie später die Anfrage oder öffnen Sie Ordner. Bedienen Sie die Suche nicht während der Fahrt.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Telefon-Dateivorschau zum Prüfen des genauen Audionamens vor einer eindeutigen Siri-Anfrage." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Prüfen Sie Dateiname und Ordner auf dem Telefon, damit gesprochene Wörter nicht mehrere Cloud-Ergebnisse treffen. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Erwartetes Ergebnis

Ein entsperrter Audiotreffer ohne Ordnerkonflikt startet allein in der Warteschlange. Die Suche ändert keine Elemente.

Start ohne Anmeldung, leere Anfrage, fehlender Workspace, API-Fehler, Mehrdeutigkeit oder fehlende Treffer lassen Wiedergabe unverändert. Fehler werden am Telefon protokolliert, nicht als CarPlay-Warnung gezeigt.

## Fehlerbehebung

- **Eine Suchschaltfläche fehlt.** Nutzen Sie Siri. Texteingabe im Auto ist nicht verfügbar.
- **Ein genauer Titel bewirkt nichts.** Prüfen Sie, ob dieselbe Suchanfrage auch einen Ordner oder eine weitere Audiodatei findet oder ob ein Treffer außerhalb der ersten 50 liegt.
- **Das Telefon zeigt:** **Diese Datei lässt sich nicht abspielen.** Der einzige Treffer ist gesperrt. Entsperren Sie ihn unter **Dateien**, bevor Sie Siri erneut fragen.
- **Die Rolle findet nichts.** Bitten Sie die Workspace-Verwaltung um `access_files` oder nutzen Sie eine Rolle mit dieser Berechtigung.
- **Falscher Workspace.** Ändern Sie zuerst den aktiven Workspace am Telefon.
- **Beim Kaltstart bleibt es still.** Stellen Sie im Stand die Anmeldung wieder her und versuchen Sie es erneut.
- **Ein PDF enthält die Suchwörter.** Nicht-Audiodateien werden herausgefiltert.

## Weitere Anleitungen

- [Medienvorschau steuern](/files/media-preview-controls)
- [Dateien mobil durchsuchen](/files/mobile-browse-files)

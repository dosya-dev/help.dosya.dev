---
{
  "articleId": "hc-album-search",
  "locale": "it",
  "revision": 1,
  "title": "Cercare le foto per persona, luogo o data",
  "summary": "Usa Cerca nelle tue foto in Album per trovare immagini in base a una persona a cui hai dato un nome, una città o un paese, una data, una fotocamera, un album o il contenuto della foto.",
  "category": "files",
  "articleSlug": "album-search",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* e apps/desktop/src/renderer/pages/album/AlbumLayout.tsx, apps/web/src/components/album/photo-search.tsx. Non è stato confermato quali piani includano la ricerca nel contenuto delle foto; la guida descrive invece i messaggi mostrati nell’app.",
  "related": [
    "hc-album-get-started",
    "hc-album-places",
    "hc-personas",
    "hc-smart-search"
  ],
  "keywords": [
    "cercare foto",
    "trovare una foto per luogo",
    "trovare una foto per persona",
    "cercare foto per data",
    "cercare per modello di fotocamera",
    "ricerca in Album"
  ],
  "sourceRevision": 1,
  "sourceHash": "6e2371763ef1a83d3db1f35aca855f1c10ce013cac0c631a1f06e2ec0fc72831"
}
---
Album ha una casella di ricerca tutta sua, **Cerca nelle tue foto**, in cima alla scheda Foto. Cerca solo tra foto e video, e capisce molto più dei nomi dei file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-search-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-search-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-search-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano la digitazione in Cerca nelle tue foto, la lettura delle righe Luoghi e Album, l’apertura di un luogo e il controllo del risultato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La ricerca di Album considera nomi, luoghi, date, fotocamere e titoli degli album. <a class="workflow-map-full" href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-search-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-search-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa puoi scrivere

- **Una persona** a cui hai dato un nome in Personas su questo dispositivo, per esempio “Ayla”.
- **Un luogo:** una città o un paese, come “Lisbona” o “Giappone”.
- **Una data:** un anno, un mese o un giorno.
- **Una fotocamera:** marca o modello, come “iPhone 15” o “X-T5”.
- **Un album:** il titolo di un album o il nome di un file.
- **Il contenuto della foto**, come “spiaggia” o “torta”, se questo tipo di ricerca è attivo nello spazio di lavoro.

## Passaggi

1. In Album, apri **Foto** e seleziona **Cerca nelle tue foto**. Nell’app per telefono, tocca l’icona di ricerca in Foto.
2. Scrivi una parola, per esempio il nome di una città.
3. Leggi le righe sopra i risultati. I **Luoghi** e gli **Album** corrispondenti vengono per primi.
4. Seleziona la scheda di un luogo per vedere tutte le foto di quella città o di quel paese.
5. Seleziona **Foto** in alto per tornare indietro mantenendo la ricerca.
6. Apri la foto che cercavi e controlla data e luogo nei dettagli.

Le foto archiviate compaiono comunque nei risultati, con l’indicazione “Archiviata”.

## Quando non trovi nulla

Se vedi **Nessuna foto corrisponde a** seguito dalle tue parole, prova con un’altra parola, un luogo o una persona. I nomi funzionano solo per le persone a cui hai dato un nome in Personas, e i luoghi solo per le foto che contengono una posizione.

La ricerca nel contenuto delle foto dipende dal tuo piano e dall’impostazione della ricerca con IA dello spazio di lavoro. Potresti vedere uno di questi messaggi:

- **Cerca in base al contenuto delle foto** con un link alle Impostazioni, quando si può attivare.
- **Stiamo ancora leggendo** seguito da un numero di foto, mentre recupera dopo i nuovi caricamenti.
- **Al momento non possiamo cercare nel contenuto delle foto**, quando non è disponibile. La ricerca per nome, luogo e data funziona comunque.

## Risultato previsto

La foto che cercavi compare tra i risultati, e i suoi dettagli corrispondono al luogo o alla data che hai cercato.

## Guide correlate

- [Trovare le persone e assegnare loro un nome con Personas](/files/personas)
- [Vedere le foto per luogo e viaggio](/files/album-places)
- [Sfogliare foto e video in Album](/files/album-photos)

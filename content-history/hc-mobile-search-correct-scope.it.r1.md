---
{
  "articleId": "hc-mobile-search-correct-scope",
  "locale": "it",
  "revision": 1,
  "title": "Cercare nell’ambito corretto su mobile",
  "summary": "Cerca nello spazio di lavoro attivo su mobile, distingui file e cartelle e applica uno dei quattro ordinamenti sul client, tenendo presente che la ricerca non si limita a una cartella.",
  "category": "files",
  "articleSlug": "mobile-search-correct-scope",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/app/search.tsx, apps/mobile/src/files/search-view.ts, apps/mobile/src/files/api.ts, apps/api/src/lib/listing/file-search-core.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "ricerca mobile ambito corretto",
    "navigazione e ricerca su mobile",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ac9d29a50e13e4fb0d1ae993a55abf95d3ca5266d0b1d3ae8e155e61734987d0"
}
---
Su mobile, **Cerca** esegue la ricerca nello spazio di lavoro attivo. La ricerca non si limita alla cartella aperta in precedenza: scegliere lo spazio di lavoro corretto determina quindi l’ambito.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" alt="Ricerca su mobile: verifica lo spazio di lavoro, inserisci il nome del file o della cartella, filtra i risultati per tutti gli elementi, file o cartelle e controlla i dettagli del risultato prima di aprirlo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ricerca su mobile: verifica lo spazio di lavoro, inserisci il nome del file o della cartella, filtra i risultati per tutti gli elementi, file o cartelle e controlla i dettagli del risultato prima di aprirlo. <a class="workflow-map-full" href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-search-correct-scope-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

La schermata offre **Tutto**, **File** e **Cartelle**. Il pannello di ordinamento contiene **Name (A–Z)**, **Name (Z–A)**, **Più recenti per primo** e **Più vecchi per primo**; l’ordinamento si applica alla pagina restituita, con le cartelle prima dei file. L’API cerca parti dei nomi e applica le regole relative all’appartenenza, all’accesso ai file, agli elementi nascosti, alle cartelle superiori bloccate e alle limitazioni alle cartelle.

## Passaggi

1. Torna a una scheda principale dell’app mobile e verifica il nome dello spazio di lavoro nell’intestazione prima di aprire **Cerca**.
2. Inserisci una parte distintiva del nome del file o della cartella in **Cerca file e cartelle**.
3. Scegli **File** o **Cartelle** se l’elenco misto **Tutto** è poco chiaro.
4. Apri **Ordina risultati** e applica uno dei quattro ordinamenti disponibili alla pagina corrente dei risultati.
5. Leggi il nome e i metadati del risultato prima di aprirlo; su mobile i risultati non mostrano il percorso di navigazione completo della cartella.
6. Se l’elemento manca, passa allo spazio di lavoro a cui appartiene e ripeti la ricerca; cambiare scheda o ordinamento non estende la ricerca oltre lo spazio di lavoro.

Un membro con accesso limitato a una cartella vede solo il sottoalbero consentito, anche se la ricerca copre lo spazio di lavoro. I discendenti nascosti e quelli all’interno di una cartella superiore bloccata sono visibili solo agli utenti autorizzati. Su mobile non c’è un chip separato per limitare la ricerca a una cartella.

## Risultato previsto

Il risultato proviene dallo spazio di lavoro indicato nell’intestazione su mobile e rispetta il sottoalbero accessibile al membro. Le schede e l’ordinamento aiutano a esaminare la pagina restituita: la ricerca resta limitata allo spazio di lavoro e non alla sola cartella aperta in precedenza.

## Guide correlate

- [Sfogliare i file da dispositivo mobile](/files/mobile-browse-files)
- [Cambiare account su mobile](/account/mobile-switch-account)

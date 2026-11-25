---
{
  "articleId": "hc-lightroom-collect-client-favourites",
  "locale": "it",
  "revision": 1,
  "title": "Raccogliere i preferiti dei clienti in una galleria Lightroom",
  "summary": "Guida un cliente attraverso identificazione, preferiti, note e invio nella galleria, poi verifica che Lightroom recuperi selezione e stato registrati.",
  "category": "integrations",
  "articleSlug": "lightroom-collect-client-favourites",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verifica rispetto a apps/api/src/pages/api/galleries/[id]/selections.ts, apps/api/src/pages/api/share/[token]/gallery/clients.ts, apps/api/src/pages/api/share/[token]/gallery/selections.ts, apps/api/src/pages/api/share/[token]/gallery/submit.ts, apps/api/src/lib/galleries/limits.ts, apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "raccogliere preferiti clienti Lightroom",
    "selezioni clienti Lightroom",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "c74cd0874b3dd2992f680c5f73a60f23ee7e5314f8c20075e00568bb1b7cd6f1"
}
---
Una galleria dosya registra i preferiti per ogni cliente identificato quando **Let clients pick favourites** è attivo. Usa un’identità di prova riconoscibile: Lightroom importa nomi dei clienti, scelte attuali, stato di invio e note, senza modificare le foto originali nel catalogo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per raccogliere i preferiti in una galleria Lightroom: apri la galleria pubblicata in privato e segui l’accesso del destinatario. Segna un gruppo noto di foto e aggiungi una breve nota se disponibile. Sincronizza le selezioni da dosya nella raccolta pubblicata corrispondente. Apri la raccolta del cliente e confrontala con i preferiti di prova." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Apri la galleria pubblicata in privato e segui l’accesso del destinatario” e termina con “Apri la raccolta del cliente e confrontala con i preferiti di prova”. <a class="workflow-map-full" href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-collect-client-favourites-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Pubblica una galleria con **Let clients pick favourites** attivo, poi apri il link cliente in un browser privato o senza accesso per seguire il percorso del destinatario.
2. Inserisci un nome cliente riconoscibile e gli eventuali dettagli richiesti. Se il link richiede anche password o verifica del destinatario, completala prima di scegliere le foto.
3. Segna come preferito un piccolo gruppo noto di foto. Aggiungi una breve nota se disponibile; Lightroom mostra le note recuperate fino a 500 unità UTF-16, con puntini di sospensione se troncate.
4. Usa il comando di invio della galleria quando le scelte sono definitive. Le selezioni inviate diventano `submitted`; quelle non inviate restano `in progress` e possono comunque essere recuperate.
5. Torna a Lightroom Classic, scegli la raccolta pubblicata dosya corrispondente e usa **Library > Plug-in Extras > Sync client selections from dosya**.
6. Leggi la conferma **Client selections synced**, poi apri la raccolta del cliente in **dosya client selections** e confronta i suoi elementi con i preferiti di prova esatti.

**Limiti dei visitatori.** Una galleria accetta al massimo 200 clienti di selezione identificati per nome. La registrazione successiva riceve `This gallery has reached its limit of people picking favourites. Ask the photographer for help.` dosya non offre un’operazione per eliminare un singolo cliente dalla galleria: pubblicane una nuova se servono altre identità dopo il raggiungimento di 200.

**Cosa riceve il cliente.** Il visitatore mantiene l’esperienza e le regole di accesso della galleria; la sincronizzazione non lo avvisa né blocca le sue scelte. Una modifica successiva del cliente sostituisce i contenuti della sua raccolta alla sincronizzazione seguente.

**Limite in caso di errore.** Se una galleria non può essere letta, la conferma indica il numero di gallerie non riuscite e il primo errore del server. Un errore di autenticazione o connessione che ferma il gruppo impedisce la scrittura nel catalogo; risolvilo prima di considerare Lightroom aggiornato.

## Risultato previsto

L’identità di prova appare nella conferma, la sua raccolta Lightroom contiene le foto scelte e i metadati distinguono una selezione inviata da una ancora in corso.

## Guide correlate

- [Attivare i preferiti dei clienti](/integrations/lightroom-enable-client-favourites)
- [Pubblicare una galleria Lightroom](/integrations/lightroom-publish-gallery)

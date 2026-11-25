---
{
  "articleId": "hc-lightroom-review-gallery-status",
  "locale": "it",
  "revision": 1,
  "title": "Controllare lo stato di una galleria Lightroom in dosya",
  "summary": "Leggi la riga della galleria nello spazio di lavoro attivo, inclusi foto, clienti, selezioni e stato del link, poi apri il link per verificare la raccolta pubblicata.",
  "category": "integrations",
  "articleSlug": "lightroom-review-gallery-status",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/lightroom.tsx, apps/api/src/pages/api/galleries/index.ts, apps/api/src/lib/galleries/store.ts, apps/api/src/lib/galleries/limits.ts e apps/api/src/lib/galleries/access.ts. Non sono stati richiesti dati delle gallerie in produzione.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom controllare stato galleria",
    "ciclo galleria Lightroom",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d16d27b08133cfb73b042ff76a4ddfd7e54b3e5f84d039436064527cb9669ddd"
}
---
La tabella **Gallerie** in **Integrazioni → Lightroom Classic** riguarda lo spazio di lavoro dosya attivo. È una vista di stato in sola lettura; pubblicazione e modifiche della galleria restano in Lightroom Classic.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: scegliere lo spazio di lavoro attivo, controllare il numero di foto, interpretare lo stato del link e verificare la galleria senza aver effettuato l'accesso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: scegliere lo spazio di lavoro attivo, controllare il numero di foto, interpretare lo stato del link e verificare la galleria senza aver effettuato l'accesso. <a class="workflow-map-full" href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-review-gallery-status-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Passa in dosya allo spazio di lavoro che ha ricevuto la raccolta pubblicata, poi apri **Integrazioni → Lightroom Classic**.
2. Trova il titolo della galleria e leggi il numero di foto sottostante. Il server consente fino a 10.000 elementi registrati per galleria.
3. Controlla la colonna **Clienti**. Con i preferiti attivati mostra i totali di clienti identificati per nome e selezioni; altrimenti indica **Selezioni disattivate**.
4. Interpreta **Link** esattamente: **Attiva**, **Protetto da password**, **Link scaduto**, **Collegamento revocato** o **Link rimosso**. I link revocati e scaduti non sono utilizzabili solo perché un URL resta memorizzato.
5. Usa **Copia** solo quando esiste un link, oppure scegli l'icona di apertura. Se l'accesso agli appunti non riesce, dosya mostra **Impossibile copiare il link** e indica di copiare dalla barra degli indirizzi.
6. Apri il link in un browser senza aver effettuato l'accesso e confronta titolo e foto visibili con la raccolta Lightroom desiderata prima di inviarlo a un cliente.

La pagina carica le pagine API delle gallerie dalla più recente, fino a 20 pagine nell'interfaccia attuale. Ogni pagina del server ha 50 righe per impostazione predefinita e un massimo di 100. Una galleria creata da un altro membro è visibile solo se il tuo ruolo consente di vedere tutte le condivisioni e la cartella rientra nel tuo ambito di accesso.


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Riferimento per “Controllare lo stato di una galleria Lightroom in dosya”: scheda dell'integrazione Lightroom Classic con illustrazione di un diaframma fotografico." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Controllare lo stato di una galleria Lightroom in dosya”: scheda dell'integrazione Lightroom Classic con illustrazione di un diaframma fotografico. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La riga nello spazio di lavoro attivo mostra titolo previsto, numero di foto registrate, stato di clienti e selezioni e condizione attuale del link. La galleria pubblica aperta corrisponde alla raccolta pubblicata, non a una riga con nome simile altrove.

Se la scheda indica **Ancora nessuna galleria. Pubblica una raccolta da Lightroom Classic e apparirà qui.**, verifica sia lo spazio di lavoro sia l'account. **Impossibile caricare le gallerie. Riprova.** indica un errore di recupero, non una galleria vuota.

## Guide correlate

- [Pubblicare una galleria](/integrations/lightroom-publish-gallery)
- [Modificare le opzioni della galleria](/integrations/lightroom-edit-gallery-options)

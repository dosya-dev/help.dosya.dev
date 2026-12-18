---
{
  "articleId": "hc-remote-download-start",
  "locale": "it",
  "revision": 2,
  "title": "Avviare un download remoto da un URL diretto",
  "summary": "Avvia un download sul server da un URL HTTPS diretto al file, scegli la cartella dosya e risolvi eventuali rifiuti per permessi, dimensioni, quota o URL.",
  "category": "integrations",
  "articleSlug": "remote-download-start",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Fonti verificate localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/remote-download.tsx, apps/api/src/pages/api/remote-downloads/index.ts, apps/api/src/lib/remote-download/probe.ts, apps/api/src/lib/remote-download/types.ts e apps/api/src/lib/ingest/register.ts. Nessun URL esterno è stato recuperato e nessuno spazio di lavoro in produzione usato. Revisione del 2026-12-18 per i limiti del download remoto basati sul piano, in apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "download remoto URL diretto",
    "caricamento file sul server",
    "recuperare URL nel cloud",
    "limiti download remoto dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "3a8b4cd9b1a7cfdf7b289cfddeceed185d7f0f7173e3bcec9849f7ce5deafb5d"
}
---
Il download remoto recupera un file HTTPS pubblico sui server dosya e lo registra nella cartella scelta dello spazio di lavoro. La connessione del browser non viene usata per il trasferimento e puoi lasciare la pagina dopo l’avvio.

<figure class="help-screenshot"><a href="/screenshots/remote-download-start-help-workflow-2026-10-14.webp"><img src="/screenshots/remote-download-start-help-workflow-2026-10-14.webp" alt="Avvio di un download remoto con URL HTTPS diretto, destinazione Home o cartella scelta, pulsante Fetch file e riga in coda." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Invia un oggetto HTTPS scaricabile direttamente alla cartella desiderata e verifica che dosya crei un’attività sul server in coda. <a href="/screenshots/remote-download-start-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Requisiti e limiti

Il ruolo deve avere il permesso di aggiungere file alla destinazione. I membri limitati a una cartella possono recuperare file solo nella struttura consentita. Quota dello spazio di lavoro, limite per file, estensioni consentite o bloccate e regole sui blocchi delle copie di sicurezza si applicano prima o al completamento.

L’origine deve essere un URL `https` risolvibile pubblicamente che restituisca byte del file e una dimensione positiva. Le pagine di condivisione Google Drive o Dropbox sono HTML e vengono rifiutate; ottieni un indirizzo di download diretto. dosya segue al massimo **5 reindirizzamenti** e ricontrolla ogni destinazione rispetto al filtro degli indirizzi privati.

Il numero di attività che puoi eseguire dipende dal piano del proprietario dello spazio di lavoro. Con il piano gratuito, e con un piano a pagamento il cui pagamento non è andato a buon fine, in uno spazio di lavoro possono essere attive al massimo **3** attività remote e se ne possono avviare **20** in una finestra mobile di **24 ore**. I piani a pagamento, prove comprese, consentono **30** attività simultanee per spazio di lavoro e non hanno un conteggio giornaliero per spazio di lavoro. Ogni piano conta anche le attività avviate in tutti gli spazi di lavoro di cui è proprietario un account: fino a **1.000** in una finestra mobile di 24 ore, salvo un limite diverso concordato con te. Nascondere una vecchia riga non libera il suo posto in nessuno dei due conteggi.

La barra in fondo alla scheda del link mostra il conteggio che ti riguarda, per esempio **4 su 20 nelle ultime 24 ore**. Finché è sotto l’80 percento del limite, uno spazio di lavoro con il piano gratuito vede lì anche il link **Passa ora a un piano superiore**. Dall’80 percento del limite la barra aggiunge **Sei vicino al limite giornaliero.** Quando il limite è esaurito mostra **Limite giornaliero raggiunto.** con **Il prossimo posto si libera tra** e un orario, e fino ad allora **Scarica il file** resta disattivato. Mentre ci sono download in corso, il riquadro di avanzamento sulla voce **Integrazioni** della barra laterale mostra lo stesso conteggio.

Le origini che supportano intervalli con ETag forte possono arrivare a **1 TB**; quelle non riprendibili sono limitate a **10 GiB** e una regola più restrittiva dello spazio di lavoro può rifiutare entrambi i casi.

## Passaggi

1. Passa allo spazio di lavoro di destinazione e apri **Integrazioni → Download remoto**.
2. Incolla l’URL diretto nel campo che mostra `https://example.com/big-file.zip`.
3. Lascia il pulsante cartella su **Home** per la radice dello spazio di lavoro oppure sceglilo per aprire **Scarica nella cartella**. Scegli una cartella attiva e premi **Seleziona**.
4. Scegli **Scarica il file**. dosya verifica prima URL, dimensione dichiarata, tipo di contenuto, supporto agli intervalli, quota e regole dello spazio di lavoro.
5. Attendi **Download avviato**. Il messaggio dice **dosya sta scaricando il file per te. Puoi chiudere questa pagina.** Compare una nuova riga con stato **in coda**.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Pagina Remote Downloads di dosya con campo URL, selettore Home, controllo Fetch file e tabella delle attività." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La pagina iniziale combina invio dell’URL, scelta della destinazione e primo stato in coda in una vista specifica dello spazio di lavoro. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risolvi un avvio rifiutato

- **Could not start download – You don't have permission to add files** richiede un cambio di ruolo o destinazione.
- **That looks like a web page, not a file – paste a direct link to the file itself** indica che l’origine ha restituito HTML.
- **The server didn't report a file size, so this link can't be fetched** indica che dosya non ha potuto stabilire la dimensione positiva richiesta.
- **This address isn't allowed** protegge da destinazioni di rete private, loopback o altrimenti vietate.
- **This file is too large to fetch** indica che il trasferimento supera il limite di 1 TB riprendibile o 10 GiB in streaming.
- **Only 3 downloads can run at once - wait for one to finish** indica il limite di attività simultanee del piano gratuito; con un piano a pagamento il messaggio indica 30. **Daily limit of 20 remote downloads reached** è il conteggio per spazio di lavoro del piano gratuito e si libera solo quando gli avvii precedenti escono dalla finestra mobile giornaliera. **Daily limit of 1,000 remote downloads per account reached** è il conteggio per account che vale con ogni piano.
- **Folder not found in this workspace** indica che la cartella scelta non è aggiornata, è nel cestino o appartiene a un altro spazio di lavoro.

Il nome salvato deriva da `Content-Disposition` se disponibile, altrimenti dall’URL finale, ed è ripulito in un unico segmento di percorso fino a 200 caratteri. In caso di conflitto con un nome attivo viene aggiunto un suffisso al nuovo file, per esempio `report (2).pdf`; quello esistente non viene sovrascritto.

## Risultato previsto

La notifica di avvio compare e la riga più recente indica il nome ripulito con stato `queued`, zero byte trasferiti e la destinazione registrata nello spazio di lavoro scelto. Nessun file appare in File finché il server non raggiunge **Completato** e registra l’oggetto completato.

## Guide correlate

- [Scaricare un URL remoto](/integrations/remote-download)
- [Capire i limiti di spazio](/uploading/storage-usage)

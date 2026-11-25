---
{
  "articleId": "hc-request-review-uploads",
  "locale": "it",
  "revision": 1,
  "title": "Controllare i file inviati a una richiesta",
  "summary": "Controlla i caricamenti per nome, dimensione, mittente e ora sul web e nei client nativi, poi gestisci i file inattesi senza perdere le prove.",
  "category": "sharing",
  "articleSlug": "request-review-uploads",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/web/src/pages/file-request-detail.tsx; apps/desktop/src/renderer/pages/FileRequestsPage.tsx; apps/mobile/app/file-requests/[id].tsx; apps/api/src/pages/api/file-requests/[id]/uploads.ts; e apps/api/src/lib/repo/repo-d1/requests.ts. Il comportamento in produzione non è stato testato. Correzione circoscritta sull’esito dei caricamenti verificata il 2026-10-22 rispetto a src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts e apps/api/src/pages/api/file-requests/[id]/uploads.ts: una risposta persa o un’interruzione del client non dimostra l’assenza dopo il completamento sul server; verifica ricevuta e destinazione visibile prima di riprovare. Data della revisione completa e acquisizioni mantengono l’ambito originale. Nessun caricamento in produzione eseguito.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "controllare caricamenti richiesta",
    "operazioni richiesta di file",
    "guida dosya",
    "condivisione file"
  ],
  "sourceRevision": 7,
  "sourceHash": "4ddb419fbce5fe259c7ebf14aa9705942d6e0901760210578c6a6bc0541cf283"
}
---
Il dettaglio della richiesta confronta ciò che dosya ha accettato con ciò che ti aspettavi. Controlla prima nome e dimensione del file; usa identità del mittente e ora come contesto, non come prova che il contenuto sia sicuro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" alt="Mappa chiara e scura per confrontare nomi, dimensioni, identità dei mittenti, date e destinazione finale dei file." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confronta ogni invio atteso con il registro della richiesta prima di scaricare, rinominare, condividere o spostare un file sconosciuto. <a class="workflow-map-full" href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-review-uploads-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-review-uploads-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Scegli il client adatto

La schermata web offre la revisione più completa. La tabella dei caricamenti ha colonne **Nome**, **Peso**, **Caricato da** e **Caricato**, ricerca e ordinamento per **Recenti**, **Più vecchi**, **Name A–Z**, **Name Z–A**, **Più grandi** o **Più piccoli**. Permette anteprima, download, rinomina, eliminazione, selezione multipla e creazione di un download ZIP.

I dettagli desktop mostrano nome e dimensione dei caricamenti. Mobile aggiunge l’identità del mittente ma resta una vista in sola lettura. Usa l’app web per esaminare gli orari o agire su un file.

Chi visualizza deve avere **View all shares**, o **View own shares** se ha creato la richiesta. Normalmente proprietari e amministratori vedono tutte le richieste, membri le proprie e lettori nessuna. Valgono ancora limitazioni alle cartelle e regole sui file nascosti. Le chiavi API in sola lettura possono elencare i record consentiti ma non ricevono il token della richiesta pubblica.

## Passaggi

1. Apri **Richieste di file** e scegli la richiesta con titolo, stato e ora di creazione corrispondenti alla raccolta attesa.
2. Scegli **Uploads (n)** sul web oppure aprilo nei dettagli desktop o mobile.
3. Confronta il numero mostrato con la consegna attesa. L’indirizzo del servizio del proprietario elenca solo righe di file attivi visibili nel tuo ambito, quindi elementi nel cestino o nascosti possono spiegare una differenza.
4. Sul web cerca per nome e scegli l’ordinamento che evidenzia duplicati, file insolitamente grandi o orari inattesi.
5. Leggi attentamente **Caricato da**. dosya preferisce un nome inserito dal mittente, poi l’email verificata del destinatario, infine **Anonimo**. Un’email è associata al record solo quando il token destinatario personalizzato viene risolto correttamente.
6. Confronta **Caricato** con l’ora indicata dal mittente, tenendo conto della durata del caricamento. Lo stato del destinatario registra il primo caricamento verificato; non viene aggiornato per ogni file successivo.
7. Visualizza in anteprima un file innocuo supportato o scaricalo secondo la procedura di scansione della tua organizzazione. Un nome familiare o un’etichetta destinatario non convalida il contenuto.
8. Rinomina o organizza un file confermato se necessario. Per un elemento indesiderato, registra i dettagli necessari al team e poi eliminalo sul web.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Pannello stato destinatari accanto alla revisione dei caricamenti per confrontare indirizzi in attesa e quelli con un primo caricamento verificato." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Lo stato del destinatario può corroborare il primo invio autenticato, ma la tabella dei caricamenti resta il registro di ogni singolo file. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Identità, conservazione ed eliminazione

Un caricamento tramite link personalizzato valido può riportare l’email verificata del destinatario. Un visitatore anonimo può inserire nome o email per organizzare le cartelle, ma il record del proprietario non tratta l’email digitata come identità verificata. Gli hash degli indirizzi di rete non sono mostrati come identità umana.

Eliminare un caricamento dalla vista web del proprietario usa la normale procedura dello spazio di lavoro e sposta il file nel cestino. Può essere ripristinato finché il cestino non viene svuotato; la rimozione definitiva avviene con lo svuotamento. Un destinatario che rimuove un proprio caricamento precedente dalla pagina pubblica usa una procedura distinta che elimina definitivamente file, versioni, link di condivisione e parti correlate.

L’elenco dei caricamenti della richiesta è collegato ai file attivi dello spazio di lavoro: un file nel cestino scompare dall’elenco. Rinominare modifica il file stesso nello spazio di lavoro. Il download ZIP collettivo legge i file selezionati senza rimuovere gli originali.

## Risultato previsto

Ogni caricamento visibile viene associato a un file atteso o isolato per approfondire, registrando dimensione effettiva in byte, identità disponibile del mittente e ora di accettazione. Un’eliminazione del proprietario è recuperabile dal cestino fino alla pulizia definitiva.

## Risoluzione dei problemi

**La pagina indica “No files uploaded yet.”** Controlla titolo della richiesta e spazio di lavoro, poi confronta la ricevuta completata del mittente con elenco e destinazione. Scegliere un file non prova il completamento. Se un trasferimento è stato interrotto o annullato, o la risposta è andata persa, aggiorna la richiesta e controlla la destinazione prima di presumere che il file manchi: il server potrebbe averlo già registrato.

**La ricerca mostra “No uploads match your search.”** Cancella il termine e reimposta l’ordinamento. Il messaggio indica che il filtro attuale non trova nulla, non prova che la richiesta sia priva di file.

**L’intera richiesta non è disponibile.** La schermata web mostra **Questa richiesta di file non esiste o non hai accesso.** Verifica i permessi sulle condivisioni proprie o di tutti, l’ambito delle cartelle e l’account selezionato.

**Il destinatario è Uploaded ma vedi meno file del previsto.** **Caricato** segna il primo successo verificato, non un numero promesso di file. Controlla cestino e visibilità dei nascosti, poi chiedi al destinatario ricevuta o riferimento di successo.

**Un mittente appare come Anonymous.** L’invio non è stato associato a un’identità destinatario verificata e conservata. Chiedi il riferimento di completamento e confronta nome esatto, dimensione e ora invece di attribuire il file per supposizione.

## Guide correlate

- [Creare una richiesta di file](/sharing/file-request)
- [Gestire una richiesta di file](/sharing/manage-file-request)

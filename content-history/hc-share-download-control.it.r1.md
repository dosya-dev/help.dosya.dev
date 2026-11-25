---
{
  "articleId": "hc-share-download-control",
  "locale": "it",
  "revision": 1,
  "title": "Scegliere l’accesso al download per un link di condivisione",
  "summary": "Scegli tra download normale, sola visualizzazione e limite di download quando crei un link dosya, poi prova il risultato per il destinatario.",
  "category": "sharing",
  "articleSlug": "share-download-control",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificati la finestra web Condividi attuale, i controlli di sola visualizzazione e limite di download, l’elenco Condivisi, il pannello dettagli delle statistiche, l’applicazione dei download per il destinatario e l’API di creazione dei link rispetto al codice locale e ai test pertinenti il 2026-10-14. I link web esistenti non possono essere modificati direttamente; cambiare regola richiede revoca e sostituzione. Lo screenshot usa un file di prova isolato. Correzione circoscritta verificata sul codice il 2026-10-23 rispetto a apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts e src/components/share/ShareShell.astro. Corretti campi di creazione dell’insieme e comportamento ZIP; precisate le istruzioni generiche sui download per non promettere controlli ignorati o derivati delle immagini universali. La data di revisione dell’intero articolo e le immagini mantengono l’ambito originale. Nessuna condivisione in produzione è stata eseguita.",
  "related": [
    "hc-create-link",
    "hc-share-disable-downloads",
    "hc-share-preflight-private-window"
  ],
  "keywords": [
    "controllo download condivisione file",
    "link condivisione sola visualizzazione",
    "limitare download file",
    "condividere file senza download",
    "condivisione sicura file cloud"
  ],
  "sourceRevision": 3,
  "sourceHash": "e33aa68d870f36455ba4ccd67b1e16b88b925364e9b3fb610c52a4a04288ece4"
}
---
dosya permette di scegliere come un destinatario riceve un file o una cartella condivisi. Imposta la regola di download prima di generare il link e prova la pagina risultante. L’app web attuale non modifica direttamente la regola di download di un link attivo, quindi cambiarla richiede un nuovo URL.

## Prima di iniziare

- Verifica lo spazio di lavoro attivo e il file o la cartella esatti da condividere. I controlli di download di questa procedura non si applicano agli insiemi di file: l’endpoint attuale ignora i campi di sola visualizzazione e numero di download. Usa un link a file o cartella oppure modifica l’insieme creato nell’app mobile e verifica i controlli salvati prima della consegna.
- Decidi se il destinatario ha bisogno del file originale, dell’anteprima o di un numero limitato di download.
- Usa contenuti non riservati per verificare una nuova regola di consegna.
- Tieni password e URL di condivisione non pubblicati fuori da screenshot e messaggi all’assistenza.

## Scegliere il controllo adatto

| Impostazione | Comportamento per il destinatario | Quando usarla |
| --- | --- | --- |
| Link normale | Il destinatario può usare i controlli di download disponibili. | Serve una copia locale originale. |
| **Solo visualizzazione** | Il destinatario può aprire contenuti supportati senza pulsante di download. Il comportamento delle immagini dipende dal formato: i decodificatori supportati creano anteprime ridotte, mentre alcuni formati sono forniti inline come byte originali. | Basta la revisione e non vuoi che dosya offra l’originale come download. |
| **Limite di download (facoltativo)** | I download funzionano fino al raggiungimento del limite intero impostato. | Un numero stabilito di sessioni logiche di consegna dei byte deve interrompere la consegna; anche anteprime idonee possono consumare un’unità. |

Puoi combinare un limite di download con altre impostazioni di creazione. Non combinare **Solo visualizzazione** con l’aspettativa che il destinatario scarichi l’originale.

## Passaggi: impostare l’accesso al download su un nuovo link

1. In **File**, verifica lo spazio di lavoro attivo e scegli il file o la cartella esatti.
2. Scegli **Condividi**, poi **Tramite link** o **Via email**.
3. Imposta scadenza ed eventuali destinatari nominativi necessari.
4. Apri **Opzioni avanzate**.
5. Per l’accesso solo in anteprima, scegli **Solo visualizzazione**. La spiegazione sotto la casella dovrebbe indicare che non c’è pulsante di download e che il contenuto visibile può comunque essere acquisito.
6. Per consentire download ma fermarli dopo un numero fisso, lascia disattivato **Solo visualizzazione** e inserisci un numero intero di almeno 1 in **Limite di download (facoltativo)**. Lascia vuoto il campo per non configurare un limite numerico.
7. Controlla password, metadati, titolo e messaggio, poi genera o invia il link.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp"><img src="/screenshots/share-password-2026-10-10.webp" alt="Finestra Share di dosya con Advanced options espanse, che mostra Password e la casella View only prima della generazione del link." width="454" height="748" loading="lazy" decoding="async" /></a>
  <figcaption>Espandi <strong>Advanced options</strong> prima di generare il link. Scegli <strong>View only</strong> quando dosya deve omettere il controllo di download per il destinatario. <a href="/screenshots/share-password-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Provare l’esperienza del destinatario

1. Apri il link completato in una finestra privata del browser senza essere connesso come proprietario.
2. Completa l’eventuale verifica tramite password o destinatario nominativo.
3. Per **Solo visualizzazione**, verifica che l’elemento si apra e non compaia un pulsante di download.
4. Per un link con download limitati, usa un test innocuo solo se puoi permetterti di consumare un conteggio. Verifica che il download si completi e controlla le statistiche del link.
5. Torna a **Condivisi**, apri il link esatto e controlla il pannello **Controlli del link** a destra. Dovrebbe mostrare **Download: Solo lettura** o **Download: Consentito**, secondo il caso.

## Risultato previsto

Il link completato si apre per il destinatario previsto e segue la regola scelta alla creazione. Un link di sola visualizzazione omette il controllo di download, mentre un link che lo consente fornisce il file fino all’eventuale limite configurato. La pagina dei dettagli mostra lo stato corrispondente.

## Modificare un link esistente

L’app web registra la regola di download quando crea il link. Per cambiare un link attivo:

1. Apri **Condivisi → Da me** e individua il link esistente tramite risorsa, ora di creazione e URL.
2. Annota gli altri controlli da conservare, inclusi destinatari, password, scadenza, rimozione dei metadati, limite di download e titolo.
3. Revoca il vecchio link.
4. Crea una sostituzione dall’elemento originale con la nuova regola di download e i controlli necessari.
5. Prova entrambi gli URL. Quello vecchio deve risultare non disponibile o revocato; quello sostitutivo deve mostrare il comportamento previsto per il destinatario.
6. Invia il nuovo URL ai destinatari e comunica che il precedente è stato ritirato.

## Limiti e dettagli importanti

- **Solo visualizzazione** rimuove i metodi di download dosya supportati. Non può impedire screenshot, fotografie, registrazioni dello schermo o copie manuali delle informazioni visibili.
- Un limite di download conta sessioni logiche di consegna dei byte, incluse le anteprime idonee; non prova che il destinatario abbia salvato un file locale completo. Anche il tuo test come destinatario può consumare parte del limite.
- Anteprime del browser e formati supportati variano. Se dosya non può mostrare un formato in anteprima, un link di sola visualizzazione può essere meno utile del previsto.
- Revocare e sostituire un link produce un nuovo URL. Segnalibri e messaggi con quello vecchio non si aggiornano automaticamente.
- Regole dello spazio di lavoro, blocchi dei file, scadenza, restrizioni dei destinatari e limiti del piano possono imporre altri controlli.

## Risoluzione dei problemi

**Manca la sola visualizzazione.** Verifica di creare un nuovo link nell’app web attuale, poi espandi **Opzioni avanzate**. Se il controllo resta assente, controlla ruolo e regole di condivisione dello spazio di lavoro.

**Il destinatario vede ancora Scarica.** Verifica che abbia aperto l’URL sostitutivo e non un link precedente. Apri il link da **Condivisi** e controlla lo stato **Download**.

**Il download si è fermato prima del previsto.** Controlla il limite configurato e le statistiche del link. I test del proprietario o le attività ripetute del destinatario possono aver usato il conteggio disponibile.

**Il file non può essere mostrato in anteprima.** Crea un link di prova innocuo per lo stesso formato. Se l’anteprima non è supportata, scegli un metodo di consegna adatto al destinatario senza affermare che la revisione in sola visualizzazione funzionerà.

## Guide correlate

- [Creare un link di condivisione](/sharing/create-link)
- [Disattivare i download per un link esistente](/sharing/share-disable-downloads)
- [Provare un link di condivisione in una finestra privata](/sharing/share-preflight-private-window)

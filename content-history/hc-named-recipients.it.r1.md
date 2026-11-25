---
{
  "articleId": "hc-named-recipients",
  "locale": "it",
  "revision": 1,
  "title": "Condividi con destinatari email specifici",
  "summary": "Invia un link privato a indirizzi specifici, prova la verifica con codice monouso e scopri cosa succede se qualcuno inoltra l’URL.",
  "category": "sharing",
  "articleSlug": "named-recipients",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Il 2026-10-12 sono stati verificati la finestra inglese corrente By email, la verifica pubblica del codice destinatario, le viste Shared e statistiche, il codice web/API e i test mirati sui destinatari. Gli screenshot usano dati locali isolati e indirizzi fittizi. La revisione ha confermato un link limitato a un massimo di 50 indirizzi distinti convertiti in minuscolo, risposte generiche alle richieste di codice, validità di 15 minuti, cinque tentativi errati per codice emesso, dieci richieste per finestra IP, cookie di autorizzazione del destinatario, controlli password opzionali indipendenti e comportamento del link inoltrato. Nessuna email è stata inviata in produzione.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-link-expiry",
    "hc-link-activity"
  ],
  "keywords": [
    "link di condivisione privato",
    "destinatari specifici",
    "condividere via email",
    "codice monouso",
    "verifica email",
    "link inoltrato",
    "limitazione destinatari"
  ],
  "sourceRevision": 1,
  "sourceHash": "4781740d7ee364206259c2825880c64f3cf8d6633dea9a6b155ddf10b185bb58"
}
---
Usa **Condividi → Via email** e lascia selezionato **Solo queste persone possono aprirlo**. dosya crea un link limitato agli indirizzi elencati. Ogni destinatario deve inserire un indirizzo invitato e verificare un codice a sei cifre prima di accedere al file.

Inviare via email un normale URL pubblico non crea questa limitazione. È la casella a rendere il link accessibile solo ai destinatari specificati.

## Prima di iniziare

- Completa il caricamento del file e verifica di poter creare link di condivisione.
- Raccogli gli indirizzi esatti dei destinatari. Un link limitato può contenere fino a 50 indirizzi distinti.
- Per le prove usa indirizzi fittizi o temporanei. Non pubblicare l’URL finale né l’elenco dei destinatari.
- Decidi se aggiungere una password come secondo controllo indipendente. Un link limitato ai destinatari e protetto da password richiede entrambe le verifiche.

## Invia un link privato

1. Apri l’azione **Condividi** del file.
2. Scegli **Via email**.
3. Inserisci un indirizzo e premi **Enter**, virgola o barra spaziatrice per aggiungerlo. Puoi incollare più indirizzi separati da virgole, punti e virgola, spazi o nuove righe.
4. Controlla ogni indirizzo inserito. I duplicati vengono ignorati dopo la conversione in minuscolo.
5. Lascia selezionato **Solo queste persone possono aprirlo**. La spiegazione sottostante conferma che i destinatari usano un codice monouso e che il solo inoltro del link non concede accesso ad altri.
6. Scegli **Scade tra** e le eventuali opzioni avanzate. Aggiungi un messaggio facoltativo se il destinatario ha bisogno di ulteriori informazioni.
7. Scegli **Invia**. Leggi il messaggio di completamento, soprattutto se segnala email non inviate.

<figure class="help-screenshot">
  <a href="/screenshots/share-named-recipients-2026-10-12.webp"><img src="/screenshots/share-named-recipients-2026-10-12.webp" alt="Finestra di condivisione dosya nella scheda email, con due indirizzi fittizi e l’opzione selezionata che limita l’apertura a quelle persone." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Gli indirizzi dei destinatari indicano chi può completare la verifica. Lascia attiva la limitazione se l’inoltro dell’URL non deve concedere accesso. <a href="/screenshots/share-named-recipients-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption>
</figure>

Se disattivi la limitazione, dosya invia comunque email alle persone elencate, ma il link risultante è pubblico. Chiunque riceva quell’URL, anche tramite inoltro, può aprirlo secondo le altre impostazioni.

## Verifica del destinatario

1. Il destinatario apre l’URL ricevuto via email. La pagina mostra **This file was shared privately** senza esporre il file.
2. Inserisce l’indirizzo con cui è stato invitato e sceglie **Invia codice**.
3. La pagina risponde sempre in modo neutro. Questo impedisce a chi possiede l’URL di verificare quali indirizzi sono stati invitati.
4. Il destinatario controlla la posta in arrivo per trovare il codice a sei cifre, torna alla stessa pagina e lo inserisce entro 15 minuti.
5. Sceglie **Verifica**. Un codice valido autorizza il browser e la pagina ricarica la condivisione.
6. Se il link ha anche una password, la relativa richiesta compare dopo la verifica email.

<figure class="help-screenshot">
  <a href="/screenshots/share-recipient-code-2026-10-12.webp"><img src="/screenshots/share-recipient-code-2026-10-12.webp" alt="Pagina di condivisione privata dosya per la verifica email, con un campo per il codice a sei cifre e un pulsante di verifica." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>La conferma dice intenzionalmente “If”, cioè “se” l’indirizzo è stato invitato. Inserisci il codice nello stesso browser prima della scadenza di 15 minuti. <a href="/screenshots/share-recipient-code-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption>
</figure>

## Limiti dei destinatari e link inoltrati

L’URL inoltrato apre la stessa verifica privata. Una persona non elencata può richiedere un codice, ma la pagina non rivela se l’indirizzo è nell’elenco e non viene consegnato alcun codice utilizzabile a un indirizzo non invitato. Il solo possesso dell’URL non basta.

Un destinatario invitato può comunque scegliere di condividere il materiale dopo l’accesso legittimo, anche scaricandolo se i download sono consentiti o acquisendo ciò che appare sullo schermo. La limitazione controlla l’accesso al link dosya; non è un sistema di gestione dei diritti digitali.

## Risultato previsto

Una persona invitata può completare la verifica e aprire l’elemento. Una persona con un indirizzo non elencato o che ha ricevuto solo un URL inoltrato non può superare la verifica del destinatario. **Condiviso** identifica il link come limitato e la pagina delle statistiche mostra gli indirizzi invitati e verificati senza associare i singoli eventi del registro di accesso a un destinatario specifico.

## Risoluzione dei problemi

**Il destinatario non ha ricevuto il codice.** Verifica l’indirizzo esatto usato per l’invito, controlla spam e filtri della posta e attendi qualche istante prima di riprovare. La risposta neutra è identica per indirizzi invitati e non invitati: ricontrolla l’elenco del mittente invece di considerare il messaggio una prova della consegna.

**Il codice è scaduto.** Richiedine uno nuovo. Ogni codice vale 15 minuti e sostituisce un precedente codice ancora valido per quel destinatario.

**Il codice viene ripetutamente rifiutato.** Controlla tutte e sei le cifre e usa il messaggio più recente. Dopo cinque tentativi errati il codice non è più valido: richiedine uno nuovo. Anche gli endpoint di richiesta e verifica applicano limiti basati sull’IP.

**Un link inoltrato si è aperto per un’altra persona.** Controlla se **Solo queste persone possono aprirlo** era stato deselezionato all’invio dell’email oppure se il browser conserva già un’autorizzazione per un indirizzo invitato. Apri una nuova finestra privata per provare il comportamento alla prima visita.

**La persona invitata supera la verifica email ma vede una richiesta di password.** Il mittente ha attivato sia la limitazione dei destinatari sia la protezione con password. Serve anche la password condivisa separatamente.

## Domande frequenti

### Cosa succede se qualcuno inoltra un link privato?

Chi riceve il link deve comunque verificare un indirizzo invitato. L’URL da solo non concede accesso.

### Perché un destinatario non riceve il codice di verifica?

L’indirizzo potrebbe non corrispondere a uno di quelli nell’elenco, il messaggio potrebbe essere filtrato o la consegna potrebbe non essere andata a buon fine. Controlla l’elenco nei dettagli del link del mittente e la posta in arrivo, poi richiedi un nuovo codice.

### L’invio via email rende sempre privato il link?

No. Lascia selezionato **Solo queste persone possono aprirlo**. Se lo deselezioni, viene inviato un link pubblico a quegli indirizzi.

## Guide correlate

- [Creare un link di condivisione](/sharing/create-link)
- [Aggiungere una password a un link di condivisione](/sharing/password-link)
- [Impostare e controllare la scadenza effettiva del link](/sharing/link-expiry)
- [Leggere l’attività di accesso e download del link](/sharing/link-activity)

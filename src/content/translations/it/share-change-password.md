---
{
  "articleId": "hc-share-change-password",
  "locale": "it",
  "revision": 1,
  "title": "Cambia la password di un link di condivisione",
  "summary": "Sostituisci un link protetto dall’app web per interrompere subito l’accesso oppure scopri come un aggiornamento della password tramite API influisce sui destinatari che hanno già accesso.",
  "category": "sharing",
  "articleSlug": "share-change-password",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/shares/[id].ts, apps/api/src/pages/api/shares/[id].unit.test.ts, apps/api/src/lib/share/apply-update.ts, apps/api/src/lib/share/update.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/share/access.ts e apps/api/src/pages/api/share/[token]/unlock.ts. Verificati: l’interfaccia web corrente crea e revoca link ma non offre modifica diretta; la revoca è immediata e irreversibile; PATCH API conserva l’URL; gli aggiornamenti della password azzerano il limite dei tentativi errati; le autorizzazioni di sblocco restano legate al token per 30 minuti; la verifica dei destinatari limitati è indipendente; le regole di password obbligatoria e blocco completo impediscono la rimozione della password. L’acquisizione esistente della finestra di creazione è stata esaminata e resta accurata. Correzione circoscritta verificata il 2026-10-23 rispetto a apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts e src/components/share/ShareShell.astro. Corretti i campi correnti di creazione raccolta e il comportamento ZIP; precisate le istruzioni generali sui download per non promettere controlli ignorati per le raccolte o derivati immagine universali. La data della revisione completa e le acquisizioni esistenti mantengono l’ambito originario. Nessuna azione di condivisione in produzione eseguita.",
  "related": [
    "hc-password-link",
    "hc-revoke-link",
    "hc-share-preflight-private-window",
    "hc-named-recipients"
  ],
  "keywords": [
    "cambiare password link di condivisione",
    "cambiare periodicamente password condivisione file",
    "sostituire link protetto da password",
    "revocare vecchio URL condivisione",
    "accesso esistente link di condivisione",
    "password link dosya"
  ],
  "sourceRevision": 4,
  "sourceHash": "1e1a582719ee7f83c5b4bf641b615fb2b73946bc72d3da938204a62f9c288688"
}
---
L’app web dosya non consente di modificare la password di un link di condivisione esistente. Per cambiarla dall’app web, revoca il vecchio URL e crea un nuovo link. In questo modo interrompi subito l’accesso tramite il vecchio token e impedisci ai destinatari di usarlo.

L’API può aggiornare direttamente la password di un link attivo mantenendo lo stesso URL. L’effetto sull’accesso è diverso: i destinatari con un’autorizzazione di sblocco già emessa possono restare autorizzati fino alla sua scadenza, dopo 30 minuti. Scegli la procedura adatta al motivo del cambio.

## Passaggi

### Scegli il metodo corretto

- Usa **revoca e sostituzione** dopo una divulgazione accidentale, la rimozione di un destinatario o qualsiasi evento che richieda di interrompere subito l’accesso tramite il vecchio URL.
- Usa un **aggiornamento API diretto** solo se è importante mantenere lo stesso URL e se puoi accettare che un browser già autorizzato mantenga l’accesso fino a 30 minuti.
- Nessuno dei due metodi elimina i file già scaricati, esportati o acquisiti dai destinatari.

### Prima di sostituire il link nell’app web

- Apri i dettagli del link e verifica il nome dell’elemento, l’URL, lo stato, **Accesso**, **Password**, la scadenza e l’impostazione di download.
- Avvisa i destinatari attivi che il vecchio URL smetterà di funzionare appena confermi la revoca.
- Scegli una nuova password di almeno otto caratteri, diversa da quella del vecchio link e dalla password dell’account dosya.
- Annota le impostazioni da conservare nel nuovo link: destinatari specifici, scadenza, sola visualizzazione, rimozione dei metadati, limite di download e titolo.
- Quando possibile, invia il nuovo URL e la password tramite canali separati.

### Revoca il vecchio URL

1. Apri **Condiviso → Da me** e trova la riga corretta.
2. Apri la pagina dei dettagli e verifica **Password: Set**.
3. Scegli **Revoca** o **Revoca link**.
4. Leggi la conferma: chi possiede l’URL perde l’accesso appena confermi, il registro degli accessi viene conservato e l’azione non può essere annullata.
5. In **Revoca questo link**, scegli **Revoca link**; la finestra indica che l’accesso termina subito e non può essere ripristinato.
6. Apri il vecchio URL in una finestra privata e verifica che mostri **Link revocato**.

La revoca disattiva il token anche per i browser che avevano già sbloccato il link. Una precedente autorizzazione con password non riattiva un link revocato, perché il suo stato viene controllato di nuovo prima di mostrare o scaricare i contenuti.

### Crea il link sostitutivo protetto da password

1. Apri **File** e trova lo stesso file, la stessa cartella o la stessa raccolta.
2. Apri l’azione di condivisione e scegli **Via email** per destinatari specifici o **Tramite link** per chiunque riceva l’URL.
3. Imposta la scadenza richiesta, poi apri **Opzioni avanzate**.
4. Inserisci la nuova password in **Password (facoltativa)**. Il suggerimento nel campo dice **Minimo 8 caratteri**.
5. Riapplica **Solo lettura**, **Rimuovi metadati delle foto**, **Limite di download**, **Titolo** e l’elenco destinatari secondo necessità.
6. Scegli **Genera link** o **Invia**.
7. Apri il nuovo URL in una nuova finestra privata. Verifica che la vecchia password restituisca **Password errata** e che la nuova sblocchi l’elemento.
8. Invia il nuovo URL e la password ai destinatari previsti e aggiorna messaggi, documenti o automazioni che contenevano il vecchio indirizzo revocato.

Per sostituire una raccolta, l’indirizzo del servizio di creazione applica password, scadenza, destinatari, titolo e messaggio, ma ignora i campi della finestra relativi a sola visualizzazione, rimozione dei metadati e limite di download. Prima di condividere la raccolta, imposta e verifica nell’editor mobile del link le eventuali impostazioni richieste di sola visualizzazione e limite di download; non dare per scontato che le caselle di creazione le abbiano applicate.

<figure class="help-screenshot">
  <a href="/screenshots/share-password-2026-10-10.webp"><img src="/screenshots/share-password-2026-10-10.webp" alt="Finestra di condivisione dosya con opzioni avanzate aperte, password sostitutiva inserita e comando per generare il link." width="454" height="748" loading="lazy" decoding="async" /></a>
  <figcaption>Inserisci la nuova password in <strong>Advanced options</strong> prima di scegliere <strong>Generate link</strong>; la procedura web crea un nuovo URL. <a href="/screenshots/share-password-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption>
</figure>

## Accesso dei destinatari dopo la sostituzione

L’URL revocato smette subito di funzionare, anche per chi conserva il cookie della password. Il nuovo link ha un token diverso, quindi le precedenti autorizzazioni relative alla verifica del destinatario e alla password non vengono trasferite. Se entrambi i controlli sono attivi, i destinatari specifici devono verificare l’indirizzo email invitato sul nuovo link riservato e poi inserire la nuova password.

La nuova password non modifica i permessi nello spazio di lavoro. Controlla solo l’accesso tramite il link pubblico sostitutivo. Un destinatario che ha già salvato una copia locale la conserva.

## Modifiche dirette della password tramite API

`PATCH /api/shares/:id` può impostare una nuova password mantenendo token e URL. Chi effettua la richiesta deve poter gestire il link: un membro con `view_all_shares` oppure il creatore se il suo ruolo include `view_own_shares`.

Un aggiornamento diretto:

- calcola l’hash del nuovo valore e non lo salva mai in chiaro;
- azzera il contatore degli sblocchi errati e il blocco temporaneo del link;
- richiede almeno otto caratteri per una password non vuota;
- conserva URL, conteggio dei download, destinatari e controlli non modificati;
- richiede la nuova password per i nuovi tentativi di sblocco;
- non invalida un cookie di sblocco esistente, perché l’autorizzazione firmata è legata al token del link, non all’hash della password.

Un’autorizzazione di sblocco con password dura 30 minuti. Un browser sbloccato poco prima della modifica diretta può quindi mantenere l’accesso fino alla scadenza dell’autorizzazione. Se questo intervallo non è accettabile, revoca e sostituisci il link.

## Regole dello spazio di lavoro e dei blocchi

- Uno spazio di lavoro può richiedere una password per ogni link di condivisione. In questo caso, se la rimuovi, la richiesta viene rifiutata con `share_password_required`.
- Un link con blocco completo deve restare protetto da password. Se la cancelli, la richiesta restituisce `share_lock_mode_needs_password`, a meno che lo stesso aggiornamento non cambi prima la modalità di blocco.
- Un link revocato restituisce **This link has been revoked and can no longer be changed**. Creane un altro.
- I tentativi con password errata sono limitati. Lo sblocco pubblico consente cinque tentativi per token e IP in 15 minuti e applica anche un blocco del link dopo errori consecutivi.
- La verifica email del destinatario resta indipendente. Cambiare password non aggiunge né rimuove indirizzi invitati.

## Risultato previsto

Dopo la sostituzione dall’app web, verifica in una finestra privata che il vecchio URL sia revocato e che il nuovo richieda la nuova password. Controlla in **Condiviso → Da me** la riga del nuovo link e il suo indicatore password.

Dopo la modifica tramite API, prova lo stesso URL da un browser senza cookie di condivisione esistenti. Verifica che la vecchia password non funzioni e che la nuova funzioni. Tieni conto che le autorizzazioni emesse prima dell’aggiornamento durano 30 minuti.

## Risoluzione dei problemi

**Non c’è un pulsante per cambiare password.** L’interfaccia web attuale non lo prevede. Revoca il link e creane uno nuovo.

**Il vecchio URL mostra ancora contenuto dopo una modifica API.** Il browser potrebbe avere un’autorizzazione di sblocco esistente. Attendi la scadenza di 30 minuti o revoca il link se l’accesso deve terminare subito.

**La vecchia password sembra aprire l’URL sostitutivo.** Verifica di aver copiato il nuovo token e usa una nuova finestra privata. Una sessione browser già sbloccata può rendere fuorviante una prova API sullo stesso URL.

**Il link sostitutivo si apre senza password.** Controlla l’indicatore password in **Condiviso → Da me**. Se manca, revoca il link e creane un altro compilando il campo Password prima dell’invio.

**Un destinatario specifico non riesce ad aprire il nuovo link.** Verifica che il suo indirizzo sia tra gli invitati al nuovo link. Il destinatario deve prima verificare quell’indirizzo email e poi inserire la password del link.

## Guide correlate

- [Aggiungere una password a un link di condivisione](/sharing/password-link)
- [Revocare un link di condivisione](/sharing/revoke-link)
- [Provare un link in una finestra privata](/sharing/share-preflight-private-window)
- [Limitare un link a destinatari specifici](/sharing/named-recipients)

---
{
  "articleId": "hc-api-key-revoke",
  "locale": "it",
  "revision": 1,
  "title": "Revocare e sostituire una chiave API",
  "summary": "Identifica una chiave API dal nome e dal prefisso, sostituiscila nell’ordine adatto all’incidente, poi revocala e verifica che il vecchio segreto venga rifiutato.",
  "category": "developers",
  "articleSlug": "revoke-api-key",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts. Il comportamento in produzione per “Revocare e sostituire una chiave API” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "revocare chiave API",
    "ruotare chiave",
    "sostituire credenziale",
    "token compromesso",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "5a31bf75dcd441e7a00a5ba1a6d47d1884c4c4350cc4dc495d7a4d115b54c2ae"
}
---
La revoca di una chiave API invalida quella credenziale senza cambiare la password dell’account, le sessioni del browser o le altre chiavi. Scegli l’ordine della sostituzione in base alla priorità tra continuità e contenimento immediato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" alt="Quattro riquadri mostrano come individuare una chiave API, prepararne la sostituzione, avviarne la revoca irreversibile e attendere cinque minuti prima di verificarne il rifiuto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano come individuare una chiave API, prepararne la sostituzione, avviarne la revoca irreversibile e attendere cinque minuti prima di verificarne il rifiuto. <a class="workflow-map-full" href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Profilo → Chiavi API**, cerca il nome descrittivo del client o il prefisso visibile `dos_····` ed espandi la riga. Confronta **Permesso**, **Protocolli**, **Ambito di accesso**, **Creato**, **Scade** e **Ultimo utilizzo** prima di procedere.
2. Arresta il client o il processo pianificato che usa la chiave. Per una chiave diversa da WordPress, scegli **Duplica le impostazioni**, crea una sostituta con ambito ristretto, copia il segreto mostrato una sola volta, aggiorna il client e verifica sia un’operazione consentita sia una negata prima di revocare la vecchia chiave. Una riga `wp_site` non offre **Duplica le impostazioni**: riconnetti invece il sito tramite il suo plugin WordPress.
3. Se sospetti una fuga, rinuncia alla sovrapposizione: revoca prima la chiave esposta e accetta un’interruzione temporanea. La chiave sostitutiva può usare **Solo lettura**, **Solo caricamento** o **Accesso completo**, protocolli selezionati, ambito di accesso allo spazio di lavoro o alla cartella, intervalli IP, orari attivi e scadenza.
4. Scegli **Revoca** sulla riga esatta. In **Revoca _nome_?**, leggi `Qualsiasi strumento che la usa smetterà subito di funzionare. Questa azione è irreversibile.` e scegli **Revoca**. Il comando elimina definitivamente la riga, ma un’autorizzazione memorizzata nella cache può restare valida per breve tempo dopo la conferma nell’interfaccia.
5. Verifica **Chiave revocata** e `Da ora verrà rifiutato l’accesso agli strumenti che le usano ancora.` Poi dosya avvia l’invalidazione della cache delle chiavi API e di ogni cache delle chiavi di accesso S3 collegate. Un altro ambiente isolato del worker o una cache periferica può continuare a usare un’autorizzazione memorizzata fino alla scadenza della relativa voce.
6. Invia richieste innocue con il vecchio segreto finché l’autenticazione non viene rifiutata, attendendo fino a cinque minuti per la cache delle chiavi API con la durata maggiore. Mantieni fermo il vecchio client durante questo intervallo, poi riprendi solo con la chiave sostitutiva verificata.

Un account gratuito può avere tre chiavi API; il limite assoluto per utente è 20. Le chiavi non possono essere modificate dopo la creazione. La revoca di una chiave `wp_site` scollega anche il sito WordPress, perché è la sua unica credenziale.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Elenco delle chiavi API di dosya con credenziali nominate e comandi di gestione per individuare la chiave corretta da revocare." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Usa nomi descrittivi per revocare con precisione la chiave di un client compromesso o ritirato. <a href="/screenshots/api-key-listed-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La vecchia riga scompare da **Chiavi API**, inizia l’invalidazione della cache e il vecchio segreto viene rifiutato entro cinque minuti. Una sostituzione ordinaria mantiene solo le restrizioni copiate e supera la verifica dei limiti; in una rotazione d’emergenza il vecchio client resta fermo finché non ne verifichi il rifiuto.

**Revoca non riuscita.** lascia incerto l’esito. Ricarica l’elenco: se la riga rimane, arresta il client e riprova; se è assente, prova il vecchio segreto invece di creare altre chiavi sostitutive.

**Non è possibile creare la chiave sostitutiva.** Rimuovi una chiave inutilizzata o passa a un piano superiore quando dosya mostra `The free plan allows 3 API keys. Delete one or upgrade for more.` Il messaggio relativo al limite globale è `Maximum of 20 API keys reached`.

## Guide correlate

- [Creare e gestire una chiave API](/developers/api-key)
- [Scegliere i permessi della chiave](/developers/api-key-scopes)
- [Rispondere ad attività sospette](/account/suspicious-activity)

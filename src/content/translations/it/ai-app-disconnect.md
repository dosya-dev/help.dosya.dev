---
{
  "articleId": "hc-ai-app-disconnect",
  "locale": "it",
  "revision": 1,
  "title": "Scollegare un’app IA",
  "summary": "Revoca un’autorizzazione IA, verifica che l’accesso venga rifiutato dopo un minuto, alla scadenza della cache dei token, e proteggi separatamente chiavi, sessioni o copie conservate.",
  "category": "integrations",
  "articleSlug": "disconnect-ai-app",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/web/src/pages/profile/shared.tsx; apps/web/src/pages/profile/index.tsx; apps/web/src/pages/profile/ai-apps.tsx; apps/web/src/pages/profile/ai-apps.test.tsx; apps/api/src/pages/api/me/ai-connections/index.ts; apps/api/src/pages/api/me/ai-connections/[id].ts; apps/api/src/lib/oauth/connections.ts; apps/api/src/lib/oauth/connections.unit.test.ts; apps/api/src/lib/oauth/token-cache.ts; apps/api/src/lib/oauth/token-cache.unit.test.ts; e apps/api/src/lib/oauth/server.ts. Elenco, revoca e cache di un minuto dei token convalidati verificati nel codice e nei test del repository; nessuna autorizzazione revocata in produzione.",
  "related": [
    "hc-ai-app-connect",
    "hc-sessions"
  ],
  "keywords": [
    "scollegare app IA",
    "revocare accesso app",
    "app collegate",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "c54272846e7b04050cf6454deb2edd928e551d4909e424a1b55a048be2ecd0fd"
}
---
Scollegare l’app elimina una singola autorizzazione OAuth. Un token già convalidato da un’istanza server attiva può continuare a funzionare fino a 60 secondi; scaduta la cache, una nuova convalida fallisce. Scollegare l’app non chiude le sessioni del browser, non revoca le chiavi API, non modifica le altre righe IA e non elimina materiale già copiato fuori da dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" alt="Schema della revoca IA: individua la riga del client e dello spazio di lavoro, scollega l’autorizzazione e verifica il collegamento precedente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verifica sia l’app sia lo spazio di lavoro prima di scegliere **Disconnect**, poi attendi la scadenza della cache dei token convalidati prima della verifica finale dell’accesso. <a class="workflow-map-full" href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-ai-app-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di revocare l’accesso

- Chiedi al client di interrompere le attività in corso se una lettura incompleta potrebbe creare confusione. Un token già convalidato da questa istanza server può essere accettato per non più di 60 secondi dopo la revoca.
- Annota la riga da rimuovere. L’elenco mostra il nome dell’app, il nome dello spazio di lavoro, il tempo trascorso dal collegamento e gli ambiti. Il collegamento più recente compare per primo.
- Salva ciò che ti serve dal client stesso. dosya controlla l’autorizzazione, non la cronologia delle chat, la cache locale, le esportazioni o le copie conservate dall’app.
- Per questa impostazione devi aver effettuato l’accesso con una sessione interattiva. Una chiave API o un token di app collegata non può elencare o amministrare le altre autorizzazioni.

## Passaggi

1. Apri il menu dell’account e scegli **Profilo**.
2. Nel menu del profilo, scegli **App IA collegate**. Il percorso diretto è `/profile/ai-apps`.
3. Trova la riga in cui il nome dell’app e lo spazio di lavoro corrispondono al collegamento da revocare. Se ci sono righe con nomi simili, controlla le etichette **Lettura dei file** e, se presente, **Piano e spazio di archiviazione**.
4. Scegli **Scollega** su quella riga. In questa schermata non c’è una seconda conferma: il clic esegue la revoca.
5. Attendi il messaggio **App scollegata**. Il messaggio indica il client e conferma che non può più leggere lo spazio di lavoro; la pagina ricarica poi l’elenco dei collegamenti.
6. Attendi almeno 60 secondi, poi torna al client IA e riprova una lettura innocua. Il client dovrebbe richiedere una nuova autorizzazione o segnalare che l’accesso non è disponibile.
7. Se il client usa anche una chiave API dosya, apri **Profilo → Chiavi API** e gestisci separatamente quella credenziale. Se temi un accesso non autorizzato, controlla anche **Sessioni** separatamente.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Schermata delle restrizioni delle chiavi API riutilizzabili, distinte da un’autorizzazione OAuth IA scollegata." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Scollegare OAuth non revoca le credenziali create in questa sezione delle chiavi API. Rimuovi una chiave separata solo se lo stesso client è stato configurato anche con essa. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La riga scelta scompare dopo l’aggiornamento dell’elenco, mentre gli altri client e spazi di lavoro restano. Il server ha rimosso l’autorizzazione; quando la cache delle convalide accettate scade entro 60 secondi, i token emessi in precedenza non superano la convalida. dosya registra anche per quello spazio di lavoro un evento di controllo `mcp_grant_revoked` che segnala la riuscita della revoca.

La revoca di questa autorizzazione non può essere annullata. Per ripristinare l’accesso, avvia una nuova richiesta di collegamento nel client IA ed esamina la nuova schermata di consenso. Puoi scegliere accessi facoltativi diversi nella nuova approvazione, ma non puoi recuperare né limitare i dati già ricevuti tramite il vecchio collegamento.

## Se non riesci a scollegare l’app

- **Impossibile scollegare. · Not found** indica che l’autorizzazione non era nell’elenco dell’utente attuale: potrebbe essere già stata rimossa oppure la pagina potrebbe non essere aggiornata. Ricarica la pagina prima di agire su un’altra riga.
- **Could not disconnect right now. Try again in a moment.** viene restituito se il recupero dell’elenco o la revoca presso il fornitore non riesce. Considera la riga attiva finché un nuovo tentativo non riesce e la riga scompare.
- **Impossibile caricare le app collegate.** indica che dosya non ha potuto ottenere l’elenco. In questo caso non mostra volutamente il messaggio di elenco vuoto. Riprova tra poco.
- **Nessuna app IA collegata** compare solo quando il caricamento riesce e restituisce zero autorizzazioni; mostra anche l’indirizzo MCP per un futuro collegamento.
- Se il vecchio client può ancora leggere subito dopo la notifica di conferma, attendi che siano trascorsi più di 60 secondi e prova una nuova lettura. Se l’accesso continua, la causa può essere un’altra riga di collegamento, una chiave API separata, contenuti dei file già nella cache o un altro account dosya.

## Guide correlate

- [Collegare un’app IA](/integrations/ai-app-connect)
- [Controllare le sessioni](/account/sessions)

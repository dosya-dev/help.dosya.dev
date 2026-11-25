---
{
  "articleId": "hc-account-data-export",
  "locale": "it",
  "revision": 1,
  "title": "Richiedere un'esportazione dei dati dell'account",
  "summary": "Richiedi una copia verificata dei dati dell'account, scarica il rapporto e gli archivi ZIP entro sette giorni e rispetta i limiti esatti su codici, archivi, conservazione e nuovi tentativi.",
  "category": "account",
  "articleSlug": "account-data-export",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/account/privacy-section.tsx, apps/web/src/lib/data-rights.ts, apps/api/src/pages/api/me/data/index.ts, apps/api/src/pages/api/me/data/verify.ts e apps/api/src/lib/account/export/constants.ts il 2026-10-14. L'interfaccia in produzione non è stata provata.",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "esportazione dati account",
    "privacy e accesso account",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "8b36e26367ecb04636699785d4f2bc355a988a52ad829717934434e049a5b0bd"
}
---
Da una sessione del browser connessa, apri **Profilo → Privacy → Ottieni una copia dei tuoi dati**. Una chiave API non può consultare o avviare questa richiesta per l'account.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/account-data-export-workflow-map-2026-10-14.webp" alt="Controlli Privacy con Request it, conferma del codice a sei cifre, preparazione dell'esportazione e download del rapporto e degli ZIP entro sette giorni." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Nella sezione Privacy, la sequenza va da Request it a Confirm, poi al rapporto, al manifest e agli archivi numerati, che scadono dopo sette giorni. <a class="workflow-map-full" href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-light-href="/screenshots/account-data-export-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/account-data-export-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Scegli **Richiedi**. dosya registra una richiesta di accesso con scadenza di risposta di 30 giorni e invia via email un codice di conferma a sei cifre.
2. Inserisci il codice in **Ti abbiamo inviato un codice via email**, poi scegli **Conferma**. Il codice è valido per 15 minuti, può essere reinviato al massimo una volta ogni 60 secondi e viene invalidato dopo cinque tentativi errati.
3. Lascia aperta la pagina mentre compare **Your code was accepted and we are putting your copy together**. Se la preparazione rimane bloccata per 15 minuti, viene segnata come non riuscita e compare **Riprova**.
4. Scarica il rapporto leggibile, il manifest e tutti gli archivi ZIP numerati mostrati. I download scadono sette giorni dopo la creazione.
5. Se richiedi di nuovo la copia entro un'ora, dosya restituisce la stessa copia senza riesaminare l'account.

Il rapporto contiene i record dell'account e degli spazi di lavoro e dati strutturati in formato JSON/CSV. Gli archivi contengono i file che hai caricato, se i permessi ne consentono il download. La pianificazione degli archivi si ferma a 50.000 file; gli archivi sono suddivisi ogni 5.000 voci o 4 GiB e si conservano al massimo 10.000 record di attività recenti. Se la consegna è incompleta, la richiesta resta aperta e indica cosa manca.


<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Campi del profilo per verificare l'account connesso a cui sarà associata la richiesta dei dati personali." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Controlla l'email del profilo prima di richiedere la copia, perché l'esportazione completata appartiene a quell'account autenticato. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il pannello Privacy registra la richiesta e la scadenza. Quando la risposta è pronta, puoi scaricare il rapporto e le parti di archivio disponibili fino alla scadenza. La richiesta della copia non modifica file, impostazioni o sessioni.

Se compare **That code is not correct**, inserisci di nuovo il codice corrente prima del quinto tentativo errato. Se compare **That code has expired. Request a new one.**, usa **Inviami un codice** dopo il conto alla rovescia. Conserva il record della richiesta mostrato quando un'esportazione è scaduta: il registro legale rimane anche se i link di download scompaiono.

## Guide correlate

- [Esaminare le sessioni attive](/account/sessions)
- [Eliminare un account](/account/delete-account)

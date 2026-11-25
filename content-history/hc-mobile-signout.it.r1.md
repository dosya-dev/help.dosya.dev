---
{
  "articleId": "hc-mobile-signout",
  "locale": "it",
  "revision": 1,
  "title": "Uscire dall’account e cancellare i dati su mobile",
  "summary": "Esci da dosya su mobile, scopri il tentativo di revoca sul server entro quattro secondi e la pulizia locale, poi verifica che l’account successivo non trovi dati precedenti.",
  "category": "account",
  "articleSlug": "mobile-signout",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/auth/authStore.ts, apps/mobile/src/auth/api.ts, apps/mobile/src/auth/purge.ts, apps/mobile/app/_layout.tsx e ai test di uscita e pulizia. Nessuna sessione di produzione è stata revocata.",
  "related": [
    "hc-mobile-signin",
    "hc-sessions"
  ],
  "keywords": [
    "uscita account mobile",
    "sicurezza account mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "a8b3b45a543ccea4b226d9bb104eb82c8ee7a6be9b4308ca0e2f82b76e9476b0"
}
---
**Esci** avvia una sequenza di uscita con tempo limitato prima di mostrare la schermata di accesso, poi pianifica una pulizia locale estesa affinché un altro account non erediti dati in cache.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" alt="Sequenza di uscita su mobile: rimozione della registrazione push, revoca sul server con tempo limitato, rimozione dei token e pulizia locale dell’account." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’uscita si completa localmente anche se la rete non può confermare la revoca sul server. <a class="workflow-map-full" href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Completa o interrompi consapevolmente i caricamenti attivi e annota la configurazione della copia di sicurezza che servirà più tardi. L’uscita cancella dal dispositivo lo stato dei trasferimenti in coda e persistenti.
2. Apri **Impostazioni** e verifica l’email nella scheda account.
3. Scorri fino a **Esci** e toccalo. L’interfaccia mobile attuale non ha una finestra di conferma.
4. dosya concede agli hook registrati prima dell’uscita fino a **3 secondi** per rimuovere la registrazione push mentre il token di accesso è ancora valido.
5. Poi invia l’ultimo token di refresh salvato a `/api/auth/mobile/logout` e attende al massimo **4 secondi** per la revoca sul server. Se il telefono è offline, il tempo scade o il server restituisce un errore, l’uscita avviene comunque.
6. Verifica che l’app torni a **Bentornato** (o alle schermate di benvenuto mostrate una volta per dispositivo su una nuova installazione).

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Vista dell’identità del profilo dosya per verificare l’account prima di uscire su mobile." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Controlla l’email dell’account prima di usare Esci e avviare la pulizia locale irreversibile. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

I token locali e le risposte API in cache vengono cancellati prima della schermata di accesso. Quando possibile, la pulizia interrompe audio e copia di sicurezza, annulla i caricamenti in background e cancella code dei caricamenti, selezione dello spazio di lavoro attivo, registro, cronologia e impostazioni delle copie, stato dei contatti, cronologia CarPlay, sessione Vault e cache decifrata, byte dei file, cache immagini, configurazione iniziale dell’account e posizione File iOS collegata. Restano tema, preferenza biometrica, impostazioni di visualizzazione del lettore e indicazione di accesso **Ultimo utilizzo** del dispositivo.

Quando il server è raggiungibile, l’uscita revoca questa sessione mobile e la sessione figlia collegata del fornitore File. Non elimina l’account dosya, gli spazi di lavoro, i file nel cloud, le condivisioni o le sessioni indipendenti di altri dispositivi.

## Risultato previsto

La schermata di accesso sostituisce l’interfaccia dell’account, il dispositivo non ha più token locali utilizzabili e un altro account che accede in seguito parte senza lo stato dello spazio di lavoro precedente in cache.

## Risoluzione dei problemi

**Il telefono era offline.** L’uscita locale si completa comunque. Poiché il tentativo di revoca sul server potrebbe essere fallito, usa la pagina web di gestione delle sessioni quando torni online per revocarle centralmente, se necessario.

**Le preferenze della copia di sicurezza sono sparite dopo il nuovo accesso.** Sono state cancellate durante la pulizia locale descritta. Scegli di nuovo destinazioni, cartelle, regole di rete e permesso per le foto secondo necessità; le copie già caricate nel cloud restano salvate.

**L’app sembra disconnessa dopo un avvio con portachiavi bloccato.** Un avvio in background può impedire temporaneamente la lettura dell’archivio sicuro. Non viene registrata un’uscita esplicita né vengono cancellati i dati dell’account; sblocca o riavvia il dispositivo prima di presumere che la sessione sia stata revocata.

## Guide correlate

- [Accedere di nuovo dopo la pulizia locale](/account/mobile-sign-in)
- [Esaminare le sessioni attive](/account/sessions)

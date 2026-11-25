---
{
  "articleId": "hc-share-recipient-password",
  "locale": "it",
  "revision": 1,
  "title": "Inserisci in sicurezza la password di un link di condivisione",
  "summary": "Inserisci la password fornita dal mittente, risolvi gli errori di rete e i blocchi e scopri come funzionano l’autorizzazione del browser per 30 minuti e la privacy nel blocco completo.",
  "category": "sharing",
  "articleSlug": "share-recipient-password",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente rispetto al comportamento del codice corrente il 2026-10-14; la versione distribuita in produzione non è stata verificata. Fonti: src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/share/apply-update.ts. Correzione circoscritta verificata il 2026-10-23 rispetto a src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts e apps/api/src/lib/share/apply-update.ts. Allineati la consegna ZIP delle raccolte e il recupero dagli errori di rete: l’assenza di risposta non prova che la richiesta non sia stata elaborata e il cambio password non azzera il limite indipendente per token e IP. La data della revisione completa e le acquisizioni esistenti mantengono l’ambito originario. Nessuna azione del destinatario eseguita in produzione.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "password destinatario condivisione",
    "accesso destinatario link di condivisione",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "763f66b10734627a22a5f10f4ac22999261f79c29fb50a3e906e7a6fd663b77e"
}
---
L’accesso con password è indipendente da un account dosya. La pagina rimuove gli spazi iniziali e finali, limita i tentativi e autorizza il browser corrente per 30 minuti dopo lo sblocco.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: verifica della richiesta di password, ricezione separata della password, prevenzione del blocco dopo cinque tentativi e controllo della sessione sbloccata di 30 minuti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Inserisci la password ricevuta separatamente senza tentativi ripetuti, poi verifica che il contenuto sia quello previsto mentre il browser è autorizzato. <a class="workflow-map-full" href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. In **Questo file è protetto da password** o **This file is fully locked**, verifica che il marchio corrisponda al mittente. La modalità di blocco completo nasconde intenzionalmente i dettagli del file fino allo sblocco.
2. Ottieni la password tramite il canale separato concordato con il mittente. Incollala in **Password**; la pagina rimuove gli spazi iniziali e finali.
3. Scegli **Sblocca** una volta. Se la password è errata, compare **Password errata** o il messaggio alternativo **La password non è corretta.** **Could not reach the server. Try again.** significa che la risposta non è stata completata o letta; non prova che il server non abbia elaborato il tentativo. Controlla la connessione prima di riprovare una sola volta.
4. Non andare per tentativi. dosya consente cinque tentativi di password per token di condivisione e IP in 15 minuti; cinque errori consecutivi bloccano il link stesso per 15 minuti.
5. Se compare **Too many attempts, try again later.**, attendi la fine del blocco oppure chiedi al mittente di aggiornare la password su mobile. Il cambio password azzera il blocco dei tentativi di sblocco memorizzato sul link, ma non il limite separato per token e IP.
6. Dopo lo sblocco, verifica che il contenuto sia quello previsto. dosya salva nel browser un cookie firmato valido per 30 minuti, quindi se aggiorni la pagina non devi inserire di nuovo la password fino alla scadenza; in una nuova finestra privata devi sbloccare di nuovo il link.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Richiesta di password al destinatario prima di mostrare la condivisione protetta." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Inserisci qui la password ricevuta separatamente; un link con blocco completo nasconde intenzionalmente i metadati del file prima dello sblocco. <a href="/screenshots/password-recipient-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

La password corretta mostra la condivisione prevista e concede l’accesso temporaneo solo a quel browser; dopo errori ripetuti, viene indicato un blocco di 15 minuti.

**I link limitati e protetti da password richiedono la verifica email prima della richiesta di password.**
**Non includere mai la password in una segnalazione né inviarla nello stesso messaggio dell’URL di condivisione.**

## Guide correlate

- [Aprire un link non disponibile](/sharing/unavailable-link)
- [Usare la verifica del destinatario](/sharing/share-recipient-verification)

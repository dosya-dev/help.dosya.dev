---
{
  "articleId": "hc-share-recipient-verification",
  "locale": "it",
  "revision": 1,
  "title": "Usare un codice di verifica del destinatario",
  "summary": "Usa il codice email a sei cifre di una condivisione privata, considerando i 10 minuti indicati nell’email e i 15 minuti effettivi di accettazione del server.",
  "category": "sharing",
  "articleSlug": "share-recipient-verification",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/mobile/app/s/[token].tsx, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/email.ts, apps/api/src/lib/auth.ts, apps/api/src/pages/api/share/[token]/request-code.ts e apps/api/src/pages/api/share/[token]/verify-code.ts. Stato in produzione: nessun codice richiesto.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "verifica destinatario condivisione",
    "codice accesso file condiviso",
    "codice condivisione privata",
    "condivisione file sicura"
  ],
  "sourceRevision": 6,
  "sourceHash": "3713bf8eacac70188d6c0619652d3379e485f96ea9a26dc0f8bfca0149916204"
}
---
Una condivisione privata dosya si apre solo dopo che il visitatore dimostra di controllare un indirizzo invitato al link. Il server mantiene utilizzabile il codice a sei cifre per 15 minuti e una verifica riuscita concede accesso a questo browser o app per 30 minuti. Non serve un account dosya.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" alt="Procedura destinatario del link privato: inserimento dell’email invitata, codice a sei cifre e file condiviso sbloccato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa rapidamente l’indirizzo invitato e il codice più recente; l’email indica 10 minuti, mentre la verifica del server ne consente attualmente 15. <a class="workflow-map-full" href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-verification-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di inserire un codice

Questa verifica compare solo per un link creato con **Solo queste persone possono aprirlo**. Inserisci l’indirizzo invitato esatto; dosya confronta un valore normalizzato in minuscolo. La risposta alla richiesta indica sempre **If that address was invited, a code is on its way.** sia che l’indirizzo sia nell’elenco sia che non lo sia, quindi non rivela la lista del mittente.

Una nuova richiesta sostituisce il codice precedente ancora valido. Ogni codice emesso consente cinque tentativi errati. Le richieste di codice sono limitate a cinque per link e IP del visitatore in 15 minuti, mentre gli invii di verifica sono limitati a dieci nello stesso intervallo. Questi limiti degli endpoint sono separati dal massimo di cinque codici errati.

## Passaggi

1. Apri l’URL della condivisione privata. Su mobile la schermata indica **Questo link è solo per te**.
2. Inserisci l’indirizzo a cui il mittente ha inviato la condivisione e scegli **Inviami un codice**.
3. Cerca l’email con oggetto **Your dosya.dev access code**. Indica il mittente o l’elemento condiviso quando disponibili. Attualmente il messaggio dice che il codice scade dopo 10 minuti, mentre il server lo conserva e accetta per 15 minuti.
4. Torna alla stessa pagina di condivisione e digita il valore attuale a sei cifre nel campo del codice.
5. Scegli **Verifica**. dosya aggiorna la condivisione dopo aver impostato l’autorizzazione del destinatario per quello specifico URL.
6. Se il link ha anche una password, completa la richiesta separata **Password obbligatoria**.
7. Apri o scarica il file secondo i permessi. Le condivisioni di sola visualizzazione non offrono download anche dopo una verifica riuscita dell’identità.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Vista attività del link riservato con destinatari invitati segnati Verified o Not opened dopo l’uso del codice email." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Un codice valido segna l’indirizzo invitato come verificato per il proprietario, mentre le singole righe del registro accessi restano anonime. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risolvere problemi di verifica

- **That code is not correct** consuma uno dei cinque tentativi. Controlla il messaggio più recente e ridigita tutte le sei cifre.
- **That code has expired. Request a new one.** indica che sono trascorsi più di 15 minuti; torna al passaggio dell’indirizzo e richiedi un nuovo valore.
- **Too many incorrect codes. Request a new one.** compare dopo il quinto tentativo errato e richiede un nuovo codice.
- **Request a new code to continue** indica che non è salvato alcun codice attivo per quel destinatario.
- **Could not send the code. Try again shortly.** indica che la consegna email è fallita; attendi prima di richiedere ancora.
- Una risposta di limitazione richiede di attendere il periodo indicato. Clic ripetuti non prolungano il vecchio codice.

Una verifica riuscita registra l’indirizzo come verificato e invia al creatore della condivisione un evento nell’app che identifica l’email invitata che ha superato il controllo. L’autorizzazione di accesso scade dopo 30 minuti, quindi una visita successiva può richiedere un altro codice anche se l’elenco del proprietario mostra ancora **Verificato**.

La durata di 10 minuti indicata nell’email e quella di 15 minuti sul server attualmente non coincidono. Tra i minuti 11–15 il codice più recente può ancora riuscire se restano tentativi e il link è disponibile. Richiederne un altro lo sostituisce subito e, dopo i 15 minuti di validità sul server, si applica l’errore di codice scaduto.

## Risultato previsto

L’elemento condiviso si carica solo dopo che il codice attuale della casella invitata è stato verificato. Gli indirizzi non invitati non ottengono accesso, i codici esauriti o scaduti falliscono e il solo URL inoltrato resta insufficiente.

## Guide correlate

- [Creare un link](/sharing/create-link)
- [Leggere l’attività del link](/sharing/link-activity)

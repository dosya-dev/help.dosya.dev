---
{
  "articleId": "hc-mobile-share",
  "locale": "it",
  "revision": 1,
  "title": "Condividere un file dosya dal telefono",
  "summary": "Crea un link dosya protetto su iPhone o Android, verifica le impostazioni effettive e invia l’URL a un’altra app tramite il pannello di condivisione del sistema.",
  "category": "sharing",
  "articleSlug": "mobile-share",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente sul codice sorgente il 2026-10-14 rispetto a apps/mobile/src/share/CreateShareSheet.tsx, apps/mobile/src/share/expiry.ts, apps/mobile/src/share/api.ts e apps/api/src/lib/share/create.ts. Stato in produzione: nessun link reale creato o inviato.",
  "related": [
    "hc-create-link",
    "hc-password-link",
    "hc-unavailable-link"
  ],
  "keywords": [
    "condividere dal telefono",
    "link di condivisione mobile",
    "inviare file dal telefono",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "1200fc541dd8f6361752ca40bd249fb6ea9a04a5560d9ccf671aa2e67d611c02"
}
---
L’app dosya per iPhone e Android crea prima l’URL con accesso controllato. Il pulsante finale **Condividi** passa poi l’URL al pannello di condivisione del telefono. Messaggi, Mail o un’altra app scelta ricevono un link, non una seconda copia del file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-share-workflow-map-2026-10-14.webp" alt="Sequenza di condivisione mobile dal comando Share del file dosya alla scelta delle impostazioni del link e al pannello di condivisione di iPhone o Android." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crea l’URL con le sue regole in dosya prima di scegliere la conversazione o l’app con cui inviarlo. <a class="workflow-map-full" href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-share-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-share-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Requisiti e opzioni

Il tuo ruolo nello spazio di lavoro deve avere **Crea link di condivisione** e il file deve trovarsi nella parte dello spazio di lavoro accessibile a quel ruolo. Un amministratore può disattivare i link di condivisione, richiedere una password di almeno otto caratteri o imporre una durata massima. Chi crea link con il piano gratuito può averne cinque attivi; se la durata richiesta supera sette giorni, viene ridotta a sette giorni.

La scheda mobile **Ottieni link** offre **1 ora**, **24 ore**, **7 giorni**, **30 giorni**, **90 giorni**, **Scegli una data** e **Mai**. Se lo spazio di lavoro ha una durata predefinita, questa è preselezionata; altrimenti l’app parte da sette giorni. Un limite massimo dello spazio di lavoro o del piano gratuito può anticipare la scadenza salvata rispetto all’opzione richiesta.

I controlli facoltativi includono **Proteggi con password**, **Solo lettura, senza download**, **Rimuovi metadati delle foto** e **Limite di download**. Un limite deve essere un numero intero di almeno 1. La sola lettura nasconde il comando di download e mostra anteprime delle immagini ridotte, ma i contenuti visibili sullo schermo possono comunque essere acquisiti.

## Passaggi

1. Apri il file o la cartella desiderati nell’app mobile dosya e tocca **Condividi**.
2. Lascia selezionato **Ottieni link**. Usa **Invia per email** solo se vuoi che sia dosya a inviare email ai destinatari.
3. In **Scade**, scegli un’opzione predefinita, **Scegli una data** o **Mai**. Controlla il valore predefinito dello spazio di lavoro prima di modificarlo.
4. Attiva la protezione adatta all’invio. Se **Proteggi con password** è attivo, inserisci almeno otto caratteri; se usi **Limite di download**, inserisci un numero intero pari o superiore a 1.
5. Tocca **Crea un link**. Attendi la conferma **Link attivo**, che riepiloga scadenza, password, sola lettura e trattamento dei metadati.
6. Usa **Copia** per incollare tu l’indirizzo, scansiona il codice QR mostrato per consegnarlo di persona oppure tocca **Condividi** per aprire il pannello di condivisione iOS o Android.
7. Scegli lì l’app di destinazione e il destinatario. Se annulli il pannello di sistema, il link dosya rimane attivo anche se non hai inviato alcun messaggio.
8. Tocca **Fatto** dopo che l’app di destinazione ha accettato l’URL.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Schermata di disponibilità dell’app dosya per dispositivi mobili con le opzioni di download separate per iPhone e Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>La stessa procedura per creare link nell’app è disponibile nelle versioni pubblicate per iPhone e Android. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Se la creazione viene rifiutata

- **Inserisci una password o disattiva la protezione con password.** compare quando la protezione è attiva ma il campo è vuoto; un valore più breve restituisce **Password must be at least 8 characters**.
- **Il limite di download deve essere un numero intero pari o superiore a 1.** rifiuta zero, numeri decimali e testo non numerico.
- **Scegli una data di scadenza per il link o seleziona una delle opzioni predefinite.** indica che non è stata salvata una data per l’opzione calendario.
- **Share links are disabled for this workspace** richiede che un amministratore modifichi le regole di condivisione dello spazio di lavoro.
- **The free plan allows 5 active share links at a time. Revoke one, let one expire, or upgrade for unlimited links.** indica che la creazione del link si è fermata prima dell’apertura del pannello di condivisione del sistema.

## Risultato previsto

dosya mostra **Link attivo** e l’app di destinazione riceve lo stesso URL mostrato accanto al codice QR. Il destinatario ottiene solo l’accesso consentito dalle impostazioni salvate del link per scadenza, password, download e metadati.

## Guide correlate

- [Creare un link di condivisione](/sharing/create-link)
- [Aggiungere una password](/sharing/password-link)
- [Risolvere i problemi dei link non disponibili](/sharing/unavailable-link)

---
{
  "articleId": "hc-share-revoke-after-delivery",
  "locale": "it",
  "revision": 1,
  "title": "Revocare un link di condivisione dopo la consegna",
  "summary": "Controlla la cronologia di accesso di un link consegnato, revocalo da Condivisi e scopri l’interruzione permanente per i destinatari e il registro conservato.",
  "category": "sharing",
  "articleSlug": "share-revoke-after-delivery",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/mobile/app/shares/[id].tsx e apps/api/src/pages/api/shares/[id]/revoke.ts. Stato in produzione: nessun URL revocato. Controllo circoscritto del codice il 2026-10-23 rispetto a apps/api/src/pages/api/shares/[id]/revoke.ts e apps/web/src/pages/share-analytics.tsx: la revoca viene registrata nel repository prima della risposta di successo, mentre il client può segnalare un errore della richiesta senza dimostrare che la scrittura non sia avvenuta. Distinto il rifiuto esplicito da una risposta incerta e richiesta una nuova verifica dell’URL esatto e dello stato. Data originale di revisione dell’intero articolo mantenuta; nessun URL live revocato.",
  "related": [
    "hc-create-link",
    "hc-password-link"
  ],
  "keywords": [
    "revocare link condivisione",
    "interrompere condivisione file",
    "disattivare link consegnato",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "4aeec7ecc6e714ddce83cdb60713c92af152190612be784bab1d7afaabcce7c3"
}
---
Revoca un link quando la consegna è terminata, lo ha ricevuto il pubblico sbagliato o l’accesso deve cessare prima della scadenza. La revoca è definitiva: lo stesso URL non può essere ripristinato, anche se la cronologia degli accessi rimane disponibile ai membri autorizzati dello spazio di lavoro.

<figure class="help-screenshot"><a href="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp"><img src="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp" alt="Sequenza di chiusura di un link consegnato: controllo degli accessi, conferma Revoke e vecchio URL che restituisce Gone." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Esamina prima il registro delle attività, poi usa il comando irreversibile solo sul link la cui consegna deve terminare. <a href="/screenshots/share-revoke-after-delivery-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Regole di permesso e ambito

Il creatore può revocare il proprio link se il ruolo include **Visualizza i tuoi link condivisi**. Un ruolo con **Visualizza tutti i link condivisi** può interrompere il link di un collega. La sola appartenenza allo spazio di lavoro non basta e un membro limitato a un sottoalbero di cartelle non può gestire una destinazione esterna. Le destinazioni nascoste possono far apparire **Share link not found** senza rivelarne l’esistenza.

La revoca è disponibile nell’elenco web **Condivisi**, nella pagina web delle statistiche del link e nei dettagli del link su mobile. Le due finestre di conferma web usano **Revoca** o **Revoca link**; mobile chiede **Revocare il link?**.

## Passaggi

1. Apri **Condivisi** e usa **Da me**, i filtri di stato e il nome del file per individuare l’URL consegnato.
2. Scegli la riga per esaminare le statistiche e decidere se la consegna è completata. Controlla **Accessi**, **Aperture** e **Download**; il registro elenca gli eventi dai più recenti.
3. Verifica nome del file e stato del link mostrati. Non revocare una consegna attiva con nome simile.
4. Nell’elenco web premi l’azione **Revoca il link di condivisione** sulla riga; dalle statistiche usa **Revoca link**. Nei dettagli mobile tocca **Revoca**.
5. Leggi l’avviso: tutti i possessori del link perdono subito l’accesso e l’operazione è irreversibile.
6. Conferma **Revoca**, poi attendi **Link revocato — Il link di condivisione non funziona più.** sul web o **Revocato** su mobile.
7. Apri il vecchio URL in una finestra senza accesso effettuato. L’endpoint del destinatario ora restituisce `410 Gone`; creare un altro link in seguito produce un indirizzo diverso.

<figure class="help-screenshot"><a href="/screenshots/share-links-overview-2026-10-13.webp"><img src="/screenshots/share-links-overview-2026-10-13.webp" alt="Panoramica Shared di dosya con stati attivi e revocati e comando di revoca sulla riga di un link consegnato." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa stato e nome della destinazione insieme prima di avviare l’azione distruttiva sulla riga. <a href="/screenshots/share-links-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Dopo la revoca

Il destinatario perde subito anteprime e download, anche se restavano tempo o download disponibili. Il record delle statistiche rimane visibile, il grafico può segnare la data di revoca e il registro accessi rimane. Per questo la revoca permette di conservare le evidenze dopo la consegna.

**Already revoked** con stato 409 indica che un’altra sessione ha completato prima l’azione. **You don't have permission to revoke this share link** indica che il ruolo non ha l’accesso necessario ai propri link o a tutti. **Associated resource not found** indica che la destinazione necessaria per l’autorizzazione è stata rimossa. Un rifiuto esplicito del server lascia il link invariato da quella richiesta. Se la risposta è persa o incerta, la revoca potrebbe essere già riuscita: riapri l’URL esatto in una nuova finestra senza accesso e aggiorna il suo stato in Condivisi prima di riprovare.

## Risultato previsto

Il record in Condivisi mostra **Revocato**, l’URL precedente risponde `410 Gone` e aperture e download precedenti restano consultabili dai membri che possono ancora vedere le statistiche del link.

## Guide correlate

- [Creare un link di condivisione](/sharing/create-link)
- [Aggiungere una password](/sharing/password-link)

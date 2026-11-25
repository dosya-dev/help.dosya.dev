---
{
  "articleId": "hc-desktop-vcard-preview",
  "locale": "it",
  "revision": 1,
  "title": "Visualizzare l’anteprima di una vCard nell’app desktop",
  "summary": "Esamina uno o più contatti nell’anteprima VCF, cerca nei campi interpretati, copia i valori esatti e scopri quando i link esterni condividono dati.",
  "category": "desktop",
  "articleSlug": "desktop-vcard-preview",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-14 rispetto a apps/desktop/src/renderer/components/files/VCardView.tsx, apps/desktop/src/renderer/lib/vcard.ts, apps/desktop/src/renderer/lib/file-type.ts e apps/desktop/src/main/index.ts. Verificati instradamento VCF/VCard, analisi nel renderer, campi di ricerca per più contatti, conferma di copia di 1,2 secondi, regole HTTP/HTTPS per link esterni e stati esatti di caricamento ed errore. Non è stato trovato un test desktop dedicato alle vCard; il comportamento in produzione non è stato riprovato.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "anteprima vcard desktop",
    "visualizzatore file desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "6610e81e88e776fa395a2e560a39c00bb9f81c76d8e951521705bd6bf80de754"
}
---
Il visualizzatore vCard recupera un file `.vcf` o `.vcard` e ne interpreta i contatti nel renderer desktop. Consultare o cercare è di sola lettura e non importa i contatti in una rubrica.

<figure class="help-screenshot"><a href="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp" alt="Anteprima vCard con ricerca tra contatti, dettagli interpretati, azioni di copia e link esterni." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schede dei contatti interpretati restano di sola lettura; copia negli appunti e link esterni hanno effetti distinti sulla privacy. <a href="/screenshots/desktop-vcard-preview-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Apri un file di contatti che hai il permesso di vedere. Tratta i dettagli come sensibili: la copia mette il valore esatto negli appunti di sistema e l’apertura di una mappa o di un sito può comunicarlo a un servizio esterno.

## Procedura

1. Apri il file e attendi mentre viene mostrato **Caricamento contatto…**.
2. Controlla nome, qualifica professionale, organizzazione, numeri di telefono, indirizzi email e postali, siti web, data di nascita, nota e foto incorporata della scheda scelta, se presenti.
3. Se il file contiene più contatti, usa **Cerca contatti**. La ricerca controlla nome completo, email, telefono e organizzazione; se non ci sono risultati mostra **Nessun risultato**.
4. Scegli un indirizzo per aprire la destinazione HTTP/HTTPS di Google Maps oppure un sito per aprirlo nel browser di sistema. Le regole di navigazione desktop bloccano le destinazioni `tel:` e `mailto:`: usa il pulsante di copia del telefono o dell’email invece di aspettarti l’avvio di un’app per chiamate o posta.
5. Usa il pulsante di copia del campo quando ti serve il valore letterale. Il segno di conferma resta per circa **1,2 secondi**.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Navigatore file desktop dosya per scegliere il VCF sorgente senza importarlo come contatti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Consultare questo file non crea voci nella rubrica né una nuova versione dosya. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Google Maps riceve l’indirizzo inserito nel suo URL e i siti web ricevono una normale visita dal browser. Cancella poi gli appunti se i dati copiati non devono rimanere disponibili alle altre applicazioni locali.

## Risultato previsto

Il visualizzatore separa ogni contatto interpretato e mostra solo i campi presenti nel file. L’anteprima non crea file dosya, contatti o versioni.

## Risoluzione dei problemi

**“Impossibile leggere questo file di contatti.”** indica che la richiesta dei dati grezzi o l’analisi della vCard non è riuscita. Verifica che il file archiviato contenga testo vCard valido e che la sessione possa accedervi, poi riapri l’anteprima.

Se mancano dettagli attesi, esamina il sorgente in un altro strumento vCard; il visualizzatore non può mostrare un campo assente o malformato nella scheda caricata.

Se scegli un numero di telefono o un indirizzo email e non succede nulla, la causa è la restrizione della navigazione esterna dell’app desktop. Passa sulla riga e scegli **Copia** per usare il valore in un’altra app.

## Guide correlate

- [Installare l’app desktop](/desktop/install-and-sign-in)
- [Visualizzare l’anteprima dei file](/files/preview-files)

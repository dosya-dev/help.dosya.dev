---
{
  "articleId": "hc-preview-vcard-contact",
  "locale": "it",
  "revision": 1,
  "title": "Visualizzare l’anteprima di un file di contatti vCard",
  "summary": "Visualizza uno o più contatti vCard, verifica i campi interpretati, modifica in sicurezza i valori supportati e conserva i dati non mostrati salvando una nuova versione.",
  "category": "files",
  "articleSlug": "preview-vcard-contact",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato localmente rispetto a apps/web/src/components/vcard-viewer.tsx, apps/web/src/lib/vcard.ts, apps/web/src/lib/vcard.test.ts e apps/mobile/src/contacts/vcardFile.ts. Non sono stati modificati file di contatti né eseguite azioni in produzione.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "anteprima contatto vcard",
    "anteprime documenti e dati",
    "Guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8411ec110a9e96d192f2b3a15c8de6d4b4f79e8f8e5ec241d451302515f9ed49"
}
---
dosya riconosce i file con estensione VCF o vCard prima del visualizzatore di testo generico. La vista contatti web interpreta una o più schede e può mostrare nomi, organizzazione, qualifica, telefoni, email, indirizzi, URL, compleanno, note e foto incorporata.

<figure class="help-screenshot"><a href="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp"><img src="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp" alt="Flusso di anteprima vCard con ricerca dei contatti, campi interpretati, modifica, salvataggio e conferma della nuova versione." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Controlla i campi interpretati prima di scegliere la modifica: il salvataggio carica una nuova versione del file di contatti. <a href="/screenshots/preview-vcard-contact-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Prima di iniziare

- Verifica spazio di lavoro attivo, nome del file e versione scelta. La sola anteprima è in lettura; **Salva** nell’editor dei contatti sostituisce il contenuto corrente con una nuova versione del file.
- Tratta numeri di telefono, indirizzi, note, compleanni e foto incorporate come dati personali. Aprire i link può trasmettere informazioni all’app di telefono, posta, mappe o browser.
- Su mobile una vCard viene interpretata nell’interfaccia contatti solo se non supera 5 MiB; i file più grandi evitano l’analisi sincrona dei contatti. Il visualizzatore web recupera il contenuto vCard e non applica quel limite mobile.

## Passaggi

1. Apri il file VCF o vCard da **File** e attendi che **Caricamento contatto…** scompaia.
2. Per un file con più contatti usa **Cerca contatti**. La ricerca confronta nome visualizzato, email, telefono o organizzazione e mostra **Nessun risultato** se il filtro non restituisce risultati.
3. Scegli un contatto e confronta nome visibile, organizzazione o qualifica, telefoni, email, indirizzo, URL, compleanno, nota e foto con la fonte attesa.
4. Usa un link a telefono, email, mappa o URL solo dopo averne verificato la destinazione. Passa sul campo e scegli **Copia** se ti serve invece il valore letterale.
5. Per cambiare i campi supportati scegli **Modifica**. La modifica web comprende righe **Nome**, **Telefono** e **Email**, con tipi di telefono cellulare, casa, lavoro, principale, fax o altro e tipi email casa, lavoro o altro.
6. Scegli **Salva**. In caso di successo compaiono **Salvato** e **Contatto salvato come nuova versione.** Indirizzo, organizzazione, note, foto e altre proprietà non toccate sono conservati nella vCard serializzata.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Cornice del visualizzatore dosya per verificare nome e versione della vCard scelta prima di modificare i contatti." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa i dati identificativi nel visualizzatore per evitare di modificare una copia di sicurezza di contatti con lo stesso nome in un’altra cartella o versione. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Errori e recupero

**Impossibile leggere questo file di contatti.** appare se il download non riesce o l’analisi non trova voci vCard riconoscibili. Scarica l’originale e cerca `BEGIN:VCARD`. Il corrispondente `END:VCARD` è standard ma non obbligatorio per questo visualizzatore: una scheda iniziata e non terminata è accettata se contiene almeno una proprietà delimitata dai due punti; un blocco chiuso vuoto `BEGIN:VCARD`/`END:VCARD` è riconosciuto come scheda senza nome.

L’inizializzazione del salvataggio può segnalare **Impossibile salvare.** con **Impossibile avviare il caricamento.**; il caricamento può invece indicare **Impossibile salvare**. Il contatto visualizzato resta invariato se una delle richieste fallisce. Dopo un salvataggio riuscito usa **Versioni** se devi esaminare o ripristinare la versione precedente del file.

## Risultato previsto

dosya mostra i contatti e i campi previsti senza importarli nella rubrica del dispositivo. Una modifica riuscita crea una nuova versione cloud recuperabile, conservando i campi non esposti dall’editor.

## Guide correlate

- [Visualizzare l’anteprima dei file](/files/preview-files)
- [Esaminare un archivio](/files/archive-preview)

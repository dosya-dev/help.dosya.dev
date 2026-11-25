---
{
  "articleId": "hc-desktop-one-off-upload",
  "locale": "it",
  "revision": 1,
  "title": "Caricare da desktop senza creare una coppia di sincronizzazione",
  "summary": "Scegli una cartella dello spazio di lavoro nella pagina Carica dell’app desktop, trascina o cerca file o cartelle e verifica il completamento senza creare un collegamento continuo alla cartella locale.",
  "category": "desktop",
  "articleSlug": "upload-without-sync",
  "status": "published",
  "lastReviewed": "2026-11-11",
  "verification": "Verificata la pagina nativa Carica dell’attuale app desktop macOS con ambiente isolato API/D1/R2 locale il 2026-10-12. Un esempio testuale di 31 byte è stato caricato nella radice scelta e ha raggiunto lo stato Complete nella coda. Scelta della destinazione, ripetizione, pausa, annullamento, soglia multipart e annullamento al cambio di spazio sono stati esaminati nel codice; il caricamento di cartelle è stato esaminato nel codice il 2026-11-10 rispetto a apps/desktop/src/renderer/pages/UploadPage.tsx e apps/desktop/src/renderer/lib/dropped-entries.ts. Windows/Linux e produzione non sono stati provati. Gli screenshot risalgono al 2026-10-12 e precedono l’etichetta attuale dell’area di rilascio e i suoi pulsanti Seleziona file e Seleziona cartella.",
  "related": [
    "hc-upload-files",
    "hc-desktop-sync-folder",
    "hc-desktop-sync-control",
    "hc-failed-upload"
  ],
  "keywords": [
    "caricamento desktop",
    "caricamento occasionale",
    "trascinamento",
    "caricare senza sincronizzazione",
    "app per desktop",
    "scegliere cartella"
  ],
  "sourceRevision": 4,
  "sourceHash": "ed7ab8e793010cff1e7c818e5c2875608d2d087276686cf6e5e9543cda42115e"
}
---
Apri **Carica** nella barra laterale desktop per inviare file o cartelle una sola volta senza associare una cartella locale. Scegli la destinazione prima di aggiungerli, attendi che ogni riga raggiunga **Completato** e verifica la copia cloud in File.

## Caricamento occasionale e sincronizzazione

Un caricamento occasionale invia i file o le cartelle scelti alla cartella selezionata dello spazio di lavoro. Le modifiche successive agli originali locali non vengono monitorate né caricate automaticamente.

Una coppia di sincronizzazione crea un rapporto continuo tra cartella locale e cartella cloud. A seconda della modalità può trasferire modifiche successive e, in alcune modalità, eliminazioni. Usa il caricamento occasionale per un invio saltuario; usa la sincronizzazione quando vuoi un comportamento continuo.

## Prima di iniziare

- Scegli lo spazio di lavoro corretto nella barra laterale.
- Decidi quale cartella cloud riceverà il file. Il valore predefinito è **Cartella principale**.
- Mantieni aperta l’app e attivo il computer durante il trasferimento.
- Controlla lo spazio di archiviazione e il permesso di caricamento.
- Se la destinazione o l’account è nuovo, prova prima un piccolo esempio innocuo.

## Procedura: scegli la destinazione

1. Scegli **Carica** nella barra laterale oppure usa **Carica i file** dalla panoramica.
2. In **Opzioni caricamento**, scegli **Cartella**.
3. Scegli **Cartella principale** o una cartella elencata, poi **Seleziona cartella**. Puoi anche creare una cartella dalla pagina Carica.
4. Controlla il nome della destinazione vicino al titolo Carica prima di aggiungere file.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp">
    <img src="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp" alt="Pagina Upload desktop con area di rilascio e Root top level selezionata in Upload options." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Scegli prima la destinazione in <strong>Upload options</strong>. Questo esempio usa <strong>Root (top level)</strong>; puoi trascinare oppure usare i selettori di file e cartelle. Le versioni attuali dell’app mostrano i pulsanti <strong>Seleziona file</strong> e <strong>Seleziona cartella</strong> nell’area di rilascio. <a href="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Carica i file

1. Trascina file o cartelle dal gestore file su **Trascina qui i file o le cartelle da caricare**, oppure usa **Seleziona file** o **Seleziona cartella** per cercarli nel computer.
2. Controlla ogni elemento nella coda. Possono essere trasferiti fino a tre elementi contemporaneamente.
3. Usa il comando di pausa della coda per sospendere temporaneamente l’avvio del lavoro in attesa. Annulla riporta gli elementi attivi in attesa e mette in pausa la coda.
4. Se un elemento mostra un errore, correggi la causa e usa il suo comando **Riprova** o **Riprova i caricamenti con errori**.
5. Attendi che l’intestazione indichi **Completato** e ogni riga desiderata abbia un segno di spunta.
6. Apri **File**, raggiungi la destinazione scelta e apri o scarica l’esempio per verificarlo.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp">
    <img src="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp" alt="Coda Upload desktop con Complete per one-off-project-note.txt al 100 percento." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Complete</strong>, il segno di spunta e il 100% indicano che questo elemento in coda è terminato. Verifica la destinazione scelta in Files prima di cancellare la riga. <a href="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Durante il trasferimento

I file oltre 50 MiB (50 × 1024 × 1024 byte) usano il percorso multipart riprendibile dell’app desktop; quelli più piccoli usano una singola richiesta di caricamento. Il servizio applica comunque i limiti correnti di caricamento e dello spazio di lavoro.

Quando aggiungi una cartella, l’app prima la ricrea con le sue sottocartelle nella destinazione scelta, riutilizzando una cartella che ha già lo stesso nome, poi mette in coda ogni file nella cartella corrispondente. Puoi aggiungere fino a 2.000 file alla volta; l’app ti dice quanti ne ha esclusi.

La destinazione viene acquisita quando un file entra in coda. Cambiare in seguito la cartella selezionata non modifica la destinazione degli elementi già in coda. Scegli la nuova destinazione prima di aggiungere i file successivi.

Passare a un altro spazio di lavoro mentre la coda contiene elementi la annulla invece di inviarli silenziosamente allo spazio precedente. Scegli il nuovo spazio e aggiungi di nuovo i file dopo aver verificato la destinazione.

## Risultato previsto

Ogni riga desiderata raggiunge **Completato** e i file compaiono nella cartella scelta dello spazio di lavoro, all’interno delle cartelle che hai aggiunto. Non viene creata una coppia di sincronizzazione e le modifiche successive agli originali locali non aggiornano automaticamente le copie cloud.

## Limiti e note di sicurezza

- La pagina copia i file e la loro struttura di cartelle una sola volta. Non crea un rapporto continuo e non replica le modifiche successive a una struttura di cartelle.
- Lasciare la pagina interrompe le richieste attive. Attendi il completamento prima di uscire.
- La pausa riguarda questa coda di caricamento, separata dai comandi di pausa della sincronizzazione desktop.
- Rimuovere una riga in attesa o con errore la toglie dalla coda corrente; non elimina un file cloud già completato.
- **Rimuovi finiti** rimuove dallo schermo solo le righe completate.
- I caricamenti usano la posizione di archiviazione configurata dello spazio di lavoro; la pagina Carica sceglie la cartella, non una regione.

## Risoluzione dei problemi

**Il file è finito nella cartella sbagliata.** Controlla la destinazione scelta quando è entrato in coda. Sposta il file cloud completato in File, poi scegli la destinazione desiderata prima di aggiungerne un altro.

**La coda è in pausa.** Scegli Riprendi nella coda. Se l’app o il computer era offline, riconnettiti prima.

**Un elemento presenta un errore.** Leggi l’errore, controlla connessione, spazio e permesso, poi usa Riprova. Se si ripete, prova un piccolo file innocuo nella radice dello spazio di lavoro.

**Non è stato possibile creare alcune cartelle.** I file rimasti senza una cartella di destinazione vengono saltati e l’app indica quanti sono. Controlla il tuo permesso e i nomi delle cartelle, poi aggiungi di nuovo la cartella.

**La coda si è svuotata dopo il cambio di spazio di lavoro.** È intenzionale: impedisce ai file in attesa di caricarsi in uno spazio non più attivo. Aggiungili di nuovo nello spazio scelto.

**Compare Completato ma non trovo il file.** Ricontrolla spazio di lavoro e cartella scelti all’inserimento in coda, aggiorna File e cerca il nome esatto. Non creare una coppia di sincronizzazione per compensare una destinazione sconosciuta.

## Domande frequenti

### Il caricamento occasionale sincronizza le modifiche successive?

No. Carica di nuovo il file modificato per creare una nuova versione cloud o usa una coppia configurata intenzionalmente.

### Posso caricare senza aprire la pagina Sincronizzazione?

Sì. Usa **Carica** nella barra laterale o **Carica i file** dalla panoramica.

### Posso cambiare destinazione dopo aver accodato i file?

La nuova scelta vale per i file aggiunti dopo. Ogni elemento in coda conserva spazio di lavoro e cartella registrati al momento dell’aggiunta.

## Guide correlate

- [Caricare file e cartelle](/uploading/files-and-folders)
- [Configurare la sincronizzazione desktop](/desktop/sync-folder)
- [Mettere in pausa, riprendere o fermare la sincronizzazione desktop](/desktop/pause-resume-sync)
- [Risolvere un errore di caricamento](/troubleshooting/failed-upload)

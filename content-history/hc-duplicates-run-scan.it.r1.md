---
{
  "articleId": "hc-duplicates-run-scan",
  "locale": "it",
  "revision": 1,
  "title": "Avviare una scansione dei duplicati esatti",
  "summary": "Scopri quando funziona la scansione dei duplicati esatti di dosya, limitata allo spazio D1, la soglia di 256 MiB, l’avanzamento, la visibilità e il significato di un risultato vuoto.",
  "category": "files",
  "articleSlug": "duplicates-run-scan",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato nel codice il 2026-10-14 rispetto a apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts, apps/api/src/pages/api/duplicates.ts, apps/api/src/pages/api/internal/duplicate-hash-scan.ts, apps/api/src/lib/duplicates/plan.ts, apps/api/src/lib/duplicates/group.ts, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/cron/src/index.ts e apps/cron/wrangler.jsonc. Verificati stato di attivazione, limite dello scanner D1 per data_home=do, pianificazione automatica ogni due minuti, aggiornamento pagina ogni 15 secondi, limiti di 100 candidati e 384 MiB per esecuzione, soglia di 256 MiB per file, tre tentativi, accesso e visibilità, limite dei gruppi ed etichette esatte di stato vuoto ed errore. Solo codice e test locali; pianificazione e lettura degli oggetti in produzione non sono state provate.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "avviare scansione duplicati",
    "pulizia file duplicati",
    "aiuto dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "4171217d0406f061c47534097cd47b6035fb19f1f42443ddac730e1c5ce46eea"
}
---
dosya trova i duplicati esatti con un processo in background. Aprire **Duplicati** non avvia una scansione su richiesta e la pagina web attuale non ha il pulsante **Run scan**. L’impostazione dello spazio di lavoro deve essere attivata tramite l’API delle impostazioni da una sessione con ruolo dotato di **Accedi alle Impostazioni** e **Modifica la ricerca dei duplicati**, oppure da un operatore. I client attuali non espongono questo interruttore.

<figure class="help-screenshot"><a href="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp" alt="Schema della scansione duplicati: attivazione nello spazio di lavoro, calcolo hash pianificato, contatore in scansione e gruppi con contenuto identico in dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Dopo l’attivazione, dosya accoda i file idonei, calcola gli hash dei candidati con contenuto identico in lotti pianificati e aggiorna la pagina Duplicati mentre resta lavoro. <a href="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Verifica con l’amministratore dello spazio di lavoro che la scansione dei duplicati sia attiva, poi apri **Duplicati** nello spazio desiderato. Il ruolo richiede **Accedi a File**; altrimenti l’API restituisce `You don't have access to the files page`. La pagina attuale non mostra la risposta `scan_enabled: false` e può mostrare **Nessun duplicato trovato** quando la scansione è disattivata: uno schermo vuoto non conferma da solo l’attivazione.
2. Chiedi a un operatore o all’assistenza di verificare dove sono archiviati i contenuti dello spazio di lavoro. Lo scanner pianificato legge ancora le righe dei file direttamente da D1. Quando `data_home` è `do`, l’attivazione riabilita la coda sul lato oggetti, ma lo scanner limitato a D1 non la elabora: il calcolo automatico degli hash non è attualmente disponibile per quei file.
3. Cerca l’indicatore di avanzamento, ad esempio **24 file ancora in fase di scansione**. Finché il numero in attesa è maggiore di zero, la pagina web richiede nuovi risultati ogni 15 secondi. Puoi lasciare la pagina: lo scanner funziona indipendentemente secondo la sua pianificazione quando lo spazio usa D1.
4. Attendi che una coda pianificata funzionante si esaurisca. Il cron di produzione è configurato ogni due minuti e richiede al massimo 100 candidati per esecuzione. Un’esecuzione legge al massimo 384 MiB di contenuti idonei, quindi una coda grande può richiedere più cicli.
5. Esamina i gruppi man mano che compaiono. dosya confronta prima le dimensioni e legge tutti i byte solo per i file che hanno un altro file della stessa dimensione. Hash di contenuto corrispondenti formano un gruppo esatto; nomi, estensioni e cartelle possono essere diversi.
6. Usa il controllo cartella di ogni riga per esaminare la posizione che la contiene. I file del gruppo sono ordinati per data di creazione, dal più recente, e la prima copia ha l’etichetta **più nuovo**.
7. Leggi il totale della pagina prima della pulizia. La risposta può contenere al massimo i 100 gruppi con il totale recuperabile maggiore. Se ce ne sono di più, la pagina indica **Sono mostrati i 100 gruppi più grandi su _N_. Dopo averli ripuliti, compariranno gli altri.** I totali principali coprono comunque tutti i gruppi.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Pagina Duplicates di dosya con gruppi identici, indicatori del più recente, cartelle, dimensioni per gruppo e byte recuperabili." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Ogni risultato raggruppa corrispondenze byte per byte e mostra posizione e ordine di creazione per scegliere con criterio la copia da conservare. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

I file oltre 268.435.456 byte (256 MiB) sono segnati come troppo grandi e questa versione dello scanner non ne calcola l’hash. Il calcolo dell’hash viene tentato al massimo tre volte in caso di errore. Quindi **Nessun duplicato trovato** significa che non sono noti gruppi esatti tra i file idonei e visibili; non prova che i file troppo grandi o ripetutamente non riusciti siano diversi.

Per uno spazio di lavoro `data_home = do`, un contatore in attesa che non diminuisce è coerente con il limite noto dello scanner. Gli hash esistenti possono ancora produrre gruppi, ma attendere altri cicli cron non calcolerà l’hash delle righe in coda sul lato oggetti; contatta l’assistenza finché manca uno scanner compatibile con il repository.

Il risultato rispetta anche i limiti di visibilità dell’utente. Un membro limitato a una cartella vede solo quel sottoalbero. I file nascosti all’utente sono rimossi prima del raggruppamento, quindi una copia nascosta non appare e non lascia un gruppo fuorviante con un solo file. I membri con **Hide files** possono vedere i contenuti nascosti secondo la regola di visibilità privilegiata del prodotto.

Se il caricamento fallisce, la pagina mostra **Impossibile caricare i duplicati** con **Riprova**. **Scansione dei file** indica che resta lavoro idoneo. Quando il valore in attesa raggiunge zero, lo stato vuoto finale mostra **Nessun duplicato trovato** e **Ogni file in questo spazio di lavoro è unico. I nuovi caricamenti vengono controllati automaticamente.**

## Risultato previsto

In uno spazio di lavoro supportato da D1 con scansione attiva, i file idonei vengono elaborati automaticamente, il contatore in attesa scende nelle esecuzioni pianificate successive e i gruppi con contenuto identico diventano disponibili senza modificare i file. Uno spazio `data_home = do` non raggiungerà questo risultato con lo scanner attuale. Il calcolo degli hash è di sola lettura; l’eliminazione avviene solo se scegli separatamente le copie e confermi lo spostamento nel cestino.

## Guide correlate

- [Esaminare i duplicati esatti](/files/review-duplicates)
- [Ripristinare i file eliminati](/files/restore-deleted)

---
{
  "articleId": "hc-mobile-duplicates-review",
  "locale": "it",
  "revision": 1,
  "title": "Controllare i duplicati esatti su mobile",
  "summary": "Esamina da dispositivo mobile i file con contenuto identico, conserva la copia più recente, scopri il limite di 100 gruppi visualizzati e sposta i duplicati scelti nel Cestino.",
  "category": "files",
  "articleSlug": "mobile-duplicates-review",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/app/duplicates.tsx, apps/mobile/src/duplicates/api.ts, apps/mobile/src/duplicates/select.ts, apps/api/src/pages/api/duplicates.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "controllo duplicati mobile",
    "strumenti per file su mobile",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "78c5c53291850bc667ebb501650193dfe524d3e53b542e54593bbeb6f2111771"
}
---
La schermata **Duplicati** raggruppa i file in base all’hash del contenuto: avere lo stesso nome non basta per far parte di un gruppo. Mostra solo i file dello spazio di lavoro attivo e l’elenco può essere incompleto mentre il calcolo degli hash è in corso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" alt="Controllo duplicati: gruppi per hash, indicatore della copia più recente, percorsi, selezione delle copie meno recenti, avviso se non resta alcuna copia e spostamento nel Cestino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Controllo duplicati: attendi il calcolo degli hash, esamina ogni gruppo con contenuto identico, conserva la copia più recente o scegli manualmente, controlla i byte recuperabili e sposta le copie selezionate nel Cestino. <a class="workflow-map-full" href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

In ogni gruppo i file sono ordinati dal più recente. Il primo ha l’indicatore **più nuovo** e ogni riga mostra il percorso della cartella o **Radice dello spazio di lavoro**.

## Passaggi

1. Controlla lo spazio di lavoro nell’intestazione, poi apri **Impostazioni** → **Duplicati**.
2. Se compare **Ancora in scansione _N_ files - questa lista verrà compilata.**, attendi il prossimo controllo, che avviene ogni 15 secondi, e lascia proseguire il calcolo degli hash.
3. Apri ogni gruppo visibile e confronta nome, numero di copie, byte recuperabili, percorsi delle cartelle e indicatore **più nuovo**.
4. Scegli le singole copie oppure usa **Tutti tranne l'ultimo** per selezionare le copie più vecchie di ogni gruppo visibile.
5. Controlla il numero di copie e i byte selezionati; se hai scelto tutte le copie di un gruppo, leggi l’avviso che non ne resterà nessuna.
6. Scegli **Cestino**, conferma **Sposta nel cestino** e verifica la notifica e l’elenco aggiornato.

### Limiti di visualizzazione ed eliminazione

Il server restituisce i 100 gruppi più grandi indicando anche il totale effettivo. Se ce ne sono altri, la schermata mostra **Visualizzazione dei 100 gruppi più grandi di _N_. Puliscili e il resto si sposterà in alto.**

La richiesta di eliminazione viene inviata in gruppi di 500 ID file. I file scelti vengono spostati nel Cestino invece di essere cancellati subito. **Spostati _N_ nel cestino** appare solo dopo il completamento di tutti i gruppi; la richiesta attuale non può riportare un conteggio dei successi parziali.

Se l’operazione non riesce per un gruppo successivo, dosya mostra l’errore della richiesta o **Impossibile spostare alcuni file nel cestino** se non c’è un messaggio specifico, e aggiorna la ricerca dei duplicati perché i gruppi precedenti potrebbero aver già spostato dei file. Non ripetere l’intera selezione precedente senza controllare cosa rimane. **Impossibile cercare i duplicati.** offre **Riprova** ed è diverso da **Nessun duplicato / In questo spazio di lavoro non ci sono duplicati.** L’API restituisce anche `scan_enabled: false` quando la scansione dei duplicati è disattivata, ma il mapper mobile rilasciato elimina quel campo. Su mobile appare quindi lo stesso stato **Nessun duplicato** sia per una scansione attiva senza duplicati sia per uno spazio mai scansionato. Controlla l’impostazione di scansione dello spazio fuori da questa schermata prima di considerare lo stato vuoto una prova che non esistano duplicati.

## Risultato previsto

Solo i file con ID confermati passano nel Cestino, i byte selezionati diventano recuperabili e l’elenco dei duplicati si aggiorna. Usando **Tutti tranne l'ultimo** resta almeno una copia; puoi selezionare manualmente tutte le copie solo dopo un avviso esplicito.

## Guide correlate

- [Sfogliare i file da dispositivo mobile](/files/mobile-browse-files)
- [Controllare i duplicati](/files/review-duplicates)

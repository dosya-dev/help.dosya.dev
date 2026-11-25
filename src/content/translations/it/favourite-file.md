---
{
  "articleId": "hc-favourite-file",
  "locale": "it",
  "revision": 1,
  "title": "Aggiungere un file ai Preferiti",
  "summary": "Aggiungi da File un collegamento ai Preferiti, comprendi visibilità e regole dello spazio di lavoro e risolvi il mancato aggiornamento della stella o dell’elenco.",
  "category": "files",
  "articleSlug": "favourite-file",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-14 con apps/web/src/pages/files.tsx, apps/web/src/components/files-sidebar.tsx, apps/web/src/components/file-viewer.tsx, apps/mobile/src/files/FileActionsSheet.tsx, apps/mobile/src/files/mutationHooks.ts, apps/api/src/pages/api/favourites.ts e apps/api/src/pages/api/favourites.unit.test.ts. Nessun preferito è stato aggiunto tramite il servizio in produzione.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "file preferito",
    "preferiti e gruppi",
    "guida dosya",
    "spazio di archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "df1f27526bb4c2e639856b3f79965dfc47634b7e889383120035fb4a0f48cf97"
}
---
Un preferito è un collegamento personale a un file cloud esistente. Non occupa spazio aggiuntivo, non sposta il file e non è condiviso con gli altri membri dello spazio di lavoro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/favourite-file-workflow-map-2026-10-14.webp" alt="File aggiunto ai preferiti: menu delle azioni Files, comando Add to favourites, stella piena e collegamento nella barra laterale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Aggiungi il collegamento dal file stesso, poi verifica la stella piena e la voce nella barra laterale personale. <a class="workflow-map-full" href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-file-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Scegli lo spazio di lavoro desiderato e apri **File**.
- Il tuo ruolo deve consentire l’accesso a **Files page**. I Preferiti non sono disponibili per i membri con accesso limitato a una cartella; una chiave API vincolata a un altro spazio di lavoro viene rifiutata.
- Trova un file attivo e visibile. Se il file è nascosto per te, ricevi “File not found”; se si trova sotto una cartella con blocco completo che non hai sbloccato, ricevi “folder_locked.”

## Passaggi

1. Nel browser, apri il menu delle azioni del file e scegli **Aggiungi ai preferiti**. Puoi usare anche la stella su un riquadro della griglia o nel visualizzatore completo.
2. Su mobile, apri il pannello delle azioni del file e tocca **Aggiungi ai preferiti**. Il lettore audio usa l’etichetta di accessibilità **Aggiungi preferito** per lo stesso collegamento personale.
3. Attendi il completamento della richiesta. Nel browser la stella si riempie solo dopo la conferma del server; su mobile si aggiornano le query File e Preferiti dopo la conferma.
4. Nella barra laterale sinistra del browser, espandi **Preferiti** e trova il nome del file. Su mobile apri **Impostazioni → Preferiti**.
5. Apri la voce e verifica che punti allo stesso file, con lo stesso ID, nome e posizione nello spazio di lavoro.

L’API consente una sola voce nei preferiti per ogni utente e file. Una richiesta duplicata restituisce “Already in favourites” con stato 409. Dopo la conferma, il client mostra il comando di rimozione, evitando una seconda aggiunta ordinaria.

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Barra laterale di Files con un file contrassegnato da una stella sotto l’intestazione personale Favourites." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Una voce dei preferiti apre l’oggetto originale; non è una copia né una nuova posizione di archiviazione. <a href="/screenshots/organize-create-group-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il file scelto ha una stella piena e compare nel tuo elenco personale dei Preferiti. Percorso, byte, versioni, stato di condivisione, commenti e spazio occupato restano invariati.

Se il file viene poi nascosto per te o collocato sotto una cartella con blocco completo che non hai sbloccato, dosya rimuove il collegamento dall’elenco senza eliminare la voce salvata nei preferiti. Il collegamento può riapparire quando hai di nuovo accesso.

## Risoluzione dei problemi

**Manca la stella.** Apri un file attivo, non una cartella o un elemento nel cestino. Nel browser, la funzione verificata è disponibile per i file.

**Il messaggio dice “Impossibile aggiornare i preferiti.”** Il browser mantiene lo stato precedente. Controlla la connessione, l’appartenenza allo spazio di lavoro, l’accesso a File ed eventuali blocchi delle cartelle superiori, poi riprova una volta.

**La barra laterale non è cambiata.** Aggiorna File oppure cambia spazio di lavoro e torna a quello precedente. La pagina e la barra laterale mantengono stati separati e si sincronizzano dopo una richiesta riuscita.

## Guide correlate

- [Organizzare i file](/files/organize-files)
- [Cercare file](/files/search-files)

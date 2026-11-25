---
{
  "articleId": "hc-file-move-back",
  "locale": "it",
  "revision": 1,
  "title": "Rimediare allo spostamento di un file nella cartella sbagliata",
  "summary": "Riporta un file nella cartella originale se questa esiste ancora, rispetta le regole di accesso e non contiene un file con lo stesso nome. Poi verifica che ci sia un solo elemento.",
  "category": "files",
  "articleSlug": "file-move-back",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx e apps/api/src/pages/api/files/[id]/move.ts il 2026-10-14. Non è stato eseguito alcuno spostamento in produzione.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "riportare file nella cartella originale",
    "verifiche per spostare e copiare file",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "c70099ddaf7687a826631d6e416f8fa4be03e6d8829a9430f3449e801693ddf9"
}
---
dosya non ha comandi per annullare automaticamente o vedere la cronologia degli spostamenti. Puoi riportare il file indietro solo se conosci la cartella originale ed è ancora una meta valida.

<figure class="help-screenshot"><a href="/screenshots/file-move-back-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-back-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per verificare la posizione attuale del file, scegliere Move, selezionare la cartella originale e confermare il ritorno del file senza duplicati." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Lo schema mostra come annullare manualmente lo spostamento di un file. <a href="/screenshots/file-move-back-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Cosa conserva lo spostamento inverso.** Il file mantiene ID, byte, versioni e spazio occupato. Il riferimento alla cartella cambia di nuovo. Commenti e link che usano l’ID del file continuano a riferirsi allo stesso elemento.

## Passaggi

1. Identifica la cartella originale tramite una fonte affidabile o un collega. **Info**, il percorso di navigazione e i dettagli correnti mostrano la posizione attuale, non un percorso precedente.
2. In **File**, apri il menu contestuale dell’elemento spostato e scegli **Sposta in…**.
3. In **Sposta nella cartella**, usa **Cerca cartelle…**, l’albero espandibile o **Radice** per scegliere la cartella precedente. La ricerca delle cartelle si avvia circa 250 ms dopo la digitazione.
4. Controlla il nome della cartella e il percorso delle cartelle superiori, poi scegli **Sposta**. Il messaggio di conferma è **Spostato — Il file è stato spostato.**
5. Apri la cartella originale e verifica che compaia esattamente un file con il nome e l’ID attesi. Torna alla cartella intermedia e verifica che lì non sia più presente.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Selettore Move to folder con l’opzione Root, l’albero delle cartelle, Search folders, New folder in Projects, Cancel e Move." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Lo screenshot mostra i comandi per scegliere la cartella precedente durante lo spostamento manuale inverso. <a href="/screenshots/move-file-picker-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Quando lo spostamento inverso viene rifiutato.** La destinazione deve esistere ancora nello stesso spazio di lavoro, essere visibile e non essere bloccata. Ti serve `upload_files`; per un membro confinato, sia l’origine sia la destinazione devono rientrare nell’ancoraggio di confinamento. Un file con lo stesso nome restituisce `A file with this name already exists in the target folder`, mentre scegliere la cartella corrente restituisce `File is already in this folder`. Il client web riassume questi casi con **Impossibile spostare. — Impossibile spostare il file.**

**Contenuti protetti.** Un’origine o una cartella superiore bloccata impedisce l’azione. Una copia di sicurezza WordPress attiva e protetta non può essere né origine né destinazione di uno spostamento finché la protezione non cessa di applicarsi. Non usare Copia come sostituto senza esplicitarlo, a meno che un secondo file e lo spazio aggiuntivo siano accettabili.

## Risultato previsto

Il file compare una sola volta nella cartella originale con lo stesso ID, scompare da quella intermedia e conserva byte, versioni, commenti e spazio occupato.

## Guide correlate

- [Usare i comandi generali per spostare e rinominare](/files/move-and-rename)
- [Copiare se servono due elementi indipendenti](/files/copy-file)

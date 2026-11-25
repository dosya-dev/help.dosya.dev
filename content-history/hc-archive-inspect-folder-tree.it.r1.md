---
{
  "articleId": "hc-archive-inspect-folder-tree",
  "locale": "it",
  "revision": 1,
  "title": "Ispezionare l'albero delle cartelle di un archivio",
  "summary": "Espandi in sicurezza la gerarchia di un archivio, interpreta cartelle dedotte e percorsi ripuliti e usa i filtri tenendo conto dei limiti dell'elenco prima di aprire un elemento annidato.",
  "category": "files",
  "articleSlug": "archive-inspect-folder-tree",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/lib/zip/central-directory.ts e apps/api/src/lib/container/iso/directory.ts. L'indicizzazione degli archivi in produzione non è stata verificata nuovamente.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "ispezionare albero cartelle archivio",
    "dettagli ispezione ed estrazione archivio",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7d2b858ec73690b910b980935561e2a3676d837e54aea0277dfc11d9e271bb69"
}
---
Il visualizzatore dell'archivio crea una gerarchia sicura dai record della directory e inizialmente lascia le cartelle chiuse. Può mostrare cartelle esplicite e cartelle padre dedotte dai percorsi degli elementi annidati.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" alt="Ispezione dell'albero: apri l'archivio, espandi un livello di cartelle alla volta, filtra gli elementi restituiti e verifica il percorso completo ripulito prima di aprire un elemento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per ispezionare l'albero dell'archivio, apri il contenitore, espandi un livello di cartelle alla volta, filtra gli elementi restituiti e verifica il percorso completo ripulito prima di aprire un elemento. <a class="workflow-map-full" href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Prima di iniziare

- Il visualizzatore nel browser riconosce ZIP e contenuti ISO 9660 salvati come `.iso` o `.img`; EPUB e CBZ usano lettori separati.
- Il visualizzatore legge intervalli della directory dell'archivio senza estrarre il contenuto degli elementi. L'ispezione è di sola lettura.
- Controlla la versione del file scelta. Le risposte dell'indice possono essere conservate in una cache privata per 3.600 secondi e il numero di versione fa parte della richiesta.

## Passaggi

1. Apri il contenitore da **File** e attendi che il numero di elementi, la dimensione dell'archivio e il tipo di contenitore appaiano sopra **Contenuto dell’archivio**.
2. Espandi la prima directory. Continua un livello alla volta usando Invio o la barra spaziatrice quando il focus della tastiera è sulla riga di una cartella.
3. Confronta tutti i segmenti precedenti del percorso prima di scegliere una voce finale. L'albero ordina le directory prima dei file e confronta i nomi in modo naturale senza distinguere maiuscole e minuscole, così una sequenza numerica come `2` e `10` resta leggibile.
4. Usa **Filtra elementi** per una gerarchia lunga. Il filtro apre le cartelle padre necessarie a mostrare le corrispondenze, ma cerca solo tra gli elementi restituiti dal server.
5. Scegli la voce finale desiderata e controlla il percorso completo, la dimensione e l'indicatore di disponibilità prima di visualizzarla, scaricarla o salvarla.


### Come vengono mostrati i percorsi

Le barre inverse vengono normalizzate in `/`. I segmenti vuoti, `.` e `..` vengono scartati e dai nomi visualizzati vengono rimossi i caratteri di controllo e di formattazione bidirezionale. Una cartella dedotta può quindi apparire anche se l'archivio non conteneva un record di directory separato. Le operazioni sugli elementi usano l'indice numerico fornito dal server, quindi il percorso visualizzato è descrittivo e non una destinazione di estrazione locale.

L'elaborazione delle directory ZIP e ISO si interrompe al raggiungimento di 20.000 elementi o di 16 MiB di dati delle directory. I nomi decodificati condividono un limite di 2 MiB e la scansione ISO consente al massimo 400 letture di directory. **Showing the first X of Y entries** indica che l'albero restituito è incompleto. **Archivio troppo grande per elencare i file.** indica che devi scaricare l'originale e usare uno strumento locale affidabile per gli archivi.

## Risultato previsto

Le righe espanse identificano l'elemento desiderato tramite la gerarchia completa ripulita. Espandere, filtrare e scegliere nodi non crea file estratti e non modifica l'oggetto originale.

## Guide correlate

- [Ispezionare un archivio prima di estrarre i file](/files/archive-preview)
- [Controllare i percorsi annidati dell'archivio](/files/archive-review-nested-paths)

---
{
  "articleId": "hc-audio-repeat-shuffle",
  "locale": "it",
  "revision": 1,
  "title": "Scegliere ripetizione e riproduzione casuale",
  "summary": "Scopri perché sul web Mescola la coda e Ripeti la coda sono inattivi e come usare la coda sequenziale e la ripetizione da A a B.",
  "category": "files",
  "articleSlug": "audio-repeat-shuffle",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/audio-modes.ts, apps/web/src/components/audio/queue-panel.tsx e ai test unitari corrispondenti. I comandi di riproduzione non sono stati verificati di nuovo in produzione.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "ripetizione e riproduzione casuale audio",
    "riproduzione audio avanzata",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "10b3d621e45010ddb0c7450d3916ae526374440a5161e73ada5755a8a16e1394"
}
---
Il lettore nel browser mostra **Mescola la coda** e **Ripeti la coda**, ma al momento questi comandi non rispondono ai clic e non modificano la riproduzione. La coda sul web segue l’ordine dei brani.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" alt="Modalità audio: verifica che Shuffle queue e Repeat queue sul web siano inattivi, usa la selezione sequenziale o la ripetizione da A a B e controlla che l’ordine visibile resti invariato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Modalità audio: verifica che i comandi web per mescolare e ripetere la coda siano inattivi, usa la selezione sequenziale o la ripetizione da A a B e controlla che l’ordine visibile resti invariato. <a class="workflow-map-full" href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Cosa funziona oggi

In **In coda** puoi scegliere direttamente un brano. Con **Brano precedente** e **Brano successivo** puoi scorrere l’elenco; al termine di un brano, la riproduzione passa al successivo. L’ultimo brano non torna al primo. La ripetizione da A a B all’interno di un file è indipendente da quella della coda.

## Passaggi

1. Apri un file audio quando sono già caricati almeno altri due brani audio nello stesso elenco ed espandi **In coda**.
2. Annota l’ordine delle righe. Scegli una riga intermedia e verifica che sia contrassegnata dall’indicatore a tre barre.
3. Premi **Mescola la coda**. Nota che non cambiano né l’ordine delle righe né lo stato del brano attivo né quello della modalità; l’icona non conferma che la riproduzione casuale sia attiva.
4. Premi **Ripeti la coda**. Anche questo comando non attiva la ripetizione del brano o della coda nel lettore web.
5. Per ripetere un segmento, usa **A-B**: premi una volta al punto iniziale, di nuovo alla fine e una terza volta per cancellare i punti. dosya impone una durata minima di 2 secondi e, se necessario, sposta la fine almeno due secondi dopo A.
6. Per l’ascolto normale, scegli direttamente una riga o usa i comandi per passare da un brano all’altro: la riproduzione segue l’ordine della coda.


### Dettagli sulle modalità

Quando apri un altro brano, i punti A-B precedenti vengono cancellati perché le posizioni non si trasferiscono in modo sicuro tra file. Il timer di spegnimento, se impostato, è separato e può rimanere attivo al cambio di brano. La velocità passa ciclicamente tra 0,5×, 0,75×, 1×, 1,25×, 1,5×, 1,75× e 2×; non cambia l’ordine della coda.

I comandi della coda non modificano i file caricati, quindi dopo averli provati non occorre recuperare dati nel cloud. Se nel browser la riproduzione sembra casuale o ripetuta, confronta la riga attiva con l’elenco visibile e ricarica la pagina prima di segnalarlo: il codice attuale non prevede cambiamenti di stato per quelle icone sul web.

## Risultato previsto

Sul web la riproduzione segue l’ordine dei brani elencati. Le icone inattive di riproduzione casuale e ripetizione non lo modificano; A-B ripete solo la sezione scelta del brano corrente.

## Guide correlate

- [Gestire la coda di riproduzione audio](/files/audio-queue)
- [Correggere il brano errato nella coda](/files/audio-queue-wrong-track)

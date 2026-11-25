---
{
  "articleId": "hc-audio-queue-wrong-track",
  "locale": "it",
  "revision": 1,
  "title": "Correggere il brano errato nella coda audio",
  "summary": "Correggi la coda audio sul web controllando i brani caricati, le barre della riga attiva, la selezione diretta e le diverse regole del pulsante e della scorciatoia per il brano precedente.",
  "category": "files",
  "articleSlug": "audio-queue-wrong-track",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/queue-panel.tsx, apps/web/src/components/audio/use-audio-keys.ts e ai relativi test mirati. La riproduzione della coda non è stata verificata di nuovo in produzione.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "coda audio brano errato",
    "risoluzione problemi riproduzione audio",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "193b4c3656751a5e21c7e03a48ab0d2333878f05c5b35e5cd79ac49f49421181"
}
---
Il visualizzatore web costruisce **In coda** dai file audio già caricati nel suo elenco. Non recupera pagine non ancora caricate né cerca in altre cartelle per completare la coda.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" alt="Ripristino della coda audio: controlla la riga attiva con tre barre, scegli il brano caricato desiderato, prova a passare tra i brani in sequenza e verifica che il lettore mostri il brano giusto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ripristino della coda audio: controlla la riga attiva con tre barre, scegli il brano caricato desiderato, prova a passare tra i brani in sequenza e verifica che il lettore mostri il brano giusto. <a class="workflow-map-full" href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Prima di iniziare

- Torna alla cartella e prendi nota dell’elenco attivo, poi riapri il file desiderato.
- La coda web contiene solo gli elementi audio forniti al visualizzatore. Un file altrove nello spazio di lavoro non viene aggiunto automaticamente.
- Le operazioni sulla coda controllano solo la riproduzione; non spostano né duplicano i file nel cloud.

## Passaggi

1. Apri **In coda**. Nella riga corrente, tre barre sostituiscono il numero di posizione: sono animate durante la riproduzione e ferme in pausa.
2. Confronta il nome del file senza estensione e la dimensione indicata nella riga con il titolo grande. I tag incorporati possono far sì che il titolo mostrato sia diverso dal nome del file nel cloud.
3. Scegli la riga desiderata. La selezione diretta porta il visualizzatore a quel file e azzera la ripetizione da A a B del brano precedente.
4. Prova **Brano successivo**. Anche quando la riproduzione termina naturalmente, la coda avanza in sequenza. Dopo l’ultima riga non c’è un brano successivo.
5. Prova il pulsante visibile **Brano precedente**: dopo più di 3 secondi riavvia il brano corrente da zero; a 3 secondi o meno passa alla riga precedente.
6. Se usi invece Maiusc+freccia sinistra, ricorda che la scorciatoia da tastiera richiama sempre la riga precedente e non applica la regola dei 3 secondi del pulsante.


### Se manca la riga prevista

Chiudi il visualizzatore, carica la cartella o la pagina dell’elenco corretta e riapri il brano, così il visualizzatore riceve gli altri file desiderati dello stesso elenco. Nella coda del browser non puoi aggiungere o rimuovere singole righe né riordinarle trascinandole. I pulsanti visibili **Mescola la coda** e **Ripeti la coda** al momento non rispondono ai clic, quindi non possono correggere l’ordine.

Se la decodifica viene rifiutata, dosya mostra **Questo browser non può decodificare questo formato audio. Scarica il file per riprodurlo in un’altra app.** Il brano può restare selezionato senza produrre audio nel browser; identificalo tramite nome del file e stato di errore, non solo dal suono.

## Risultato previsto

La riga con le barre, il brano indicato nel lettore e l’audio si riferiscono allo stesso file. Il passaggio tra i brani segue l’ordine visibile e nessun oggetto nel cloud viene modificato.

## Guide correlate

- [Gestire la coda di riproduzione audio](/files/audio-queue)
- [Usare i comandi audio da tastiera](/files/audio-keyboard-controls)

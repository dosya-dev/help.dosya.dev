---
{
  "articleId": "hc-audio-queue",
  "locale": "it",
  "revision": 1,
  "title": "Gestire la coda di riproduzione audio",
  "summary": "Usa le code audio di dosya sul web e su mobile, scopri come sono ordinate e il limite di 500 brani su mobile e risolvi i problemi di caricamento o decodifica.",
  "category": "files",
  "articleSlug": "audio-queue",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/queue-panel.tsx, apps/mobile/src/player/queue.ts e apps/mobile/src/player/controller.ts. Nessuna riproduzione testata e nessuna azione eseguita in produzione.",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "coda audio",
    "anteprime multimediali e documenti",
    "assistenza dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "b63a223d0885d06aff148ec93e8551f5669c31b4c62733a314c50abc106ac9de"
}
---
Il visualizzatore web costruisce **In coda** dai file audio già presenti nell’elenco caricato. Su mobile può recuperare le pagine rimanenti mantenendo la stessa cartella, lo stesso filtro e lo stesso ordinamento, ma si ferma a 500 brani riproducibili.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-queue-workflow-map-2026-10-14.webp" alt="Schema della coda audio: ordine Up next, indicatore del brano attivo, selezione diretta, comandi per cambiare brano e limite della coda mobile." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Controlla prima l’ordine visibile, poi scegli una riga o usa i comandi per il brano precedente e successivo per spostarti nella coda. <a class="workflow-map-full" href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audio-queue-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Apri un file audio senza restrizioni dalla cartella desiderata. Su mobile la coda esclude i file la cui modalità di blocco non è **none**; dopo lo sblocco, l’audio bloccato può essere riprodotto separatamente nella pagina.
- Su mobile controlla l’ordinamento e il filtro correnti di File: la coda mantiene quell’ordine mentre recupera le pagine successive.
- Sul web **In coda** non recupera le pagine non ancora caricate. Un brano assente dall’insieme di file del visualizzatore corrente non compare solo perché esiste altrove nella cartella.

## Passaggi

1. Avvia un’anteprima audio e trova **In coda**. Il numero indica quanti altri file audio sono disponibili nel visualizzatore corrente.
2. Trova la riga attiva. Il numero di posizione diventa tre barre, che pulsano durante la riproduzione e restano ferme in pausa.
3. Scegli un’altra riga per passare direttamente a quel brano. Per il file scelto si aggiornano la sorgente del lettore, i tag, la forma d’onda, lo stato di ripetizione e l’indice attivo.
4. Usa **Prossimo** per avanzare di una riga. Sul web anche la fine naturale del brano fa avanzare alla riga successiva; il comando è disattivato sull’ultima voce.
5. Usa **Brano precedente**. Dopo più di 3 secondi di riproduzione riavvia il brano da 0; a 3 secondi o meno passa alla riga precedente ed è disattivato all’inizio della coda.
6. Su mobile **Mescola** mescola solo i brani successivi a quello in riproduzione e può ripristinare l’ordine originale. **Ripeti** passa ciclicamente da disattivato a coda e poi a brano. Una cartella con oltre 500 brani idonei mostra **Coda limitata a 500 brani.**

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visualizzatore multimediale dosya con l’elenco dei file da cui la coda audio web ricava gli altri brani." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La coda web segue gli altri file audio presenti nel visualizzatore aperto senza spostare o duplicare gli oggetti nel cloud. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Limiti attuali sul web e rimedi

L’elenco web **In coda** è di sola lettura: scegliere una riga cambia la riproduzione, ma non ci sono comandi per riordinare i brani trascinandoli o rimuoverli. I pulsanti visibili **Mescola la coda** e **Ripeti la coda** al momento non hanno funzioni associate nel lettore web; verifica quindi l’ordine tramite le righe e i comandi di salto, senza presumere che quei pulsanti lo abbiano cambiato.

Se sul web compare **Questo browser non può decodificare questo formato audio. Scarica il file per riprodurlo in un’altra app.**, la coda resta intatta ma quel brano non può essere riprodotto nel browser. Il download crea una copia locale separata. Le operazioni sulla coda non spostano, copiano, rinominano né eliminano file nel cloud; la coda web viene ricostruita anziché conservata come playlist.

## Risultato previsto

La riga evidenziata corrisponde al brano in ascolto, la selezione diretta e i comandi di salto seguono l’ordine visibile e le code su mobile si fermano a 500 elementi. I file nel cloud restano nelle cartelle originali.

## Guide correlate

- [Comandi di anteprima multimediale](/files/media-preview-controls)
- [Anteprima dei file](/files/preview-files)

---
{
  "articleId": "hc-audio-waveform-seek",
  "locale": "it",
  "revision": 1,
  "title": "Spostarsi nell’audio con la forma d’onda",
  "summary": "Spostati nella forma d’onda nel browser con clic, trascinamento o frecce a intervalli di cinque secondi; visualizza il tempo passando con il puntatore e scopri l’alternativa oltre 80 MiB.",
  "category": "files",
  "articleSlug": "audio-waveform-seek",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/components/audio/waveform.tsx, apps/web/src/components/audio/use-peaks.ts, apps/web/src/components/audio/audio-player.tsx e packages/audio-player/src/peaks/extract.ts. L’interazione con la forma d’onda non è stata verificata di nuovo in produzione.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "spostarsi nella forma d’onda audio",
    "riproduzione audio avanzata",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "27f0079a8e0f2b1e664f6a33411d1d30e1be6276ffa01b4465c71eb8f84e0d6d"
}
---
Nella forma d’onda sul web, la posizione orizzontale corrisponde a un punto della durata del brano corrente. L’analisi produce 900 valori di picco, che il canvas ricampiona in un numero di barre adatto alla larghezza corrente. I pulsanti dei commenti temporizzati si trovano in una riga separata sopra il canvas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" alt="Spostamento nella forma d’onda: passa con il puntatore per vedere il tempo, fai clic o trascina, usa le frecce per spostarti di cinque secondi e verifica il tempo trascorso nella nuova posizione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Spostamento nella forma d’onda: passa con il puntatore per vedere il tempo, fai clic o trascina, usa le frecce per spostarti di cinque secondi e verifica il tempo trascorso nella nuova posizione. <a class="workflow-map-full" href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-waveform-seek-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Prima di iniziare

- Attendi che il browser rilevi la durata del contenuto.
- L’analisi della forma d’onda recupera l’intero file originale solo se la dimensione archiviata è pari o inferiore a 80 MiB.
- Abbassa il volume prima di passare a una sezione sconosciuta.

## Passaggi

1. Apri un file audio supportato e trova la forma d’onda sotto le informazioni del lettore.
2. Sposta il puntatore sulla forma d’onda. L’etichetta temporale mobile mostra in anteprima il tempo corrispondente al punto indicato.
3. Fai clic una volta nel punto desiderato e confronta la nuova posizione di riproduzione con il tempo trascorso `mm:ss`.
4. Premi e trascina sulla forma d’onda per spostarti in modo continuo, poi rilascia nel punto desiderato.
5. Porta il focus sulla forma d’onda e usa la freccia sinistra o destra per spostarti di 5 secondi. La posizione rimane tra zero e la durata del brano.
6. Se sopra la forma d’onda c’è un pulsante di commento temporizzato, selezionalo per spostarti al millisecondo salvato e aprire il commento.


### Visualizzazione e alternativa

L’estrazione dei picchi decodifica a 8 kHz e riduce il risultato a 900 valori. Per adattarsi al numero di barre determinato dalla larghezza visibile, il canvas usa il valore massimo di ogni gruppo ricampionato. I dati ottenuti sono memorizzati nella cache per ID e versione del file. La forma d’onda cresce in 620 ms; se è attiva la riduzione del movimento, appare subito.

Per i file oltre 80 MiB o se il recupero o la decodifica non riescono, dosya mostra il normale cursore **Posizione**. Puoi comunque usarlo per spostarti nella riproduzione quando la durata è nota. Questo non significa che l’audio attenda un processo sul server per la forma d’onda: l’analisi avviene interamente nel browser.

Spostare la riproduzione, selezionare commenti e salvare i picchi nella cache non crea una nuova versione né modifica i byte. Una versione caricata in seguito ha una propria chiave di cache.

## Risultato previsto

La posizione di riproduzione e il tempo trascorso passano al punto scelto con clic, trascinamento, tastiera o commento. Se i picchi non sono disponibili, puoi spostarti con il cursore alternativo.

## Guide correlate

- [Visualizzare l’anteprima dei file multimediali](/files/media-preview-controls)
- [Gestire lo spostamento audio non disponibile](/files/audio-troubleshoot-seek-unavailable)

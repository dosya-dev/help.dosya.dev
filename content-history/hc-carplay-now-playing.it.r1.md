---
{
  "articleId": "hc-carplay-now-playing",
  "locale": "it",
  "revision": 1,
  "title": "Usare i comandi In riproduzione in auto",
  "summary": "Controlla l’audio di dosya tramite CarPlay, scopri come funzionano coda e metadati e intervieni in sicurezza in caso di problemi con streaming o accesso alla sessione.",
  "category": "files",
  "articleSlug": "carplay-now-playing",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/mobile/src/incar/nowPlayingScreen.ts, apps/mobile/src/player/controller.ts, apps/mobile/src/player/service.ts e apps/mobile/src/player/metadata/triggers.ts il 2026-10-14; i comandi del veicolo in produzione non sono stati provati.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay in riproduzione",
    "audio in auto",
    "assistenza dosya",
    "archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "4b55be5eeedddc8ce883c4872fbb54ce583b415c08b594ae050f34cffd077c47"
}
---
CarPlay usa la schermata condivisa In riproduzione di Apple per una sessione audio dosya attiva. dosya fornisce la coda e i metadati; il veicolo determina la disposizione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" alt="Schermata In riproduzione di CarPlay con URL audio attivi, comandi, metadati e un nuovo tentativo prima di saltare il brano." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Segui un brano nel cloud nella coda nativa, poi usa i comandi del veicolo mentre dosya risolve URL e metadati. <a class="workflow-map-full" href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Comportamento della riproduzione

La funzione è disponibile solo su iOS e richiede l’autorizzazione audio CarPlay di Apple. La schermata si apre durante la riproduzione o il buffering. dosya disattiva i pulsanti In coda e artista dell’album.

Comandi: riproduzione, pausa, successivo, precedente e spostamento. A fine coda non vuota Successivo remoto torna all’inizio. Il brano attivo e il successivo ricevono URL attivi; gli altri si risolvono quando servono. Le code delle cartelle includono fino a 500 brani audio sbloccati.

Titolo, artista, copertina, avanzamento e stato usano il centro multimediale nativo. In alternativa si usano il nome del file senza l’ultima estensione e il nome della cartella o dell’origine. I tag ID3 o MP4 nella cache possono sostituire titolo, artista e copertina.

## Passaggi

1. Parcheggia, collega l’iPhone e apri **dosya**.
2. Scegli un file audio sbloccato e attendi il buffering.
3. Apri In riproduzione e verifica il titolo.
4. Prova pausa, riproduzione e spostamento se disponibili.
5. In una coda con più brani, usa Successivo e verifica audio e metadati.
6. Riponi il telefono prima di guidare.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Anteprima file sul telefono per controllare l’originale quando CarPlay mostra metadati audio inattesi." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Controlla l’originale sul telefono quando CarPlay mostra il nome file alternativo o non passa al brano previsto. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Auto e telefono controllano la stessa sessione nativa: i comandi agiscono sulla stessa coda senza modificare i file nel cloud.

In caso di errore, dosya risolve un nuovo URL e riprova una volta dalla posizione precedente. Se non riesce, il telefono mostra **Impossibile riprodurre “titolo”. Ignorato.** e passa avanti quando possibile. L’audio nella cache può continuare in caso di interruzione; gli altri elementi richiedono accesso.

## Risoluzione dei problemi

- **In riproduzione non si apre mai.** Avvia prima l’audio.
- **In coda è assente.** dosya lo disattiva esplicitamente.
- **Compare solo un nome file.** Attendi che siano completate la memorizzazione nella cache e l’estrazione dei tag.
- **dosya non compare in auto.** Verifica di usare una build iOS autorizzata e che CarPlay sia supportato; Android Auto non è implementato qui.

## Guide correlate

- [Comandi di anteprima multimediale](/files/media-preview-controls)
- [Esplorare i file su mobile](/files/mobile-browse-files)

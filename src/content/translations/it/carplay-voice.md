---
{
  "articleId": "hc-carplay-voice",
  "locale": "it",
  "revision": 1,
  "title": "Usare i comandi vocali per gli audio di dosya",
  "summary": "Usa la ricerca multimediale di Siri per un file audio dosya con corrispondenza univoca. Scopri i limiti su spazio di lavoro attivo, ambiguità, risultati assenti, avvio a freddo e sicurezza.",
  "category": "files",
  "articleSlug": "carplay-voice",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/mobile/src/incar/voice.ts, apps/mobile/src/incar/search.ts, apps/mobile/modules/dosya-siri-search/ios/SiriSearchModule.swift, apps/mobile/modules/dosya-siri-search/ios/DosyaPlayMediaIntentHandler.swift, apps/mobile/src/incar/carplayNative.ts e apps/mobile/app.config.ts. Il riconoscimento Siri in produzione non è stato provato su strada.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "carplay comandi vocali",
    "audio in auto",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "749977d1a0fa58d40d90cfc573259daf0165fffe1ade9eae1a7b118d2b2bc301"
}
---
Il codice per gli intenti multimediali di Siri è incluso solo nelle build iOS di dosya prodotte con `DOSYA_CARPLAY=1`. Le build standard di produzione non lo includono finché non è disponibile l’autorizzazione Apple CarPlay Audio soggetta a restrizioni. In una build autorizzata, il collegamento usa le parole pronunciate relative al contenuto, all’artista o all’album per cercare nello spazio di lavoro attivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" alt="Flusso Siri con autorizzazione: verifica che gli intenti multimediali dosya siano disponibili, richiedi un file audio sbloccato con corrispondenza univoca e controlla il titolo in Now Playing." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso Siri con autorizzazione: verifica che gli intenti multimediali dosya siano disponibili, richiedi un file audio sbloccato con corrispondenza univoca e controlla il titolo nella schermata In riproduzione. <a class="workflow-map-full" href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Prima di iniziare

- Verifica che la build di dosya installata renda disponibile l’integrazione multimediale con Siri. Poi accedi su iPhone e scegli lo spazio di lavoro corretto prima di collegarti al veicolo.
- Scegli un nome di file audio o una parte del percorso che permetta di trovare un solo risultato. La ricerca usa i risultati di dosya e non interpreta il significato dei tag di artista o album analizzati dal browser.
- Fai pratica con il veicolo parcheggiato. Il gestore JavaScript non offre una scelta a schermo per i risultati ambigui né una gestione vocale dell’ambiguità.

## Procedura

1. Verifica l’audio desiderato in **File** sul telefono e annota una parte distintiva del nome salvato.
2. In una build autorizzata, chiedi a Siri di riprodurre l’audio in dosya usando quella frase distintiva. Le parole esatte possono variare in base alla lingua di Siri sul dispositivo e al vocabolario disponibile per l’app.
3. dosya ripristina la sessione mobile e legge l’ultimo spazio di lavoro attivo. Una richiesta all’avvio a freddo viene conservata finché il gestore JavaScript non è pronto; una richiesta con l’app in esecuzione arriva come evento.
4. La ricerca filtra i file per tipo audio, ma non esclude quelli bloccati. Se trova esattamente un file audio e nessuna cartella, dosya chiede al lettore una coda **Risultati ricerca** con un brano. Un file sbloccato e riproducibile parte; un risultato bloccato o comunque non idoneo viene rimosso durante la creazione della coda, non parte e può mostrare **File non riproducibile.**
5. Controlla il titolo desiderato nella schermata nativa In riproduzione. Se non parte nulla, controlla prima sul telefono che il file non sia bloccato o rifiutato dal lettore; poi verifica lo spazio di lavoro attivo e usa una frase più distintiva se il risultato era ambiguo.


### Nessun risultato, ambiguità ed errori

Se nessun file o cartella corrisponde, non parte alcun audio e non compare una spiegazione. Un unico risultato audio bloccato o non riproducibile può mostrare **File non riproducibile.**, anche se il sistema vocale restituisce internamente `played` dopo averne richiesto l’avvio al lettore. Gli errori di ricerca vengono registrati solo nel registro dell’app. Più file, o anche una cartella insieme a un file, sono considerati risultati ambigui e non vengono riprodotti. Se la ricerca è vuota, manca uno spazio di lavoro attivo o non hai effettuato l’accesso, non viene eseguita alcuna azione.

Il comando vocale non rinomina, sposta, elimina o modifica l’audio. Rinominare un file nel cloud per rendere il nome più distintivo è un’operazione separata e permanente che può influire sui link o sui collaboratori. Preferisci un elemento di prova distintivo prima di cambiare i nomi in produzione.

## Risultato previsto

In una build autorizzata, un risultato audio univoco, sbloccato e riproducibile parte in una coda con un solo brano. Se i risultati sono ambigui o assenti, se non hai effettuato l’accesso, si verificano errori o i file sono bloccati o non riproducibili, controlla sul telefono.

## Guide correlate

- [Esplorare la libreria audio CarPlay](/files/carplay-browse-library)
- [Esplorare i file salvati su dispositivi mobili](/files/mobile-browse-files)

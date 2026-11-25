---
{
  "articleId": "hc-mobile-file-open-in-app",
  "locale": "it",
  "revision": 1,
  "title": "Aprire un file di dosya in un’altra app sul dispositivo mobile",
  "summary": "Apri un file scaricabile di dosya in un’altra app sul dispositivo mobile tramite Condividi con, scopri come viene usata la cache locale e gestisci i limiti legati a blocco, rete e compatibilità.",
  "category": "files",
  "articleSlug": "mobile-file-open-in-app",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/download.ts, apps/mobile/src/files/byteStore.ts, apps/mobile/src/files/lock.ts, apps/mobile/src/viewer/ViewerMoreSheet.tsx. Il comportamento in produzione non è stato testato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "aprire file in un’app mobile",
    "dettagli gestione file su dispositivo mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f62bbb16aba40b9f4599ecb710b218e346463746370bacda22806e8d3933eb75"
}
---
dosya usa il pannello di condivisione del sistema operativo per aprire un file cloud in un’altra app. L’etichetta esatta nel visualizzatore è **Altro** → **Condividi con…**; non esiste un pulsante separato **Open in**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" alt="Flusso di apertura in un’app: file nel visualizzatore, More e Share via, download nella cache di dosya, selettore del sistema operativo e verifica nell’app scelta." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso di apertura in un’app: verifica il file, scegli **More** e **Share via…**, attendi una copia locale, seleziona un’app compatibile nel selettore di sistema e verifica il passaggio. <a class="workflow-map-full" href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

I byte del file vengono prima scaricati nella cache di dosya. Se nella cache è già presente una copia senza restrizioni della versione corrente, dosya la riutilizza senza scaricarla di nuovo.

## Passaggi

1. Apri il file e verifica nome, tipo, dimensione, anteprima e contesto dello spazio di lavoro.
2. Se il file è completamente bloccato, inserisci la password prima di provare a trasferirne i byte.
3. Tocca **Altro**, poi scegli **Condividi con…**; l’azione non è presente se i download non sono consentiti.
4. Mantieni dosya aperto mentre recupera il file; per un file di grandi dimensioni può volerci del tempo prima che appaia il selettore di sistema.
5. Nel pannello di condivisione di iOS o Android, scegli un’app affidabile che supporti il tipo di file.
6. Nell’app destinataria verifica nome e contenuto prima di modificare, inviare o eliminare una copia sorgente.

### Come funziona l’accesso

Un file `view_only` può essere visualizzato in anteprima in dosya, ma non puoi usare **Condividi con…**, perché creerebbe una copia scaricabile. Un file `full_lock` nasconde le azioni che richiedono i byte finché non è disponibile un token di sblocco valido. Se il server rifiuta il download o si verifica un errore di rete, dosya mostra l’errore restituito o **Impossibile condividere il file.**

L’app destinataria riceve una copia locale del file, senza accesso continuo allo spazio di lavoro dosya. Le modifiche nell’app non aggiornano il file nel cloud, a meno che l’app non esporti o carichi una copia sostitutiva.

### Cache e privacy

I file senza restrizioni possono restare nella cache limitata di dosya per il riutilizzo. I byte dei file in sola visualizzazione e bloccati usano memoria temporanea e vengono rimossi tra le sessioni. Puoi cancellare i contenuti ricostruibili dalla cache tramite **Impostazioni** → **Spazio di archiviazione** senza eliminare il file cloud.

Il selettore di sistema determina quali destinazioni vengono mostrate. Se l’app che cerchi non compare, verifica che sia installata e supporti l’estensione o il tipo MIME del file; dosya non può obbligare una destinazione incompatibile a registrarsi.

## Risultato previsto

L’app compatibile che hai scelto riceve il file completo tramite il flusso di condivisione del sistema. L’originale resta in dosya, la copia trasferita è indipendente e i file con restrizioni non espongono **Condividi con…**.

## Guide correlate

- [Sfogliare i file su mobile](/files/mobile-browse-files)
- [Scaricare un file su mobile](/files/mobile-download-file)

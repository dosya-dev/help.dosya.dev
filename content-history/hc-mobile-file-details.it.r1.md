---
{
  "articleId": "hc-mobile-file-details",
  "locale": "it",
  "revision": 1,
  "title": "Esaminare i dettagli e le azioni dei file su mobile",
  "summary": "Apri la scheda del file su mobile, distingui i metadati visibili nell'anteprima dai dettagli espansi e scopri quali righe compaiono solo quando i dati sono disponibili.",
  "category": "files",
  "articleSlug": "mobile-file-details",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/ViewerSheet.tsx, apps/mobile/src/viewer/ViewerDetails.tsx, apps/mobile/src/viewer/ViewerMoreSheet.tsx, apps/mobile/src/viewer/viewerModel.ts. Il comportamento in produzione non è stato provato; questa revisione è in attesa di pubblicazione. Controllo circoscritto dell'etichetta nel piè di pagina il 2026-10-23: apps/mobile/src/viewer/ViewerActions.tsx:61 usa ringLabel da apps/mobile/src/files/downloadModel.ts:171; l'azione a riposo è Download, distinta dall'alternativa Save nell'area video. Comportamento invariato.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "dettagli file mobile",
    "strumenti file mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "29d24947a90640bc8117d114d828f327288b0854d6c63f5c0b3718acae4bb40a"
}
---
Il visualizzatore mobile distingue una breve riga di metadati dalla scheda **Dettagli** espansa. I campi sconosciuti vengono omessi invece di essere mostrati come **Indefinito**, quindi due file possono mostrare righe diverse.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" alt="Dettagli dei file su mobile: pannello del visualizzatore, riga dei metadati, azione File details, righe espanse e altri file nella stessa cartella, se disponibili." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per esaminare i dettagli su mobile, apri il file, leggi il riepilogo e l’indicatore di blocco, espandi **File details**, esamina le righe disponibili e verifica il nome del file prima di agire. <a class="workflow-map-full" href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il riepilogo del visualizzatore mostra prima la dimensione e il tipo in forma leggibile, come **Immagine JPEG**, **PDF**, **Markdown** o **Documento Word**, poi i dati specifici del tipo, quando misurati, e la data di aggiunta.

## Passaggi

1. Apri il file da **File** e controlla il nome in fondo al visualizzatore.
2. Leggi l'indicatore accanto al nome: **Bloccato** richiede una password; **Solo lettura** consente la visualizzazione ma disattiva il salvataggio.
3. Leggi dimensione, tipo e data di aggiunta nel riepilogo; per le immagini possono comparire le dimensioni, per i media la durata, per i documenti il numero di pagine o righe, per i contatti il numero e per i libri l'avanzamento di lettura.
4. Trascina verso l'alto il pannello inferiore oppure scegli **Altro** → **Dettagli file** quando il pannello è compresso.
5. Esamina le righe presenti: **Tipo**, **Dimensione**, **Aggiunto** e quelle facoltative **Modificato**, **Aggiunto da**, **Salvato in**, **Versione**, **Link** e **Estensione**.
6. Ricontrolla nome e anteprima prima di scegliere Download, Link, Versions, More o un'azione distruttiva.

### Regole dei dettagli

**Modificato** appare solo quando differisce da **Aggiunto**. **Salvato in** indica la città della regione di archiviazione, non un percorso di cartella. **Versione** appare solo oltre la versione 1 e **Link** solo se esiste almeno un link di condivisione attivo.

Se hai aperto il visualizzatore da un elenco di cartelle, espandendo Details puoi vedere anche le miniature **In questa cartella**. Selezionane una per cambiare file senza aggiungere un nuovo passaggio alla cronologia del pulsante Indietro. Un link diretto o un risultato di ricerca potrebbe non includere il contesto degli altri file.

### Azioni in More

Il menu può includere **Rinomina**, **Sposta nella cartella**, **Crea una copia**, **Condividi con…**, **Ripristina sul telefono** per VCF, **Dettagli file**, **Modifica documento** per formati Office, **Commenti** e **Sposta nel cestino**. La disponibilità dipende dal tipo di file, dalla modalità di blocco, dallo stato espanso e dai permessi. Se sposti nel cestino l'immagine fissa di una Live Photo, ti viene chiesto se eliminare anche il video associato.

## Risultato previsto

La scheda espansa identifica il file scelto con tutti i valori di metadati forniti dall'API, mentre quelli assenti restano nascosti. Ogni azione è legata al nome mostrato nel visualizzatore e nel pannello More.

## Guide correlate

- [Esplorare i file su mobile](/files/mobile-browse-files)
- [Controllare i duplicati](/files/review-duplicates)

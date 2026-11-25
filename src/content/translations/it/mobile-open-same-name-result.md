---
{
  "articleId": "hc-mobile-open-same-name-result",
  "locale": "it",
  "revision": 1,
  "title": "Aprire in sicurezza un risultato con lo stesso nome su mobile",
  "summary": "Distingui i risultati con lo stesso nome su mobile usando spazio di lavoro, dimensione, data, anteprima e dettagli, tenendo conto che il percorso della cartella non è mostrato.",
  "category": "files",
  "articleSlug": "mobile-open-same-name-result",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/app/search.tsx, apps/mobile/src/files/search-view.ts, apps/mobile/src/files/FileRow.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/viewerModel.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "aprire risultato con lo stesso nome su mobile",
    "dettagli navigazione e ricerca mobile",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f5e9699c6c3619e1373b0df48a7db897b15114ae4dd5c22ce60343ff2f2399ed"
}
---
La ricerca mobile è limitata allo spazio di lavoro attivo. Le righe dei file mostrano nome, dimensione, data di aggiunta e indicatori di blocco e condivisione, ma non il percorso della cartella che li contiene.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" alt="Ricerca di file con lo stesso nome: conferma dello spazio di lavoro attivo, filtro e ordinamento dei file, confronto di dimensioni e date, controllo delle anteprime e dettagli estesi del file." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ricerca di file con lo stesso nome: conferma lo spazio di lavoro, filtra per **Files**, ordina i risultati, confronta dimensione e data, esamina anteprime e dettagli e verifica prima di agire. <a class="workflow-map-full" href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-open-same-name-result-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

L’ordinamento viene applicato nell’app alla pagina di risultati restituita. Le opzioni disponibili sono **Name (A–Z)**, **Name (Z–A)**, **Più recenti per primo** e **Più vecchi per primo**; nella scheda **Tutto** le cartelle restano prima dei file.

## Passaggi

1. Conferma lo spazio di lavoro nell’intestazione prima di aprire **Cerca**.
2. Inserisci una parte del nome del file per restringere i risultati, poi scegli la scheda **File**.
3. Usa **Più recenti per primo** o **Più vecchi per primo** quando la data di aggiunta è l’elemento più chiaro per distinguere i file.
4. Confronta dimensione, data, icona del lucchetto e icona del link attivo in ogni riga con lo stesso nome.
5. Apri uno dei risultati, esamina l’anteprima ed espandi **Dettagli file** per vedere, se disponibili, tipo, date e ore, autore del caricamento, regione, versione, link ed estensione.
6. Torna a **Cerca** e ripeti finché il contenuto non corrisponde; solo allora salvalo, condividilo, rinominalo, spostalo o mettilo nel cestino.

### Informazioni non disponibili nei risultati su mobile

Le righe di ricerca e i dettagli estesi del file non mostrano il percorso della cartella che contiene il file. **Salvato in** è la città della regione di archiviazione, non una directory. Se la posizione della cartella è determinante, esplora la struttura nota delle cartelle o usa un altro client dosya che mostri questa informazione.

Quando apri direttamente un risultato di ricerca, il visualizzatore non mostra l’elenco degli altri file nella cartella. In questo caso, scorrere tra i file non è quindi un metodo di confronto affidabile.

### Errori e indizi non aggiornati

L’icona di un link di condivisione attivo non identifica il contenuto: indica solo che il file ha uno o più link. Il numero di versione appare solo oltre la versione 1 e **Modificato** solo se diverso da **Aggiunto**. Se l’anteprima non si apre, puoi selezionare **Riprova**; questo non dimostra che il file con lo stesso nome sia sbagliato.

## Risultato previsto

Il file su cui agisci corrisponde al contenuto desiderato e ai metadati disponibili nello spazio di lavoro confermato. Se i risultati restano indistinguibili perché l’app mobile omette i percorsi delle cartelle, fermati e verifica nella struttura delle cartelle.

## Guide correlate

- [Sfogliare i file da dispositivo mobile](/files/mobile-browse-files)
- [Cambiare account su mobile](/account/mobile-switch-account)

---
{
  "articleId": "hc-mobile-preview-code-markdown",
  "locale": "it",
  "revision": 1,
  "title": "Anteprima del codice sorgente o di Markdown su mobile",
  "summary": "Visualizza codice o Markdown su mobile entro il limite di 200 KiB, usa i comandi per andare a capo, copiare e condividere e scopri il sottoinsieme Markdown supportato.",
  "category": "files",
  "articleSlug": "mobile-preview-code-markdown",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/TextStage.tsx, apps/mobile/src/viewer/codeHighlight.ts, apps/mobile/src/viewer/stages/MarkdownStage.tsx, apps/mobile/src/viewer/markdown.ts. Il comportamento in produzione non è stato testato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "anteprima codice Markdown mobile",
    "anteprime dei documenti su mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7e77c60349ea6d1e54d37bef4cf15b51394ca4bcadc4b2c7dd463e5271130ff3"
}
---
dosya mostra l’anteprima integrata dei file di testo solo se la dimensione dichiarata non supera 200 × 1024 byte. Per i file più grandi mostra un avviso sulle dimensioni e offre **Salva sul telefono** quando il download è consentito.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" alt="Flusso di anteprima di codice e Markdown: classificazione del file, limite di 200 KiB, vista della sintassi o Markdown formattato, comandi per andare a capo e scorrere e opzione Save." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso di anteprima di codice e Markdown: apri un file di testo supportato, verifica la vista e il numero di righe, usa il ritorno a capo o lo scorrimento, esamina i limiti di visualizzazione e salva se necessario. <a class="workflow-map-full" href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-code-markdown-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

I file sorgente sono mostrati in una vista a caratteri monospaziati con righe numerate e una semplice colorazione della sintassi. Markdown viene mostrato formattato anziché come sorgente grezzo.

## Passaggi

1. Apri il file e verifica estensione, dimensione, indicatore di blocco e numero di righe.
2. Per il codice, esamina le righe colorate in base al linguaggio e usa **A capo automatico** o lo scorrimento orizzontale.
3. Usa **Copia** o **Condividi** nella barra del codice solo dopo aver verificato che tutto il contenuto sia caricato.
4. Per Markdown, verifica che titoli, enfasi, elenchi, citazioni, link, linee orizzontali, codice in linea e blocchi di codice delimitati siano visualizzati come previsto dal sorgente.
5. Considera i costrutti Markdown non supportati come testo di paragrafo semplice, senza presumere una visualizzazione CommonMark completa.
6. Se il file supera 200 KiB o l’anteprima non riesce, salvalo quando consentito e aprilo in un editor dedicato.

### Classificazione del codice

dosya riconosce i comuni linguaggi di markup, JavaScript/TypeScript, CSS, Java/Kotlin/Swift/famiglia C, Go/Rust, JSON, SQL, YAML/TOML/INI, shell, Python/Ruby/Lua e molte estensioni di testo semplice. L’evidenziazione avviene una riga alla volta e non conserva lo stato dell’analisi, quindi stringhe o commenti su più righe possono avere colori imprecisi. È un aiuto alla lettura, non un compilatore.

### Supporto Markdown

Il sistema di visualizzazione supporta titoli visivi di livello 1–3, paragrafi, grassetto, corsivo, codice in linea, link esterni sicuri, blocchi di codice delimitati, citazioni in blocco, elenchi ordinati e non ordinati e linee orizzontali. I titoli di livello superiore usano lo stile del livello 3. Tabelle, immagini e strutture annidate non vengono interpretate come blocchi formattati e diventano testo leggibile.

Solo gli URL esterni sicuri si aprono nel browser di sistema. Un file in sola visualizzazione può essere letto ma non salvato; i byte soggetti a restrizioni non entrano nella cache persistente su disco.

## Risultato previsto

Un file supportato fino a 200 KiB si apre come codice evidenziato e leggibile o Markdown formattato con il tema dell’app. I contenuti lunghi o non supportati restano accessibili tramite scorrimento, vista alternativa in testo semplice o salvataggio esterno consentito.

## Guide correlate

- [Sfogliare i file su mobile](/files/mobile-browse-files)
- [Scaricare su mobile](/files/mobile-download-file)

---
{
  "articleId": "hc-quick-send-link",
  "locale": "it",
  "revision": 1,
  "title": "Aprire un link di Quick Send o risolvere un link che non funziona",
  "summary": "Scarica un file che qualcuno ti ha inviato con Quick Send, leggi il tempo rimasto e scopri perché un link di Quick Send dice che non funziona più.",
  "category": "sharing",
  "articleSlug": "quick-send-link",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file src/pages/send/[code].astro, src/lib/send/{limits,faq}.ts, apps/api/src/lib/send/{limits,ids,store}.ts, apps/api/src/pages/api/send/[code]/{meta,download,report}.ts e apps/api/migrations/0563_quick_send.sql. I download, i download ripresi e il modulo di segnalazione non sono stati provati in produzione.",
  "related": [
    "hc-quick-send",
    "hc-unavailable-link",
    "hc-create-link"
  ],
  "keywords": [
    "link quick send scaduto",
    "this link no longer works",
    "scaricare un file quick send",
    "link dosya.dev/send",
    "codice quick send sbagliato",
    "segnalare un file quick send",
    "download quick send non riuscito"
  ],
  "sourceRevision": 1,
  "sourceHash": "ff461ccbf74af57d24f314e84afe1385479513e4bf647d6e5b617798dae06b81"
}
---
Quando qualcuno ti invia un file con Quick Send, ricevi un link che inizia con dosya.dev/send/. Per scaricarlo non ti servono né un account né un’app. Il link funziona solo per sei ore dopo che il mittente ha terminato il caricamento, quindi scarica il file poco dopo averlo ricevuto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano la pagina di Quick Send con nome e dimensione del file, il conto alla rovescia, il pulsante Download e il file salvato nella cartella dei download." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>L’unica scadenza è il conto alla rovescia sulla pagina. Quando arriva a zero, il file sparisce per tutti. <a class="workflow-map-full" href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-light-href="/screenshots/quick-send-link-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/quick-send-link-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa mostra la pagina

Un link valido mostra il nome del file, la sua dimensione e “available for” seguito dalle ore e dai minuti rimasti. Sotto c’è il pulsante **Download**. Il file viene sempre salvato come download e non si apre mai nel browser. Apri solo file che aspettavi.

Finché il tempo non scade, puoi scaricare di nuovo il file o inoltrare il link tutte le volte che vuoi.

## Passaggi

1. Apri il link esattamente come l’hai ricevuto, senza aggiungere o togliere caratteri.
2. Confronta il nome e la dimensione del file con quello che ti ha detto il mittente.
3. Annota il tempo rimasto accanto ad “available for”.
4. Seleziona **Download** e, se il browser lo chiede, scegli dove salvare il file.
5. Attendi che il browser termini il download, poi apri il file dalla cartella dei download.
6. Se il file sembra sbagliato o pericoloso, apri **Report this file**, scegli un motivo e seleziona **Send report**.

## Quando la pagina dice This link no longer works

Ogni problema mostra lo stesso messaggio, **This link no longer works**, quindi la pagina non può dirti quale si è verificato. Le cause più comuni:

- **Le sei ore sono passate.** Eliminiamo il file poco dopo la scadenza del link e non possiamo recuperarlo. Chiedi al mittente di inviarlo di nuovo.
- **Il codice è sbagliato.** Un codice ha 12 caratteri, formati da lettere minuscole e dalle cifre da 2 a 9. Non contiene mai 0, 1, o, l o i. Un codice copiato da uno screenshot o dettato a voce si sbaglia facilmente, quindi chiedi il link come testo.
- **Il caricamento non è mai terminato.** Se il mittente ha chiuso la scheda in anticipo, nessun link è stato creato.
- **Il file è stato segnalato o rimosso.** Quando più persone diverse segnalano un file, il link smette di funzionare mentre lo esaminiamo.

## Problemi con il download

Se un download grande si interrompe a metà, avvialo di nuovo. Sono supportati i gestori di download che riprendono dal punto in cui si sono fermati. Se dalla stessa connessione chiedi il file molte volte in un minuto, dovrai attendere un po’ prima del tentativo successivo. Quando il conto alla rovescia arriva a zero, la pagina si ricarica e il link smette di funzionare, quindi avvia un download grande con largo anticipo.

## Risultato previsto

Il file è nella cartella dei download con il nome mostrato sulla pagina, e la sua dimensione corrisponde a quella indicata dalla pagina.

## Guide correlate

- [Inviare un file senza account con Quick Send](/sharing/quick-send)
- [Risolvere un link di condivisione non disponibile](/sharing/unavailable-link)
- [Crea un link sicuro per condividere file](/sharing/create-link)

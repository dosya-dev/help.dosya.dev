---
{
  "articleId": "hc-remote-download-errors",
  "locale": "it",
  "revision": 2,
  "title": "Risolvere un download remoto non riuscito",
  "summary": "Usa la notifica iniziale o il motivo nella riga non riuscita per distinguere errori di URL, dimensione, quota, blocco, origine, HTTP e rete prima di riprovare.",
  "category": "integrations",
  "articleSlug": "remote-download-errors",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisione locale per “Risolvere un download remoto non riuscito” rispetto all’implementazione rilasciata il 2026-10-14: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/index.ts`, `apps/api/src/lib/remote-download/types.ts`, `apps/api/src/lib/remote-download/durable-object.ts`. La superficie di produzione resta gestita da `apps/web/src/router.tsx` e dai relativi handler API; non viene descritto comportamento non rilasciato. Revisione del 2026-12-18 per i limiti del download remoto basati sul piano, in apps/api/src/lib/remote-download/daily-cap.ts.",
  "related": [
    "hc-remote-download",
    "hc-storage-usage"
  ],
  "keywords": [
    "errori download remoto",
    "operazioni download remoto",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "ce576076e0adbd17aa26e23f6617e03a7135591906f6053a0521198b56482025"
}
---
Gli errori del download remoto avvengono prima dell’invio o dopo la creazione di un’attività. I rifiuti iniziali restano nella notifica **Impossibile avviare il download**; gli errori di trasferimento rimangono in una riga **Operazione non riuscita.** con il motivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: distingui una notifica iniziale da un errore dell’attività; una creazione rifiutata non ha riga. Controlla dimensione e validatori di un’origine riprendibile: servono intervalli ed ETag forte. Risolvi la causa di origine o rete e crea una nuova attività. Verifica Done e i byte nella destinazione prima di nascondere la cronologia." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come distinguere una notifica iniziale da un errore dell’attività, senza riga se la creazione è rifiutata; controllare dimensione e validatori per un’origine riprendibile, con intervalli ed ETag forte; risolvere la causa di origine o rete e creare una nuova attività; verificare Done e i byte nella destinazione prima di nascondere la cronologia. <a class="workflow-map-full" href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-errors-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

| Messaggio rilasciato | Significato |
| --- | --- |
| **Indirizzo non consentito** | L’URL o un reindirizzamento viola le regole per gli indirizzi HTTPS pubblici. |
| **Non è un link diretto a un file** | La verifica ha ricevuto HTML o XHTML. |
| **Dimensione del file sconosciuta** | Nessun totale positivo e sicuro è arrivato da `Content-Range` o `Content-Length`. |
| **File troppo grande** | L’origine supera 1 TB per la modalità riprendibile a intervalli o 10 GiB per lo streaming. |
| **Spazio di archiviazione insufficiente** | L’invio o il completamento non ha potuto riservare la quota della destinazione. |
| **File modificato sul server di origine** | Il validatore o il numero di byte è cambiato dopo la verifica. |
| **Impossibile collegarsi all’origine** | I tentativi di rete sono esauriti. |
| **La destinazione è una copia di sicurezza bloccata** | La registrazione finale aveva come destinazione una struttura di copie di sicurezza WordPress bloccata. |
| **Source returned HTTP N** | L’origine ha restituito quello stato finale. |

## Prima di iniziare

Mantieni visibile la riga non riuscita e annota nome del file, ora iniziale, avanzamento in byte e motivo esatto. La tabella elenca al massimo le 50 attività più recenti non nascoste.

## Passaggi

1. Stabilisci se l’errore è apparso nella notifica iniziale o nella riga di un’attività creata: questo determina se esistono un trasferimento e una voce nel limite giornaliero.
2. Per errori di URL verifica accesso HTTPS diretto, DNS pubblico, reindirizzamenti, tipo di contenuto della risposta e dimensione positiva affidabile.
3. Per **File troppo grande**, usa un’origine che supporti intervalli e un ETag forte per file fino a 1 TB; altrimenti il limite dello stream in un passaggio è 10 GiB.
4. Per errori di quota o blocco, libera capacità o scegli una cartella sbloccata prima di riprovare: l’attività non riuscita non ha un’azione Retry.
5. Per errori di rete o HTTP, correggi prima l’origine. Le risposte `429` e `5xx` riprovabili usano attese di 5, 10, 20, 40 e 80 secondi prima che il sesto errore diventi definitivo.
6. Avvia una sola attività sostitutiva, controlla gli aggiornamenti della pagina ogni tre secondi e verifica **Completato** e il file di destinazione prima di nascondere la vecchia riga.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Riferimento per un download remoto non riuscito: pagina panoramica Download remoti di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per un download remoto non riuscito: pagina panoramica Download remoti di dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La richiesta corretta crea una nuova attività in coda oppure mostra il limite rimasto con il messaggio esatto. Le righe non riuscite non riprendono; il recupero avviene tramite un nuovo invio.

I limiti dipendono dal piano del proprietario dello spazio di lavoro. Con il piano gratuito, o con un piano a pagamento il cui pagamento non è andato a buon fine, uno spazio di lavoro può eseguire tre download alla volta e creare 20 attività in una finestra mobile di 24 ore. I piani a pagamento e le prove consentono 30 download simultanei per spazio di lavoro e non hanno un conteggio giornaliero per spazio di lavoro. Con qualsiasi piano, un account può creare fino a 1.000 attività in una finestra mobile di 24 ore in tutti gli spazi di lavoro di cui è proprietario. Se ti serve di più, possiamo concordare con te un limite diverso. La barra sotto il campo del link mostra quale conteggio si applica e quanto ne hai già usato. Nascondere una riga finale non la rimuove da questi conteggi.

## Guide correlate

- [Scaricare un URL remoto](/integrations/remote-download)
- [Capire i limiti di spazio](/uploading/storage-usage)

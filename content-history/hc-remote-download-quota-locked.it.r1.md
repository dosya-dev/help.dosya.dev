---
{
  "articleId": "hc-remote-download-quota-locked",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere errori di quota o destinazione bloccata nel download remoto",
  "summary": "Risolvi errori di spazio o destinazione bloccata, considera il controllo della quota al completamento e riprova in sicurezza in una cartella scrivibile.",
  "category": "integrations",
  "articleSlug": "remote-download-quota-locked",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisione locale per “Risolvere errori di quota o destinazione bloccata nel download remoto” rispetto all’implementazione rilasciata il 2026-10-14: `apps/web/src/pages/integrations/remote-download.tsx`, `apps/api/src/pages/api/remote-downloads/index.ts`, `apps/api/src/lib/remote-download/durable-object.ts`, `apps/api/src/lib/ingest/register.ts`. La superficie di produzione resta gestita da `apps/web/src/router.tsx` e dai relativi handler API; non viene descritto comportamento non rilasciato.",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "quota download remoto cartella bloccata",
    "dettagli errore download remoto",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "c65cbcfde3b99dffc9e34324e1bb05e0fd7fe909b86be0e549c1575270e2165c"
}
---
Un download remoto controlla lo spazio prima di iniziare, di nuovo entrando in **Finalizing** ed effettua una riserva atomica durante la registrazione del file. La capacità consumata da altre operazioni durante il trasferimento può quindi causare **Spazio di archiviazione insufficiente** alla fine.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: confronta spazio libero e dimensione dell’attività, considerando i caricamenti simultanei. Scegli una cartella fuori dalle strutture di copie bloccate: le cartelle bloccate rifiutano la registrazione. Risolvi capacità o blocco e crea una nuova attività. Attendi Finalizing e Done, poi verifica la dimensione completa salvata in byte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come confrontare spazio libero e dimensione dell’attività considerando i caricamenti simultanei; scegliere una cartella fuori dalle strutture di copie bloccate; risolvere capacità o blocco e creare una nuova attività; attendere Finalizing e Done e verificare la dimensione completa salvata in byte. <a class="workflow-map-full" href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-quota-locked-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Un controllo finale distinto protegge le strutture di copie di sicurezza WordPress. Se la cartella scelta è sotto un blocco attivo, la riga mostra **La destinazione è una copia di sicurezza bloccata** e non vi viene registrato alcun file.

## Prima di iniziare

Annota spazio di lavoro e cartella di destinazione, dimensione dell’origine e messaggio esatto della riga fallita. Limiti del piano del proprietario o dello spazio di lavoro, regole su dimensioni o estensioni dei file e ruolo di caricamento possono bloccarla, ma la tabella Download remoto raggruppa gli errori di spazio sotto **Spazio di archiviazione insufficiente**.

## Passaggi

1. Apri la vista dello spazio di archiviazione dello spazio di lavoro di destinazione e confronta la capacità disponibile con i byte totali dell’attività, lasciando posto per altri caricamenti attivi.
2. Elimina i dati non necessari o aumenta la capacità applicabile, poi aggiorna finché non vedi il nuovo spazio libero.
3. Se la riga mostra **La destinazione è una copia di sicurezza bloccata**, scegli una cartella fuori da quella struttura di copie o attendi la fine del blocco; altre attività verso la stessa cartella bloccata falliranno di nuovo.
4. Torna a **Integrazioni → Download remoto** e scegli di nuovo lo spazio di lavoro attivo e la cartella scrivibile verificata.
5. Invia l’URL diretto come nuova attività; quelle non riuscite non possono essere riprese né indirizzate altrove e la X finale le rimuove solo dall’elenco.
6. Attendi **Finalizing**, verifica **Completato** e controlla la dimensione completa del file in byte nella cartella scelta prima di nascondere l’errore.

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="Riferimento per errori di quota o destinazione bloccata: pagina panoramica Download remoti di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per errori di quota o destinazione bloccata: pagina panoramica Download remoti di dosya. <a href="/screenshots/remote-downloads-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L’attività sostitutiva supera controllo iniziale, controllo al completamento e riserva atomica finale. Il file viene registrato una volta in una destinazione sbloccata e l’attività non riuscita resta solo come cronologia rimovibile.

Se la capacità sembra ancora sufficiente, controlla le regole dello spazio di lavoro su dimensioni ed estensioni dei file e verifica che la tua appartenenza attuale consenta il caricamento. La notifica API iniziale conserva il messaggio dettagliato sulla quota, anche se la riga finale usa un’etichetta più breve per lo spazio.

## Guide correlate

- [Risolvere i problemi dei download remoti](/integrations/remote-download-errors)
- [Avviare un download remoto](/integrations/remote-download-start)

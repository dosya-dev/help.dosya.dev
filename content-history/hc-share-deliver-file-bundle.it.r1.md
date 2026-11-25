---
{
  "articleId": "hc-share-deliver-file-bundle",
  "locale": "it",
  "revision": 1,
  "title": "Consegnare più file con una sola condivisione",
  "summary": "Crea un link per 1–100 file dello stesso spazio di lavoro, applica controlli su destinatari e download e verifica l’intero insieme pubblico prima della consegna.",
  "category": "sharing",
  "articleSlug": "share-deliver-file-bundle",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisione locale rispetto al comportamento del codice corrente il 2026-10-14; il rilascio in produzione non è stato verificato. Fonti: apps/api/src/lib/share/access.ts, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/recipients.ts, apps/api/src/lib/share/downloads.ts, src/components/share/ShareShell.astro. Correzione circoscritta verificata sul codice il 2026-10-23 rispetto a apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/create.ts, apps/api/src/pages/api/share/[token]/download-all.ts e src/components/share/ShareShell.astro. Corretti i campi attuali di creazione dell’insieme e il comportamento ZIP; precisate le istruzioni generiche sui download per non promettere controlli ignorati o derivati delle immagini universali. La data di revisione dell’intero articolo e le immagini mantengono l’ambito originale. Nessuna condivisione in produzione è stata eseguita.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "consegnare insieme file condivisi",
    "ciclo di consegna link di condivisione",
    "guida dosya",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "a0e2f01842054776112b86ca0d688d52f1e6e230a1f9812b9760912fe59f63fc"
}
---
Un insieme di file mette più file dietro un solo URL. I file scelti devono essere attivi, visibili, nel tuo ambito e nello stesso spazio di lavoro; il link può contenere al massimo 100 file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" alt="Mappa in quattro passaggi: scegliere file dello stesso spazio di lavoro, inviare link o email, controllare gli invii parziali e provare ogni riquadro Bundle." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crea un link per i file controllati, esamina gli invii falliti prima di riprovare e verifica il Bundle del destinatario e le azioni di download disponibili. <a class="workflow-map-full" href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-deliver-file-bundle-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In **File**, scegli da 1 a 100 file attivi dello stesso spazio di lavoro. Ti serve `create_share_links` e ogni elemento deve essere visibile e nell’ambito delle cartelle consentite.
2. Scegli **Condividi** e verifica che la finestra indichi **un solo link per tutti**. ID duplicati, file mancanti, file di spazi di lavoro diversi e destinazioni nascoste vengono rifiutati.
3. Scegli **Via email** per l’invio o **Tramite link** per un URL utilizzabile da chi lo possiede. La condivisione via email supporta al massimo 50 indirizzi deduplicati; lascia attivo **Solo queste persone possono aprirlo** se l’inoltro non deve concedere accesso.
4. Imposta **Scade tra** e, se necessario, una password di almeno 8 caratteri. L’endpoint dell’insieme salva attualmente scadenza, password, accesso dei destinatari, titolo e messaggio. I campi della finestra web per sola visualizzazione, rimozione metadati e limite di download non vengono applicati alla creazione dell’insieme.
5. Crea o invia l’insieme. Un risultato parziale indica gli indirizzi che dosya non ha raggiunto. Se tutte le email falliscono, compare **Could not send email** dopo la creazione del link: controlla **Condivisi** prima di riprovare per evitare un altro link attivo. Aggiungi in seguito sola visualizzazione o un limite di download dall’app mobile.
6. Apri l’URL risultante in una finestra privata e controlla numero e nomi dei file. Se sono visibili più file, la pagina mostra una griglia **Bundle**. Apri ogni riquadro per verificarlo. Quando i download sono consentiti, **Scarica tutto** richiede uno ZIP dei membri visibili dell’insieme, soggetto ai limiti dell’archivio di 10.000 voci e 5 GiB e ai limiti di accesso e download del link.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Conferma di creazione della condivisione con il nuovo URL e il comando per copiarlo." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Dopo la creazione dell’insieme, copia il suo unico URL e prova quell’indirizzo esatto prima di inviarlo tramite il canale scelto. <a href="/screenshots/share-created-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Un URL di condivisione attivo apre l’insieme verificato con scadenza, password e restrizione dei destinatari applicate; una successiva modifica da mobile mantiene lo stesso URL.

**Modificare o eliminare un file di origine cambia ciò che la condivisione può fornire; l’insieme non è un archivio separato.**
**Creare un nuovo insieme non revoca i link precedenti che coprono gli stessi file.**

## Guide correlate

- [Creare un link](/sharing/create-link)
- [Verificare una consegna](/sharing/audit-delivery)

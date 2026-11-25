---
{
  "articleId": "hc-mobile-file-confirm-workspace",
  "locale": "it",
  "revision": 1,
  "title": "Verificare lo spazio di lavoro attivo su mobile",
  "summary": "Verifica spazio di lavoro attivo, ruolo, cartelle accessibili, archiviazione e destinazione della copia di sicurezza prima di aprire, condividere, spostare o caricare file.",
  "category": "files",
  "articleSlug": "mobile-file-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/mobile/src/files/WorkspaceHeader.tsx, apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/WorkspaceGate.tsx, apps/mobile/src/files/workspaceStore.ts. Il comportamento in produzione non è stato testato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "verificare spazio di lavoro file mobile",
    "dettagli gestione file mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b4463e36d1d219fd8c301b314f7c989d3561441d2505d4b424227d88ffd8f40"
}
---
Il selettore degli spazi di lavoro è il comando che mostra nome e ruolo in cima a **File**, **Copia di sicurezza** e **Impostazioni**. Determina lo spazio usato dalla maggior parte degli elenchi e delle azioni nell’app mobile.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" alt="Flusso di verifica dello spazio di lavoro: comando nell’intestazione, dettagli del selettore, segno di spunta, schermata di cambio di due secondi e verifica in Files." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso di verifica: apri il selettore nell’intestazione, confronta ruolo, cartelle accessibili, spazio e indicatori della copia di sicurezza, scegli lo spazio di lavoro, attendi il cambio e verifica Files. <a class="workflow-map-full" href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

La selezione attiva viene salvata sul dispositivo e ripristinata al riavvio. Se lo spazio di lavoro salvato non esiste più, dosya sceglie il primo disponibile dopo il caricamento dello store.

## Passaggi

1. Leggi il nome dello spazio di lavoro nell’intestazione prima di aprire un file o eseguire un’azione distruttiva.
2. Controlla il tuo ruolo nella seconda riga; se hai accesso limitato a una cartella, vedrai anche il suo nome.
3. Tocca il nome dello spazio di lavoro per aprire **I tuoi spazi di lavoro**.
4. Confronta nome, spazio libero, scudo della copia di sicurezza e indicatore **Copia di sicurezza in corso** di ogni spazio, se presenti.
5. Scegli lo spazio desiderato e attendi la schermata di cambio di due secondi mentre le relative richieste si aggiornano.
6. Torna a **File** e verifica che siano presenti le cartelle radice previste o che sia mostrato lo stato vuoto prima di caricare, spostare, condividere o eliminare.

### Cosa indicano i simboli

Un segno di spunta indica lo spazio attualmente mostrato. Uno scudo indica una destinazione della copia di sicurezza; non significa che ogni operazione corrente sui file la usi. **Copia di sicurezza in corso** indica lo spazio usato dalla copia di sicurezza in corso.

La riga del ruolo può mostrare Proprietario, Amministratore o un altro ruolo configurato. Se l’accesso è limitato a una cartella radice, dosya aggiunge il nome di quella cartella. È normale che non siano visibili i file al di fuori di essa e non è possibile raggiungerli cambiando cartella nell’app.

### Azioni con un contesto proprio

Un file aperto dalla ricerca o da un link diretto può appartenere a uno spazio diverso da quello visibile. Il gestore dei download registra l’ID dello spazio del file, se disponibile, affinché un trasferimento in corso mantenga l’etichetta corretta dopo un cambio. Per navigare, cercare, caricare, eseguire copie di sicurezza dei contatti, usare i segnaposto sulla mappa e rivedere i duplicati, fai riferimento allo spazio nell’intestazione.

Quando crei uno spazio di lavoro da questo selettore, lo attivi subito. La creazione rapida non offre un selettore della regione di archiviazione; il server sceglie la regione più vicina.

## Risultato previsto

L’intestazione mostra lo spazio e il ruolo desiderati. Dopo la scomparsa della schermata di cambio, l’elenco dei file corrisponde allo spazio selezionato e le azioni successive relative allo spazio usano tale selezione, a meno che un percorso specifico del file non contenga già il proprio ID dello spazio.

## Guide correlate

- [Sfogliare i file su mobile](/files/mobile-browse-files)
- [Scaricare un file su mobile](/files/mobile-download-file)

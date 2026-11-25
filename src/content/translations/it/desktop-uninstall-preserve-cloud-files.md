---
{
  "articleId": "hc-desktop-uninstall-preserve-cloud-files",
  "locale": "it",
  "revision": 1,
  "title": "Disinstallare l’app desktop conservando i file cloud",
  "summary": "Verifica i file cloud e quelli solo locali, rimuovi ogni coppia di sincronizzazione e disinstalla considerando la conservazione dei dati su Windows, macOS o Linux.",
  "category": "desktop",
  "articleSlug": "desktop-uninstall-preserve-cloud-files",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-15 rispetto a apps/desktop/electron-builder.yml, apps/desktop/src/main/sync/index.ts e apps/desktop/src/renderer/pages/SyncPage.tsx; nessuna installazione in produzione è stata disinstallata.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "disinstallazione desktop conservare file cloud",
    "dettagli ciclo di vita app desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "b0c294fa3c3715d2f76de93027f0f9475a0c76f0e550e00878d98fce760b5945"
}
---
Disinstallare dosya non invia richieste di eliminazione cloud né cancella le cartelle sincronizzate. Proteggi prima il lavoro presente solo in locale, rimuovi le coppie attive e poi segui la procedura di disinstallazione del sistema operativo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: censire coppie ed errori, verificare gli oggetti cloud sul web, rimuovere le coppie senza eliminare file e ricontrollare i percorsi cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Annota ogni coppia, verifica il cloud separatamente, rimuovi le associazioni senza eliminare file e ricontrolla l’app web dopo la disinstallazione. <a class="workflow-map-full" href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Per ogni coppia controlla **Problemi** e attendi il completamento dei caricamenti importanti. Verifica le copie cloud insostituibili tramite l’app web, inclusi percorso, dimensione e leggibilità dei contenuti. Copia ogni elemento non riuscito o presente solo in locale fuori dalla radice di sincronizzazione.

La pagina Sincronizzazione indica: **Rimuovere una coppia interrompe la sincronizzazione ma non elimina i file da nessuno dei due lati.** Questo è il modo consigliato per evitare che una configurazione conservata riprenda dopo la reinstallazione.

## Procedura

1. Elenca ogni coppia, la radice locale, la destinazione cloud, la modalità e ogni file mostrato in **N file non sincronizzati**.
2. Apri l’app web e verifica gli oggetti cloud importanti indipendentemente dal client desktop.
3. Crea una copia di sicurezza degli elementi presenti solo in locale o non riusciti in una cartella non gestita da dosya.
4. Dal menu di ogni coppia scegli **Rimuovi**, poi verifica che i file locali e cloud esistano ancora nelle rispettive posizioni.
5. Disinstalla dosya con la procedura standard di rimozione delle applicazioni del sistema operativo.
6. Accedi di nuovo tramite l’app web e verifica gli stessi percorsi cloud, poi decidi se riutilizzare le cartelle locali conservate dopo la reinstallazione.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Riferimento per la disinstallazione conservando i file cloud: pagina panoramica dell’app desktop dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per la disinstallazione conservando i file cloud: pagina panoramica dell’app desktop dosya. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Su Windows, il programma di disinstallazione NSIS elimina `%APPDATA%/dosya`, inclusi sessione, configurazione delle coppie e indice locale di sincronizzazione, lasciando intatte le cartelle sincronizzate. I pacchetti macOS e Linux non richiedono un’eliminazione automatica equivalente dei dati utente, quindi la configurazione può restare sul disco.

## Risultato previsto

I file cloud restano disponibili perché rimozione delle coppie e disinstallazione non li eliminano. Restano anche le cartelle locali sincronizzate, mentre Windows cancella i dati dell’app dosya e macOS o Linux possono conservarli.

Se un file cloud manca prima della disinstallazione, fermati e recuperalo dalla copia locale o dalle informazioni sull’elemento non riuscito. La rimozione del client non può completare un caricamento che non ha mai raggiunto il servizio.

## Guide correlate

- [Installare l’app desktop e accedere](/desktop/install-and-sign-in)
- [Verificare gli aggiornamenti desktop](/desktop/desktop-check-updates)

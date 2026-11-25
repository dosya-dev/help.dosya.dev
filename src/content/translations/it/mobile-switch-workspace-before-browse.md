---
{
  "articleId": "hc-mobile-switch-workspace-before-browse",
  "locale": "it",
  "revision": 1,
  "title": "Cambiare spazio di lavoro da dispositivo mobile prima di esplorare",
  "summary": "Cambia lo spazio di lavoro di File da mobile prima di esplorare, individua destinazioni delle copie di sicurezza e ruoli limitati e scopri come vengono caricati i dati dello spazio scelto.",
  "category": "files",
  "articleSlug": "mobile-switch-workspace-before-browse",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/WorkspaceSwitchSplash.tsx, apps/mobile/src/files/WorkspaceHeader.tsx, apps/mobile/src/files/workspaceStore.ts e apps/mobile/src/files/hooks.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "cambiare spazio di lavoro da dispositivo mobile prima di esplorare",
    "dettagli su navigazione e ricerca da dispositivo mobile",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f25a7d0de798cc454d8877a5868bdc3459cb0758c1535e825b806c61dfb334fa"
}
---
Il nome dello spazio di lavoro in alto in dosya determina il contesto di File, Cerca, Copia di sicurezza e Impostazioni. Cambialo prima di esplorare, così le azioni sui file e le ricerche successive riguardano lo spazio desiderato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" alt="Cambio dello spazio di lavoro da mobile: apri l’elenco degli spazi, scegli la destinazione, verifica il nome e l’elenco dei file nella cartella radice e ricontrolla l’intestazione prima di agire su un file." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cambio dello spazio di lavoro da mobile: apri l’elenco degli spazi, scegli la destinazione, verifica il nome e l’elenco dei file nella cartella radice e ricontrolla l’intestazione prima di agire su un file. <a class="workflow-map-full" href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il pannello è **I tuoi spazi di lavoro**. Una spunta indica lo spazio di lavoro attivo, uno scudo indica una destinazione di copia di sicurezza configurata e durante una copia può apparire **Copia di sicurezza in corso**. Gli spazi con archiviazione mostrano lo spazio libero. L’intestazione di un membro con accesso limitato indica anche il ruolo e la cartella radice.

## Passaggi

1. Tocca il nome dello spazio di lavoro corrente nell’intestazione per aprire **I tuoi spazi di lavoro**.
2. Confronta i nomi degli spazi, il segno di spunta dello spazio attivo, il testo relativo al ruolo o alla cartella radice, lo scudo della copia di sicurezza e lo spazio disponibile.
3. Tocca lo spazio di lavoro di cui vuoi esplorare i file; toccare la riga già attiva non ha effetto.
4. Attendi la schermata **Cambio spazio di lavoro…**, che resta visibile per due secondi mentre le schermate selezionano e caricano le query associate all’ID del nuovo spazio di lavoro.
5. Verifica che il nome dello spazio scelto compaia nell’intestazione ed esamina l’elenco dei file nella cartella radice.
6. Prima di caricare, eliminare, condividere o cercare, ricontrolla l’intestazione: queste azioni usano lo spazio di lavoro attivo.

Il cambio aggiorna subito `activeId` e lo salva nell’archiviazione sicura. Le schermate selezionano quindi le chiavi delle query contenenti l’ID del nuovo spazio di lavoro e, se necessario, ne recuperano i dati; i dati nella cache dello spazio precedente possono restare memorizzati, ma non costituiscono più l’elenco attivo. Dopo il cambio, chi ha un ruolo limitato a una cartella può arrivare alla radice indicata anziché a quella globale dello spazio di lavoro. Il cambio non sposta file, non modifica l’appartenenza né gli spazi che ricevono le copie di sicurezza mobile.

## Risultato previsto

Dopo la transizione di due secondi, l’intestazione e l’elenco dei file corrispondono allo spazio di lavoro selezionato. I file esistenti restano dove sono; la navigazione e le ricerche successive usano il nuovo spazio attivo nei limiti del ruolo e della cartella radice.

## Guide correlate

- [Sfogliare i file da dispositivo mobile](/files/mobile-browse-files)
- [Cambiare account su mobile](/account/mobile-switch-account)

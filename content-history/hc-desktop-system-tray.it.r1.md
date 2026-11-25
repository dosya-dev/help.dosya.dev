---
{
  "articleId": "hc-desktop-system-tray",
  "locale": "it",
  "revision": 1,
  "title": "Usare l’icona dosya nell’area di notifica",
  "summary": "Controlla ogni coppia di sincronizzazione dall’icona dosya, usa i comandi per pausa, ripresa, sincronizzazione, cartelle, caricamento e finestra, poi verifica il risultato nell’app.",
  "category": "desktop",
  "articleSlug": "desktop-system-tray",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-15 rispetto a apps/desktop/src/main/tray.ts, apps/desktop/src/main/sync-status-summary.ts e ai relativi test; le azioni dell’icona non sono state ricontrollate nelle versioni di produzione.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "area di notifica desktop",
    "ciclo di vita app desktop",
    "Guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "87524cc9f0a510a2cd0330c764ae97f591cb83a1a290fe5bad7e01393fea5921"
}
---
L’icona dosya nell’area di notifica o nella barra dei menu riepiloga tutte le coppie di sincronizzazione configurate. Offre comandi rapidi per l’intero motore e le singole cartelle; non sceglie uno spazio di lavoro o una sessione desktop attivi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi per l’icona dosya: leggi il riepilogo generale, individua nome e stato di una coppia, usa un comando di sincronizzazione e verifica lo stato nell’app." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa il riepilogo e i nomi delle coppie nel menu dell’icona per scegliere il comando di sincronizzazione, poi verifica lo stesso stato nella pagina di sincronizzazione. <a class="workflow-map-full" href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Prima di iniziare

Trova l’icona dosya nell’area di notifica di Windows, nella barra dei menu di macOS o nell’area fornita dall’ambiente desktop Linux. Un clic apre la finestra principale; su Windows funziona anche il doppio clic.

## Passaggi

1. Apri il menu dell’icona e leggi la riga disattivata **Sincronizzazione: {summary}** prima di agire.
2. Controlla ogni voce **workspaceName/remoteFolderName - {status}** per individuare la coppia che richiede attenzione.
3. Scegli **Sospendi la sincronizzazione** o **Riprendi sincronizzazione** per il motore, oppure **Sincronizza tutto ora** per richiedere un passaggio immediato.
4. Usa **Apri la cartella di sincronizzazione** per un percorso locale associato oppure scegli **Carica file…** per aprire la sezione **Carica** dell’app e scegliere lì un file.
5. Scegli **Apri dosya** o fai clic sull’icona nell’area di notifica per portare in primo piano la finestra principale.
6. Apri **Sincronizzazione** nell’app e verifica lo stesso stato della coppia, il numero di file non riusciti o la ripresa dell’attività.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Riferimento per l’icona dosya nell’area di notifica: app desktop dosya con spazio di lavoro attivo e navigazione desktop." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Riferimento per l’icona dosya nell’area di notifica: app desktop dosya con spazio di lavoro attivo e navigazione desktop. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

Le etichette delle coppie includono **Sincronizzato**, **Sincronizzazione…**, **In pausa**, **Errore**, **In attesa**, **Offline**, **Richiede attenzione** e **Permesso richiesto**. I riepiloghi generali possono indicare pausa per manutenzione, errori, coppie offline, cartelle da controllare, file in sincronizzazione, file non sincronizzati, coppie in pausa o **Tutto sincronizzato**. Il suggerimento segue `dosya - {summary}`.

Il menu viene ricostruito al massimo una volta al secondo, quindi un conteggio che varia in fretta può restare indietro rispetto alla sincronizzazione. **Esci da dosya** arresta il client; la chiusura o il nascondimento della finestra sono azioni diverse.

## Risultato previsto

L’azione richiesta dal menu influisce sulla coppia o sul motore generale desiderato e, dopo l’aggiornamento, la pagina principale di sincronizzazione conferma lo stesso stato.

Se il conteggio nel menu differisce brevemente dalla pagina di sincronizzazione, attendi almeno un secondo e riapri il menu. Gli aggiornamenti sono limitati a uno al secondo e quello pianificato usa lo stato più recente.

## Guide correlate

- [Installare l’app desktop](/desktop/install-and-sign-in)
- [Diagnosticare la sincronizzazione desktop](/desktop/sync-issues)

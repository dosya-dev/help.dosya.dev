---
{
  "articleId": "hc-desktop-deletion-guard",
  "locale": "it",
  "revision": 1,
  "title": "Proteggersi da eliminazioni di massa impreviste",
  "summary": "Esamina un’eliminazione di massa sospesa, scegli se conservare le copie cloud o spostarle nel cestino e risolvi in sicurezza errori di permesso o di rete nella sincronizzazione desktop.",
  "category": "desktop",
  "articleSlug": "desktop-deletion-guard",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificati localmente apps/desktop/src/main/sync/deletion-guard.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/renderer/pages/SyncPage.tsx e apps/desktop/src/main/sync/sync-engine-refusals.test.ts. Il comportamento in produzione non è stato provato e non sono state eseguite azioni in produzione.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "protezione eliminazione desktop",
    "sincronizzazione desktop avanzata",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "5fe7a7f47de6cf6a317c7a7d011705131ce5896bd56e44abc101e49ce06f211b"
}
---
dosya mette in pausa una coppia di sincronizzazione quando una scomparsa locale sembra dovuta a una cartella illeggibile o scollegata più che a un’eliminazione intenzionale. La protezione si attiva solo se la coppia monitora più di 10 file e un singolo gruppo del monitor eliminerebbe sia più di 5 file sia più della metà di tutti i file monitorati.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" alt="Protezione della sincronizzazione desktop: struttura locale mancante e scelte Keep the cloud copies o Delete from the cloud too." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Esamina la coppia di sincronizzazione indicata e i percorsi di esempio prima di decidere cosa accade alle copie nel cloud. <a class="workflow-map-full" href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Ricollega un’unità esterna, rimonta un volume di rete o ripristina la cartella locale spostata prima di decidere.
- Apri **Sincronizzazione** e identifica la coppia tramite nome della cartella cloud e percorso locale. L’avviso include fino a cinque percorsi mancanti di esempio e il conteggio rimanente.
- Impedisci ad altri strumenti di modificare la stessa struttura locale finché la coppia non è tornata operativa.
- Eliminare un elemento caricato da te richiede **delete_own_files**; eliminarne uno di un altro membro richiede **delete_any_file**. Un gruppo misto può quindi completarsi solo in parte. La protezione fa parte della sincronizzazione desktop nelle versioni Windows, macOS e Linux supportate e non richiede un piano specifico.

## Procedura

1. Trova l’avviso che inizia con **dosya ha messo in pausa questa cartella: _N_ file sono scomparsi dal computer.**
2. Confronta cartella cloud, percorso locale, nomi di esempio e conteggio totale mostrati con il dispositivo. Se un’unità era scollegata o una cartella spostata per errore, ripristina prima quel percorso.
3. Scegli **Mantieni le copie nel cloud** se la scomparsa locale era accidentale o incerta. dosya cancella il gruppo sospeso senza modificare il server, riavvia il monitor ed esegue una scansione completa.
4. Scegli **Elimina anche dal cloud** solo se ogni scomparsa elencata era intenzionale. Il pulsante diventa **Eliminazione…** mentre dosya invia gli ID sospesi in un unico gruppo cloud.
5. Controlla la notifica del risultato e l’attività di sincronizzazione. Un’eliminazione completa indica **_N_ file eliminati dal cloud**. Se li conservi, indica **Copie cloud mantenute**.
6. Se il risultato parziale del server ha eliminato meno oggetti del richiesto, usa il registro attività per individuare la differenza; dosya continua a monitorare le righe rimanenti senza dichiarare un falso successo.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Vista Sync Activity desktop verificata per confermare la ripresa della coppia protetta dopo la decisione di eliminazione." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Dopo la decisione, verifica che la coppia interessata riprenda e registri il risultato effettivo del server. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa cambia con ogni scelta

**Mantieni le copie nel cloud** non elimina i dati sul server. Una scansione successiva riconcilia le copie cloud ancora presenti secondo la modalità della coppia, quindi possono tornare in locale dove i download sono abilitati.

**Elimina anche dal cloud** sposta i file cloud accettati nel cestino cloud. L’azione modifica lo spazio di archiviazione condiviso e può influire su ogni dispositivo che sincronizza la cartella. Il recupero è possibile solo finché le regole di conservazione mantengono i file; un’eliminazione definitiva o un elemento scaduto non sono reversibili dalla protezione desktop.

Mentre la domanda è aperta, il monitor è fermo e la coppia indica **needs-confirmation**. Esiste un solo gruppo di eliminazione sospeso per coppia e le modifiche non correlate attendono la scansione completa dopo la decisione.

## Risoluzione dei problemi

- **No delete permission** o un altro 403 ripristina la stessa sospensione. Chiedi al proprietario o amministratore dello spazio di lavoro il permesso di eliminazione corretto, poi riprova.
- **session expired** richiede di accedere di nuovo prima di confermare. I file in attesa restano sospesi.
- Un rifiuto per limite di richieste invita a riprovare dopo un minuto; l’app non chiude la richiesta né dichiara avvenuta l’eliminazione.
- **Impossibile applicare la modifica. Riprova.** lascia la coppia in pausa. Risolvi la connessione e usa la richiesta esistente invece di ricreare la coppia.
- Una scansione che non riesce a leggere una cartella può indicare che i file **non sono stati eliminati questa volta** e che dosya riproverà alla prossima scansione riuscita. Ripristina prima l’accesso al percorso.

## Risultato previsto

La coppia scelta riprende solo dopo che il gruppo sospeso viene conservato o elaborato con successo. La scelta di conservare mantiene i file sul server; confermare sposta nel cestino solo gli ID accettati dal server. I rifiuti mantengono sospensione e record monitorati per consentire il recupero senza perdita silenziosa di dati.

## Guide correlate

- [Diagnosi sincronizzazione](/desktop/sync-issues)
- [Modalità di sincronizzazione](/desktop/sync-modes)

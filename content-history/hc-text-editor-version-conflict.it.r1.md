---
{
  "articleId": "hc-text-editor-version-conflict",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere un conflitto di modifica del testo",
  "summary": "Proteggi le modifiche nel browser se è stata salvata un’altra versione: conserva la bozza, riapri il contenuto più recente, unisci le modifiche e salva una volta.",
  "category": "files",
  "articleSlug": "text-editor-version-conflict",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato il 2026-10-14 rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts e apps/api/src/pages/api/upload/init.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione. Controllo circoscritto del codice sorgente il 2026-10-23 rispetto a apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts e al percorso di inizializzazione del caricamento: distinzione tra l’editor a pagina intera per testo non formattato/Markdown e la sovrapposizione del visualizzatore, inclusi caricamento del contenuto attuale, comandi di salvataggio, bozze e controlli client dei conflitti. Conservata la data originale della revisione completa; produzione non verificata.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "conflitto versione editor testo",
    "modifica testo browser",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "1a4a529da8907cb9aaf34c268afbab12d7d8223377a10f54b1d598f60a5e8c39"
}
---
L’editor a pagina intera per `.txt`, `.md` e `.markdown` controlla i dettagli attuali del file prima di salvare e può mostrare l’avviso **Il file è stato modificato dopo che l’hai aperto.** La sovrapposizione del visualizzatore per gli altri testi leggibili non esegue questo controllo. Nessuno dei due editor invia `expected_version` per rendere atomica la scrittura finale, quindi il controllo a pagina intera non esclude modifiche tra il controllo e il caricamento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" alt="Schema in quattro passaggi adattato al tema: copia una bozza non salvata, chiudi senza salvare, riapri l'ultima versione e unisci prima di Save version." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra conservazione e unione manuali della bozza, necessarie per la sovrapposizione del visualizzatore e utili anche con il controllo dei conflitti prima del salvataggio nell'editor a pagina intera. <a class="workflow-map-full" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Interrompi le modifiche quando scopri che un altro client ha salvato lo stesso file. Se l’editor a pagina intera segnala una modifica, scegli **Annulla** mentre la esamini; non scegliere automaticamente **Sovrascrivi**.
2. Copia tutta la bozza in un editor locale o in un file temporaneo sicuro. La sovrapposizione conserva il contenuto non salvato solo in memoria. L’editor a pagina intera memorizza bozze locali se l’archiviazione del browser è disponibile, ma questo non equivale a un salvataggio nel cloud né garantisce il recupero.
3. Esamina **Versioni** e il contenuto attuale. L’editor a pagina intera offre **Salva come copia** per conservare la bozza in un file separato nella stessa cartella e poi apre quella copia. In alternativa, conserva la bozza localmente prima di uscire. Se ci sono modifiche non salvate, quando esci dalla pagina puoi scegliere **Continua a modificare** o **Scarta modifiche**; scartandole cancelli anche la bozza locale.
4. Riapri **Modifica** sul contenuto attuale e unisci solo le modifiche desiderate. L’editor a pagina intera recupera sempre i byte attuali; nella sovrapposizione scegli **Ultima** nell’anteprima prima di riaprire Modifica.
5. Scegli **Salva** nell’editor a pagina intera o **Salva versione** nella sovrapposizione. Dopo un avviso di conflitto, **Sovrascrivi** nell’editor a pagina intera salva intenzionalmente la bozza come nuova versione attuale, senza unire i documenti. Conserva la bozza in caso di errore e controlla il contenuto attuale prima di riprovare se la risposta non è chiara.
6. Riapri **Versioni** ed esamina la nuova riga **Ultima**, verificando che contenga le modifiche accettate e quelle unite da te.

**Perché serve ancora coordinarsi.** L’API di caricamento supporta `expected_version` e può rifiutare client non aggiornati con `409 version_conflict`, ma nessuno dei due editor nel browser lo invia. Il controllo separato dell’editor a pagina intera prima del salvataggio è utile, ma non garantisce una scrittura atomica; la sovrapposizione non ha un avviso equivalente. Coordina le modifiche ed esamina il risultato finale.

**Recupero dopo un salvataggio accidentale.** Finché una versione precedente rientra nei limiti di conservazione e di numero delle versioni, visualizzala e confrontala con la riga più recente. Unisci le modifiche alla versione attuale o usa Restore, che crea una nuova versione senza eliminare la cronologia.

## Risultato previsto

La versione finale più recente contiene le modifiche che hai scelto di accettare, oppure la bozza è conservata come copia separata. Hai controllato il contenuto attuale e sai che un controllo dei conflitti sul client non garantisce una scrittura atomica.

## Guide correlate

- [Modificare il testo con i controlli attuali del browser](/files/edit-text)
- [Usare la cronologia delle versioni del file con sola aggiunta](/files/version-history)

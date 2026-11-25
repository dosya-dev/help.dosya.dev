---
{
  "articleId": "hc-text-editor-save-changes",
  "locale": "it",
  "revision": 1,
  "title": "Salvare le modifiche a un file di testo",
  "summary": "Salva le modifiche nel browser come nuova versione, distingui Salva a pagina intera da Salva versione nel pannello e verifica il contenuto dopo successo o risposta incerta.",
  "category": "files",
  "articleSlug": "text-editor-save-changes",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificati apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts e apps/api/src/pages/api/upload/init.ts il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione. Controllo circoscritto del codice il 2026-10-23 rispetto a apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts e al percorso di inizializzazione del caricamento: distinti editor a pagina intera per testo semplice o Markdown e pannello del visualizzatore, inclusi caricamento del contenuto attuale, controlli di salvataggio, bozze e verifiche dei conflitti lato client. Data originale di revisione dell’intero articolo mantenuta; produzione non interrogata.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "salvare modifiche editor testo",
    "modifica testo nel browser",
    "guida dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "59f64828fe9145213f78fa51e75e37abf9d6af963694b5c1aa40a6bbaca36e18"
}
---
Gli editor di testo caricano l’intero documento modificato come nuova versione dello stesso file. Testo semplice e Markdown aperti da File usano il comando **Salva** dell’editor a pagina intera e restano aperti dopo il successo. Gli altri testi leggibili riconosciuti usano **Salva versione** nel pannello del visualizzatore, che si chiude dopo il successo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" alt="Mappa in quattro passaggi per controllare una modifica, scegliere Save version, attendere Saving e riaprire la versione più recente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra il salvataggio Save version nel pannello del visualizzatore. L’editor a pagina intera per testo semplice o Markdown usa Salva e resta aperto dopo il salvataggio. <a class="workflow-map-full" href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-save-changes-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Accesso richiesto.** Servono appartenenza allo spazio di lavoro, accesso a File, `upload_files`, destinazione scrivibile e spazio sufficiente del piano o dello spazio di lavoro. Valgono anche regole sulle estensioni, dimensione per file, quota del membro, concorrenza, ambito nascosto e blocchi delle copie di sicurezza.

## Passaggi

1. Apri un file supportato con **Modifica** e apporta la modifica minima desiderata. L’editor manda a capo le righe lunghe, ma questo non implica che siano state riformattate.
2. Rileggi le righe circostanti. dosya invia l’intero documento dell’editor, non una modifica parziale, quindi includerebbe anche eliminazioni involontarie altrove.
3. Scegli **Salva** nell’editor a pagina intera o **Salva versione** nel pannello. Durante la richiesta il pulsante è disattivato e mostra **Salvataggio…**. L’editor a pagina intera può prima segnalare che il file è cambiato: annulla e unisci, salva una copia separata o sovrascrivi deliberatamente solo dopo aver esaminato il conflitto.
4. Mantieni aperta la scheda fino al termine. Le bozze locali della pagina intera aiutano il recupero quando è disponibile lo spazio del browser, ma non sono un salvataggio cloud completato. Il pannello mantiene il testo non salvato solo in memoria.
5. Se riesce, la pagina intera mostra **Salvato come nuova versione** e lascia aperto l’editor con stato salvato aggiornato. Il pannello mostra **Salvato — File salvato come nuova versione.**, si chiude e aggiorna il visualizzatore.
6. Controlla il testo modificato e la riga più recente delle versioni. L’editor a pagina intera può aprire **Cronologia versioni**; il pannello torna al visualizzatore. Se il salvataggio fallisce, conserva una copia locale prima di riprovare e verifica il contenuto attuale dopo una risposta di rete incerta.

**Messaggi di errore.** L’editor a pagina intera mostra **Impossibile salvare questo file.** con dettagli dell’errore; il pannello mostra **Impossibile salvare.**. L’inizializzazione o il trasferimento dei byte può includere un messaggio del server, `Could not start upload` o `Failed to save`. Conserva la bozza e risolvi la causa. Se il server ha completato il salvataggio ma la risposta è andata persa, un errore segnalato non dimostra che non esista una nuova versione.

## Risultato previsto

Un salvataggio confermato mantiene ID e nome originali del file e rende attuale il testo modificato. Le versioni precedenti restano soggette a conservazione e limiti di versione. L’azione **Salva come copia** dell’editor a pagina intera crea invece un file con nome separato. Dopo un errore segnalato controlla il contenuto attuale prima di presumere che non sia stata eseguita alcuna scrittura.

## Guide correlate

- [Scoprire quali file di testo si possono modificare](/files/edit-text)
- [Aprire e controllare la cronologia delle versioni](/files/version-history)

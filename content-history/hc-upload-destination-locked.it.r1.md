---
{
  "articleId": "hc-upload-destination-locked",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere un caricamento bloccato dalla destinazione",
  "summary": "Controlla il blocco della destinazione e le restrizioni del ruolo, poi scegli una cartella in cui puoi scrivere e riavvia il caricamento interessato.",
  "category": "uploading",
  "articleSlug": "upload-destination-locked",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente esaminato il 2026-10-14 rispetto a apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/download-guard.ts, apps/api/src/lib/folder-lock-write-gate.unit.test.ts, apps/api/src/pages/api/folders/[id]/unlock.ts, apps/web/src/pages/uploads.tsx, apps/web/src/lib/upload-runner.ts, apps/web/src/api/error-copy.ts e a test locali mirati. La mappa associata illustra le procedure di recupero basate sul codice con dettagli fittizi dei file.",
  "related": [
    "hc-failed-upload",
    "hc-lock-folder",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "destinazione caricamento bloccata",
    "permesso caricamento negato",
    "cartella cloud scrivibile",
    "accesso cartella caricamento",
    "spazio di archiviazione cloud dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e1283a017d6b748f490fdae56f8f2b42c30aad4022e50099539bb1010aa2a96"
}
---
Un caricamento non può aggiungere contenuti se sulla cartella di destinazione o su una cartella superiore è attivo un **blocco completo**. L’app web mostra il codice `folder_locked` del server come **Questa cartella è bloccata. Inserisci la password per aprirla.** Il blocco **Solo lettura** controlla il download e da solo non impedisce un nuovo caricamento.

La riga non riuscita mantiene lo spazio di lavoro e la cartella scelti alla sua creazione. **Riprova** invia il file alla stessa destinazione; le modifiche a **Opzioni di caricamento → Cartella** riguardano i file aggiunti successivamente. Decidi se sbloccare il percorso originale o creare una nuova riga per un’altra cartella scrivibile.

## Prima di iniziare

- Mantieni disponibile il file originale in questa scheda del browser. Dopo un aggiornamento, non puoi riprovare una riga non riuscita finché non scegli di nuovo il file.
- Verifica lo spazio di lavoro attivo ed espandi l’elenco dei caricamenti oppure apri **Caricamenti → Coda dei caricamenti**.
- Leggi l’intero messaggio della riga prima di modificare l’accesso. **Destination folder not found**, **This folder is outside the folder you're confined to** e un errore di permesso del ruolo richiedono soluzioni diverse.

## Passaggi: risolvi il blocco della destinazione

1. Trova il nome del file non caricato e annota la destinazione mostrata nella riga. Non rimuovere la riga prima di aver annotato l’errore.
2. Apri **File** e raggiungi la cartella. Se una cartella superiore ha un blocco completo, la pagina mostra un campo per la password e **Sblocca**; l’accesso così concesso dura **un’ora** per il tuo account.
3. Inserisci la password della cartella. Sbloccarla nella sessione di un altro membro non la sblocca nella tua; un’autorizzazione scaduta va rinnovata.
4. Torna alla riga di caricamento esistente e scegli **Riprova** mentre la scheda conserva ancora i dati del file originale. Dopo lo sblocco, la riga mantiene la destinazione originale.
5. Se non devi sbloccare quell’area, apri **Caricamenti**, scegli una destinazione consentita in **Opzioni di caricamento → Cartella**, poi scegli di nuovo il file originale. Viene creata una riga separata nella coda.
6. Attendi **Completato**, scegli **Apri in File** e verifica cartella finale, nome e dimensione del file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" alt="Mappa in quattro passaggi per recuperare un caricamento bloccato dalla destinazione: annotare la cartella, sbloccare la cartella superiore protetta o scegliere un’altra destinazione scrivibile, riprovare e verificare il file completato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Annota la cartella interessata, sblocca la cartella superiore protetta o scegli una destinazione scrivibile, poi verifica il file completato in File. <a class="workflow-map-full" href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-light-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/upload-destination-locked-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Nota di sicurezza.** La nuova destinazione potrebbe già contenere un file con lo stesso nome. dosya potrebbe trattare il caricamento come un’altra versione: controlla la destinazione prima di avviare la nuova riga.

## Risultato previsto

La riga prevista raggiunge **Completato** in una cartella in cui il tuo account può scrivere. Dopo aver verificato il risultato salvato, puoi rimuovere l’altra riga non riuscita dall’elenco; eliminare la cronologia della coda non elimina un file dal cloud.

## Limiti e dettagli importanti

- Un blocco completo su una cartella chiude l’accesso all’intero sottoalbero, incluse le sottocartelle altrimenti sbloccate. Sbloccando la cartella superiore interessata per il tuo account, puoi caricare finché l’autorizzazione di un’ora non scade.
- Una cartella mancante o nascosta restituisce intenzionalmente **Destination folder not found**. Chiedi a un amministratore di confermare il percorso invece di indovinare se esista una cartella nascosta.
- I membri limitati a una cartella possono caricare solo all’interno della radice assegnata. Il messaggio esatto è **This folder is outside the folder you're confined to**.
- Per aprire la pagina di caricamento serve **Accedi a Caricamenti**; per inviare un file serve **Carica file**. La pagina mostra **Il tuo ruolo non consente di caricare file** se manca il secondo permesso.
- Per modificare un blocco serve il permesso del ruolo relativo ai blocchi. Un membro che conosce solo la password può sbloccare temporaneamente la cartella senza rimuovere il blocco configurato.

## Risoluzione dei problemi

**La cartella si apre, ma Riprova indica ancora che è bloccata.** Verifica di aver sbloccato la cartella superiore bloccata con lo stesso account della riga di caricamento. Se più cartelle superiori sono protette, apri ciascuna di quelle necessarie prima di riprovare.

**Riprova restituisce lo stesso errore di destinazione.** La riga punta ancora alla cartella originale. Rimuovila, scegli una destinazione scrivibile in **Opzioni di caricamento** e aggiungi il file originale come nuovo caricamento.

**La riga è rimasta dopo l’aggiornamento e Riprova è disattivato.** Il browser non dispone più dei dati locali. Se la riga è **Interrotto**, usa **Riprendi** e scegli di nuovo il file con nome e dimensione corrispondenti; altrimenti rimuovila e crea una nuova riga.

**L’errore indica Destination folder not found.** La cartella è stata eliminata, è nascosta al tuo ruolo o non è più accessibile. Scegli una cartella visibile: riprovare non può correggere quel riferimento.

**La pagina indica che il tuo ruolo non può caricare.** Chiedi a chi gestisce i ruoli il permesso **Carica file**. Passare a una cartella sbloccata non aggira i permessi dello spazio di lavoro.

## Guide correlate

- [Risolvere un caricamento non riuscito](/troubleshooting/failed-upload)
- [Bloccare una cartella con una password](/files/lock-folder)
- [Limitare un membro dello spazio di lavoro a una cartella](/workspaces/folder-access)

---
{
  "articleId": "hc-mobile-rename-file",
  "locale": "it",
  "revision": 1,
  "title": "Rinominare un file su mobile",
  "summary": "Rinomina un file nel cloud seguendo le regole mobile sui nomi dei file, scopri perché ruoli o blocchi possono impedire la modifica e verifica che mantenga contenuto e cartella.",
  "category": "files",
  "articleSlug": "mobile-rename-file",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente in apps/mobile/src/files/FileActionsSheet.tsx, mutations.ts, mutationHooks.ts, packages/shared/src/validation/policy.ts e apps/api/src/pages/api/files/[id]/rename.ts, oltre ai test delle route. La revisione 6 non è stata pubblicata in produzione.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "rinominare file mobile",
    "azioni file mobile",
    "rinominare file cloud",
    "archiviazione cloud",
    "copia di sicurezza file"
  ],
  "sourceRevision": 6,
  "sourceHash": "9aaef4f4b7f40712746b2094cc548eb81ce4f1e606b654ad415792b9a6012d9e"
}
---
La rinomina cambia il nome di un file nel cloud nella cartella corrente. Il file mantiene la sua identità e il suo contenuto; un eventuale originale separato nella libreria foto del telefono non viene rinominato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" alt="Sequenza di rinomina su mobile: azioni sul file, convalida del nome, controlli dei permessi sul server e conferma della cartella aggiornata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Apri il pannello delle azioni dell’oggetto cloud, invia un nome valido e univoco e verifica lo stesso oggetto dopo l’aggiornamento. <a class="workflow-map-full" href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-rename-file-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. In **File**, scegli lo spazio di lavoro e apri la cartella contenente il file desiderato. I membri limitati a una cartella possono agire solo nel ramo assegnato.
2. Apri il pannello delle azioni del file e scegli **Rinomina**. L’elenco mobile nasconde l’azione quando un ruolo caricato non dispone esplicitamente di `rename_files`; se i permessi mancano o non sono aggiornati, decide comunque il server.
3. In **Rinomina file**, sostituisci il nome precompilato e premi **Rinomina**. Conserva l’estensione se il file deve continuare a essere riconosciuto nello stesso formato.
4. Usa un nome da 1 a 255 caratteri, esclusi gli spazi iniziali e finali. Non sono ammessi `/`, `\` o caratteri di controllo; neppure `.` o `..` come nome intero. Sono consentiti virgolette, apostrofi, parentesi angolari e spazi.
5. Attendi la notifica **Rinominato**, poi aggiorna la cartella o cerca il nuovo nome. Apri il risultato per verificarne il contenuto.

La convalida del client usa questi messaggi esatti:

- **Il nome è obbligatorio** per un valore vuoto o composto solo da spazi.
- **Nome troppo lungo (max 255)** oltre il limite del nome file.
- **Il nome contiene caratteri non validi** per un separatore di percorso, un carattere di controllo, `.` o `..`.

L’API può rifiutare la modifica con **You don't have permission to rename files**, **This file is locked and cannot be renamed** o **A file with this name already exists in this folder**. Per un oggetto nascosto o non disponibile restituisce **File non trovato.**. Se un membro limitato a una cartella agisce su un oggetto fuori dal ramo assegnato, mostra **This file is outside the folder you're confined to**. Per un file in una copia di sicurezza WordPress bloccata dalla conservazione, restituisce il messaggio di blocco della copia con l’ora di sblocco.

L’app mobile mostra gli errori della richiesta in una notifica e mantiene il vecchio nome. I permessi restano nella cache dell’interfaccia per 60 secondi, quindi dopo una modifica del ruolo l’azione può essere mostrata o nascosta erroneamente per breve tempo; l’API non usa quella cache.

Una rinomina riuscita aggiorna i metadati e lo stato di modifica della cartella, invalida le cache dei percorsi e degli elenchi e registra un’attività `file_renamed` con il vecchio e il nuovo nome. Non crea un secondo file né carica una nuova versione. Poiché cambia metadati condivisi nel cloud, gli altri client vedono il nuovo nome dopo aver aggiornato gli elenchi.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Schede di installazione dell’app mobile dosya per accedere al pannello delle azioni Files e rinominare oggetti nel cloud." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>La finestra di rinomina fa parte dell’esperienza File nativa nelle build iPhone e Android supportate. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La cartella aggiornata contiene lo stesso oggetto con il nome inviato e i byte precedenti ancora leggibili. Il vecchio nome non viene più risolto in quella cartella.

Se un conflitto blocca la richiesta, scegli un altro nome o rinomina prima l’elemento esistente nella stessa cartella. Se il rifiuto dipende dal ruolo, da una limitazione, dallo stato nascosto o da un blocco, un amministratore autorizzato dello spazio di lavoro deve modificare la condizione che lo causa; inviare ripetutamente la stessa richiesta non la aggira.

## Guide correlate

- [Trovare l’oggetto cloud sul telefono](/files/mobile-browse-files)
- [Verificare i permessi dell’app e del ruolo](/account/mobile-permissions)

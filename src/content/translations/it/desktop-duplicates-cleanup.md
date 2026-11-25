---
{
  "articleId": "hc-desktop-duplicates-cleanup",
  "locale": "it",
  "revision": 1,
  "title": "Eliminare duplicati dall’app desktop",
  "summary": "Scegli le copie duplicate esaminate, comprendi errori di permesso e blocco, spostale nel cestino cloud in gruppi da 500 file e verifica la copia conservata.",
  "category": "desktop",
  "articleSlug": "desktop-duplicates-cleanup",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificati i comandi di pulizia rispetto a `apps/desktop/src/renderer/pages/DuplicatesPage.tsx`, `renderer/lib/duplicates.ts` e API `files/batch-delete.ts` il 2026-10-14. Nessuna eliminazione in produzione. Verifica circoscritta del codice il 2026-10-23: apps/api/src/pages/api/files/batch-delete.ts rifiuta ogni file visibile e attivo con un proprio blocco salvato prima delle scritture, indipendentemente da un token personale di lettura; il controllo separato delle cartelle superiori rispetta le autorizzazioni personali alle cartelle. Distinta la rimozione della protezione del file dallo sblocco temporaneo dell’anteprima. Data della revisione completa originale mantenuta; nessuna eliminazione in produzione.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "pulizia duplicati desktop",
    "mappa duplicati e contenuti multimediali desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 6,
  "sourceHash": "5ba192a58b787d58bfe446b3d3615616516675950dd175fb51221c991ec31ca5"
}
---
Usa la pagina desktop **Duplicati** solo dopo aver controllato i percorsi e scelto una copia da conservare. L’eliminazione sposta i file cloud selezionati nel cestino. I dati nel cestino continuano a occupare spazio fino all’eliminazione definitiva e i link di condivisione attivi dei file spostati vengono revocati.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp" alt="Procedura di pulizia duplicati: selezione delle copie esaminate, lettura dell’avviso su tutte le copie e spostamento nel cestino cloud." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Controlla il numero selezionato e la stima recuperabile, conserva una copia scelta e conferma Sposta nel cestino. <a href="/screenshots/desktop-duplicates-cleanup-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Prima di iniziare

- Completa il controllo quando **Scansione di N file in corso** non compare più, oppure accetta che altri gruppi possano apparire in seguito.
- Apri ogni copia da conservare dal suo percorso e verifica che sia accessibile dove i collaboratori se l’aspettano.
- Il pulsante **Elimina** appare solo se il membro ha `delete_any_file` o `delete_own_files`. Il server limita il permesso sui propri file alle copie caricate da quel membro.
- File bloccati, file in cartelle bloccate e contenuti di copie di sicurezza WordPress bloccate possono far rifiutare un intero gruppo. Un gestore autorizzato deve rimuovere intenzionalmente il blocco del file; sbloccare temporaneamente l’anteprima non autorizza l’eliminazione. La cartella superiore può invece essere sbloccata per il tuo account con una password idonea. Risolvi la protezione applicabile o rimuovi quelle selezioni prima di riprovare.

## Procedura

1. Apri **Duplicati** nello spazio di lavoro desiderato. Scegli singole copie o **Tutti tranne il più recente**, poi controlla le caselle.
2. Leggi i byte selezionati nel riepilogo. Il valore somma la dimensione completa di ogni copia scelta. È una stima del contenuto rimosso dagli elementi attivi; la quota non viene liberata finché i file restano nel cestino.
3. Scegli **Elimina N**. Il titolo della finestra è **Move N files to trash?** e la spiegazione indica **gli elementi finiscono nel cestino, senza eliminarli subito.**
4. Se l’avviso indica che tutte le copie di uno o più gruppi sono selezionate, scegli **Annulla** e lascia una copia da conservare, salvo che tu voglia eliminare tutto il contenuto. L’app desktop consente di selezionare tutte le copie ma non nasconde la conseguenza.
5. Scegli **Sposta nel cestino**. L’app invia al massimo **500 ID file per richiesta**, dividendo selezioni maggiori in gruppi consecutivi.
6. Attendi **Spostati nel cestino** e la descrizione **N file spostati nel cestino.** La pagina cancella la selezione e aggiorna Duplicati e File.
7. Apri la copia conservata nella cartella prevista. Controlla poi Elementi eliminati se devi confermare o ripristinare una copia spostata. Il ripristino è possibile solo finché la voce esiste nel cestino.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Spazio di lavoro desktop dosya per tornare a Files e verificare la copia conservata dopo la pulizia dei duplicati." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Dopo la pulizia, verifica il file rimasto da Files e usa Deleted items per eventuali recuperi. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Risultato previsto

Le copie la cui eliminazione è autorizzata escono dai gruppi di duplicati attivi e compaiono nel cestino cloud. I loro link di condivisione attivi vengono revocati. La copia conservata resta nella cartella esaminata. Lo spazio conteggiato resta invariato fino all’eliminazione definitiva, quindi la cifra recuperabile nella conferma non significa quota liberata subito.

Con oltre 500 file selezionati, la selezione può essere elaborata solo in parte. Ogni gruppo è una richiesta separata. Se un gruppo successivo fallisce, quelli precedenti possono già essere nel cestino; l’aggiornamento mostra cosa si è spostato. In una richiesta, un file visibile bloccato o un ID fuori ambito fa rifiutare l’intero gruppo prima dell’eliminazione.

## Risoluzione dei problemi

**Elimina non compare.** Il ruolo non ha nessuno dei due permessi di eliminazione. Chiedi a un amministratore dello spazio di lavoro di rimuovere le copie o concedere il permesso appropriato al ruolo.

**Delete failed indica No delete permission.** Il ruolo corrente non ha nessuna delle due capacità di eliminazione. Chiedi a un amministratore dello spazio di lavoro di eseguire la pulizia o cambiare il ruolo.

**L’errore indica This file is locked and cannot be deleted.** Chiedi a un gestore autorizzato di rimuovere il blocco del file solo se intendi eliminarlo, oppure escludilo dalla selezione. Sbloccare solo l’anteprima non cambia la modalità di blocco salvata né consente l’eliminazione. Per **This file is inside a locked folder. Unlock the folder to delete it.**, inserisci prima la password idonea della cartella superiore; l’autorizzazione personale può soddisfare il relativo controllo.

**Il conteggio nella notifica non corrisponde ai file spostati.** Con il solo `delete_own_files`, il server limita la richiesta ai tuoi caricamenti, mentre la descrizione di successo desktop usa il numero selezionato. Considera affidabili le viste Duplicati e File aggiornate.

**Alcuni file sono stati spostati prima dell’errore.** Può accadere tra gruppi da 500 file. Aggiorna, confronta i gruppi correnti con gli Elementi eliminati e riprova solo con le copie esaminate rimaste.

**Ho selezionato tutte le copie per errore.** Se gli elementi sono ancora nel cestino cloud, ripristina la copia necessaria prima che venga eliminata definitivamente. L’eliminazione definitiva è irreversibile e questa pagina non consente il recupero.

## Guide correlate

- [Esaminare i duplicati esatti](/files/review-duplicates)
- [Ripristinare file eliminati](/files/restore-deleted)

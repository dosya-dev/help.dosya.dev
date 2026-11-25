---
{
  "articleId": "hc-mobile-change-phone",
  "locale": "it",
  "revision": 1,
  "title": "Cambiare telefono senza perdere le copie nel cloud",
  "summary": "Verifica che il vecchio telefono abbia completato i caricamenti, revoca la sua sessione, accedi sul nuovo e ripristina le impostazioni locali della copia di sicurezza senza creare duplicati.",
  "category": "account",
  "articleSlug": "mobile-change-phone",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata il 2026-10-14 rispetto a apps/mobile/app/(tabs)/backup.tsx, apps/mobile/app/backup-settings.tsx, apps/mobile/src/backup/settings.ts, apps/mobile/src/backup/ledger.ts, apps/mobile/src/backup/orchestrator.ts, apps/mobile/app/sessions.tsx, apps/mobile/src/auth/purge.ts e all’API delle sessioni. Non sono stati testati una migrazione reale tra telefoni né uno spazio di lavoro in produzione.",
  "related": [
    "hc-mobile-backup-progress",
    "hc-sessions",
    "hc-review-duplicates"
  ],
  "keywords": [
    "cambiare telefono copia di sicurezza cloud",
    "trasferire dosya su nuovo iPhone",
    "migrazione copia di sicurezza foto Android",
    "conservare foto nel cloud",
    "revocare sessione vecchio telefono"
  ],
  "sourceRevision": 6,
  "sourceHash": "8fde6408d82a3226a1ba65ac73408e7861daa5094167ea64429349c1ae5373aa"
}
---
I file arrivati in uno spazio di lavoro dosya appartengono all’account, non al telefono che li ha caricati. Dopo l’accesso, puoi sfogliare le copie nel cloud dal nuovo telefono. La coda dei caricamenti, il registro della copia di sicurezza, i permessi, le cartelle scelte e gli interruttori del vecchio dispositivo sono dati locali e non dimostrano che ogni elemento sia arrivato sul server.

Completa le verifiche prima di cancellare o dare in permuta il vecchio telefono. Se elimini un originale locale mai arrivato a **Inclusi** e non ne esiste un’altra copia, potresti perderlo definitivamente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" alt="Flusso di cambio telefono: completamento della copia di sicurezza, verifica nel cloud, configurazione del nuovo dispositivo e revoca della vecchia sessione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verifica prima le copie remote, configura consapevolmente la nuova libreria e revoca il vecchio telefono solo quando quello nuovo funziona. <a class="workflow-map-full" href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-change-phone-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Tieni entrambi i telefoni accesi e connessi finché non hai controllato i file importanti nel cloud da un altro client con accesso effettuato.
- Sul vecchio telefono apri **Copia di sicurezza** e risolvi eventuali pause indicate nello stato del motore dovute a spazio, rete, permessi o appartenenza.
- Lascia **Elimina gli originali dopo la copia di sicurezza** disattivato durante la verifica del passaggio, a meno che tu non conosca e voglia già la conferma di eliminazione del sistema operativo.
- Identifica l’account dosya e lo spazio di lavoro che ricevono le copie di sicurezza. Un secondo account o uno spazio con nome simile mostrerà file diversi.

## Passaggi

1. Sul vecchio dispositivo apri **Copia di sicurezza** e attendi che scansione e caricamenti siano inattivi. Controlla nell’ultima voce di attività i conteggi **Inclusi**, **già presenti**, **failed** e **troppo grandi**.
2. Apri vari file recenti e importanti dall’app web o da un altro client dosya attendibile. Verifica nomi, anteprime e spazio di lavoro previsto, senza affidarti solo alla percentuale di completamento.
3. Installa dosya sul nuovo telefono dal canale supportato per la piattaforma e accedi con lo stesso account. Completa l’autenticazione a due fattori, se richiesta.
4. In **File**, scegli lo spazio di lavoro originale e apri gli stessi elementi di esempio. I contenuti nel cloud dovrebbero essere disponibili prima di concedere il permesso foto sul nuovo telefono.
5. Apri **Copia di sicurezza** e scegli l’accesso alle foto del nuovo dispositivo. La libreria, l’elenco di album o la selezione di foto disponibili sul nuovo telefono possono essere diversi da quelli precedenti.
6. Entra in **Impostazioni → Copia di sicurezza**. Ricrea secondo necessità **Foto**, **Video**, **Cartelle**, **Inizia da**, **Ignora i file grandi**, **Copia di sicurezza automatica**, **Solo Wi-Fi**, **Solo durante la ricarica** e gli spazi di lavoro di destinazione. Queste impostazioni non seguono l’account.
7. Esegui una piccola copia di sicurezza manuale e controllane l’attività. dosya confronta le impronte dei file con ogni spazio di lavoro di destinazione; una corrispondenza esistente viene conteggiata come **già presenti** e collegata senza inviare di nuovo i dati.
8. Quando il nuovo telefono può sfogliare i file e creare copie correttamente, apri **Impostazioni**, tocca la scheda dell’account con nome ed email, poi scegli **Sessioni**. Trova la vecchia sessione mobile tramite etichetta del dispositivo e ultima attività, poi usa la sua icona di uscita. La riga corrente è indicata con **Questo dispositivo** e non può essere revocata da quella riga.
9. Se hai ancora il vecchio telefono, usa anche lì **Impostazioni → Esci**. Cancella il dispositivo solo dopo le verifiche nel cloud e la rimozione delle sessioni.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Disponibilità delle piattaforme per installare dosya su un iPhone o un telefono Android sostitutivo." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Installa sul nuovo telefono la versione corretta per la piattaforma, poi usa di nuovo l’account dosya verificato. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il nuovo telefono apre i file verificati nel cloud, usa i permessi e le impostazioni della copia di sicurezza appena controllati e registra una propria sessione mobile. Dopo la revoca della sessione, il vecchio telefono non potrà più accedere all’account. I file sul server restano nei rispettivi spazi di lavoro durante tutto il processo.

## Cosa non si trasferisce automaticamente

- Il registro e la cronologia della copia di sicurezza per spazio di lavoro sono sul telefono. Il nuovo dispositivo ricostruisce la copertura scansionando la libreria e confrontando le impronte con il server.
- Miniature in cache, byte dei file scaricati, caricamenti preparati, stato della copia dei contatti, spazio di lavoro attivo selezionato ed elementi in attesa nella coda sono locali.
- La preferenza di blocco biometrico riguarda il dispositivo. Configurala separatamente sul nuovo telefono; rimuovere la vecchia app o cancellare il telefono precedente elimina la preferenza locale di quel dispositivo.
- I permessi per foto e notifiche riguardano ogni installazione del sistema operativo. Un permesso su un telefono non concede accesso all’altro.
- Revocare una sessione blocca quella credenziale; non elimina l’account né lo spazio di archiviazione cloud. **Esci da altri dispositivi** rimuove tutte le altre sessioni browser e mobile mantenendo connesso il telefono che esegue l’azione.

## Risoluzione dei problemi

**Le foto recenti non sono nel cloud.** Torna al vecchio telefono e controlla le operazioni non riuscite, saltate o in attesa. Non cancellarlo finché un altro client non può aprire gli elementi mancanti.

**La nuova scansione trova migliaia di candidati.** Ricontrolla **Inizia da**, i tipi di contenuti e le cartelle del dispositivo prima di continuare. È normale che venga creato un nuovo registro locale; il confronto delle impronte sul server impedisce di ricaricare contenuti esistenti verificati.

**Compare comunque un duplicato.** Il file originale potrebbe essere cambiato, aver perso byte leggibili o essere finito in un altro spazio di lavoro. Confronta le dimensioni e la destinazione del file, poi usa la revisione dei duplicati invece di eliminarlo alla cieca.

**Il vecchio telefono apre ancora contenuti in cache.** La revoca remota della sessione interrompe le richieste autenticate al server; cancella il vecchio dispositivo o disinstalla l’app per rimuovere i byte già memorizzati localmente.

## Guide correlate

- [Monitorare l’avanzamento della copia di sicurezza mobile](/files/mobile-backup-progress)
- [Esaminare e revocare le sessioni](/account/sessions)
- [Esaminare i file duplicati](/files/review-duplicates)

---
{
  "articleId": "hc-wordpress-review-backup-status",
  "locale": "it",
  "revision": 1,
  "title": "Controllare lo stato delle copie di sicurezza WordPress",
  "summary": "Controlla l'ultima copia di ogni sito collegato, i byte archiviati, gli avvisi e la scadenza della protezione, distinguendo il caricamento dalla verifica completata.",
  "category": "integrations",
  "articleSlug": "wordpress-review-backup-status",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato il 2026-10-14; nessuna copia di sicurezza in produzione è stata avviata o modificata. Affermazioni confrontate con apps/web/src/pages/integrations/wordpress.tsx; apps/web/src/pages/integrations/wordpress.test.tsx; apps/api/src/pages/api/wp/sites/index.ts; apps/api/src/pages/api/wp/sites/[id]/backups.ts; apps/api/src/lib/wp/types.ts; e apps/api/src/lib/plans.ts. I diagrammi sono illustrazioni esplicative, non screenshot di account reali.",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress controllare stato copia di sicurezza",
    "operazioni copie di sicurezza WordPress",
    "stato copia di sicurezza WordPress",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "576a8656618e9be311ec194b3883f5de457837aaa12a7e71d35a06d4c40e1a06"
}
---
La pagina dell'integrazione WordPress di dosya offre all'account che ha collegato un sito una vista dello stato di più siti. Usala per trovare copie di sicurezza obsolete, non riuscite, non verificate o protette prima di aprire wp-admin per il recupero.

<figure class="help-screenshot"><a href="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp" alt="Percorso di verifica dello stato nelle colonne Site, Last backup, Stored e Status della pagina di integrazione WordPress di dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Leggi l'intera riga del sito: data recente, numero di byte e stato della protezione rispondono a domande diverse e vanno controllati insieme. <a href="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Accedi a dosya con l'account che ha approvato la connessione WordPress, poi apri **Integrazioni → WordPress**.
2. In **I tuoi siti WordPress**, identifica la riga tramite nome **Sito** e host. La pagina carica al massimo 20 siti; se ne esistono altri, mostra **Showing 20 of _total_ sites.**
3. Leggi **Ultima copia di sicurezza**. **Ancora nessuna** indica che non è stata restituita alcuna copia di sicurezza; **Caricamento…** indica che l'attività più recente è in corso; **Errore** include il momento in cui si è verificata. Una riga riuscita mostra il tempo relativo e `full, <size>` o `incremental, <size> new`.
4. Confronta **Archiviata**. dosya mostra i byte totali della prima copia caricata o verificata nella cronologia restituita. **Nessuno** indica che non è stata trovata una copia corrispondente; **Sconosciuto** indica che la richiesta della cronologia delle copie di quel sito non è riuscita.
5. Leggi **Stato** indipendentemente dalle dimensioni. Le possibili etichette sono **Ancora nessuna copia di sicurezza**, **Impossibile completare l’ultima copia di sicurezza**, **Rilevata una copia, controlla il sito**, **Protected until _date and time_**, **Collegato** o **Sconosciuto**.
6. Controlla la riga del piano sopra la tabella: **_count_ of _limit_ on your plan · _days_-day retention · _hours_ h protection**. Le dimensioni archiviate usano la formattazione binaria dei byte, mentre le scadenze di protezione usano data e ora locali esatte.
7. Se la riga richiede un'indagine, apri la schermata **dosya Backup → Copie di sicurezza** in wp-admin di quel sito. La panoramica web non avvia, ripristina, scarica o elimina copie di sicurezza.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Panoramica dell'integrazione WordPress di dosya usata per trovare la tabella dello stato dei siti collegati." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica dell'integrazione conduce alla tabella dei siti dell'account; le operazioni sulle copie di sicurezza restano nell'amministrazione WordPress di ciascun sito. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Puoi identificare lo stato della copia di sicurezza più recente del sito, i byte indicati per una copia archiviata e se una copia conservata è ancora protetta. Il solo stato verde **Collegato** non garantisce che il caricamento più recente sia stato verificato.

## Interpretare gli stati insoliti

- **Sconosciuto** sotto **Ultima copia di sicurezza**, **Archiviata** o **Stato** indica che dosya ha potuto elencare il sito, ma non caricare le sue copie di sicurezza. Aggiorna una volta; se il problema persiste, controlla wp-admin e il log del plugin.
- **Rilevata una copia, controlla il sito** ha priorità sullo stato delle copie di sicurezza. Esamina l'avviso di clonazione prima di consentire all'installazione copiata di caricare con l'identità originale.
- **Protected until _date_** usa la scadenza del blocco più recente tra le copie restituite. Durante tale periodo la chiave limitata del sito non può modificare o eliminare la copia remota protetta.
- **Impossibile completare l’ultima copia di sicurezza** non elimina una copia di sicurezza completata in precedenza. Apri il log WordPress per trovare l'errore e verifica la riga precedente prima di riprovare.

## Guide correlate

- [Collegare WordPress](/integrations/wordpress-connect)
- [Gestire le copie di sicurezza WordPress](/integrations/wordpress-backups)

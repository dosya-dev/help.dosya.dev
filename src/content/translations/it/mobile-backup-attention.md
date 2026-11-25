---
{
  "articleId": "hc-mobile-backup-attention",
  "locale": "it",
  "revision": 1,
  "title": "Controlla gli elementi della copia di sicurezza mobile che richiedono attenzione",
  "summary": "Interpreta gli avvisi della copia di sicurezza mobile, apri il comando di recupero corretto e riprova i trasferimenti al limite di errori, tenendo conto di esclusioni per dimensione e pause.",
  "category": "files",
  "articleSlug": "mobile-backup-attention",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente con apps/mobile/src/backup/ui/attention.ts, coverageScope.ts, ledger.ts, orchestrator.ts e apps/mobile/app/(tabs)/backup.tsx, backup-failed.tsx, inclusi test mirati. Questa revisione non è ancora attiva in produzione.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "attenzione copia di sicurezza mobile",
    "elementi non riusciti nella copia di sicurezza",
    "avviso copia di sicurezza foto",
    "spazio di archiviazione cloud",
    "copia di sicurezza file"
  ],
  "sourceRevision": 6,
  "sourceHash": "b1817d83e6a5159da77d148ae5fab10930651a7fc5fe90710097c0aca1e90ac2"
}
---
La scheda **Copia di sicurezza** distingue gli avvisi di configurazione e delle impostazioni dagli errori dei singoli trasferimenti. Leggi il testo di ogni riga per capire come intervenire: non tutte indicano errori o si possono toccare.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" alt="Mappa per risolvere i problemi della copia mobile: configurazione, accesso alle foto, cartelle, rete, pause, errori e limiti di dimensione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Associa l’avviso visualizzato all’azione corretta per impostazioni, permessi, rete o elementi non riusciti. <a class="workflow-map-full" href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-attention-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri la scheda **Copia di sicurezza** e verifica lo spazio di lavoro nell’intestazione. Durante la configurazione iniziale il titolo diventa **N elementi prima della prima copia di sicurezza**; in seguito, con almeno due righe, diventa **N elementi richiedono attenzione**.
2. Risolvi prima le righe di **configurazione e accesso**:
   - **Completa la configurazione** riporta alla configurazione iniziale.
   - **Accesso alle foto** richiede il permesso per la libreria.
   - **Accesso limitato alle foto** apre le impostazioni del dispositivo per ampliare la selezione del sistema operativo.
   - **Nessuna cartella** apre **Cartelle**; attiva almeno una sorgente.
   - **Cosa includere** chiede di rivedere l’inclusione di tutte le cartelle.
3. Usa un avviso di esclusione per aprire **Cartelle** o **Impostazioni della copia**, a seconda che la causa sia un album, il tipo di contenuto, la data iniziale o il limite di dimensione.
4. Le righe della connessione indicano uno stato, non elementi con errori. **Sei offline** mostra **La copia riprende quando torna la connessione.** **In attesa del Wi-Fi** apre le impostazioni perché le operazioni automatiche si fermano sulla rete mobile. **Wi-Fi spento** avvisa che una copia manuale userà i dati mobili.
5. Per **Copia in pausa**, correggi il problema indicato di spazio, appartenenza o permesso, attendi che l’esecuzione attiva termini e tocca la riga per riprovare. La riga è volutamente inattiva finché il pulsante principale mostra **Interrompi**.
6. Tocca il conteggio **Operazione non riuscita.** per aprire **Non riusciti**. Un elemento compare dopo il primo errore registrato. Con meno di 5 tentativi può essere incluso in una scansione automatica successiva; il quinto errore lo esclude finché **Riprova con tutti i N** non azzera i tentativi.
7. Leggi nome, dimensione in byte e ultimo errore di ogni file. La schermata carica al massimo le 200 righe più recenti, conserva il totale effettivo e mostra **Mostrati i 200 elementi più recenti su N.** se ce ne sono di più.
8. Scegli **Riprova 1 file** o **Riprova con tutti i N**. Il nuovo tentativo azzera il conteggio dei tentativi di ogni riga con errore in quello spazio di lavoro e avvia un’esecuzione; **Nuovo tentativo per N elementi** conferma l’azione. **Nuovo tentativo non riuscito: <message>** indica che non è stato possibile avviare il nuovo tentativo.
9. Gestisci **Esclusi per il limite di dimensione** separatamente. Premi **Modifica il limite** per modificare il limite applicato ai file in futuro. Il pulsante per riprovare non ripristina le righe escluse dal limite.

Gli originali illeggibili possono apparire in **Copia di sicurezza**. Su iPhone il testo indica un problema di download o di accesso a iCloud; su Android indica un problema di accesso al file. Un nuovo tentativo avverrà in un’esecuzione successiva. Se un elemento su Android misura ancora zero byte dopo un nuovo controllo a 1,5 secondi, viene conteggiato un tentativo e alla fine passa allo stato **Non riusciti**, invece di caricare una copia vuota nel cloud.

Premi **Interrompi** per annullare le operazioni in coda e svuotare la coda degli originali in attesa di eliminazione dopo la copia di sicurezza. Un caricamento nativo già in corso può comunque terminare sul server; l’esecuzione successiva ricontrolla le impronte sul server prima di decidere se inviare di nuovo i byte.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Scelta dell’app dosya per iPhone e Android per aprire la panoramica della copia mobile e l’elenco degli elementi non riusciti." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Apri i comandi di recupero nell’app nativa che gestisce i permessi interessati della libreria foto e delle attività in background. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Una riga relativa a impostazioni o permessi corretti scompare quando la condizione viene verificata di nuovo. Un trasferimento ripristinato esce da **Non riusciti** dopo un caricamento riuscito; se ricompare, l’errore più recente resta visibile per la diagnosi o per **Segnala questi errori**.

Quando non ci sono elementi non riusciti, compare **Nessun errore. Ogni elemento in questo spazio di lavoro è stato completato o è ancora in coda.** Il messaggio non include gli elementi esclusi intenzionalmente dai filtri correnti; la sezione relativa al limite di dimensione è gestita separatamente.

Nell’implementazione locale corrente, aumentare il limite non rimette in coda le righe già registrate come `skipped_large`, che restano visibili nella cronologia. Per copiare subito uno di quegli originali, caricalo tramite **File** dopo aver verificato il limite di caricamento dello spazio di lavoro e i permessi del tuo ruolo.

## Guide correlate

- [Completare la prima protezione delle foto](/files/mobile-photo-backup)
- [Modificare le condizioni di copia del telefono](/files/mobile-backup-settings)

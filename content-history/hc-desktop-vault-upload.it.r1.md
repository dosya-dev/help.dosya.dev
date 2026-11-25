---
{
  "articleId": "hc-desktop-vault-upload",
  "locale": "it",
  "revision": 1,
  "title": "Caricare un file Vault cifrato da desktop",
  "summary": "Carica file in uno spazio Vault sbloccato, comprendi cifratura locale e limiti di archiviazione e risolvi gli errori di cartella o quota su desktop.",
  "category": "desktop",
  "articleSlug": "desktop-vault-upload",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/desktop/src/renderer/components/vault/VaultBrowser.tsx, apps/desktop/src/renderer/lib/vault/store.ts, packages/e2ee-core/src/chunker.ts e apps/api/src/pages/api/e2ee/chunk-upload-url.ts. Il comportamento in produzione non è stato provato e non è stata eseguita alcuna azione in produzione.",
  "related": [
    "hc-vault-overview",
    "hc-vault-recovery"
  ],
  "keywords": [
    "caricare Vault desktop",
    "Vault nell’app desktop",
    "guida dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "7d0ddfbc90654f7ef7cf55f748aad175b35deb8efea9fc8400a4131c131f42a3"
}
---
Vault cifra ogni file scelto sul computer prima di caricarne il testo cifrato. L’attuale caricamento desktop legge un intero file in memoria e lo divide in blocchi definiti dal contenuto, con minimo previsto di 256 KiB, media di circa 1 MiB e massimo assoluto in chiaro di 4 MiB; l’ultimo blocco può essere inferiore a 256 KiB.

<figure class="help-screenshot"><a href="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp" alt="Flusso di caricamento Vault desktop: dalla scelta di uno spazio sbloccato alla conferma Uploaded." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Scegli i file nello spazio desiderato e attendi la conferma di caricamento con il nome. <a href="/screenshots/desktop-vault-upload-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Sblocca **Vault**, apri uno spazio e raggiungi la cartella di destinazione mostrata nel percorso di navigazione.
- Controlla lo spazio libero nello spazio di lavoro di archiviazione associato. I byte Vault sono conteggiati nel piano attivo del proprietario e nell’eventuale limite di archiviazione dello spazio di lavoro in GB interi; il rifiuto per quota invita a svuotare il cestino o aumentare la capacità disponibile.
- Scegli file adatti alla memoria disponibile sul dispositivo. Poiché il componente desktop carica ogni file in memoria prima della cifratura, il caricamento di file molto grandi può non riuscire sul dispositivo anche se la quota cloud è sufficiente.
- Devi essere ancora membro dello spazio cifrato. Il caricamento non richiede un piano Vault separato, ma lo spazio di lavoro di destinazione deve esistere e avere quota disponibile.

## Passaggi

1. In **Vault**, scegli lo spazio corretto e apri la cartella di destinazione.
2. Fai clic su **Carica**, scegli uno o più file e conferma nel selettore del sistema operativo. La griglia segnala che l’operazione è in corso mentre i file sono elaborati in sequenza.
3. In alternativa trascina singoli file sull’area tratteggiata di Vault. Se la selezione trascinata contiene una cartella, l’app mostra **Le cartelle non sono ancora supportate in Vault**. Vengono caricati solo i file singoli al livello superiore; i contenuti delle cartelle annidate non vengono importati.
4. Lascia aperta l’app finché il messaggio non mostra **Caricato** e il nome o il numero dei file.
5. Verifica che ogni nuova scheda di file cifrato appaia nella stessa cartella. L’etichetta dell’estensione deriva dal nome; non è un’anteprima decifrata.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Panoramica della cifratura Vault: il testo in chiaro rimane sul dispositivo mentre blocchi cifrati entrano nello spazio cloud." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il caricamento invia blocchi e metadati cifrati invece del contenuto originale dei file. <a href="/screenshots/vault-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Archiviazione, cifratura e recupero

Ogni blocco cifrato può contenere al massimo 4.194.304 byte in chiaro; la cifratura autenticata aggiunge 16 byte al blocco durante il trasferimento. Un manifest cifrato del file registra sequenza dei blocchi e radice di integrità, mentre un manifest radice firmato separatamente vincola la radice Merkle dell’indice delle cartelle. Il limite del blocco non è un limite di 4 MiB per il file.

Se uno spazio più vecchio non ha un’associazione attiva con uno spazio di lavoro di archiviazione, il primo caricamento può ricevere HTTP 412. L’app desktop associa allora lo spazio Vault allo spazio di lavoro di archiviazione attivo e riprova una volta. L’associazione determina a quale spazio di lavoro sono addebitati i byte: verifica quello attivo prima del caricamento.

## Risoluzione dei problemi

- **Impossibile caricare** seguito da un messaggio di quota: svuota il cestino di quello spazio di lavoro, aumenta il limite di archiviazione amministrativo o passa a un piano con spazio sufficiente per l’intero account.
- **This Space is not attached to a storage workspace yet - attach it to one of your workspaces before adding files** indica che non c’è uno spazio di lavoro valido a cui addebitare l’uso. Scegline uno attivo e valido e riprova.
- **Impossibile caricare il file.** Riprova con un piccolo file per distinguere problemi di memoria o connessione da quelli specifici del file. I file precedenti caricati correttamente in una selezione multipla restano caricati; l’operazione non è un’unica transazione.
- Non dare per scontato che trascinare una cartella ne abbia conservato la struttura. Crea prima la struttura necessaria tramite un client supportato oppure carica i suoi file nella cartella Vault corrente.

## Risultato previsto

dosya mostra **Caricato**, aggiorna la cartella scelta e mostra ogni elemento salvato correttamente. I contenuti sono stati cifrati localmente; l’archiviazione riceve blocchi cifrati, un manifest cifrato del file e dati cifrati dell’indice delle cartelle. Un manifest radice firmato separatamente vincola la radice Merkle dell’indice. Il fallimento di un file successivo non annulla quelli già completati.

## Guide correlate

- [Capire Vault](/files/vault-overview)
- [Recuperare Vault](/files/vault-recovery)

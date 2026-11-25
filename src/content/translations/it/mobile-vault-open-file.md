---
{
  "articleId": "hc-mobile-vault-open-file",
  "locale": "it",
  "revision": 1,
  "title": "Aprire un file Vault su mobile",
  "summary": "Apri e decifra un file Vault su mobile, scopri quali formati si visualizzano direttamente e risolvi in sicurezza errori di spazio, rete o integrità.",
  "category": "files",
  "articleSlug": "mobile-vault-open-file",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/mobile/app/(tabs)/vault/file.tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/cache.ts, apps/mobile/src/vault/client.ts, packages/e2ee-client/src/file.ts, packages/e2ee-core/src/file.ts, apps/mobile/src/files/saveToDevice.ts e apps/mobile/src/files/download.ts. Il comportamento in produzione non è stato provato durante questo aggiornamento.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "aprire file Vault mobile",
    "Vault nell’app mobile",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "5579c7324fa74d485780108cad09ac7e709d52c2f15ae588ff964525ff8cebec"
}
---
Aprire un file Vault avvia una decifratura locale. Il telefono ottiene URL temporanei per i blocchi cifrati, verifica ciascun blocco rispetto al suo identificativo SHA-256, lo autentica con XChaCha20-Poly1305 e scrive i dati in chiaro nella cache Vault privata dell’app.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp" alt="Flusso di un file Vault mobile: dalla riga nella cartella cifrata al download dei blocchi, alla decifratura locale e all’anteprima." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Il visualizzatore non consegna gli URL del testo cifrato al sistema operativo; dosya decifra il file prima di mostrarlo. <a href="/screenshots/mobile-vault-open-file-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Sblocca **Vault**, apri lo spazio corretto e raggiungi la cartella che contiene il file.
- L’account deve essere ancora membro di quello spazio e possedere un’autorizzazione valida per la chiave dello spazio. I normali ruoli dello spazio di lavoro non controllano separatamente la lettura Vault.
- Mantieni spazio libero sufficiente sul dispositivo per una copia decifrata. I download Vault non hanno una quota separata di 1 GiB per la cache dell’app; spazio disponibile e dimensione effettiva del file sono i limiti pratici.
- Immagini e video possono essere visualizzati direttamente. Gli altri tipi mostrano nome e dimensione nota con le azioni **Salva** e **Condividi** dopo la decifratura.

## Passaggi

1. Tocca la riga del file nella cartella dello spazio. La schermata verifica prima che lo spazio richiesto sia aperto.
2. Lascia attiva la schermata mentre la barra indica i byte scaricati. I dati cifrati sono recuperati in blocchi definiti dal contenuto, con dimensione massima in chiaro di 4 MiB per blocco.
3. Attendi **Anteprima**. Le immagini si aprono nella vista immagini e i video nella vista video; un tipo non supportato apre invece una scheda documento senza fingere di poterlo mostrare.
4. Usa **Salva sul telefono** solo per una copia in chiaro durevole fuori da Vault. Invia immagini e video a Foto o Galleria, i file Android non multimediali fino a 64 MiB a un selettore di cartelle e apre il pannello di condivisione del sistema solo per file iOS non multimediali o documenti Android più grandi. L’azione adiacente **Condividi** consegna sempre il file decifrato nella cache a un’altra app tramite il pannello di condivisione del sistema.
5. Al termine torna indietro con il comando in alto a sinistra. Usa **Blocca** dalla panoramica Vault se vuoi cancellare subito la cache Vault decifrata della sessione.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Panoramica Vault con il comando Lock per terminare la sessione dopo aver visualizzato un file cifrato." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il blocco annulla i download Vault attivi e rimuove la cache in chiaro creata per la visualizzazione. <a href="/screenshots/vault-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il file scelto si apre da un percorso di cache decifrata localmente. L’oggetto cloud resta cifrato e la sola visualizzazione non lo esporta, condivide, rinomina, modifica o elimina. Una seconda apertura nella stessa sessione sbloccata può riusare il file nella cache.

## Risoluzione dei problemi

**Compare “Couldn't open the Space.”** La schermata non ha potuto aprire lo spazio richiesto prima di richiedere i byte. Riapri lo spazio da **Vault** e verifica che l’appartenenza non sia stata revocata.

**Compare “Couldn't download filename.”** Il trasferimento cifrato, la decifratura del manifest, la verifica dei blocchi o la scrittura sul dispositivo possono essere falliti o lo spazio può essere insufficiente. Gli errori di rete e 5xx dei blocchi sono riprovati dopo 500 ms, 1,5 secondi e 4 secondi; le risposte 4xx non vengono riprovate. Torna alla cartella e riapri il file dopo aver corretto rete o spazio.

**Compare “Couldn't open this file.”** Non è stato prodotto un percorso locale utilizzabile. Torna indietro invece di attendere l’indicatore, sblocca di nuovo se necessario e riprova dall’elenco della cartella.

**Vault si è bloccato con il file aperto.** Dopo cinque minuti in background, un blocco esplicito, la disconnessione o il cambio di account, l’app torna a **Vault**, interrompe i download in corso e cancella i dati in chiaro nella cache. Sbloccando e riaprendo, i blocchi cifrati vengono scaricati di nuovo.

**Il file mostra solo nome e dimensione.** È il comportamento alternativo per un formato senza vista immagini o video. Scegli **Salva** per esportarlo tramite la destinazione specifica della piattaforma sopra indicata o **Condividi** per consegnarlo a un’app compatibile. Entrambe le azioni portano dati in chiaro fuori da Vault.

## Guide correlate

- [Configurare Vault](/files/vault-setup)
- [Gestire i membri Vault](/files/vault-member-access)

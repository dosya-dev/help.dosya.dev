---
{
  "articleId": "hc-vault-files",
  "locale": "it",
  "revision": 1,
  "title": "Caricare e scaricare file cifrati nel Vault",
  "summary": "Crea o scegli uno spazio cifrato, carica i file dopo la cifratura nel browser, scaricali e verificali rispettando i limiti attuali del Vault.",
  "category": "files",
  "articleSlug": "vault-files",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminati scelta dello spazio Vault, caricamento cifrato, elenco dei file e download nel browser nell’app web e nell’API locali il 2026-10-12. Lo screenshot usa file rappresentativi isolati. Controllo circoscritto del codice il 2026-10-23: verificati navigazione nelle cartelle cifrate, caricamenti currentFolderId e filtro del trascinamento in apps/web/src/components/e2ee/encrypted-browser.tsx e metodi dello store che considerano la cartella in apps/web/src/stores/e2ee.ts; distinta la navigazione nelle cartelle esistenti dall’importazione non supportata di alberi di cartelle. Data originale di revisione dell’intero articolo mantenuta; nessuna azione Vault in produzione.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-vault-recovery",
    "hc-download-files"
  ],
  "keywords": [
    "caricamento Vault",
    "download Vault",
    "file cifrati",
    "spazio cifrato",
    "cifratura caricamento",
    "decifratura download"
  ],
  "sourceRevision": 2,
  "sourceHash": "e24cc385f5913c9c6ae8856e0c335ed0b0f13a2f81e5910408793d3d5ed3d999"
}
---
I file nel Vault appartengono a uno spazio cifrato. Il browser cifra il file prima di inviarlo e decifra il download dopo averlo ricevuto, quindi tieni sbloccato il Vault fino al termine dell’operazione.

## Prima di iniziare

- Configura e sblocca il Vault.
- Scegli lo spazio che conterrà il file e verifica di potervi accedere.
- Mantieni sufficiente spazio locale sul disco per il file originale e il download completato.
- Carica singoli file nella radice dello spazio o in una cartella cifrata esistente. Il browser può esplorare cartelle esistenti, ma non importa un albero di cartelle trascinato.
- Per un file importante, conserva l’originale finché non hai scaricato e aperto una copia di verifica.

## Passaggi: carica un file cifrato

1. Apri **Vault** e sbloccalo.
2. Scegli uno spazio esistente in **I miei spazi** o **Condiviso con me**, oppure creane uno appropriato se disponibile. Apri la cartella cifrata esistente prevista prima di caricarvi i file; usa il percorso di navigazione per confermare la destinazione.
3. Scegli **Carica** e uno o più file.
4. Tieni aperta la scheda mentre il browser cifra e carica ogni file.
5. Attendi che i file compaiano nello spazio scelto senza uno stato di trasferimento attivo.
6. Controlla nomi e dimensioni mostrati prima di rimuovere gli originali locali.

<figure class="help-screenshot"><a href="/screenshots/vault-encrypted-files-2026-10-12.webp"><img src="/screenshots/vault-encrypted-files-2026-10-12.webp" alt="Elenco file di dosya Vault sbloccato con spazi privati e condivisi, stato cifrato, pulsante Upload e azioni sui file cifrati salvati." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Scegli lo spazio cifrato previsto prima del caricamento. Lo screenshot usa nomi e dimensioni rappresentativi e isolati. <a href="/screenshots/vault-encrypted-files-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi: scarica e verifica un file

1. Sblocca il Vault e apri lo spazio che contiene il file.
2. Apri il menu delle azioni del file e scegli **Scarica**.
3. Tieni sbloccato il Vault e aperta la scheda mentre il browser riceve e decifra il file.
4. Apri la copia scaricata sul dispositivo.
5. Per dati critici, confronta dimensione, formato e contenuti con l’originale previsto prima di considerare verificata la copia.

## Risultato previsto

Il file caricato compare nello spazio scelto e resta disponibile dopo aver bloccato e sbloccato il Vault. Un download completato si apre sul dispositivo come file originale leggibile; il testo cifrato non è presentato come download finale.

## Limiti e confini della condivisione

- Il browser può aprire cartelle cifrate esistenti, ma trascinare una cartella non ne ricrea la struttura né carica i contenuti annidati. Solo i singoli file trascinati insieme alla cartella vengono caricati nella cartella cifrata corrente.
- I normali link di condivisione dosya non concedono accesso alla decifratura di un file Vault. Usa l’appartenenza allo spazio cifrato per le persone interessate.
- Chiudere la scheda, bloccare il Vault o perdere la connessione può interrompere un’operazione attiva.
- Le azioni disponibili dipendono dal tuo accesso a quello spazio cifrato.
- La cifratura del Vault non analizza né ripara un file originale danneggiato. Verifica l’originale prima del caricamento e la copia locale dopo il download.

## Risoluzione dei problemi

**Il caricamento si è fermato.** Sblocca il Vault se necessario, controlla la connessione e riprova tenendo attiva la scheda. Controlla se il file compare già prima di creare un duplicato.

**Dopo il trascinamento sono comparsi solo singoli file.** Il browser accetta i singoli file trascinati con una cartella, ma salta l’albero e i contenuti annidati. Controlla la cartella cifrata corrente, poi carica direttamente i singoli file necessari; non considerare completato il caricamento della gerarchia saltata.

**Il file scaricato non si apre.** Attendi che il download del browser termini, poi riprova mantenendo sbloccato il Vault. Confronta la dimensione scaricata con quella indicata nell’elenco e verifica che un’app locale adatta supporti il formato.

**Un collaboratore non vede il file.** Verifica che abbia accesso allo stesso spazio cifrato. L’appartenenza a uno spazio di lavoro ordinario o il possesso di un link di condivisione standard non concedono da soli accesso alla decifratura nel Vault.

## Guide correlate

- [Conoscere dosya Vault](/files/vault-overview)
- [Configurare e sbloccare dosya Vault](/files/vault-setup)
- [Recuperare l’accesso a dosya Vault](/files/vault-recovery)
- [Scaricare file dallo spazio di archiviazione ordinario](/uploading/download-files)

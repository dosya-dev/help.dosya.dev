---
{
  "articleId": "hc-vault-overview",
  "locale": "it",
  "revision": 1,
  "title": "Conoscere dosya Vault",
  "summary": "Scopri cosa protegge Vault, come funzionano la cifratura nel browser e gli spazi e quando sono più adatti i file ordinari o i link di condivisione protetti da password.",
  "category": "files",
  "articleSlug": "vault-overview",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminati configurazione e sblocco del Vault, spazi, caricamento, download e blocco nell’app web e nello store di cifratura locali il 2026-10-12. Gli screenshot usano dati rappresentativi isolati. Controllo circoscritto del codice il 2026-10-23: verificati navigazione nelle cartelle cifrate, caricamenti currentFolderId e filtro del trascinamento in apps/web/src/components/e2ee/encrypted-browser.tsx e metodi dello store che considerano la cartella in apps/web/src/stores/e2ee.ts; distinta la navigazione nelle cartelle esistenti dall’importazione non supportata di alberi di cartelle. Data originale di revisione dell’intero articolo mantenuta; nessuna azione Vault in produzione.",
  "related": [
    "hc-vault-setup",
    "hc-vault-files",
    "hc-vault-recovery",
    "hc-password-link"
  ],
  "keywords": [
    "Vault",
    "cifratura end-to-end",
    "file cifrati",
    "spazio cifrato",
    "cifratura lato client",
    "blocco Vault"
  ],
  "sourceRevision": 2,
  "sourceHash": "e870663279e4dacd1ee330d4d7a427ccb1ed758814cd3eafe3f52f0b62beb60f"
}
---
dosya Vault è un’area separata per file con cifratura end-to-end. Il browser cifra il file prima che lasci il dispositivo e dosya conserva il testo cifrato. Sblocchi il Vault localmente con la password del Vault o la chiave di recupero.

## Prima di iniziare

- Decidi se il file richiede la protezione del Vault o le funzioni di collaborazione dello spazio ordinario.
- Usa un browser aggiornato su un dispositivo affidabile.
- Decidi dove conservare la chiave di recupero prima della configurazione. dosya la mostra una sola volta.
- Ricorda che la password dell’account dosya e quella del Vault proteggono cose diverse.

## Passaggi: scegli il metodo di archiviazione

1. Usa i **file ordinari** quando ti servono il normale browser dei file e le normali procedure di condivisione.
2. Usa un **link di condivisione protetto da password** quando un destinatario ha bisogno di un link protetto. Questo non trasforma il file salvato in un file Vault.
3. Usa **Vault** quando ti serve la cifratura nel browser e puoi gestire una password separata e una chiave di recupero.
4. Nel Vault scegli o crea uno **Spazio**. **I miei spazi** sono tuoi; **Condiviso con me** contiene gli spazi cifrati a cui un altro membro ti ha dato accesso.
5. Blocca il Vault al termine, soprattutto su un dispositivo condiviso. Il blocco cancella la sessione Vault attiva in memoria.

<figure class="help-screenshot"><a href="/screenshots/vault-setup-passphrase-2026-10-12.webp"><img src="/screenshots/vault-setup-passphrase-2026-10-12.webp" alt="Schermata di configurazione di dosya Vault che richiede una password di cifratura separata e la conferma prima di creare l’identità cifrata." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La configurazione del Vault inizia con una password separata. Se perdi sia la password sia la chiave di recupero, i file cifrati diventano irrecuperabili. <a href="/screenshots/vault-setup-passphrase-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-encrypted-files-2026-10-12.webp"><img src="/screenshots/vault-encrypted-files-2026-10-12.webp" alt="dosya Vault sbloccato con spazi cifrati privati e condivisi, indicazione di cifratura end-to-end, comando di caricamento e file cifrati." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Un Vault sbloccato organizza i file cifrati in spazi. Lo screenshot contiene nomi rappresentativi e isolati di file e spazi. <a href="/screenshots/vault-encrypted-files-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Quando il Vault è sbloccato, puoi vedere gli spazi disponibili e lavorare sui relativi file cifrati. La cifratura in caricamento e la decifratura in download avvengono nel browser. Se blocchi il Vault o termini la sessione, devi sbloccarlo di nuovo per leggere quei file.

## Limiti e confini di sicurezza

- dosya non può reimpostare una password del Vault dimenticata né ricostruire una chiave di recupero persa.
- Il browser può esplorare cartelle cifrate esistenti e caricare singoli file nella cartella corrente. L’importazione di alberi di cartelle non è supportata: trascinare una cartella non ne ricrea la gerarchia né carica i contenuti annidati; solo i singoli file trascinati insieme a essa vengono caricati nella cartella cifrata corrente.
- I normali link di condivisione e le loro password sono separati dall’accesso al Vault e non decifrano i file Vault.
- Chiunque possieda la tua chiave di recupero può usarla per sbloccare la tua identità Vault. Conservala come un segreto di grande valore.
- La cifratura end-to-end protegge i contenuti dei file nella procedura Vault. Devi comunque proteggere il dispositivo, la sessione del browser e l’account.

## Risoluzione dei problemi

**Vault richiede una password diversa.** Inserisci la password del Vault creata durante la configurazione, non la normale password dell’account.

**Una cartella trascinata non è comparsa.** Il browser non importa alberi di cartelle. Carica i singoli file necessari direttamente nello spazio previsto o nella cartella cifrata esistente; non presumere che i contenuti annidati siano stati caricati.

**Un collega non riesce ad aprire un normale link a un file Vault.** Vault usa l’appartenenza agli spazi cifrati. Aggiungi il membro previsto tramite la procedura di accesso Vault invece di inviare un link standard al file.

**I file sono scomparsi dopo il blocco.** Sblocca di nuovo il Vault. Il blocco rimuove la sessione locale; non elimina lo spazio cifrato né i suoi file.

## Guide correlate

- [Configurare e sbloccare dosya Vault](/files/vault-setup)
- [Caricare e scaricare file cifrati nel Vault](/files/vault-files)
- [Recuperare l’accesso a dosya Vault](/files/vault-recovery)
- [Proteggere un link di condivisione con una password](/sharing/password-link)

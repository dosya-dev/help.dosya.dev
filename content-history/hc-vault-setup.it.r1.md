---
{
  "articleId": "hc-vault-setup",
  "locale": "it",
  "revision": 1,
  "title": "Configurare e sbloccare dosya Vault",
  "summary": "Crea la tua identità cifrata Vault, salva la chiave di recupero mostrata una sola volta, entra nel Vault e bloccalo o sbloccalo in sicurezza in seguito.",
  "category": "files",
  "articleSlug": "vault-setup",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminati la configurazione iniziale dell’identità Vault, la finestra della chiave di recupero mostrata una volta, lo sblocco con password e il blocco manuale nell’app web locale il 2026-10-12. La chiave mostrata è fittizia e isolata. Controllo circoscritto del codice il 2026-10-23: verificato che apps/web/src/components/e2ee/unlock-gate.tsx mostra automaticamente SetupCard quando hasIdentity è false; Set up encryption è il CardTitle, mentre l’invio del modulo usa common.action.setUp dopo entrambi i campi della password. Confermata la distinzione tra titolo e azione nei cataloghi web inglese e turco. Data originale di revisione dell’intero articolo mantenuta; nessuna configurazione Vault in produzione.",
  "related": [
    "hc-vault-overview",
    "hc-vault-files",
    "hc-vault-recovery",
    "hc-two-factor"
  ],
  "keywords": [
    "configurare Vault",
    "password del Vault",
    "chiave di recupero",
    "sbloccare Vault",
    "bloccare Vault",
    "identità cifrata"
  ],
  "sourceRevision": 2,
  "sourceHash": "cec3e0920c19ff63f49876bc3eee9f70a5fec2314dbc29e880c20949099ed3e1"
}
---
La configurazione del Vault crea l’identità cifrata usata per aprire i tuoi spazi Vault. Richiede una password dedicata e genera una chiave di recupero mostrata una sola volta durante la configurazione.

## Prima di iniziare

- Usa un dispositivo affidabile e una sessione privata del browser.
- Prepara un gestore di password o un luogo offline sicuro per la chiave di recupero.
- Scegli una password del Vault unica che puoi conservare. La password dell’account non può sostituirla.
- Completa la configurazione senza condividere lo schermo o registrare la schermata della chiave di recupero.

## Passaggi: crea l’identità Vault

1. Accedi a dosya e apri **Vault**.
2. Al primo accesso, attendi il controllo dell’identità. Il modulo appare automaticamente sotto il titolo **Configura la cifratura**; il titolo non è un pulsante.
3. Inserisci una password del Vault sicura e ripetila esattamente.
4. Leggi l’avviso sul recupero, poi scegli **Configura** sotto i campi della password.
5. Quando appare **Salva la chiave di recupero**, copia l’intera chiave nel gestore di password o in un supporto offline sicuro.
6. Verifica che la copia salvata sia completa prima di scegliere **L’ho salvata**. La procedura non mostra più la chiave.

<figure class="help-screenshot"><a href="/screenshots/vault-setup-passphrase-2026-10-12.webp"><img src="/screenshots/vault-setup-passphrase-2026-10-12.webp" alt="Prima configurazione di dosya Vault con campi per una nuova password del Vault e la conferma, più un avviso sul recupero." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Crea una password dedicata per il Vault. dosya non può reimpostarla né recuperare i file cifrati se perdi anche la chiave di recupero. <a href="/screenshots/vault-setup-passphrase-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-key-2026-10-12.webp"><img src="/screenshots/vault-recovery-key-2026-10-12.webp" alt="Finestra Save your recovery key di dosya con chiave fittizia, indicazioni per conservarla e pulsante di conferma mostrato una volta dopo la configurazione." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Salva la chiave di recupero prima di uscire da questa finestra mostrata una sola volta. La chiave visibile nello screenshot è fittizia e non può sbloccare alcun Vault. Non pubblicare né inviare mai la tua chiave reale. <a href="/screenshots/vault-recovery-key-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi: sblocca e blocca il Vault in seguito

1. Apri **Vault** dopo aver effettuato l’accesso.
2. Inserisci la password del Vault e scegli **Sblocca**.
3. Lavora nello spazio necessario.
4. Al termine, scegli il comando di blocco. La sessione Vault attiva viene rimossa dalla memoria.
5. Inserisci di nuovo la password quando avrai bisogno di accedere.

## Risultato previsto

Dopo la configurazione o lo sblocco, Vault mostra **I miei spazi** e gli eventuali spazi **Condiviso con me** disponibili per il tuo account. Il blocco riporta alla schermata di sblocco senza eliminare i dati cifrati.

## Limiti e precauzioni

- La chiave di recupero viene mostrata una sola volta. dosya non offre una schermata successiva per mostrarla.
- Se perdi sia la password del Vault sia la chiave di recupero, i file cifrati esistenti diventano illeggibili.
- La compilazione automatica del browser potrebbe non distinguere la password dell’account da quella del Vault. Controlla il valore prima di inviarlo.
- Le chiavi attive sono conservate durante la sessione del browser sbloccata. Blocca il Vault prima che un’altra persona usi il dispositivo.

## Risoluzione dei problemi

**Le due password non corrispondono.** Inseriscile di nuovo con attenzione. Controlla il layout della tastiera, maiuscole e minuscole e i suggerimenti del gestore di password.

**La chiave di recupero salvata sembra incompleta.** Non uscire dalla finestra mostrata una sola volta. Copiala di nuovo e verifica l’inizio e la fine nella destinazione sicura.

**La password non sblocca il Vault.** Verifica di usare la password del Vault, non quella di accesso a dosya. Se l’hai persa, passa allo sblocco con la chiave di recupero.

**Il Vault si blocca dopo un aggiornamento o una nuova sessione.** Sbloccalo di nuovo. Le chiavi non sono salvate come segreto riutilizzabile nel browser.

## Guide correlate

- [Conoscere dosya Vault](/files/vault-overview)
- [Caricare e scaricare file cifrati nel Vault](/files/vault-files)
- [Recuperare l’accesso a dosya Vault](/files/vault-recovery)
- [Configurare l’autenticazione a due fattori](/account/two-factor)

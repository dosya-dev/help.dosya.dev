---
{
  "articleId": "hc-vault-recovery",
  "locale": "it",
  "revision": 1,
  "title": "Recuperare l’accesso a dosya Vault",
  "summary": "Sblocca il Vault con la chiave di recupero quando la password non è disponibile e scopri le conseguenze permanenti della distruzione di un’identità Vault.",
  "category": "files",
  "articleSlug": "vault-recovery",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminati lo sblocco con chiave di recupero e la procedura distruttiva di reimpostazione del Vault nell’app web locale e nello store di cifratura il 2026-10-12. La chiave illustrata è fittizia e isolata. Controllo circoscritto del codice il 2026-10-23: verificati l’eliminazione limitata a identità, autorizzazioni e appartenenze del richiedente e il mantenimento dei dati condivisi in apps/api/src/pages/api/e2ee/user-keys.ts e user-keys.delete.unit.test.ts; corretto l’ambito della perdita irreversibile di accesso. Confermate la riautenticazione con password dell’account e TOTP e il rifiuto esplicito della 2FA con codice email. Data originale di revisione dell’intero articolo mantenuta; nessuna azione Vault in produzione.",
  "related": [
    "hc-vault-setup",
    "hc-vault-overview",
    "hc-vault-files",
    "hc-password-reset"
  ],
  "keywords": [
    "recupero Vault",
    "chiave di recupero",
    "password del Vault dimenticata",
    "eliminare Vault",
    "reimpostare identità cifrata",
    "file irrecuperabili"
  ],
  "sourceRevision": 2,
  "sourceHash": "7d765a18dd241cb9db5c33c2eaf6668a3aee029f4f051eae89328020a127fb97"
}
---
Usa la chiave di recupero quando non puoi inserire la password del Vault. Ripristina l’accesso all’identità cifrata. Distruggere quell’identità è un’azione separata e di ultima istanza che rimuove definitivamente il tuo accesso ai dati attraverso di essa; non distrugge le identità degli altri membri né il loro accesso esistente ai dati degli spazi condivisi.

## Prima di iniziare

- Cerca la chiave di recupero nel gestore di password o nel supporto offline scelto durante la configurazione.
- Procedi in privato. Non incollare la chiave in chat, email, richieste di assistenza o registrazioni dello schermo.
- Tieni aperta ogni sessione Vault ancora sbloccata su un altro dispositivo affidabile finché il recupero non riesce.
- Considera **Elimina il Vault e ricomincia** una perdita permanente di dati, non una normale reimpostazione della password.

## Passaggi: sblocca con la chiave di recupero

1. Accedi a dosya e apri **Vault**.
2. Nella schermata di sblocco scegli **Usa chiave di recupero**.
3. Incolla o digita la chiave di recupero completa. Il campo accetta la chiave con o senza spazi e trattini.
4. Scegli **Sblocca**.
5. Apri gli spazi necessari e verifica di poter scaricare e aprire i file importanti.
6. Usa i controlli di sicurezza disponibili per creare un accesso che puoi conservare. Tieni al sicuro la chiave di recupero finché non hai verificato il nuovo metodo di accesso.

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-unlock-2026-10-12.webp"><img src="/screenshots/vault-recovery-unlock-2026-10-12.webp" alt="Schermata di sblocco di dosya Vault in modalità chiave di recupero, con campo per la chiave, azione Unlock e opzione distruttiva sotto." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Scegli <strong>Use recovery key</strong> quando la password del Vault non è disponibile. L’opzione distruttiva sotto serve solo quando puoi rinunciare ai dati cifrati. <a href="/screenshots/vault-recovery-unlock-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/vault-recovery-key-2026-10-12.webp"><img src="/screenshots/vault-recovery-key-2026-10-12.webp" alt="Finestra della chiave di recupero di dosya Vault mostrata una sola volta, con chiave fittizia e indicazioni per salvarla in un gestore di password o offline." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La chiave di recupero proviene dalla finestra mostrata una sola volta durante la configurazione. Quella visibile qui è fittizia e non può sbloccare alcun Vault. Non condividere mai la tua chiave reale. <a href="/screenshots/vault-recovery-key-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Una chiave di recupero valida sblocca nel browser l’identità Vault esistente e i suoi spazi cifrati. Conferma il recupero aprendo o scaricando un file noto, senza affidarti solo alla schermata sbloccata.

## Passaggi: ricomincia solo se puoi perdere i dati cifrati

1. Esaurisci le ricerche della password del Vault, della chiave di recupero e di eventuali dispositivi affidabili con una sessione attiva e sbloccata.
2. Leggi per intero l’avviso relativo all’eliminazione.
3. Scegli **Elimina il Vault e ricomincia** solo se puoi rinunciare definitivamente all’accesso tramite la vecchia identità, anche agli spazi condivisi. Gli altri membri mantengono le proprie identità e il proprio accesso; se uno spazio non ha più membri, nessuno potrà aprirlo.
4. Conferma con la password dell’account e la dichiarazione richiesta. La 2FA con app di autenticazione richiede anche un codice attuale. Un account con 2FA tramite codice email non può completare la distruzione; passa a un’app di autenticazione prima di seguire questa procedura.
5. Crea una nuova identità cifrata e salva la nuova chiave di recupero.

## Limiti e conseguenze irreversibili

- dosya non può reimpostare la password del Vault né generare la vecchia chiave di recupero.
- Se perdi entrambe, l’assistenza dosya non può recuperare i vecchi file cifrati.
- La distruzione dell’identità non decifra né migra i vecchi file. Elimina il tuo pacchetto di identità, le autorizzazioni e le appartenenze agli spazi, rendendo quei file illeggibili tramite l’identità distrutta. Le identità degli altri membri e i dati degli spazi condivisi sono conservati; le copie locali già salvate non sono interessate.
- La password dell’account e l’email per reimpostarla non decifrano i dati del Vault.
- Rimuovere spazi o trattini può normalizzare una chiave copiata, ma i caratteri mancanti o modificati non possono essere ricostruiti.

## Risoluzione dei problemi

**La chiave di recupero viene rifiutata.** Copiala di nuovo dal supporto sicuro originale. Rimuovi gli spazi all’inizio e alla fine, controlla il primo e l’ultimo carattere ed evita una chiave di un altro account o identità.

**Hai ancora una sessione sbloccata altrove.** Tienila aperta. Scarica i file essenziali da quella sessione affidabile prima di modificare o distruggere qualcosa.

**L’autenticazione a due fattori blocca la reimpostazione distruttiva.** Recupera prima l’accesso a due fattori dell’account. Non recupera la password del Vault, ma può essere necessario per autorizzare la distruzione dell’identità.

**Hai perso sia la password sia la chiave di recupero.** Cerca nelle copie di sicurezza e nella cronologia del gestore di password prima di usare l’opzione distruttiva. L’assistenza non può aggirare la cifratura né ripristinare i vecchi file dopo.

## Guide correlate

- [Configurare e sbloccare dosya Vault](/files/vault-setup)
- [Conoscere dosya Vault](/files/vault-overview)
- [Caricare e scaricare file cifrati nel Vault](/files/vault-files)
- [Reimpostare la password dell’account dosya](/account/reset-password)

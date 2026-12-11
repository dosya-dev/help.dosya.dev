---
{
  "articleId": "hc-sftp-filezilla-connect",
  "locale": "it",
  "revision": 2,
  "title": "Connettere FileZilla a dosya con SFTP",
  "summary": "Configura FileZilla per SFTP di dosya sulla porta 2222, usa una chiave API come password, verifica la chiave host SSH e apri in sicurezza lo spazio di lavoro consentito.",
  "category": "integrations",
  "articleSlug": "sftp-filezilla-connect",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/ftp-server/src/sftp.ts e apps/ftp-server/src/access.ts. FileZilla non è stato provato. L’impronta della chiave host di produzione (sftp.dosya.dev porta 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) è stata verificata il 2026-12-11 con ssh-keyscan sul gateway di produzione e corrisponde al file della chiave sul gateway.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "connettere sftp filezilla",
    "operazioni client SFTP",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "2ee03dfa329f73a4c779aee6367c3230f3a93482685080744a2ccf552c10a9f2"
}
---
FileZilla deve usare **SFTP - SSH File Transfer Protocol**, non FTP o FTPS. dosya è in ascolto su `sftp.dosya.dev:2222`; il nome utente è l’email esatta dell’account proprietario della chiave API e nel campo password va inserita la chiave API `dos_…` completa. L’accesso con chiave pubblica SSH e la shell interattiva non sono disponibili.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" alt="Procedura in quattro passaggi: creare il sito FileZilla sulla porta 2222, verificare la chiave host SSH, aprire uno spazio di lavoro consentito e trasferire un file di prova innocuo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura in quattro passaggi: creare il sito FileZilla sulla porta 2222, verificare la chiave host SSH, aprire uno spazio di lavoro consentito e trasferire un file di prova innocuo. <a class="workflow-map-full" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Crea una credenziale dedicata in **Profilo → Chiavi API → Crea una chiave API**. Scegli **Solo lettura** per navigazione e download oppure **Accesso completo** se FileZilla deve caricare, rinominare, spostare o eliminare. Nelle restrizioni dei protocolli includi **SFTP**; il vincolo a uno spazio di lavoro è supportato, mentre cartelle di ancoraggio e restrizioni sugli IP consentiti rendono la chiave inutilizzabile con questo gateway.

## Passaggi

1. In FileZilla apri **File → Site Manager**, scegli **New site** e imposta **Protocol** su **SFTP - SSH File Transfer Protocol**.
2. Inserisci **Host** `sftp.dosya.dev` e **Port** `2222`. Usa un accesso con password, inserisci l’email esatta del proprietario della chiave in **User** e non mettere la chiave API nel nome del sito o nei commenti.
3. Avvia la connessione e, prima di inviare la password, controlla la finestra della chiave host SSH. Deve indicare `sftp.dosya.dev` sulla porta `2222`, il tipo di chiave ED25519 e l’impronta SHA256 `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Pubblichiamo questo valore nel centro assistenza e nel nostro white paper sulla sicurezza, due canali indipendenti dalla connessione SSH.
4. Confronta l’impronta carattere per carattere. Solo se corrisponde, accetta e salva la chiave host, poi inserisci la chiave API completa come password. Se è diversa, annulla, non inviare la chiave API e scrivi a security@dosya.dev indicando l’impronta che hai visto, l’ora e la rete che stavi usando.
5. Nel pannello remoto apri uno spazio di lavoro mostrato in `/` ed elenca una cartella nota. Un ruolo senza `access_sftp` nasconde o rifiuta quello spazio di lavoro anche se l’autenticazione è riuscita.
6. Scarica un file noto e innocuo oppure carica un file di prova non vuoto dal nome univoco se chiave e ruolo lo consentono. Verifica nome e dimensione in byte in **File** di dosya prima di salvare il sito per l’uso regolare.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Pagina SFTP di dosya che indica FileZilla come client supportato e mostra il comando di connessione sulla porta 2222." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Pagina SFTP di dosya che indica FileZilla come client supportato e mostra il comando di connessione sulla porta 2222. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Se FileZilla segnala un errore di autenticazione, verifica che il protocollo sia SFTP e non FTP; ricontrolla maiuscole e minuscole dell’email e chiave completa; poi controlla scadenza, orari attivi, protocolli scelti, vincolo allo spazio di lavoro e condizioni incompatibili su cartella o IP. Cinque credenziali rifiutate dallo stesso indirizzo in un minuto causano un blocco temporaneo di 15 minuti: correggi il profilo prima di riprovare.

Un elenco che si apre ma rifiuta la scrittura indica di solito **Solo lettura**, un ruolo senza permesso di caricamento, un blocco del contenuto o un rifiuto dovuto a criteri o quota. Il caricamento SFTP si completa al CLOSE del file, quindi lascia FileZilla aperto finché non compare il risultato finale della coda.

## Risultato previsto

FileZilla si autentica con la chiave API dedicata, il pannello remoto mostra solo gli spazi di lavoro consentiti dall’appartenenza attuale e dal permesso SFTP del ruolo e il trasferimento di prova si completa con byte corrispondenti.

## Guide correlate

- [Connettere un client SFTP](/integrations/sftp-connect)
- [Connettersi con SFTP usando una chiave limitata](/integrations/sftp-restricted-key)

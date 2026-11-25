---
{
  "articleId": "hc-vault-members",
  "locale": "it",
  "revision": 1,
  "title": "Concedere o rimuovere l’accesso a uno spazio Vault",
  "summary": "Invita un altro utente dosya a uno spazio cifrato, verifica il contatto prima di fidarti della chiave e revoca l’accesso futuro generando nuove chiavi.",
  "category": "files",
  "articleSlug": "vault-member-access",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminati l’elenco Membri del Vault, il comando di invito, l’avviso sulla fiducia al primo utilizzo e la conferma di revoca nell’app web e nello store di cifratura locali il 2026-10-12. Gli screenshot usano membri rappresentativi isolati.",
  "related": [
    "hc-vault-overview",
    "hc-vault-setup",
    "hc-vault-files",
    "hc-vault-unlock-troubleshooting"
  ],
  "keywords": [
    "condividere spazio Vault",
    "membri Vault",
    "invitare spazio cifrato",
    "revocare accesso Vault",
    "generare nuove chiavi spazio",
    "fiducia al primo utilizzo"
  ],
  "sourceRevision": 1,
  "sourceHash": "0ae680468132bb4a86be121193a74abaa5b6328f0e3aaca309c81ab1e2341b7b"
}
---
L’accesso al Vault viene concesso per singolo spazio cifrato. Invita l’indirizzo email dosya della persona dal pannello **Membri** dello spazio, verifica il contatto tramite un altro canale e revoca lì l’accesso quando deve terminare.

## Prima di iniziare

- Sblocca il Vault e apri esattamente lo spazio che vuoi condividere.
- Conferma l’email dell’account dosya del destinatario tramite un canale affidabile.
- Chiedi al destinatario di configurare prima la cifratura del Vault. Un account senza identità cifrata non può ancora essere invitato.
- Rimuovi i file che non devono trovarsi nello spazio condiviso prima di concedere l’accesso.
- Ricorda che la revoca non può cancellare le copie già scaricate dal membro.

## Passaggi: invita un membro

1. Apri **Vault**, sbloccalo e scegli lo spazio previsto.
2. Scegli **Membri** sopra l’elenco dei file cifrati.
3. Controlla l’elenco dei membri esistenti e il nome dello spazio nel titolo della finestra.
4. Inserisci l’indirizzo email dosya completo del destinatario.
5. Verifica l’indirizzo con il destinatario fuori da dosya, perché l’accesso attuale si basa sulla fiducia al primo utilizzo.
6. Scegli **Invita** e attendi l’aggiornamento dell’elenco.
7. Chiedi al destinatario di sbloccare il Vault e cercare lo spazio in **Condiviso con me**.

<figure class="help-screenshot"><a href="/screenshots/vault-members-2026-10-12.webp"><img src="/screenshots/vault-members-2026-10-12.webp" alt="Finestra Members di dosya Vault per lo spazio cifrato Board records, con membri attuali, indicazioni sulla fiducia al primo utilizzo e campo di invito." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Controlla il nome dello spazio e i membri attuali prima di invitare. Le persone mostrate sono account rappresentativi isolati. Verifica un contatto reale fuori da dosya prima di fidarti della prima chiave. <a href="/screenshots/vault-members-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi: revoca un membro

1. Apri lo spazio e scegli **Membri**.
2. Trova l’indirizzo email esatto il cui accesso deve terminare.
3. Scegli il relativo comando di revoca.
4. Leggi la conferma. La revoca genera nuove chiavi per lo spazio affinché il membro non possa leggere i contenuti futuri, ma le copie già scaricate restano in suo possesso.
5. Scegli **Revoca** e tieni aperto il Vault fino al completamento della generazione delle nuove chiavi.
6. Riapri **Membri** e verifica che l’indirizzo non compaia più.

<figure class="help-screenshot"><a href="/screenshots/vault-revoke-access-2026-10-12.webp"><img src="/screenshots/vault-revoke-access-2026-10-12.webp" alt="Conferma di revoca dell’accesso in dosya Vault: avvisa che verranno generate nuove chiavi e che i file già scaricati resteranno all’ex membro." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La revoca protegge i contenuti futuri dello spazio generando nuove chiavi. Non può recuperare né cancellare un file già scaricato dalla persona. <a href="/screenshots/vault-revoke-access-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Dopo aver sbloccato il Vault, l’utente invitato vede lo spazio cifrato in **Condiviso con me**. Dopo la revoca e la generazione delle nuove chiavi, l’utente rimosso non può leggere i contenuti futuri di quello spazio e la sua email non compare più nell’elenco dei membri.

## Limiti e confini della fiducia

- L’appartenenza a uno spazio Vault è separata da quella a uno spazio di lavoro ordinario e dai normali link di condivisione.
- La protezione automatica basata sulla trasparenza delle chiavi non è ancora disponibile nell’interfaccia attuale; verifica un nuovo contatto tramite un canale indipendente.
- Il destinatario deve già avere un’identità di cifratura Vault.
- La revoca non può rimuovere copie locali già scaricate o salvate in altro modo dall’ex membro.
- Generare nuove chiavi per uno spazio grande può richiedere tempo. Non terminare la sessione né presumere che l’operazione sia conclusa prima della conferma dell’interfaccia.

## Risoluzione dei problemi

**L’invito indica che l’utente non ha configurato la cifratura.** Chiedi al destinatario di aprire il Vault, creare la propria identità di cifratura e salvare la chiave di recupero. Riprova al termine.

**Hai invitato l’indirizzo email sbagliato.** Revoca subito quel membro, attendi la generazione delle nuove chiavi e invita l’indirizzo verificato.

**Il destinatario non trova lo spazio.** Conferma l’email esatta dell’account, chiedigli di sbloccare il Vault e controllare **Condiviso con me**, poi aggiorna la sessione corrente.

**I membri non vengono caricati.** Tieni sbloccato il Vault, verifica lo spazio attivo e riprova dopo aver controllato la connessione. Non creare uno spazio duplicato per aggirare il problema.

**La revoca sembra bloccata.** Lascia aperto il Vault mentre genera le nuove chiavi. Se non riesce, conserva errore visibile e nome dello spazio per l’assistenza privata; non includere mai password del Vault o chiave di recupero.

## Guide correlate

- [Conoscere dosya Vault](/files/vault-overview)
- [Configurare e sbloccare dosya Vault](/files/vault-setup)
- [Caricare e scaricare file cifrati nel Vault](/files/vault-files)
- [Risolvere i problemi di sblocco del Vault](/troubleshooting/vault-unlock)

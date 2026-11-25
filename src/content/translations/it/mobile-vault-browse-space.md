---
{
  "articleId": "hc-mobile-vault-browse-space",
  "locale": "it",
  "revision": 1,
  "title": "Esplorare uno spazio Vault su mobile",
  "summary": "Trova su mobile i tuoi spazi Vault e quelli condivisi, apri in sicurezza le cartelle cifrate e risolvi problemi di nomi, autorizzazioni o elenchi non caricati.",
  "category": "files",
  "articleSlug": "mobile-vault-browse-space",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/mobile/app/(tabs)/vault/index.tsx, apps/mobile/app/(tabs)/vault/space/[id]/[folderId].tsx, apps/mobile/src/vault/store.ts, apps/mobile/src/vault/engine.ts e apps/api/src/pages/api/e2ee/my-workspaces.ts. Il comportamento in produzione non è stato provato durante questo aggiornamento.",
  "related": [
    "hc-vault-setup",
    "hc-vault-members"
  ],
  "keywords": [
    "esplorare spazio Vault mobile",
    "Vault nell’app mobile",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ac93b5911a3566e7c7f584589938bf7e18f8661d0da991f2214faa7f784945b"
}
---
Uno spazio Vault è una struttura di file cifrata end-to-end. La ricerca restituisce gli ID degli spazi del richiedente e i metadati di visualizzazione in chiaro `globalWorkspaceId` e `createdByMe`. Nomi di cartelle e file, dimensioni, manifest e contenuti restano record cifrati che l’app mobile apre sul telefono.

<figure class="help-screenshot"><a href="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp" alt="Schermata Vault mobile che separa My Spaces da Shared with me prima dell’apertura di uno spazio." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Scegli lo spazio dalla sezione che descrive come il tuo account lo ha ricevuto. <a href="/screenshots/mobile-vault-browse-space-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Accedi, scegli nell’intestazione lo spazio di lavoro dosya desiderato e sblocca **Vault** sul telefono.
- Puoi esplorare uno spazio solo se il tuo account ne è ancora membro e ha un’autorizzazione sigillata valida per la chiave. L’appartenenza Vault è distinta dal ruolo mostrato per i file ordinari dello spazio di lavoro.
- **I miei spazi** usa i campi in chiaro `createdByMe` e `globalWorkspaceId` della risposta di ricerca per mostrare i tuoi spazi dello spazio di lavoro di archiviazione scelto, oltre a quelli meno recenti o temporaneamente senza ambito. **Condivisi con me** contiene le voci trovate il cui creatore dell’ambito è un altro account.
- Lo spazio di lavoro di archiviazione e il suo piano determinano dove vengono addebitati i byte dello spazio. Esplorare voci cifrate esistenti non consuma altro spazio.

## Passaggi

1. Apri **Vault** e attendi il termine della ricerca degli spazi. Un nome appena trovato può apparire inizialmente come **Spazio** o **Spazio condiviso** seguito da sei caratteri del suo ID, mentre il telefono risolve il nome cifrato.
2. In **I miei spazi** o **Condivisi con me**, tocca lo spazio desiderato. L’app apre l’autorizzazione della chiave prima di raggiungere la cartella radice.
3. Alla radice, verifica che l’intestazione mostri il nome dello spazio. Le cartelle precedono i file; i nomi di ciascun tipo sono in ordine alfabetico senza distinzione tra maiuscole e minuscole.
4. Tocca la **riga della cartella** desiderata per entrarvi. Tornare a una cartella superiore cancella le righe precedenti prima di caricare l’elenco corretto, così non si possono aprire voci obsolete con l’ID della cartella sbagliata.
5. Usa il comando altre opzioni della riga quando ti serve **Salva sul telefono** per un file o **Elimina** per un elemento. Il comando **+** offre **Carica foto o video**, **Carica un file** e **Nuova cartella**.

<figure class="help-screenshot"><a href="/screenshots/vault-overview-2026-10-13.webp"><img src="/screenshots/vault-overview-2026-10-13.webp" alt="Panoramica Vault dosya usata per entrare in uno spazio cifrato ed esplorare la cartella radice." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica è il punto sicuro a cui tornare se il cambio di spazio o l’aggiornamento dell’elenco fallisce. <a href="/screenshots/vault-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La cartella scelta mostra le voci decifrate senza esporre nomi o contenuti dei file al servizio dosya. Aprire le cartelle è un’operazione di sola lettura. Il salvataggio crea una copia esterna in chiaro, mentre **Elimina** è un’operazione Vault separata, confermata e irreversibile.

## Risoluzione dei problemi

**Compare “Couldn't check for Spaces.”** La ricerca degli spazi è fallita. Mantieni Vault sbloccato, ripristina la connessione e riapri la scheda Vault per riprovare.

**Compare “Couldn't open the Space.”** L’autorizzazione può essere mancante, obsoleta, revocata o illeggibile per questa identità. Torna a **Vault**, aggiorna la sessione dell’account e chiedi a un membro attuale di confermare la tua appartenenza se lo spazio era condiviso.

**Compare “Couldn't load this folder.”** Lo spazio si è aperto, ma il suo indice cifrato delle cartelle no. Riprova con una connessione stabile. Non creare una cartella sostitutiva con lo stesso nome come recupero: sarebbe una cartella cifrata diversa.

**Lo spazio non compare in My Spaces.** Controlla lo spazio di lavoro di archiviazione attivo. Gli spazi condivisi restano in **Condivisi con me**; uno spazio tuo legato a un altro spazio di lavoro è intenzionalmente escluso dall’elenco corrente **I miei spazi**.

**La scheda di blocco sostituisce l’elenco delle cartelle.** La sessione è terminata dopo cinque minuti in background, per un **Blocca** esplicito, la disconnessione o il cambio di account. Sblocca direttamente: la schermata riapre lo spazio e ricarica la cartella corrente.

## Guide correlate

- [Configurare Vault](/files/vault-setup)
- [Gestire i membri Vault](/files/vault-member-access)

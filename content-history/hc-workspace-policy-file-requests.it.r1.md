---
{
  "articleId": "hc-workspace-policy-file-requests",
  "locale": "it",
  "revision": 1,
  "title": "Controllare le richieste di file nelle regole dello spazio",
  "summary": "Controlla le richieste di file tramite i permessi dei ruoli e i limiti per richiesta. Verifica che i caricamenti degli ospiti rispettino cartella, numero, dimensione, tipo e scadenza.",
  "category": "workspaces",
  "articleSlug": "workspace-policy-file-requests",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminato localmente il 2026-10-14 rispetto a apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/index.ts e packages/test-harness/tests/file-requests.int.test.ts. Non è stata creata alcuna richiesta in produzione.",
  "related": [
    "hc-workspace-policies",
    "hc-workspace-roles"
  ],
  "keywords": [
    "regole richieste di file spazio di lavoro",
    "applicazione regole spazio di lavoro",
    "guida dosya",
    "spazio di archiviazione cloud per team"
  ],
  "sourceRevision": 5,
  "sourceHash": "0b5541eeb69b6b77186a7008c5e27607b0148581e9bba5805475db24c7b1b82a"
}
---
dosya non ha un interruttore per disattivare le richieste di file in tutto lo spazio di lavoro. Controlla questo canale di caricamento pubblico con i permessi dei ruoli, l’ambito di destinazione e i limiti di ogni richiesta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: permessi dei ruoli, destinazione sicura delimitata, protezioni per richiesta, verifica del caricamento consentito e revoca." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Applica i permessi minimi e limiti espliciti. I numeri di file negativi o non interi vengono rifiutati prima di provare l’URL pubblico di test. <a class="workflow-map-full" href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-policy-file-requests-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Per creare una richiesta serve **Carica i file**, perché il suo URL delega i diritti di caricamento a ospiti non autenticati.
- Per elencare le richieste serve **Visualizza i tuoi link condivisi** o **Visualizza tutti i link condivisi**. Anche la limitazione alle cartelle filtra le destinazioni visibili.
- Usa una destinazione di prova fuori dal Vault e dalle cartelle con blocco completo.

## Passaggi

1. Apri l’editor dei ruoli personalizzati e decidi quali ruoli possono avere **Carica i file** e vedere i propri record condivisi o tutti quelli condivisi.
2. Salva il ruolo con i permessi minimi, poi fai ricaricare la pagina a un membro di prova assegnato a quel ruolo.
3. Apri **Richieste di file** e crea una richiesta di prova diretta a una cartella esistente nell’ambito del membro.
4. Imposta un titolo chiaro e, secondo necessità, scadenza, numero e dimensione massimi dei file, elenco di estensioni consentite, password e indirizzi dei destinatari.
5. Apri l’URL per gli ospiti restituito in una sessione privata e carica un file di prova consentito e uno pensato per superare un limite scelto.
6. Verifica che nella destinazione compaia solo il file consentito, poi revoca la richiesta affinché l’URL pubblico non accetti più file.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Riferimento per i controlli sulle richieste di file: regole dello spazio di lavoro dosya per condivisione, sicurezza e azioni dei membri." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Riferimento per i controlli sulle richieste di file: regole dello spazio di lavoro dosya per condivisione, sicurezza e azioni dei membri. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Limiti applicati

Una password deve contenere almeno otto caratteri. Valori negativi per scadenza o dimensione e numeri di file negativi o non interi vengono rifiutati. Vengono elaborati fino a 100 indirizzi validi dei destinatari; gli indirizzi di servizio riservati vengono rifiutati, non ignorati senza avviso.

La destinazione non può essere inesistente, esterna, nascosta, nel Vault o con blocco completo. Un creatore limitato a una cartella è vincolato alla sua gerarchia. I caricamenti degli ospiti rispettano anche i limiti dello spazio di lavoro su estensione, dimensione, archiviazione, simultaneità e blocchi.

## Risultato previsto

Il membro autorizzato può creare e vedere solo i record previsti. Il file valido dell’ospite arriva nella gerarchia scelta, quello non valido viene rifiutato e la revoca chiude l’URL.

## Risoluzione dei problemi

**Non hai il permesso di caricare in questo spazio di lavoro.** Aggiungi **Carica i file** solo se il ruolo deve poter delegare i caricamenti agli ospiti.

**Destination folder not found** oppure **folder_locked.** Scegli una destinazione visibile ed esistente, fuori dal Vault e dai blocchi completi.

**Il membro vede un elenco di richieste vuoto.** Non dispone né di **Visualizza i tuoi link condivisi** né di **Visualizza tutti i link condivisi**, oppure il suo ambito di cartelle esclude quelle destinazioni.

## Guide correlate

- [Impostare le regole dello spazio di lavoro](/workspaces/policies)
- [Scegliere i ruoli](/workspaces/roles)

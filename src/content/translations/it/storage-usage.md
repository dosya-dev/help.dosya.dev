---
{
  "articleId": "hc-storage-usage",
  "locale": "it",
  "revision": 1,
  "title": "Capire l’uso dello spazio e i controlli di quota",
  "summary": "Leggi il totale dello spazio di lavoro attivo, considera versioni e cestino e scegli una pulizia sicura o un intervento sulla capacità.",
  "category": "uploading",
  "articleSlug": "storage-usage",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Sorgenti esaminati il 2026-10-14 rispetto a apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/dashboard-sidebar.tsx, apps/web/src/pages/settings.tsx, apps/api/src/lib/quota.ts, apps/api/src/pages/api/workspaces/[id]/upload-limits.ts, apps/api/src/pages/api/internal/files/purge-trash.ts, apps/api/src/pages/api/internal/files/trim-versions.ts, apps/api/src/lib/plans.ts e ai relativi test di quota e conservazione. Gli screenshot usano dati fittizi isolati da 5 GB; nessun accesso a dati di fatturazione di produzione.",
  "related": [
    "hc-free-plan",
    "hc-large-upload",
    "hc-upload-files",
    "hc-version-history",
    "hc-restore-deleted"
  ],
  "keywords": [
    "spazio pieno",
    "uso spazio di archiviazione",
    "quota superata",
    "spazio cestino",
    "spazio versioni",
    "limite spazio di lavoro",
    "limite spazio per membro",
    "spazio libero"
  ],
  "sourceRevision": 2,
  "sourceHash": "a5b149847355f531a3c404ec83c92ba1f80b5bd1c23514cba5fa01dcf7bb2523"
}
---
L’indicatore descrive lo spazio di lavoro attivo; la capacità del proprietario è condivisa tra tutti gli spazi di sua proprietà. Il server accetta nuovi byte solo se sia l’account sia lo spazio attivo hanno abbastanza posto. Un limite **Spazio per membro** può restringere ulteriormente la capacità.

Ogni versione conservata conta per l’intera dimensione. Anche gli elementi in **Eliminati** consumano quota per poter essere ripristinati. La conservazione automatica nel cestino è di **7 giorni** per un proprietario effettivamente sul piano gratuito e **30 giorni** per uno a pagamento; **Elimina definitivamente** manuale termina prima il recupero.

## Prima di iniziare

- Conferma il nome dello spazio di lavoro attivo. Cambiarlo modifica i valori mostrati nella barra laterale e nella panoramica.
- Conserva una copia di ciò che potrebbe servirti. L’eliminazione definitiva e la scadenza della conservazione non sono annullabili tramite il ripristino.
- Annota l’errore di caricamento esatto prima di cancellare la riga dalla coda.
- Controlla **Fatturazione** per piano, opzioni aggiuntive e quote attuali. Il valore predefinito nel codice per il piano gratuito è **5 GB**, ma catalogo attuale e capacità specifica determinano il valore mostrato.
- Chiedi a un proprietario o amministratore di controllare **Limiti massimi** se non puoi vedere le impostazioni dello spazio.

## Passaggi: esamina lo spazio di lavoro attivo

1. Leggi **Archiviazione** in fondo alla barra laterale. Mostra capacità usata e totale effettivo dello spazio attivo.
2. Apri **Panoramica** e trova **Spazio utilizzato** e **Ripartizione dello spazio**.
3. Annota l’eventuale quantità esplicita **nel cestino**. Gli elementi eliminati restano ripristinabili perché occupano ancora spazio.
4. Confronta le barre delle categorie con il totale. Raggruppano byte attuali e nel cestino per tipo; le versioni precedenti conservate possono far superare al totale la stima basata sui nomi attuali.
5. Se lo spazio appartiene a un team, controlla **Utilizzo del team** e l’eventuale regola di spazio per membro. I tuoi file visibili potrebbero non essere gli unici a usare la capacità.

<figure class="help-screenshot">
  <a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Panoramica dosya per uno spazio fittizio Storage review con 5 GB usati, 1 GB nel cestino e barre per categoria." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Questo esempio controllato è pieno a 5 GB e indica esplicitamente 1 GB nel cestino. Una vecchia versione dell’archivio conservata spiega l’uso oltre i due file attuali. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: identifica il limite che ha rifiutato il caricamento

1. Leggi l’errore completo della riga di caricamento in **Caricamenti → Coda dei caricamenti**.
2. Se indica che la capacità del piano è usata **in tutti i tuoi spazi di lavoro**, controlla tutti quelli di tua proprietà. Anche uno spazio attivo quasi vuoto può essere bloccato dall’uso dell’account altrove.
3. Se indica **questo spazio di lavoro** e un limite di spazio, chiedi a un proprietario o amministratore di controllare **Impostazioni → Limiti massimi → Limite totale di archiviazione dello spazio di lavoro**.
4. Se indica un limite per membro, controlla **Spazio per membro** e chi ha caricato i dati conservati.
5. Se indica una dimensione massima o un tipo bloccato, liberare spazio non risolve quella diversa regola. Segui l’indicazione.
6. Dopo aver corretto il limite applicabile, riprova una volta la riga fallita mentre il file originale è ancora disponibile.

<figure class="help-screenshot">
  <a href="/screenshots/storage-quota-error-2026-10-12.webp"><img src="/screenshots/storage-quota-error-2026-10-12.webp" alt="Coda Upload di dosya con rifiuto esatto per il limite dell’account relativo a un file ZIP fittizio in un account da 5 GB pieno." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>L’errore indica il limite dell’account: <strong>5 GB of 5 GB across all your workspaces</strong>. Leggi il messaggio attuale perché piano suggerito e valori possono cambiare. <a href="/screenshots/storage-quota-error-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Passaggi: libera spazio in sicurezza

1. **Controlla prima i file attuali.** Scarica o conserva quanto richiesto dalla tua politica di conservazione.
2. **Controlla la cronologia delle versioni.** Apri il menu del file e scegli **Cronologia versioni**. Per impostazione predefinita lo spazio conserva al massimo **10 versioni per file**, salvo un diverso limite positivo o la modalità illimitata. Le versioni del piano gratuito più vecchie di **7 giorni** sono anche idonee alla rimozione automatica; la più recente viene sempre conservata.
3. **Controlla gli elementi eliminati.** Apri **File → Eliminati**. L’eliminazione ordinaria li ha spostati nel cestino senza liberarne i byte.
4. **Ripristina gli errori prima dell’eliminazione definitiva.** Il ripristino non richiede altra quota perché i byte nel cestino hanno continuato a contare.
5. **Elimina definitivamente solo elementi verificati.** Usa **Elimina definitivamente** sugli elementi scelti quando vuoi rimuoverli subito. L’eliminazione definitiva rimuove le versioni archiviate e libera i byte misurati; non è reversibile tramite dosya.
6. Aggiorna i valori dello spazio dopo la pulizia. Se la politica richiede di conservare i dati, aggiungi capacità o chiedi al proprietario di modificare un limite più restrittivo invece di eliminarli.

<figure class="help-screenshot">
  <a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Finestra Version history di dosya con versioni conservate di un file di prova, numeri, dimensioni e azioni." width="400" height="560" loading="lazy" decoding="async" /></a>
  <figcaption>Controlla le versioni conservate prima della pulizia. Il file più recente e ogni versione precedente ancora prevista dalla regola occupano spazio. <a href="/screenshots/file-versions-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Risultato previsto

Puoi confrontare file attuali, versioni conservate e cestino con il totale dello spazio attivo e individuare se il caricamento è bloccato da capacità dell’account, limite dello spazio, limite per membro o altra regola sui file.

Dopo una pulizia definitiva o un aumento di capacità riusciti, il margine pertinente aumenta e un caricamento consentito può iniziare. Un download ordinario può restare disponibile mentre i caricamenti sono bloccati, perché leggere un file non aggiunge byte archiviati.

## Limiti e conteggio

- La capacità del piano del proprietario è condivisa tra gli spazi di sua proprietà. Un limite esplicito restringe ulteriormente uno spazio; non aggiunge capacità né riserva byte rispetto agli altri spazi.
- Ogni versione conservata conta. Una nuova versione aggiunge la sua intera dimensione, non solo la differenza dalla precedente.
- File e cartelle nel cestino contano fino all’eliminazione definitiva. Il ripristino non richiede così capacità che nel frattempo potrebbe essere stata riutilizzata.
- La conservazione programmata rimuove le versioni del piano gratuito più vecchie di 7 giorni, mantenendo sempre la più recente. Gli elementi nel cestino diventano idonei dopo 7 giorni sul piano gratuito o 30 sui piani a pagamento; il processo giornaliero non garantisce un minuto esatto.
- Indicazioni e quote dello spazio possono restare in cache fino a **60 secondi**. Aggiorna dopo la pulizia definitiva, ma non ripetere le azioni durante tale intervallo.
- Anteprime in cache e frammenti di trasferimento sono dettagli tecnici. Usa il valore del prodotto e il rifiuto esatto invece di stimare dai soli nomi locali.
- La capacità di archiviazione è separata dalle quote giornaliere di trasferimento o richieste. I limiti di protocolli e link del piano gratuito possono sospendere i trasferimenti senza indicare spazio pieno.

## Risoluzione dei problemi

**Il totale della panoramica supera i miei file attuali.** Controlla versioni conservate, elementi eliminati, altri membri e categorie. Versioni precedenti e cestino possono spiegare byte non visibili nell’elenco principale.

**Ho eliminato file ma lo spazio non è diminuito.** **Elimina** ordinario li sposta tra gli elementi eliminati, dove contano ancora. Usa **Elimina definitivamente** solo dopo la verifica, poi attendi la finestra della cache prima di considerare il contatore non aggiornato.

**Lo spazio attivo sembra vuoto ma l’errore riguarda tutti gli spazi.** Il piano è condiviso tra gli spazi di proprietà del titolare. Esaminali e controlla spazio, versioni e cestino.

**Posso scaricare ma non caricare.** Il download legge un oggetto esistente; il caricamento richiede capacità e supera i controlli delle regole. Leggi il rifiuto per individuare la condizione limitante.

**Il file è più piccolo dello spazio libero mostrato ma viene rifiutato.** Controlla margine dell’account, limite totale dello spazio, spazio per membro, dimensione massima e tipi consentiti. Prevale il margine applicabile minore.

**L’eliminazione definitiva è completa ma il valore sembra errato.** Aggiorna dopo il completamento e conferma lo spazio attivo. Annota ora, spazio, elementi eliminati e valori attuali, poi [contatta l’assistenza](/troubleshooting/contact-support) senza inviare contenuti privati.

**Il rifiuto indica un limite dello spazio di lavoro.** La forma esatta è `This workspace has a N GB storage limit and this doesn't fit.` Un proprietario o un ruolo con **Modifica il limite totale di archiviazione** può aumentarlo solo entro la capacità non allocata del proprietario.

**Il messaggio menziona tutti i tuoi spazi di lavoro.** Indica la capacità dell’account del proprietario. Eliminare dati dallo spazio attivo aiuta, ma anche byte, versioni ed elementi eliminati degli altri spazi di proprietà consumano la stessa capacità.

## Domande frequenti

### Le vecchie versioni occupano spazio?

Sì. Ogni versione conservata conta per l’intera dimensione fino alla sua rimozione automatica o all’eliminazione definitiva del file.

### I file eliminati occupano spazio?

Sì, finché restano tra gli elementi eliminati. I byte vengono liberati con l’eliminazione definitiva autorizzata o il processo di conservazione applicabile.

### Perché posso scaricare ma non caricare altri file?

Il download legge dati già archiviati. Il caricamento aggiunge byte e viene rifiutato se supera una regola dell’account, dello spazio, del membro o del file.

### Ripristinare un file eliminato richiede spazio libero?

Non serve una riserva aggiuntiva: il file nel cestino ha continuato a contare durante l’eliminazione.

### Quando i dati eliminati smettono di contare?

Subito dopo che un’eliminazione definitiva autorizzata aggiorna l’uso misurato, oppure quando il processo programmato elimina definitivamente un elemento idoneo. Spostare un file tra gli elementi eliminati da solo non riduce il conteggio.

## Guide correlate

- [Capire le quote del piano gratuito](/account/free-plan-allowances)
- [Caricare file grandi con lo spazio disponibile](/uploading/large-files)
- [Caricare file e cartelle](/uploading/files-and-folders)
- [Usare la cronologia delle versioni](/files/version-history)
- [Ripristinare un file o una cartella eliminati](/files/restore-deleted)

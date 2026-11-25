---
{
  "articleId": "hc-desktop-sync-exclude-temporary",
  "locale": "it",
  "revision": 1,
  "title": "Escludere i file temporanei dalla sincronizzazione desktop",
  "summary": "Escludi percorsi di cache, build, log e file temporanei durante la creazione di una coppia desktop, tenendo conto delle esclusioni fisse e dei limiti di ricreazione.",
  "category": "desktop",
  "articleSlug": "desktop-sync-exclude-temporary",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente con apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/ignore-rules.ts, apps/desktop/src/main/sync/ignore-rules.test.ts, apps/desktop/src/main/sync/ipc-handlers.ts e apps/desktop/src/main/sync/index.ts. Nessuna configurazione di coppia in produzione è stata modificata.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "escludere temporanei sincronizzazione desktop",
    "pianificazione sincronizzazione desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "93595c164dadf0641f9e93d7e7ee119f528ebf07b60ffeab22924c66f346393d"
}
---
L’interfaccia desktop rilasciata configura le esclusioni solo durante la creazione di una coppia di sincronizzazione. Le coppie esistenti non hanno un editor delle esclusioni: per cambiarne gli schemi devi rimuovere e ricreare la coppia.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano l’apertura di Advanced, il controllo delle esclusioni predefinite, l’aggiunta di uno schema specifico supportato e la rimozione e ricreazione di una coppia esistente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Definisci regole precise per i file temporanei prima di avviare la sincronizzazione; modificare una coppia esistente elimina configurazione e stato dell’indice salvati. <a class="workflow-map-full" href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di iniziare**

- Identifica con precisione l’elemento di cache, build, log o temporaneo da escludere e verifica che non contenga materiale sorgente da conservare nel cloud.
- La rimozione di una coppia esistente elimina l’indice locale di sincronizzazione e lo stato dei conflitti, ma non la cartella locale o i file cloud.

## Procedura

1. Apri **Sincronizzazione → Aggiungi cartella da sincronizzare**, scegli le posizioni cloud e locale e una modalità di sincronizzazione, poi continua fino a **Avanzate**.
2. Controlla **File e cartelle esclusi** prima di aggiungere qualcosa. I valori predefiniti visibili coprono già elementi come `node_modules`, `.git`, `.env`, `*.log`, `*.part` e percorsi di sistema ancorati.
3. Inserisci lo schema supportato più specifico e scegli **Aggiungi**. Usa un nome esatto, un suffisso come `*.log`, un prefisso che termina con `*` o un percorso assoluto ancorato come `/bin`; non presumere che siano supportati schemi glob arbitrari.
4. Rimuovi i valori predefiniti che devono essere sincronizzati oppure scegli **Ripristina predefiniti** per ripristinare l’elenco originale. `/proc`, `/sys`, `/dev` e `/run` restano esclusi indipendentemente dalle scelte visibili.
5. Scegli **Sincronizza**. I file interni `.dosya-sync-`, i file di blocco Office/LibreOffice, i backup degli editor che terminano con `~` e i metadati AppleDouble restano esclusioni tecniche fuori dall’elenco modificabile.
6. Per una coppia esistente, usa **Rimuovi** nel suo menu, poi ricreala con l’elenco avanzato corretto. La rimozione elimina subito configurazione e stato dell’indice della coppia, quindi dopo la ricreazione verrà eseguita una nuova scansione.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Modalità di sincronizzazione desktop prima delle esclusioni Advanced, che determinano gli elementi temporanei nella nuova coppia." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Scegli prima il comportamento di trasferimento, poi completa la nuova coppia con l’elenco esatto delle esclusioni. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La nuova coppia salva gli schemi di esclusione scelti e omette gli elementi corrispondenti durante la scansione e il monitoraggio. Al termine della creazione, l’interfaccia mostra **Cartella di sincronizzazione aggiunta**.

Non esiste un’azione Salva né un editor degli schemi disponibile per una coppia esistente. La rimozione lascia intatti i file locali e cloud, ma indice locale, stato della coda e conflitti precedenti non sono recuperabili dal record della coppia.

## Guide correlate

- [Modalità di sincronizzazione](/desktop/sync-modes)
- [Configurare una cartella sincronizzata](/desktop/sync-folder)

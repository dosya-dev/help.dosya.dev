---
{
  "articleId": "hc-batch-add-group",
  "locale": "it",
  "revision": 1,
  "title": "Aggiungere più file a un gruppo",
  "summary": "Aggiungi più file a un gruppo dosya, uno alla volta, e scopri come gestire duplicati, accesso e restrizioni delle cartelle.",
  "category": "files",
  "articleSlug": "batch-add-group",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/web/src/pages/files.tsx, apps/mobile/src/groups/AddToGroupSheet.tsx, apps/api/src/pages/api/groups/[id].ts e apps/api/src/pages/api/groups/index.ts. Gli aggiornamenti dei gruppi non sono stati verificati di nuovo in produzione.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "aggiungere più file a un gruppo",
    "azioni collettive sui file",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "edf204b1deedbe58097288b121c03bc1b8f04eb95742cf76b2358f0d76b50d52"
}
---
dosya non dispone attualmente di un comando collettivo **Aggiungi al gruppo**. Web e mobile inviano un solo `file_id` o `folder_id` per richiesta, quindi più file devono essere assegnati individualmente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" alt="Assegnazione a un gruppo: apri Add to group per un elemento, scegli il gruppo, attendi la conferma, ripeti per ogni elemento e verifica nella barra laterale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Assegnazione a un gruppo: apri la finestra di aggiunta per un elemento, scegli il gruppo, attendi la conferma, ripeti per ogni elemento e verifica ogni appartenenza nella barra laterale. <a class="workflow-map-full" href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-add-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-add-group-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Prima di iniziare

- Crea il gruppo di destinazione nello stesso spazio di lavoro. I nomi dei gruppi possono avere al massimo 100 caratteri.
- Devi appartenere allo spazio di lavoro, poter vedere l’elemento ed essere proprietario del gruppo personale. Se il tuo accesso è limitato a una cartella, puoi aggiungere solo gli elementi della sottostruttura assegnata.
- L’aggiunta modifica solo i metadati organizzativi: non sposta, copia, rinomina, condivide né elimina l’oggetto nel cloud.

## Passaggi

1. In **File** sul web, apri il menu contestuale del primo elemento e scegli **Aggiungi al gruppo**. Non è disponibile un’azione per aggiungere più righe al gruppo contemporaneamente.
2. Nella finestra **Aggiungi al gruppo**, controlla la riga **Scegli un gruppo per _nome dell’elemento_** e scegli il gruppo desiderato.
3. Attendi **Aggiunto al gruppo** e il dettaglio **Elemento di tipo file aggiunto a nome-gruppo.**
4. Ripeti l’operazione per ogni altro file controllato. Tieni una lista, perché ogni richiesta può riuscire o fallire separatamente.
5. Apri il gruppo dalla barra laterale e confronta gli elementi con la lista. Se non sei sicuro del risultato, aggiorna la pagina prima di riprovare.
6. Su mobile, apri il pannello del singolo elemento, usa **Aggiungi nome al gruppo** e scegli un gruppo esistente o **Nuovo gruppo**; puoi aggiungere un solo elemento alla volta.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Elenco Files dosya per Acme Studio con la barra laterale Groups e il gruppo Q4 Launch con due elementi." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Il gruppo visibile **Q4 Launch** e i suoi due elementi nella barra laterale consentono di verificare ogni assegnazione ripetuta per singolo elemento. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Errori e risultati parziali

Se non esistono gruppi, sul web compaiono **Nessun gruppo** e **Non ci sono ancora gruppi. Creane uno nella barra laterale.** Un errore di caricamento dell’elenco usa **Si è verificato un errore** e **Impossibile caricare i gruppi.** Un errore di assegnazione indica **Impossibile aggiungere al gruppo l’elemento di tipo file.** Per un duplicato l’API restituisce `File already in this group` con 409, anche se il web può mostrare una notifica generica.

Ogni file richiede una richiesta separata, quindi un’interruzione può lasciare l’operazione incompleta. Gli elementi già aggiunti restano nel gruppo: controlla il gruppo e riprendi dagli elementi mancanti. Se rimuovi un elemento dal gruppo, il file archiviato resta invariato.

## Risultato previsto

Il gruppo scelto contiene tutti i file aggiunti correttamente, senza duplicati. Gli elementi originali restano nelle cartelle iniziali, con contenuto e permessi invariati.

## Guide correlate

- [Organizzare i file](/files/organize-files)
- [Selezionare più file](/files/select-multiple-files)

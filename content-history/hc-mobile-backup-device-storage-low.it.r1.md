---
{
  "articleId": "hc-mobile-backup-device-storage-low",
  "locale": "it",
  "revision": 1,
  "title": "Liberare spazio sul dispositivo quando la copia mobile si interrompe",
  "summary": "Riprendi la copia mobile di dosya quando si interrompe per spazio insufficiente sul telefono, rimuovi in sicurezza gli originali già confermati nel cloud e riprova i caricamenti in attesa.",
  "category": "files",
  "articleSlug": "mobile-backup-device-storage-low",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificati nel codice locale corrente la preparazione, la pausa, Libera spazio e il nuovo tentativo della copia mobile il 2026-10-14. La guida distingue lo spazio del dispositivo dalla quota cloud dello spazio di lavoro. Aspetto e testo ripetuto controllati rispetto alle istruzioni e al soggetto dello screenshot della guida; migrazione: apps/help/scripts/rewrite-task-copy.mjs. Nessuna modifica al comportamento del prodotto o alle immagini.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "spazio dispositivo insufficiente copia di sicurezza mobile",
    "liberare spazio telefono per copia di sicurezza",
    "copia di sicurezza spazio di archiviazione cloud",
    "copia di sicurezza foto in pausa",
    "copia di sicurezza mobile dosya"
  ],
  "sourceRevision": 4,
  "sourceHash": "5a93d994ec81c5ebf6b06ea061e738e5ec7e3e71a0c0e38f1697626cd36b9626"
}
---
dosya può sospendere la copia di sicurezza mobile con **Spazio libero insufficiente sul dispositivo per preparare le prossime foto**. Il messaggio riguarda lo spazio sul telefono, non la quota dello spazio di lavoro dosya. Su iPhone, i caricamenti a schermo bloccato usano un’area temporanea di preparazione prima di affidare i file al sistema operativo. dosya rimuove ogni copia preparata dopo la conferma del caricamento, ma il gruppo successivo richiede comunque abbastanza spazio locale per iniziare.

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp"><img src="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp" alt="Procedura per liberare spazio quando la copia mobile si interrompe: attendi il controllo dello spazio di lavoro corrente. L’app ricontrolla ogni elemento sul server senza basarsi solo sulla cronologia locale; tocca il pulsante per rimuovere gli originali e approva la conferma del sistema operativo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mappa dell’interfaccia: individua la pausa per spazio insufficiente sul dispositivo, apri Libera spazio, controlla gli originali confermati e riprova la copia. <a href="/screenshots/mobile-backup-device-storage-map-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

1. Apri dosya e scegli la scheda **Copia di sicurezza**.
2. Leggi la voce nella sezione degli elementi che richiedono attenzione. Un problema di spazio del dispositivo segnala che lo spazio libero **su questo dispositivo** non basta. Un problema di quota indica invece il limite dello spazio di lavoro.
3. Controlla la barra di archiviazione nella pagina Copia di sicurezza. Se lo spazio di lavoro ha spazio cloud disponibile, libera spazio sul telefono prima di cambiare il piano.
4. Lascia gli elementi in attesa: dosya li conserverà per un tentativo successivo e non dovrai scegliere di nuovo le foto.

## Passaggi: liberare spazio sul dispositivo in sicurezza

1. Apri **Impostazioni** nell’app mobile, poi scegli **Impostazioni della copia**.
2. In **Spazio di archiviazione**, tocca **Libera spazio**.
3. Attendi mentre dosya controlla lo spazio di lavoro corrente. L’app ricontrolla ogni elemento sul server senza basarsi solo sulla cronologia locale delle copie di sicurezza.
4. Controlla **Pronti da rimuovere**, il numero stimato di foto e video e lo spazio recuperabile.
5. Controlla **Conservati sul dispositivo**. Questi elementi non sono stati confermati nello spazio di lavoro e non verranno rimossi.
6. Tocca **Rimuovi N originali**, poi approva la conferma del sistema operativo.

Gli originali rimossi restano nello spazio cloud di dosya. L’app mobile attuale non offre un modo per rimetterli nella libreria foto del telefono con un solo tocco: scarica localmente gli elementi che ti servono prima di rimuoverli.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Pagina sulla disponibilità dell’app mobile dosya e sulla copia automatica delle foto a piena risoluzione." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La copia di sicurezza mobile trasferisce gli originali a piena risoluzione nello spazio di lavoro. Libera spazio propone solo gli originali attualmente confermati dallo spazio di lavoro. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Puoi liberare spazio anche dalle impostazioni di archiviazione del telefono. Evita di cancellare i dati dell’app dosya o disinstallarla mentre ci sono caricamenti in attesa, perché potresti rimuovere lo stato locale dei trasferimenti.

## Riprovare la copia di sicurezza

Torna a **Copia di sicurezza** e tocca il pulsante della copia di sicurezza. Un nuovo tentativo manuale annulla la pausa salvata della copia automatica e scansiona di nuovo la coda in attesa. Tieni aperta dosya finché non vedi avanzare la scansione o il caricamento. Su iPhone, lascia dosya tra le app recenti se **Carica a schermo bloccato** è attivo.

Il recupero è completo quando l’avviso di spazio insufficiente scompare, il numero di elementi in attesa diminuisce e l’attività più recente mostra gli elementi caricati. Se l’avviso torna subito, libera altro spazio sul dispositivo e riprova con il telefono collegato all’alimentazione.

## Risoluzione dei problemi

**Il messaggio riguarda lo spazio di lavoro.**

Liberare spazio sul dispositivo non risolve il problema di uno spazio di lavoro pieno. Passa allo spazio di lavoro desiderato e controlla la barra di archiviazione. Nel Cestino, controlla gli elementi ed elimina definitivamente solo quelli che non ti servono più; l’eliminazione definitiva non si può annullare. Puoi anche aumentare la quota dello spazio di lavoro. Poi torna a Copia di sicurezza e tocca il pulsante per riprovare.

## Risultato previsto

L’avviso di spazio insufficiente sul dispositivo scompare, il numero di elementi in attesa diminuisce e l’attività recente della copia registra i caricamenti nello spazio di lavoro desiderato.

## Limiti e dettagli importanti

Libera spazio propone solo i contenuti attualmente confermati dallo spazio di lavoro selezionato. Non ripristina gli originali rimossi sul telefono e non risolve uno spazio di lavoro dosya pieno.

## Guide correlate

- [Riprovare elementi non riusciti della copia](/files/mobile-backup-retry-failed)
- [Scegliere le impostazioni della copia mobile](/files/mobile-backup-settings)

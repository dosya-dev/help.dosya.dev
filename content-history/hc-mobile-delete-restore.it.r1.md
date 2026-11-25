---
{
  "articleId": "hc-mobile-delete-restore",
  "locale": "it",
  "revision": 1,
  "title": "Eliminare e ripristinare un file cloud da mobile",
  "summary": "Sposta un file nel Cestino dall’app mobile dosya, ripristinalo in sicurezza e scopri quando l’eliminazione definitiva lo rimuove dal cloud.",
  "category": "files",
  "articleSlug": "mobile-delete-restore",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Il 2026-10-14 sono stati verificati nel codice locale corrente le azioni sui file da mobile, la schermata Cestino, il ripristino, la conferma dell’eliminazione definitiva e il comportamento dello spazio attivo.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "ripristinare file eliminato mobile",
    "cestino spazio di archiviazione cloud",
    "eliminare file cloud",
    "recupero file mobile",
    "ripristinare file dosya"
  ],
  "sourceRevision": 2,
  "sourceHash": "c3f5f76243ef0328a47d5b5c3f8dfd7327a510c53c03f7c8ab7a7327fc44a959"
}
---
Quando elimini un file in dosya, questo viene prima spostato nel **Cestino** dello spazio di lavoro attivo. Puoi ripristinarlo dall’app mobile finché rimane lì. L’eliminazione definitiva è un’azione separata: rimuove il file dal cloud e non si può annullare.

<figure class="help-screenshot"><a href="/screenshots/mobile-trash-restore-map-2026-10-14.webp"><img src="/screenshots/mobile-trash-restore-map-2026-10-14.webp" alt="Mappa dell’interfaccia: distingue la freccia di ripristino mobile dall’eliminazione definitiva." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mappa dell’interfaccia: nel Cestino mobile usa la freccia di ripristino per recuperare e l’icona rossa del cestino solo per eliminare definitivamente. <a href="/screenshots/mobile-trash-restore-map-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Verifica lo spazio di lavoro attivo, il nome esatto del file e di avere i permessi per eliminare e ripristinare file. Per la prima prova usa un elemento che puoi eliminare.

## Passaggi: spostare un file nel Cestino

1. Apri la scheda **File** e verifica lo spazio di lavoro nell’intestazione.
2. Trova il file e controlla nome, dimensione e cartella.
3. Apri il menu delle azioni del file e scegli **Elimina**.
4. Conferma l’azione se richiesto. dosya mostra **Spostati nel cestino** quando la richiesta riesce.
5. Torna all’elenco dei file e verifica che il file non sia più nella cartella originale.

Per una Live Photo, l’app può chiederti se mantenere il video abbinato o eliminare entrambe le parti. Leggi attentamente le opzioni: l’immagine e il video possono essere archiviati come file separati.

## Ripristinare il file da mobile

1. Apri **Impostazioni**, poi **Cestino**.
2. Verifica di essere ancora nello spazio di lavoro in cui il file è stato eliminato. Il Cestino riguarda lo spazio attivo.
3. Individua l’elemento tramite nome, dimensione e data.
4. Tocca la freccia **Ripristina** nel colore principale accanto al file. L’icona del cestino accanto serve invece per l’eliminazione definitiva.
5. Attendi il messaggio **Ripristinato**, poi torna a **File** e aggiorna la cartella originale.

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="Vista dei file eliminati in dosya: file e cartelle restano nel cloud fino all’eliminazione definitiva." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La vista dei file eliminati in formato desktop mostra lo stesso stato del cestino dello spazio di lavoro. Gli elementi nel Cestino usano ancora spazio cloud fino all’eliminazione definitiva. <a href="/screenshots/deleted-items-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il file ripristinato torna normalmente nella posizione originale. Se la cartella che lo conteneva non esiste più, il server può ripristinarlo nella radice dello spazio di lavoro. Se non riappare dove previsto, cerca il nome esatto del file.

## Eliminare definitivamente un file

Nella schermata mobile **Cestino**, tocca l’icona rossa del cestino accanto a un file per aprire **Eliminare definitivamente?**. La finestra indica che il file sarà rimosso dall’archiviazione e che l’azione non si può annullare. Dopo una conferma separata, **Svuota** in alto rimuove tutti gli elementi elencati nel Cestino di quello spazio di lavoro.

L’eliminazione definitiva può liberare spazio nello spazio di lavoro. Il ripristino non occupa spazio per una seconda copia del file e non aggiunge di nuovo i suoi byte al contatore: l’elemento archiviato torna semplicemente attivo.

## Risultato previsto

Il file ripristinato riappare come elemento attivo nella cartella originale o, se questa non esiste più, nella radice dello spazio di lavoro.

## Risoluzione dei problemi

**Il file non è nel Cestino.** Controlla lo spazio di lavoro attivo e verifica che la richiesta di eliminazione sia riuscita. Se qualcuno lo ha già eliminato definitivamente, non si può ripristinare da dosya.

**Il ripristino viene rifiutato.** Il tuo ruolo nello spazio di lavoro potrebbe non consentire l’eliminazione e il ripristino, oppure un blocco per la copia di sicurezza potrebbe impedire le modifiche. Chiedi a un proprietario di verificare i permessi e riprova dopo la rimozione del blocco.

**Non trovi il file ripristinato.** Cerca il nome esatto nello spazio di lavoro e controlla sia la radice sia la cartella originale.

## Limiti e dettagli importanti

Ogni spazio di lavoro ha il proprio Cestino. L’eliminazione definitiva è irreversibile e gli elementi nel Cestino continuano a occupare spazio fino alla loro eliminazione definitiva.

## Guide correlate

- [Sfogliare i file da dispositivo mobile](/files/mobile-browse-files)
- [Gestire i permessi mobile](/account/mobile-permissions)

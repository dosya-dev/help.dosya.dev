---
{
  "articleId": "hc-hide-folder",
  "locale": "it",
  "revision": 1,
  "title": "Nascondere una cartella a ruoli selezionati",
  "summary": "Nascondi una cartella a tutti, a utenti o ruoli scelti; scopri visibilità ereditata, verifiche dei permessi, limiti dei destinatari e ripristino.",
  "category": "files",
  "articleSlug": "hide-folder",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/components/hide-modal.tsx, apps/api/src/pages/api/folders/[id]/hide.ts, apps/api/src/lib/hidden/decide.ts e apps/api/src/lib/hidden/rest-gate.ts. Il comportamento in produzione non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lock-hide",
    "hc-workspace-policies"
  ],
  "keywords": [
    "nascondere cartella",
    "protezione file e cartelle",
    "Guida di dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "8dc162bded539959b803e96ba2c7e150bb61a7b114360192e8fde761801b281d"
}
---
Nascondere una cartella cambia chi può trovarla insieme ai suoi elementi contenuti. È distinto dal blocco: non viene creata una password e la cartella resta utilizzabile da chi può ancora vederla.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/hide-folder-workflow-map-2026-10-14.webp" alt="Schema chiaro in quattro passaggi: comando per nascondere la cartella, selettore dei ruoli, verifica del membro e aggiornamento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema mostra il comando per nascondere la cartella, la scelta del ruolo, una verifica con un membro autorizzato e la riapertura della vista dopo la modifica. <a class="workflow-map-full" href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/hide-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/hide-folder-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

**Modalità disponibili**

La finestra **Hide folder** offre **Visibile**, **Nascosto a tutti**, **Nascosto a utenti specifici** e **Nascosto a ruoli specifici**. Le modalità mirate accettano fino a 200 utenti o ruoli. Il tuo utente o ruolo è disabilitato, così non puoi nascondere intenzionalmente la cartella alla tua identità corrente. Serve la capacità **Hide files**; altrimenti l’API restituisce **You don't have permission to hide folders**.

## Passaggi

1. In **File**, verifica il percorso esatto della cartella ed elenca persone o ruoli che devono perderne la visibilità. La regola è ereditata dagli elementi contenuti.
2. Apri il menu della cartella e scegli l’azione per nasconderla. Scegli la modalità più limitata che soddisfa il requisito.
3. Per una modalità mirata, scegli almeno un utente o ruolo. Il modulo web mostra **Seleziona almeno un utente.** o **Seleziona almeno un ruolo.** se è vuoto; l’API può rispondere **You must select at least one user** o **You must select at least one role**.
4. Scegli **Applica**. La notifica di successo corrente usa **File nascosto** e **Questo file è ora nascosto.** anche quando la destinazione è una cartella.
5. Accedi come un membro interessato e uno non interessato. Aggiorna **File**, ricerca, risultati della mappa e navigazione diretta alla cartella per verificare entrambi gli esiti.

<figure class="help-screenshot"><a href="/screenshots/file-lock-modes-2026-10-12.webp"><img src="/screenshots/file-lock-modes-2026-10-12.webp" alt="Finestra di blocco dosya con opzioni sbloccato, sola visualizzazione e password, distinta dall’occultamento." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La finestra di blocco illustrata è un comando di protezione diverso: nascondere cambia la possibilità di trovare i contenuti, mentre queste opzioni regolano l’uso dei contenuti accessibili. <a href="/screenshots/file-lock-modes-2026-10-12.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

**Visibilità e ripristino**

I membri interessati possono vedere **Folder not found** invece di una spiegazione, evitando che l’interfaccia riveli un nome nascosto. Chi dispone della capacità privilegiata per gli elementi nascosti può ancora vedere i contenuti protetti. Modalità di blocco, radici assegnate e ruoli dello spazio di lavoro continuano ad applicarsi indipendentemente a chi può ancora vederli.

L’occultamento è reversibile. Per ripristinare la visibilità, riapri la finestra come gestore autorizzato, scegli **Visibile**, applica e chiedi al membro di aggiornare. L’azione non sposta contenuti nel cestino né cancella byte, ma una regola troppo ampia può rimuovere subito un intero sottoalbero dagli elenchi e dalla navigazione dei membri interessati.

## Risultato previsto

La cartella e i suoi elementi scompaiono solo per il pubblico scelto, restano visibili a chi è autorizzato e tornano dopo il cambio alla modalità visibile e l’aggiornamento dei client.

## Guide correlate

- [Bloccare e nascondere file](/files/lock-and-hide)
- [Regole dello spazio di lavoro](/workspaces/policies)

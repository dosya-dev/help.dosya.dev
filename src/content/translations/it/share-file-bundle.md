---
{
  "articleId": "hc-share-file-bundle",
  "locale": "it",
  "revision": 1,
  "title": "Condividere più file con un solo link",
  "summary": "Scegli fino a 100 file in uno spazio di lavoro, crea un unico URL sul web e verifica che la pagina del destinatario mostri esattamente i file desiderati.",
  "category": "sharing",
  "articleSlug": "share-file-bundle",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/files.tsx, apps/web/src/components/share-modal.tsx, apps/api/src/pages/api/files/share-bundle.ts, apps/api/src/lib/share/lock-gate.ts e apps/api/src/lib/share/access.bundle-lock.unit.test.ts. Stato in produzione: nessun insieme di file è stato creato.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "condividere insieme di file",
    "più file un link",
    "insieme di file cloud",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "a17eef17d46eeb6b4b254b3293ec3c5b123282e8512534e5df7f0e1678cbc57a"
}
---
Un insieme mette più file scelti dietro un solo URL e una sola regola di accesso. Crealo dalla pagina File web di dosya quando sarebbe difficile gestire link separati. Il pannello di creazione mobile gestisce attualmente un file o una cartella, quindi la creazione di un insieme di più file si svolge sul web.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" alt="Procedura web per un insieme di file: selezione multipla, una finestra Share e una pagina destinatario con i file scelti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Controlla tutta la selezione prima di generare l’unico indirizzo che esporrà insieme quei file. <a class="workflow-map-full" href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-file-bundle-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-file-bundle-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Regole per gli insiemi di file

Un insieme contiene da 1 a 100 file univoci e attivi dello stesso spazio di lavoro. Non può mescolare file e cartelle né includere un file fuori dal sottoalbero assegnato al membro. La barra degli strumenti di File impedisce una selezione mista; l’API rifiuta separatamente file di spazi di lavoro diversi con **All files must be in the same workspace** e scelte mancanti, duplicate, eliminate o nascoste con **Some files were not found**.

Il mittente deve avere **Crea link di condivisione**. Le regole dello spazio di lavoro possono disattivare la creazione dei link, imporre una password di otto caratteri o abbreviare la scadenza. Chi crea con il piano gratuito può avere cinque link attivi e ottiene una durata massima di sette giorni anche se ne sceglie una maggiore.

## Passaggi

1. Nell’app web apri **File** nello spazio di lavoro che contiene tutti gli elementi.
2. Scegli solo i file per questa consegna. Deseleziona tutte le cartelle; una cartella richiede il proprio link.
3. Usa l’azione in blocco **Condividi**. La finestra dovrebbe indicare la destinazione come **N file · un solo link per tutti**.
4. Scegli **Tramite link** per un URL da consegnare personalmente o **Via email** per inserire fino a 50 destinatari.
5. Imposta **Scade tra** e una password facoltativa. Per accesso a destinatari nominativi, attiva **Solo queste persone possono aprirlo** nella scheda email.
6. Ricontrolla il numero selezionato prima di procedere. Scegli **Genera link** o **Invia**.
7. Per un insieme con solo link, copia l’indirizzo da **Link di condivisione creato**. Per l’invio via email attendi **Condiviso con N destinatari.** o l’avviso di consegna parziale.
8. Apri l’URL in un browser senza accesso effettuato e confronta ogni nome mostrato con la selezione del passaggio 2.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Schermata attività di un link a più file con aperture e download aggregati ed elenco degli accessi all’insieme." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>L’insieme è registrato come una sola condivisione, quindi la sua attività a livello di link copre l’accesso alla consegna complessiva. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa cambia dopo la creazione

I membri dell’insieme sono salvati alla creazione dell’URL; scegliere un altro file in seguito non lo aggiunge. Il record conserva anche il primo elemento nel campo precedente `file_id`. Se quel primo file riceve un blocco completo, il controllo della destinazione rifiuta l’intero insieme con **This content has been locked by its owner**. Un elemento successivo che riceve un blocco completo viene invece omesso singolarmente dall’elenco del destinatario e una richiesta diretta per quell’elemento restituisce **File not found or has been deleted**. In nessuno dei due casi cambia l’indirizzo del link. Email e notifiche descrivono ancora la consegna originale con il numero totale di file.

Se nessun file raggiunge la richiesta, dosya restituisce **file_ids array is required**. Sceglierne 101 o più produce **Maximum 100 files per share link**. Questi rifiuti non creano l’insieme. Se tutte le email in uscita falliscono dopo la creazione, l’API segnala **Could not send email**; il record del link potrebbe già esistere, quindi controlla **Condivisi** prima di riprovare.

## Risultato previsto

Un URL attivo apre una pagina destinatario con i file verificati e la scadenza, password e regola dei destinatari scelte. L’area Condivisi registra la consegna come un unico link all’insieme, non un link per file.

## Guide correlate

- [Creare un link](/sharing/create-link)
- [Leggere l’attività del link](/sharing/link-activity)

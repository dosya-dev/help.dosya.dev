---
{
  "articleId": "hc-share-recipient-open-link",
  "locale": "it",
  "revision": 2,
  "title": "Apri per la prima volta un link di condivisione dosya",
  "summary": "Apri l’URL completo di condivisione dosya.dev, distingui le verifiche del destinatario e della password dagli errori definitivi del link e controlla l’elemento mostrato prima di agire.",
  "category": "sharing",
  "articleSlug": "share-recipient-open-link",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Comportamento del codice attuale esaminato in locale il 2026-10-14; la versione in produzione non è stata verificata. Fonti: src/pages/s/[token].astro, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/meta.ts.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "aprire link di condivisione come destinatario",
    "accesso destinatario link di condivisione",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "2817ad5e397f637114a492d796b7c2c0f01f47f78272fa46a49bf3da68a1e1e5"
}
---
Una condivisione pubblica dosya usa `/s/<token>` e non richiede un account. Tratta l’intero URL come un dato sensibile e segui le indicazioni della pagina: una verifica oppure uno stato finale.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: controllo dell’URL dosya completo, verifica dell’email e della password nell’ordine previsto e controllo dell’elemento mostrato prima dell’uso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Apri l’URL completo senza un account, poi completa solo le verifiche mostrate. Controlla la condivisione visualizzata prima di aprire l’anteprima o scaricare. <a class="workflow-map-full" href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-open-link-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Controlla che l’indirizzo usi il percorso previsto `dosya.dev/s/` e includa il token lungo completo. I link spezzati su più righe nell’email producono spesso **Invalid share link** o **Link unavailable**.
2. Apri l’URL in un browser aggiornato. Non serve un account dosya; la pagina è volutamente esclusa dai motori di ricerca.
3. Se la pagina mostra **This file was shared privately**, inserisci l’email a cui è stato inviato l’invito e poi il codice di verifica. Se il link è sia limitato sia protetto da password, la verifica dell’email compare per prima.
4. Se la pagina richiede **Password**, chiedila al mittente sul canale separato che avete concordato e scegli **Sblocca**. La modalità di blocco completo nasconde nome, dimensione, conteggi e mittente finché la verifica non va a buon fine.
5. Se vedi **Link scaduto**, **Link revocato**, **File eliminato** o **Region restricted**, non riprovare: comunica il titolo esatto al proprietario, perché solo lui può inviarti un nuovo link o un contenuto utilizzabile.
6. Dopo l’accesso, verifica nome, dimensione, tipo, scadenza e mittente nella barra superiore prima di aprire l’anteprima o scaricare. Usa **Copia il link** solo se il mittente consente l’inoltro.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Pagina del destinatario che richiede la password o la verifica prima di mostrare i dettagli protetti della condivisione." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Completa la verifica richiesta da questo link; se sono attivi entrambi i controlli, l’accesso limitato viene verificato prima della password. <a href="/screenshots/password-recipient-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Il browser mostra la condivisione prevista con i controlli disponibili oppure uno stato finale preciso da riferire al mittente perché sappia cosa cambiare.

**Un messaggio generico **Something went wrong** con **Could not load the shared file.** Try refreshing the page.** indica un errore di rete o del servizio.
**I link pubblici utilizzabili da chi li possiede possono essere aperti da chiunque abbia l’URL.**

Se hai un account dosya, puoi tenere una copia tutta tua del file condiviso. Consulta [Salva su dosya un file condiviso con te](/sharing/share-recipient-save-to-dosya).

## Guide correlate

- [Aprire un link non disponibile](/sharing/unavailable-link)
- [Usare la verifica del destinatario](/sharing/share-recipient-verification)

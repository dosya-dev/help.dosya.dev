---
{
  "articleId": "hc-desktop-search-shortcut",
  "locale": "it",
  "revision": 1,
  "title": "Usare la ricerca desktop dalla tastiera",
  "summary": "Apri la ricerca nello spazio di lavoro con Command-K o Control-K, usa la ricerca in tempo reale con un’attesa di 250 ms, filtra i tipi di risultato e raggiungi l’elemento trovato.",
  "category": "desktop",
  "articleSlug": "desktop-search-shortcut",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente in apps/desktop/src/renderer/components/layout/AppShell.tsx, apps/desktop/src/renderer/pages/SearchPage.tsx, apps/desktop/src/main/menu-template.ts e apps/desktop/tests/e2e/search-shortcut.spec.ts. Non sono stati interrogati dati di ricerca in produzione.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "scorciatoia ricerca desktop",
    "navigazione e notifiche desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "3e10f8db5d41f6b151f0f4c7e925d171367a7c4fd27c3eb8a5b83d4e9e24e7ff"
}
---
L’interfaccia desktop con accesso effettuato riserva `⌘K` su macOS e `Ctrl+K` sugli altri sistemi alla ricerca di dosya. I risultati provengono dallo spazio di lavoro attivo e sono divisi in file, cartelle, condivisioni e richieste di file.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano Command-K o Control-K, il campo Search files attivo, il ritardo di 250 millisecondi e la navigazione alla cartella dopo la verifica del risultato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Apri la ricerca nello spazio di lavoro, inserisci un termine distintivo e verifica il tipo di risultato prima di aprire dalla riga di un file la cartella che lo contiene. <a class="workflow-map-full" href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di iniziare**

- Porta in primo piano la finestra principale di dosya e verifica lo spazio di lavoro desiderato nella barra laterale.
- La scorciatoia globale è disponibile nell’interfaccia con accesso effettuato; non funziona nella schermata senza accesso.

## Procedura

1. Premi `⌘K` su macOS o `Ctrl+K` su Windows e Linux. La stessa azione è disponibile come **Cerca in dosya…** nel menu dell’applicazione.
2. Verifica che si apra `/search` e che il campo **Cerca file, cartelle, condivisioni...** riceva il focus. La barra laterale mostra anche la scorciatoia specifica del sistema accanto a **Cerca...**.
3. Digita un nome distintivo, completo o parziale. Il testo inserito aggiorna l’URL e avvia la ricerca nello spazio di lavoro dopo una pausa di 250 ms. Premi Invio per cercare subito.
4. Controlla il numero dei risultati, poi restringi la ricerca con **Tutto**, **File**, **Cartelle**, **Condivisi** o **Richieste**. Ogni indicatore riporta il numero di corrispondenze nel gruppo.
5. Scegli la riga corrispondente solo dopo averne verificato tipo e metadati identificativi. Il risultato di un file porta alla cartella che lo contiene, non necessariamente al visualizzatore.
6. Se il risultato manca, svuota il campo con `X`, verifica lo spazio di lavoro attivo e prova un termine meno restrittivo. Una ricerca vuota non invia richieste.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Panoramica desktop di dosya da cui aprire la ricerca con la scorciatoia globale Command-K o Control-K." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La scorciatoia funziona dalla panoramica e dalle pagine interne dopo l’accesso, quando la finestra di dosya riceve l’input della tastiera. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La ricerca restituisce le corrispondenze nello spazio di lavoro tra file, cartelle, link di condivisione e richieste di file. Il risultato scelto porta alla posizione desktop pertinente per ulteriori controlli.

Se `Cmd/Ctrl+K` non produce effetti, riporta in primo piano la finestra di dosya con accesso effettuato e usa **Cerca in dosya…**. Le scorciatoie del sistema operativo o un’altra applicazione in primo piano possono ricevere i tasti prima di dosya.

## Guide correlate

- [Usare l’area di notifica desktop](/desktop/desktop-system-tray)
- [Verificare gli aggiornamenti desktop](/desktop/desktop-check-updates)

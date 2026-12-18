---
{
  "articleId": "hc-album-share",
  "locale": "it",
  "revision": 1,
  "title": "Condividere un album con il team o con un link",
  "summary": "Dai ai membri dello spazio di lavoro l’accesso a un album come lettore, collaboratore o editor, oppure invia un link pubblico all’album con password, scadenza e commenti.",
  "category": "files",
  "articleSlug": "album-share",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/web/src/pages/album/{layout,onboarding,albums,album-detail,photos,archive,people,places,place-trip,search-place,memories-settings}.tsx, apps/web/src/components/album/*, apps/web/src/components/files-sidebar.tsx, apps/web/src/lib/live-photos.ts, apps/web/src/i18n/messages/en.json, apps/api/src/lib/album/{gate,home-folder,search}.ts, apps/api/src/lib/album/memories/{build,curate}.ts, apps/api/src/lib/album/links/limits.ts, apps/api/src/lib/library/kinds.ts, apps/api/src/pages/api/albums/*, apps/api/src/pages/api/photos/archive.ts, apps/mobile/app/album/* e apps/desktop/src/renderer/pages/album/AlbumLayout.tsx. La pagina pubblica dell’album vista dai visitatori e la tempistica delle email sui commenti non sono state provate in produzione.",
  "related": [
    "hc-album-create",
    "hc-password-link",
    "hc-link-expiry",
    "hc-revoke-link"
  ],
  "keywords": [
    "condividere un album",
    "link a un album",
    "condividere foto con la famiglia",
    "permessi dell’album",
    "collaboratore album",
    "commenti sull’album",
    "revocare il link di un album"
  ],
  "sourceRevision": 1,
  "sourceHash": "0547652e9e064569fdc384a0ef71121d3b97e9312cf3c3eb76ec83382a9f4ac3"
}
---
Un album si può condividere in due modi. I membri del tuo spazio di lavoro possono ricevere un ruolo sull’album e lo trovano in **Condiviso con me**. Le persone esterne allo spazio di lavoro possono aprirlo da un link, se nello spazio di lavoro i link sono attivi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/album-share-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/album-share-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano l’apertura di Condividi su un album, la scelta di membri e ruoli, la creazione di un link e il controllo di chi ha accesso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>I membri vedono l’album dentro dosya. Un link permette di vederlo anche a chi è fuori dallo spazio di lavoro. <a class="workflow-map-full" href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-light-href="/screenshots/album-share-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/album-share-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Ruoli per i membri

- **Lettore:** vede l’album e le sue foto.
- **Collaboratore:** può anche aggiungere foto e caricarle nell’album.
- **Editor:** può anche rinominarlo, cambiarne il tipo, rimuovere foto, scrivere didascalie e condividerlo.

Solo il proprietario può eliminare l’album. Proprietari e amministratori dello spazio di lavoro non vedono l’album privato di un altro membro, quindi condividerlo è l’unico modo per mostrarglielo.

## Passaggi

1. Apri l’album e seleziona **Condividi**. Devi esserne il proprietario o un editor.
2. Attiva **Tutti in questo spazio di lavoro** per condividerlo con tutti i membri, oppure seleziona i membri che vuoi.
3. Assegna un ruolo a ogni persona: **Lettore**, **Collaboratore** o **Editor**.
4. Salva, poi controlla la scheda dell’album. Ora riporta “Condiviso” con il numero di persone.
5. Chiedi a una persona di aprire **Album** e selezionare **Condiviso con me**.
6. Verifica che veda l’album con il ruolo previsto, per esempio che un lettore non abbia il pulsante **Aggiungi foto**.

Un album si può condividere con un massimo di 100 voci. Se il tuo ruolo non può vedere l’elenco dei membri, la finestra lo segnala, e puoi comunque condividere con tutti nello spazio di lavoro.

## Condividi con un link

Se lo spazio di lavoro consente i link agli album, i proprietari e gli editor che possono creare link di condivisione vedono **Condividi con link…** nel menu **⋯** dell’album. La finestra **Condividi questo album con un link** ti permette di scegliere:

- **Consenti i download** oppure **Solo lettura**
- una **Password** e una scadenza in **Scade**, da 1 ora a 90 giorni, oppure nessuna
- un **Limite di download**
- **Rimuovi i metadati delle foto**, attiva in modo predefinito, che elimina dai download i dati della fotocamera e la posizione
- **Mostra i luoghi**, che funziona solo se la rimozione dei metadati è disattivata
- **Commenti** e **Cuori** dai visitatori, e **Avvisami dei nuovi commenti**

Ogni link ha **Copia il link**, **Codice QR** e **Revoca link**. La revoca disattiva il link per sempre. Un album può avere 20 link contemporaneamente. **Attività del link** elenca i commenti. **Blocca visitatore** nasconde a tutti gli altri i commenti di un visitatore, senza avvisarlo. Le email sui commenti arrivano al massimo una volta all’ora per album.

Se la cartella dell’album è negli elementi eliminati, i suoi link restano sospesi finché la cartella non viene ripristinata.

## Risultato previsto

Le persone che hai scelto vedono l’album con i comandi giusti, e il link si apre solo con la password e fino alla scadenza che hai impostato.

## Guide correlate

- [Creare e gestire gli album](/files/album-create)
- [Revoca un link di condivisione](/sharing/revoke-link)

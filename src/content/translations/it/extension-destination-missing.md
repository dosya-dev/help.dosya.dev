---
{
  "articleId": "hc-extension-destination-missing",
  "locale": "it",
  "revision": 1,
  "title": "Recuperare una destinazione mancante nell’estensione",
  "summary": "Trova una destinazione idonea controllando accesso allo spazio di lavoro, regole delle cartelle nascoste e cache delle cartelle di un’ora, senza perdere i salvataggi in coda.",
  "category": "extension",
  "articleSlug": "extension-destination-missing",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-14 rispetto a apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/entrypoints/popup/components/FolderPicker.tsx, apps/extension/src/lib/store/prefs.ts, apps/extension/src/lib/auth/sign-in.ts, apps/extension/src/lib/api/routes.ts e apps/api/src/pages/api/folders/tree.ts. Il comportamento in produzione per il recupero di una destinazione mancante non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "destinazione estensione mancante",
    "risoluzione problemi estensione browser",
    "aiuto dosya",
    "caricamento file browser"
  ],
  "sourceRevision": 5,
  "sourceHash": "aad889d7ce0322fdf8f168e03656eafde9efc9947f282ffa7212ddfa5f777d2a"
}
---
Una destinazione può mancare per lo spazio di lavoro scelto, la visibilità della cartella, i permessi del ruolo o la cache delle cartelle dell’estensione, che dura un’ora. Il selettore non ha un controllo di aggiornamento manuale.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la verifica dello spazio nel selettore, la ricerca delle cartelle consentite, la cache di un’ora e la prova della destinazione recuperata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Controlla la visibilità dello spazio di lavoro e della cartella, considera i risultati in cache e verifica un salvataggio innocuo nella destinazione recuperata. <a class="workflow-map-full" href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-destination-missing-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Apri la riga della destinazione sotto **Saving to**, poi verifica lo spazio di lavoro mostrato nella finestra **Choose a folder**.
2. Se esiste più di uno spazio di lavoro idoneo, passa a quello desiderato. Gli spazi Vault sono intenzionalmente assenti perché l’estensione esclude le destinazioni cifrate.
3. Inserisci il nome esatto della cartella in **Search folders**. Un membro limitato a una cartella vede solo il sottoalbero assegnato e le cartelle nascoste sono omesse dal risultato API.
4. Se la cartella continua a mancare, controlla lo stesso account in dosya. Il ruolo deve avere `access_files` e la cartella deve essere visibile entro l’ambito dello spazio di lavoro del membro.
5. Considera la cache locale delle cartelle di un’ora. Non c’è un pulsante **Aggiorna**: chiudi e riapri il selettore dopo la scadenza della cache, oppure usa **New folder here** se crei una destinazione appropriata, perché l’azione invalida l’albero in cache.
6. Scegli la riga recuperata e fai un salvataggio innocuo. Prima di usarla per contenuti privati, verifica che la voce completata in **Recent saves** indichi quella cartella.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Schermata di autorizzazione dell’estensione dosya con i permessi limitati di salvataggio e gestione delle cartelle." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>L’autorizzazione consente salvataggio e creazione di cartelle, ma la visibilità segue comunque le regole di appartenenza e accesso allo spazio di lavoro. <a href="/screenshots/extension-consent-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Una cartella idonea appare e diventa la destinazione **Saving to**, oppure la sua assenza è spiegata da esclusione Vault, accesso del ruolo, limitazione alla cartella, stato nascosto o cache di un’ora.

Non uscire solo per aggiornare il selettore. L’uscita cancella token, destinazione, cartelle in cache e recenti, origini bloccate e righe e blob delle acquisizioni conservate in coda sul dispositivo; i file già caricati restano in dosya.

## Guide correlate

- [Riconnettere l’estensione browser](/extension/extension-reconnect)
- [Esaminare i permessi dell’estensione](/extension/extension-permissions)

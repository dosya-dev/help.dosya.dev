---
{
  "articleId": "hc-appearance-theme",
  "locale": "it",
  "revision": 1,
  "title": "Scegli l'aspetto chiaro o scuro",
  "summary": "Passa alla modalità chiara, scura o di sistema, scegli fra otto temi colore, verifica la sincronizzazione dell'account e risolvi i problemi di salvataggio su questo dispositivo.",
  "category": "account",
  "articleSlug": "appearance",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato nel codice il 2026-10-14 rispetto a apps/web/src/pages/profile/appearance.tsx, apps/web/src/components/layout/profile-menu.tsx, apps/web/src/lib/theme.ts, apps/web/src/lib/themes.ts, apps/web/src/lib/boot.ts, apps/api/src/lib/appearance.ts e apps/api/src/pages/api/me/appearance.ts. Nessun profilo aggiornato in produzione; la verifica non ha applicato un tema utente persistente.",
  "related": [
    "hc-profile-settings",
    "hc-navigate-web-app"
  ],
  "keywords": [
    "tema chiaro",
    "tema scuro",
    "aspetto",
    "archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "02e9a1696c0575d9234a1a7d2e0e16301655c9377a75f127423468c4b909469a"
}
---
L'aspetto è una preferenza dell'account composta da due elementi: un **Tema** colore e una **Modalità**. La modalità può essere **Chiaro**, **Scuro** o **Sistema**; Sistema segue l'impostazione chiara o scura del dispositivo. La scelta cambia l'interfaccia di dosya, ma non il contenuto dei file, lo stile dei link condivisi o la vista del destinatario.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/appearance-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/appearance-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/appearance-workflow-map-2026-10-14.webp" alt="Procedura per l'aspetto: modalità, tema colore, anteprima immediata, salvataggio nell'account e verifica dopo aver ricaricato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegli modalità e palette separatamente, poi ricarica per distinguere una scelta salvata nell'account da un'anteprima locale. <a class="workflow-map-full" href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/appearance-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Scelte disponibili

La pagina completa **Aspetto** offre otto temi: **Base**, **Mono**, **Claude**, **Ambra**, **Oceano**, **Bubblegum**, **Vercel** e **Neo-brutalismo**. Ogni tema funziona con tutte e tre le modalità. Una preferenza nuova o non valida usa il tema **Base** e la modalità **Sistema**.

Il menu dell'avatar contiene una riga compatta **Aspetto** con i soli controlli a scelta singola **Modalità chiara** e **Modalità scura**. Questi lasciano aperto il menu e mantengono il tema colore scelto. Apri la pagina Aspetto collegata se ti serve **Sistema** o una palette diversa.

## Passaggi

1. Apri il menu account e scegli **Aspetto**, oppure vai direttamente a `/profile/appearance`.
2. In **Modalità**, scegli **Chiaro**, **Scuro** o **Sistema**.
3. In **Tema**, scegli uno degli otto campioni etichettati.
4. Controlla la navigazione, File, un modulo delle impostazioni, gli indicatori di focus, i colori di stato e le anteprime di codice o documenti che usi.
5. Ricarica la pagina. La modalità e il tema applicati dovrebbero essere ripristinati dal profilo dell'account.
6. Accedi da un altro browser o dispositivo supportato e verifica che la preferenza dell'account sia sincronizzata.

La pagina mostra subito ogni modifica, la salva nell'archiviazione locale e invia il tema e la modalità all'API dell'account. Non serve un piano o un permesso dello spazio di lavoro. Ogni scelta è reversibile e non modifica i file archiviati.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Pannello dell'account nel profilo per verificare a quale account verrà associata la preferenza di aspetto di dosya." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Palette e modalità salvate seguono questa identità quando un'altra sessione carica il profilo dell'account. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Salvataggio, animazione e ripristino

Nella pagina Aspetto completa, se il salvataggio viene rifiutato, vengono ripristinate la modalità e la palette precedenti e compare **Couldn’t save**, seguito dall'errore del server o da “Your theme could not be saved.” Riconnettiti, effettua una scelta e ricarica prima di provare un altro dispositivo.

Il controllo chiaro/scuro nel menu dell'avatar si applica subito in locale e avvia il salvataggio nell'account in background. Poiché la scorciatoia non mostra l'esito, ricarica la pagina per verificare che la scelta sia stata salvata.

I browser supportati animano un cambio di tema avviato dall'utente con una breve transizione a tendina. dosya la salta quando il dispositivo segnala **prefers-reduced-motion: reduce** o il browser non supporta la View Transitions API. La modalità Sistema segue i cambiamenti dello schema del sistema operativo mentre l'app è aperta.

Se una palette rende difficile leggere un controllo, passa a **Base** e alla modalità più leggibile per l'ambiente. Le modifiche all'aspetto non alterano permessi, archiviazione, caricamenti, link o consegna delle notifiche.

## Risultato previsto

La palette e la modalità scelte si applicano subito, rimangono dopo aver ricaricato la pagina se il salvataggio è riuscito e si sincronizzano quando usi lo stesso account in un'altra sessione supportata. Sistema segue lo schema del dispositivo, mentre Chiaro e Scuro restano fissi.

## Guide correlate

- [Aggiornare le impostazioni del profilo](/account/profile-settings)
- [Navigare nell'app web](/account/navigate-web-app)

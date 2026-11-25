---
{
  "articleId": "hc-share-analytics",
  "locale": "it",
  "revision": 1,
  "title": "Leggere le statistiche di un link di condivisione",
  "summary": "Interpreta prime aperture, download, visitatori, verifica dei destinatari e 25 eventi di accesso più recenti di un link dosya.",
  "category": "sharing",
  "articleSlug": "analytics",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminati percorso elenco condivisi, pagina statistiche, endpoint, query del repository, analisi dello user agent, contatore download e test locali: apps/web/src/pages/shared.tsx; apps/web/src/pages/share-analytics.tsx; apps/api/src/pages/api/shares/[id]/analytics.ts; apps/api/src/lib/repo/repo-d1/shares.ts; apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Nessuna consultazione delle statistiche di produzione.",
  "related": [
    "hc-link-activity",
    "hc-share-delivery-audit",
    "hc-revoke-link"
  ],
  "keywords": [
    "statistiche condivisione",
    "visualizzazioni link",
    "statistiche download",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "d75f0245f3b5f66d939555d840c5d2548a1956feadfeac3a3409e469695e1e21"
}
---
Le statistiche riportano l’attività registrata per una condivisione via browser. Mostrano copertura e tempi, ma non identificano la persona dietro una visita pubblica né provano quale destinatario verificato abbia prodotto un singolo evento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/analytics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/analytics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/analytics-workflow-map-2026-10-14.webp" alt="Flusso delle statistiche dalla lista By me a esposizione, intervallo, registro accessi, controlli, verifica destinatari e copertura." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Leggi configurazione e dati complessivi del link prima di interpretare la cronologia selezionata o intervenire su una riga sospetta. <a class="workflow-map-full" href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/analytics-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Nell’app web dosya apri **Condiviso** e scegli **Da me**. Cerca con **Filtra per nome o persona…** e filtra con **Tutto**, **Attivo**, **In scadenza a breve**, **Scaduto** o **Revocato**. La cella **Visite** di ogni riga mostra visualizzazioni totali e sotto i download totali. Annotali prima di aprire la riga se servono: il percorso `/shared/{link_id}` non li ripete.
2. Conferma nome, dimensione, regione, autore e anzianità nell’intestazione. Lo stato diventa **In scadenza** quando restano meno di tre giorni, **Scaduto** dopo la scadenza e **Revocato** dopo la revoca definitiva. La barra URL indica **Accessibile a chiunque abbia l’URL**, **Accesso riservato agli indirizzi dei destinatari: N** oppure **Questo link non funziona più**.
3. Leggi l’indicazione sull’esposizione. Per un URL pubblico, dosya conta visitatori distinti tramite un hash IP non reversibile e avverte che non ne conosci l’identità. Le visite ripetute dallo stesso hash sono deduplicate senza scadenza. Per un URL limitato, il totale principale conta gli indirizzi invitati che hanno dimostrato il controllo della casella con un codice monouso prima della consegna dei byte.
4. In **Accessi nel tempo** scegli **7d**, **30d** o **90d**; 30 giorni è il valore predefinito. **Prime aperture** conta la prima apertura osservata per indirizzo con hash; **Download** conta ogni download registrato senza tale deduplicazione. Il selettore modifica solo il grafico. Totale principale, copertura e numero complessivo del registro restano invariati; i conteggi complessivi dell’elenco restano in **Condiviso**.
5. Interpreta correttamente un grafico vuoto. Prima di traffico registrato mostra **Ancora nessuna registrazione** e **Non ci sono ancora dati per il grafico. La prima apertura apparirà qui entro un minuto.** Se esiste attività fuori dall’intervallo, mostra **Nessuna apertura negli ultimi N giorni. Prova un intervallo più ampio.**
6. Esamina **Accessi — Ogni apertura e download, dai più recenti**. Il servizio carica al massimo 25 righe alla volta e la pagina attuale non ha un comando per caricarne altre. **Tutto**, **Aperture** e **Download** filtrano localmente le righe caricate. **Visualizzati X eventi su Y** confronta righe mostrate e totali complessivi.
7. Usa i valori **Quando**, **Evento**, **Visitatore**, **Paese** e **Dispositivo** di ogni riga. **Visitatore** è formato dai primi otto caratteri di un hash IP oppure `unknown`; hash completo e indirizzo originale non arrivano mai al browser. Il paese è il codice a due lettere del nodo periferico; un valore mancante mostra il suggerimento **Sconosciuto per questo evento**. Dispositivo e browser derivano dallo user agent registrato.
8. Controlla a destra termine o scadenza, modalità di accesso, protezione con password e **Download**. La regola di download indica **Consentito** o **Solo lettura**. Il pannello non mostra limite massimo, download rimanenti né totale storico dei download.
9. Per un link limitato, usa **Invitato** per vedere ogni indirizzo come **Verificato** o **Non aperto**. “Verificato” registra la prima accettazione riuscita del codice monouso, non ogni apertura. dosya non può associare una riga di accesso a quell’email, nemmeno quando sono ammessi solo destinatari nominativi.
10. Leggi **Chi ha avuto accesso** per la composizione di dispositivi e browser dei visitatori distinti. Il riepilogo è limitato a 5.000 visitatori. La ripartizione per paese deriva dalle righe di accesso più recenti caricate, con eventi precedenti o non localizzabili raggruppati come sconosciuti: non è un rapporto geografico completo.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Panoramica statistiche di un link con stato, cronologia, registro anonimo, controlli, destinatari invitati e copertura." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La pagina combina dati complessivi del link e cronologia limitata all’intervallo; etichette e limiti determinano quali conclusioni supporta ogni pannello. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Accesso ed errori

Non è richiesto un piano separato per le statistiche. Devi comunque essere membro dello spazio di lavoro e avere nel tuo ambito di cartelle la destinazione condivisa. Un ruolo con **view_own_shares** può esaminare i propri link; per quelli di un collega serve **view_all_shares**. Le destinazioni nascoste risultano mancanti senza rivelarne l’esistenza.

La pagina mostra **Questo link di condivisione non è disponibile** se il caricamento fallisce, seguito dal dettaglio API o da **Il link potrebbe essere stato eliminato oppure potresti non avere il permesso di visualizzarlo.** Usa **Torna a Condivisi** e riapri la riga. I dettagli del server possono includere **Share link not found**, **Associated resource not found**, **Not a member**, **You don't have permission to view share links** o **You don't have permission to view this share link**. Sono validi solo gli intervalli 7, 30 e 90; un altro valore viene rifiutato con **range must be one of 7, 30, 90**.

## Rispondi ad attività inattese

Confronta i tempi con destinatari previsti e regole del link. Se devi fermare l’accesso, scegli **Revoca**, leggi **Revoca questo link** e conferma solo dopo aver compreso che i possessori perderanno subito l’accesso, il registro resterà e l’operazione non è reversibile. La revoca non cancella copie già scaricate.

## Risultato previsto

Puoi distinguere i valori complessivi da quelli dell’intervallo scelto, i record di evento da quelli dei destinatari e i punti in cui si applica un campionamento. Consultare le statistiche non modifica il link né invia notifiche.

## Guide correlate

- [Esaminare un evento di accesso](/sharing/share-access-event)
- [Leggere i conteggi dei visitatori](/sharing/share-read-visitors)
- [Capire i limiti di esportazione delle statistiche](/sharing/export-analytics)
- [Verificare una consegna riservata](/sharing/audit-delivery)
- [Revocare un link di condivisione](/sharing/revoke-link)

---
{
  "articleId": "hc-share-read-visitors",
  "locale": "it",
  "revision": 1,
  "title": "Leggere i conteggi dei visitatori dei link di condivisione",
  "summary": "Distingui la copertura complessiva dei visitatori di un file tramite hash dai destinatari verificati e dal grafico delle prime aperture a 7, 30 o 90 giorni.",
  "category": "sharing",
  "articleSlug": "share-read-visitors",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificati implementazioni locali di esposizione, cronologia, copertura e destinatari e contratti delle statistiche: apps/web/src/pages/share-analytics.tsx; apps/api/src/pages/api/shares/[id]/analytics.ts; apps/api/src/lib/repo/repo-d1/shares.ts; apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Nessun conteggio di visitatori in produzione è stato esaminato.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "lettura visitatori condivisione",
    "visitatori unici condivisione",
    "destinatari verificati",
    "condivisione file"
  ],
  "sourceRevision": 5,
  "sourceHash": "ca7e12017977c324bfdde539aa7b754214b6371e35f9da7a3bc8b00355c783fa"
}
---
dosya presenta tre misure diverse del pubblico: visitatori pubblici distinti complessivi, indirizzi invitati verificati e prime aperture nell’intervallo del grafico. Rispondono a domande diverse e non vanno sommate.

<figure class="help-screenshot"><a href="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp"><img src="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp" alt="Procedura per interpretare i conteggi separando copertura pubblica tramite hash, verifica dei destinatari riservati e prime aperture limitate all’intervallo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Individua la modalità di accesso del link prima di scegliere copertura complessiva, destinatari verificati o prime aperture nell’intervallo. <a href="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Condivisi → Da me** nel browser e scegli il link. Verifica nome visualizzato e URL affinché un altro link allo stesso file non alteri il confronto.
2. Leggi la barra dell’URL. **Accessibile a chiunque abbia l’URL** identifica una condivisione pubblica; **Accesso riservato agli indirizzi dei destinatari: N** identifica una condivisione a destinatari nominativi. Un link non più attivo mostra invece **Questo link non funziona più**, anche se le evidenze precedenti restano disponibili.
3. Per un link pubblico usa l’indicatore principale di esposizione per la copertura distinta complessiva. dosya deduplica sempre un visitatore tramite un hash IP non reversibile, quindi il ritorno dello stesso hash non aggiunge un’altra persona. Le reti condivise possono unire più persone e il cambio di rete può separarne una; il conteggio dimostra la copertura, non l’identità.
4. Per un link riservato usa il riepilogo dei destinatari verificati e l’elenco **Invitato**. **Verificato** significa che l’indirizzo email ha accettato un codice monouso prima che fossero forniti byte; **Non aperto** indica che non è salvata un’ora di verifica. È uno stato di verifica complessivo e non identifica chi abbia prodotto una riga evento successiva.
5. Scegli **7 g**, **30 g** o **90 g** in **Accessi nel tempo** per misurare l’attività recente. Il valore predefinito è 30 giorni. **Prime aperture** conta la prima apertura di ogni hash distinto salvato se avviene nel periodo scelto. Cambiare il selettore non ricalcola esposizione, totale dei destinatari verificati, totale del registro accessi o copertura.
6. Leggi **Download** separatamente dai visitatori. Ogni download registrato contribuisce al grafico dell’intervallo senza deduplicazione delle prime aperture. Per il conteggio complessivo dei download del link torna alla sua riga in **Condivisi → Da me**; i dettagli delle statistiche non mostrano quel conteggio.
7. Consulta **Chi ha avuto accesso** per la distribuzione di dispositivi e browser tra i visitatori distinti. Il backend legge al massimo 5.000 righe di visitatori. Se il risultato è troncato, la pagina mostra **Conteggio sui primi 5.000 visitatori.**
8. Considera la suddivisione per paese un’istantanea degli eventi di accesso attualmente caricati, non di tutti i visitatori. Al massimo i 25 eventi più recenti alimentano la tabella e i valori di paese assenti sono raggruppati come sconosciuti.
9. Registra la misura con il suo ambito: ad esempio “12 visitatori complessivi distinti per hash”, “4 indirizzi invitati verificati su 7” oppure “8 prime aperture negli ultimi 30 giorni”. Includi identificativo del link e ora dell’osservazione.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Panoramica delle statistiche che mostra dove esposizione, intervallo, verifica dei destinatari e copertura usano regole di conteggio diverse." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Una descrizione corretta del pubblico include modalità del link, intervallo e regola di deduplicazione mostrati dal pannello corrispondente. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Stati vuoti e non disponibili

Senza traffico, il grafico mostra **Ancora nessuna registrazione** e indica che la prima apertura comparirà entro un minuto. Se tutte le aperture registrate sono precedenti all’intervallo attuale, mostra **Nessuna apertura negli ultimi N giorni. Prova un intervallo più ampio.** Scegli un intervallo più ampio prima di concludere che il link non sia mai stato visitato.

L’accesso segue l’ambito dello spazio di lavoro, non un piano separato per le statistiche. Servono **view_own_shares** per un link creato da te o **view_all_shares** per quello di un altro membro. Le destinazioni nascoste, rimosse o fuori ambito possono apparire come **Questo link di condivisione non è disponibile**.

## Risultato previsto

La descrizione del pubblico indica la misura corretta, complessiva o limitata all’intervallo, e non deduce una persona da hash, dispositivo o evento. Consultare queste cifre non contatta i destinatari né modifica il link.

## Guide correlate

- [Leggere le statistiche dei link di condivisione](/sharing/analytics)
- [Esaminare un accesso alla condivisione](/sharing/share-access-event)
- [Controllare gli eventi di download dei file](/sharing/share-review-download-events)

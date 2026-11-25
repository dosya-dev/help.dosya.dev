---
{
  "articleId": "hc-share-access-event",
  "locale": "it",
  "revision": 1,
  "title": "Esaminare i dettagli di un evento di accesso a una condivisione",
  "summary": "Leggi ora, evento, visitatore anonimo, paese e dispositivo di una riga del registro accessi senza scambiare i dati anonimi per l’identità del destinatario.",
  "category": "sharing",
  "articleSlug": "share-access-event",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificati rendering della tabella degli eventi, commenti della risposta analitica, ordinamento del repository e test della pagina: apps/web/src/pages/share-analytics.tsx; apps/web/src/pages/share-analytics.test.tsx; apps/api/src/pages/api/shares/[id]/analytics.ts; apps/api/src/lib/repo/repo-d1/shares.ts. Nessun evento di produzione è stato aperto o generato.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "evento accesso condivisione",
    "registro accessi condivisione",
    "dettagli dispositivo visitatore",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "6d45f49fcc9e396812fff557dbd1fca3e5c229bbcca2393ccff1f143a02d526b"
}
---
Un evento di accesso a una condivisione è una riga negli **Accessi** del link. Le righe non sono cliccabili e dosya non ha un pannello di dettaglio dell’evento; tutti i dettagli supportati sono già nella tabella.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-access-event-workflow-map-2026-10-14.webp" alt="Procedura di lettura degli eventi con le colonne When, Event, Visitor, Country e Device visibili e i relativi limiti di riservatezza." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Esamina una riga visibile nel suo contesto; non esiste un pannello nascosto con indirizzo originale, email del destinatario o altri dati della richiesta. <a class="workflow-map-full" href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Nell’app web apri **Condivisi → Da me** e scegli il link. Servono appartenenza e visibilità della destinazione. **view_own_shares** consente il tuo link; per esaminare quello di un altro membro serve **view_all_shares**.
2. Scorri fino a **Accessi — Ogni apertura e download, dai più recenti**. dosya restituisce i 25 eventi più recenti. Se **Visualizzati X eventi su Y** indica un `Y` maggiore, esistono righe precedenti ma questa schermata non offre paginazione né un pulsante per caricarne altre.
3. Scegli **Tutto**, **Aperture** o **Download**. La selezione filtra nel browser le righe già caricate. Non recupera voci precedenti corrispondenti né modifica i contatori complessivi del link.
4. Leggi **Quando** come ora registrata dell’evento. La tabella ordina gli eventi dai più recenti: usa questo valore, non solo la posizione della riga, per confrontare un test controllato o la cronologia di un incidente.
5. Leggi **Evento** come **Aperto** o **Scaricato**. Le aperture attestano la prima apertura per il conteggio analitico perché le visite successive con lo stesso hash salvato sono deduplicate; i download sono registrati senza questa deduplicazione.
6. Considera **Visitatore** un’etichetta opaca di correlazione. Sono i primi otto caratteri di un hash IP non reversibile, oppure `unknown` se assente. Alla pagina non vengono inviati né l’indirizzo IP originale né l’hash completo e il valore breve non identifica una persona.
7. Leggi **Paese** come codice di posizione a due lettere fornito dal nodo periferico al momento dell’evento. Passa il puntatore su un valore non disponibile per vedere **Sconosciuto per questo evento**. Una posizione mancante è prevista per traffico precedente o non localizzabile e non va trasformata in un paese ipotizzato.
8. Leggi **Dispositivo** come etichetta descrittiva ricavata dalla stringa user-agent salvata. Descrive il software del browser o dispositivo, può essere imprecisa o condivisa e non autentica l’operatore.
9. Per un link a destinatari nominativi confronta la riga con il pannello separato **Invitato** solo come contesto. **Verificato** dimostra che un indirizzo email ha completato un controllo con codice monouso, ma il cookie di autorizzazione e la riga evento non contengono quell’indirizzo. Da questa pagina non puoi attribuire una singola apertura o download a un destinatario.
10. Se la riga è inattesa, verifica URL di condivisione, modalità di accesso, password, scadenza e regole di download prima di decidere se revocare. Leggere o filtrare un evento non modifica dati né invia notifiche.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Tabella attività di condivisione con i cinque campi disponibili per ogni riga anonima di apertura o download." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La tabella degli accessi offre contesto operativo per un link, entro i limiti delle 25 righe più recenti e dei visitatori anonimi. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Righe mancanti o errori della pagina

Una prima apertura controllata dovrebbe raggiungere il grafico entro un minuto. Aggiorna dopo quell’intervallo e verifica di aver aperto lo stesso link. Un evento successivo può sostituire una riga precedente nell’elenco visibile quando questo raggiunge 25 voci, mentre il totale complessivo continua a includerla.

Se la pagina mostra **Questo link di condivisione non è disponibile**, torna indietro con **Torna a Condivisi** e controlla ambito e proprietà. I messaggi API esatti possono essere **Share link not found**, **Associated resource not found**, **You don't have permission to view share links** o **You don't have permission to view this share link**.

## Risultato previsto

Puoi descrivere ora registrata, azione, identificativo breve del visitatore, disponibilità del paese e dispositivo ricavato per l’evento visibile, insieme ai limiti di completezza e attribuzione. Scegliere la riga non mostra dettagli aggiuntivi.

## Guide correlate

- [Leggere le statistiche dei link di condivisione](/sharing/analytics)
- [Leggere i conteggi dei visitatori dei link di condivisione](/sharing/share-read-visitors)
- [Controllare gli eventi di download dei file](/sharing/share-review-download-events)
- [Verificare una consegna sensibile](/sharing/audit-delivery)

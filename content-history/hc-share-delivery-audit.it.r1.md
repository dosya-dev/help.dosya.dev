---
{
  "articleId": "hc-share-delivery-audit",
  "locale": "it",
  "revision": 1,
  "title": "Verificare la consegna di un file sensibile",
  "summary": "Controlla destinatari, password, scadenza, regole di download, verifica dei destinatari, evidenze degli eventi e stato finale di revoca di una condivisione sensibile.",
  "category": "sharing",
  "articleSlug": "audit-delivery",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificati elenco condivisioni, statistiche, percorso di revoca, risolutore pubblico e test di autorizzazione locali: apps/web/src/pages/shared.tsx; apps/web/src/pages/share-analytics.tsx; apps/api/src/pages/api/shares/[id]/analytics.ts; apps/api/src/pages/api/shares/[id]/revoke.ts; apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. Nessuna consegna di produzione è stata modificata.",
  "related": [
    "hc-link-activity",
    "hc-named-recipients",
    "hc-revoke-link"
  ],
  "keywords": [
    "verifica consegna",
    "condivisione sensibile",
    "controllo accesso link",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "52e2003fe93a1694655f05e863ad6fe436bb1ddda30fdcfe0ddf07f923870e5b"
}
---
La verifica di una consegna collega i controlli attuali di un link alle evidenze conservate da dosya. Può mostrare che un indirizzo ha verificato una condivisione riservata e che ci sono state aperture o download, ma non può stabilire chi avesse il dispositivo né recuperare una copia scaricata.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" alt="Procedura di verifica di una consegna sensibile: identità del link, restrizioni dei destinatari, controlli di sicurezza, limiti degli eventi e revoca finale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Basa la verifica su un solo link, distingui configurazione ed eventi osservati, poi interrompi l’accesso solo quando evidenze e decisione aziendale lo giustificano. <a class="workflow-map-full" href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Condivisi → Da me** nel browser e individua la consegna esatta. Confronta nome del file, regione, scadenza e stato e annota i conteggi complessivi di visualizzazioni e download dalla cella **Visite**. Se esistono nomi simili, conserva il percorso `/shared/{link_id}` o l’URL di condivisione mostrato come identificativo della verifica.
2. Scegli la riga e verifica elemento, creatore e tempo dalla creazione nell’intestazione. Controlla se l’URL è **Accessibile a chiunque abbia l’URL** oppure **Accesso riservato agli indirizzi dei destinatari: N**. Per materiale riservato, un link pubblico non identifica i destinatari, anche se una password è stata comunicata separatamente.
3. Leggi **Controlli del link**. Registra l’ora di fine o scadenza, lo stato **Password**, la modalità **Accesso** e il valore **Download**. **Solo lettura** significa che l’interfaccia del destinatario non consente il download; **Consentito** lo consente. Le statistiche non mostrano un massimo configurato, i download rimanenti o il conteggio complessivo annotato da **Condivisi**.
4. Su una condivisione riservata, confronta l’elenco **Invitato** con gli indirizzi approvati. **Verificato** indica che l’indirizzo ha accettato almeno una volta il codice monouso prima che i byte fossero forniti. **Non aperto** indica che non è salvata alcuna verifica. Non garantisce che un’email di invito sia stata consegnata o letta.
5. Imposta **Accessi nel tempo** sul periodo pertinente **7d**, **30d** o **90d**. Considera il grafico come prime aperture e download giornalieri in quell’intervallo. Non usarlo al posto dei conteggi complessivi annotati su **Condivisi**: le prime aperture sono deduplicate e l’intervallo scelto non filtra gli altri pannelli delle statistiche.
6. Esamina **Accessi**. È ordinato dai più recenti e restituisce al massimo 25 righe; **Visualizzati X eventi su Y** indica se la schermata omette evidenze precedenti. Registra ora, evento **Aperto** o **Scaricato**, identificativo opaco del visitatore di otto caratteri, disponibilità del paese ed etichetta del dispositivo ricavata dai dati, se necessari per la nota privata di verifica.
7. Tieni separata la verifica dei destinatari dagli eventi. Il database non associa un indirizzo email invitato a una riga di visualizzazione o download, quindi nessun singolo evento dimostra quale destinatario nominativo abbia agito. I link pubblici danno ancora meno informazioni sull’identità: la copertura distinta deriva da un hash IP non reversibile.
8. Confronta le anomalie con scadenza, regole di download e tempi previsti dei destinatari. Il paese può mancare per traffico precedente o non localizzabile, un hash che ritorna non aggiunge un’altra prima apertura e il riepilogo dei paesi copre solo le righe caricate. Documenta questi limiti accanto a ogni conclusione.
9. Se la consegna deve restare disponibile, lascia il link invariato e registra lo stato attuale. Se deve terminare, scegli **Revoca**, apri **Revoca questo link** e leggi la conferma: i possessori del link perdono accesso nel momento della conferma, il registro accessi è conservato e **Azione irreversibile.**
10. Conferma con **Revoca link**. Se riesce, compare **Link revocato — Il link di condivisione non funziona più.** L’URL pubblico restituisce quindi `410 Gone`; il record delle statistiche resta disponibile a chi è autorizzato a verificarlo. La revoca non può richiamare file già salvati sui dispositivi dei destinatari.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Panoramica delle evidenze di consegna per confrontare verifica dei destinatari, eventi anonimi, controlli attuali e cronologia conservata dopo la revoca." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Registra il limite delle evidenze insieme al risultato: la verifica identifica un indirizzo, mentre le singole righe di apertura e download restano anonime. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Ruoli ed errori

Chi verifica deve essere membro e restare nell’eventuale sottoalbero di cartelle assegnato. **view_own_shares** copre un link creato dal membro; **view_all_shares** copre la consegna di un altro membro. Una destinazione nascosta o rimossa restituisce **Share link not found** o **Associated resource not found** invece di rivelare contenuti inaccessibili.

La revoca applica le stesse regole di ambito e proprietà e richiede anche il permesso di condividere. Una richiesta negata può restituire **You don't have permission to revoke this share link**. Se fallisce nell’interfaccia, dosya mostra **Revoca non riuscita.** e il messaggio API o **Impossibile revocare il link di condivisione.** Riapri le statistiche prima di riprovare per non scambiare un pulsante non aggiornato per un’azione completata.

## Risultato previsto

La verifica identifica la consegna esatta, registra controlli ed evidenze con i loro limiti e lascia uno stato chiaro: attivo, scaduto o revocato. Se revocato, l’accesso dei destinatari termina definitivamente mentre le righe precedenti restano disponibili per la verifica autorizzata.

## Guide correlate

- [Leggere le statistiche dei link di condivisione](/sharing/analytics)
- [Usare destinatari nominativi](/sharing/named-recipients)
- [Controllare gli eventi di download](/sharing/share-review-download-events)
- [Revocare un link di condivisione](/sharing/revoke-link)

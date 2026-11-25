---
{
  "articleId": "hc-wordpress-full-vs-incremental",
  "locale": "it",
  "revision": 1,
  "title": "Capire le copie WordPress complete e incrementali",
  "summary": "Distingui le copie di sicurezza WordPress complete e incrementali, comprendi la catena di dipendenze e scopri perché un’esecuzione successiva può tornare a essere completa.",
  "category": "integrations",
  "articleSlug": "wordpress-full-vs-incremental",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/wordpress/src/Jobs/BackupJob.php, apps/wordpress/src/Remote/RemoteStore.php, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/ListPayload.php, apps/api/src/pages/api/wp/backups/[id]/complete.ts. Il comportamento in produzione per “Understand full and incremental WordPress backups” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "wordpress copia completa o incrementale",
    "dettagli copie di sicurezza WordPress",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "f47366e7dee2ad56cf70fd703578bfe1d58cda4b37f4778380693bb9fbc3fb70"
}
---
Una copia di sicurezza completa scrive tutto il contenuto selezionato di database e file. Una incrementale può riutilizzare righe invariate dei volumi salvati in precedenza e scrive solo i dati cambiati, quindi dipende dalle copie a cui fa riferimento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano il confronto delle operazioni completate, la distinzione tra nuovi byte e dimensione del ripristino, la conservazione della catena e il rifiuto di eliminare una copia con dipendenze." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano il confronto delle operazioni completate, la distinzione tra nuovi byte e dimensione del ripristino, la conservazione della catena e il rifiuto di eliminare una copia con dipendenze. <a class="workflow-map-full" href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-full-vs-incremental-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri **dosya Backup → Copie di sicurezza** e confronta le colonne **Tipo**, **Indice**, **Peso** e **Archiviata** di due esecuzioni completate.
2. Leggi l’indicazione del contenuto di una riga incrementale, per esempio **incremental, 38 MB new**. La dimensione principale è l’insieme da ripristinare; l’indicazione è la parte appena scritta.
3. La prima copia collegata sarà completa. Anche le operazioni solo database, solo locali o senza un manifesto remoto precedente utilizzabile restano complete.
4. Per una copia incrementale, il plugin deve ancora vedere la copia precedente e tutte quelle richiamate come caricate o verificate, trovare i loro volumi locali e mantenere la copia completa di base con meno di 30 giorni di età.
5. Se dosya non può elencare le copie precedenti, la nuova riga registra **dosya could not be reached to check the earlier backups, so this backup is a full one.** Anche una catena che supera il limite di riferimenti riparte con una copia completa.
6. Prima di eliminare una base, controlla il rifiuto dell’azione. L’elenco disabilita l’eliminazione e indica quante copie più recenti dipendono da quella riga; elimina prima le dipendenti solo se intendi rimuovere la catena.

Ambito e tipo della copia di sicurezza sono diversi. **Database**, **File** e **Database + files** descrivono i contenuti; completa o incrementale indica se i volumi salvati riutilizzano dati precedenti.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Riferimento per capire le copie WordPress complete e incrementali: panoramica del plugin WordPress di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per capire le copie WordPress complete e incrementali: panoramica del plugin WordPress di dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Ogni riga identifica il tipo effettivo di copia di sicurezza e i byte appena salvati. Una copia completa di ripiego resta valida e indipendente; una incrementale è ripristinabile solo se viene conservata la catena locale e remota a cui fa riferimento.

## Guide correlate

- [Gestire le copie di sicurezza WordPress](/integrations/wordpress-backups)
- [Controllare lo stato delle copie di sicurezza](/integrations/wordpress-review-backup-status)

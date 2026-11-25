---
{
  "articleId": "hc-wordpress-backup-retention",
  "locale": "it",
  "revision": 1,
  "title": "Capire la conservazione delle copie di sicurezza WordPress",
  "summary": "Confronta il numero di copie locali con la scadenza remota, conserva le dipendenze incrementali e scopri quale copia WordPress resterà disponibile.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-retention",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/wordpress/src/Wp/SettingsSchema.php, apps/wordpress/src/Wp/Admin/templates/schedule.php, apps/wordpress/src/Jobs/LocalStore.php, apps/wordpress/src/Jobs/BackupJob.php, apps/wordpress/src/Remote/RemoteStore.php, apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/backups/[id]/complete.ts e apps/api/src/pages/api/wp/connect/exchange.ts. Il comportamento in produzione per “Capire la conservazione delle copie di sicurezza WordPress” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "conservazione copie di sicurezza WordPress",
    "dettagli copie di sicurezza WordPress",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "d714f9bd0ac27c0c5a5b69c33bc3c3b78e3e5955016798009a163bfec143b5fb"
}
---
WordPress conserva le copie di sicurezza locali in base al numero e quelle remote in base a una data e ora di scadenza. Sono regole indipendenti: la pulizia locale non prova che la copia dosya sia scaduta e la scadenza remota non cambia il numero locale del plugin.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano il numero di copie locali conservate, la conservazione remota del sito collegato, la pulizia dopo una copia riuscita e le condizioni automatiche che riavviano una catena completa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano il numero di copie locali conservate, la conservazione remota del sito collegato, la pulizia dopo una copia riuscita e le condizioni automatiche che riavviano una catena completa. <a class="workflow-map-full" href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **dosya Backup → Schedule** e leggi **Keep on this server**. Il numero locale accettato va da 1 a 30; per una nuova installazione il valore predefinito è 3.
2. Apri la scheda **dosya** e leggi **Retention** per il sito collegato. Nella versione attuale le nuove connessioni iniziano con 7 giorni, anche quando il piano dell'account offre un limite di conservazione superiore.
3. Torna a **Copie di sicurezza** e confronta la data di creazione di ogni copia con le due regole. Il completamento remoto imposta `expires_at` in base ai giorni di conservazione memorizzati per il sito.
4. Esegui una copia di sicurezza con successo prima di aspettarti la pulizia locale. L'archivio locale elimina le copie dopo un'esecuzione riuscita e mantiene ogni copia precedente ancora referenziata da un'incrementale conservata.
5. Non eliminare una copia completa precedente solo perché è più vecchia delle copie previste dal limite. L'interfaccia ne rifiuta l'eliminazione quando una o più copie successive dipendono da essa e ne indica il numero.
6. Se una riga successiva è completa, considerala un riavvio automatico della catena. Il plugin sceglie una copia completa quando non esiste un precedente manifesto remoto utilizzabile, la catena di base ha almeno 30 giorni, l'elenco precedente non è disponibile, mancano volumi locali necessari o viene superato il limite di riferimenti; wp-admin non ha un comando per forzare una copia completa.

L'impostazione locale rimuove le copie di sicurezza completate più vecchie solo dopo un'esecuzione riuscita. L'esame del codice ha rilevato l'assegnazione API di `expires_at`, ma non una garanzia del processo di pulizia in produzione che assicuri l'eliminazione immediata in quel secondo.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Riferimento per “Capire la conservazione delle copie di sicurezza WordPress”: panoramica del plugin WordPress di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Capire la conservazione delle copie di sicurezza WordPress”: panoramica del plugin WordPress di dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Puoi identificare le copie soggette al numero locale e quelle con una scadenza remota. Le basi incrementali necessarie restano locali finché referenziate e il record remoto mostra la scadenza senza promettere un minuto esatto di eliminazione fisica.

## Guide correlate

- [Gestire le copie di sicurezza WordPress](/integrations/wordpress-backups)
- [Controllare lo stato delle copie di sicurezza](/integrations/wordpress-review-backup-status)

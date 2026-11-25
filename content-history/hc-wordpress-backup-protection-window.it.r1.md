---
{
  "articleId": "hc-wordpress-backup-protection-window",
  "locale": "it",
  "revision": 1,
  "title": "Capire la protezione delle copie di sicurezza WordPress",
  "summary": "Leggi la scadenza esatta del blocco di una copia di sicurezza WordPress, scopri quale chiave del sito è limitata e attendi prima di eliminare dati protetti nel cloud.",
  "category": "integrations",
  "articleSlug": "wordpress-backup-protection-window",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/api/src/lib/wp/repo.ts, apps/api/src/pages/api/wp/backups/[id]/complete.ts, apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php, apps/wordpress/src/Wp/Admin/Ajax.php, apps/wordpress/src/Jobs/LocalStore.php, apps/wordpress/src/Wp/Admin/ViewModel/ConnectCard.php e apps/api/src/pages/api/wp/connect/exchange.ts. Il comportamento in produzione per “Capire la protezione delle copie di sicurezza WordPress” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "periodo protezione copie di sicurezza WordPress",
    "dettagli copie di sicurezza WordPress",
    "guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7a9b4ad07083365bcb7dd8d6fed02a91334a2ceef5195da30994e4d65e235ba7"
}
---
Ogni copia di sicurezza WordPress remota completata riceve un orario `locked_until`. Finché è futuro, la chiave del sito non può eliminare o modificare la copia protetta e la riga Backups mostra **🔒 until …**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" alt="Quattro riquadri: la scelta di una riga archiviata, il controllo del contrassegno dosya, la distinzione fra scadenza del blocco della cartella remota e limiti vigenti sulle operazioni della chiave del sito e l'eliminazione locale." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri: la scelta di una riga archiviata, il controllo del contrassegno dosya, la distinzione fra scadenza del blocco della cartella remota e limiti vigenti sulle operazioni della chiave del sito e l'eliminazione locale. <a class="workflow-map-full" href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-protection-window-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **dosya Backup → Copie di sicurezza** in wp-admin e trova la riga remota tramite data di creazione e nota.
2. Verifica che la riga sia archiviata fuori sede: deve mostrare **dosya · not verified** o **dosya · verified**. Una riga **Locale** non ha una scadenza di protezione dosya.
3. Leggi il contrassegno **🔒 until …** e il relativo suggerimento. La scadenza usa il fuso orario del sito WordPress e indica solo quando termina il blocco della cartella remota della copia. Le restrizioni sulle operazioni della chiave del sito restano in vigore dopo; la scadenza non concede un'operazione di modifica o eliminazione.
4. Considera tale scadenza un controllo cloud dosya. Non blocca l'archivio separato sul server WordPress e il contrassegno non dice nulla sulle cartelle di copie precedenti referenziate.
5. Se la scadenza è ancora futura, lascia la copia dov'è. Disconnettere il sito revoca la chiave ma conserva le copie archiviate; non abbrevia un blocco esistente.
6. Tieni distinta l'operazione **Elimina** di wp-admin dal blocco cloud. Rimuove la cartella locale della copia e controlla solo le dipendenze locali più recenti; non attende la scadenza del contrassegno né elimina la cartella remota protetta.

Una nuova connessione inizia attualmente con 24 ore di protezione. Il modello del piano prevede limiti superiori, ma la scadenza della riga e il dato **Protection** nella scheda dosya sono i valori di riferimento per questa connessione.

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="Riferimento per “Capire la protezione delle copie di sicurezza WordPress”: panoramica del plugin WordPress di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Capire la protezione delle copie di sicurezza WordPress”: panoramica del plugin WordPress di dosya. <a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La riga mostra la scadenza esatta del blocco della sua cartella remota e la credenziale del sito non può modificare quella cartella cloud prima. L'eliminazione locale in wp-admin è un'operazione separata regolata dalle dipendenze incrementali locali, non dalla durata della protezione remota.

## Guide correlate

- [Gestire le copie di sicurezza WordPress](/integrations/wordpress-backups)
- [Controllare lo stato delle copie di sicurezza](/integrations/wordpress-review-backup-status)

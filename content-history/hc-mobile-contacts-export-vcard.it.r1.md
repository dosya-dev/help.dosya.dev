---
{
  "articleId": "hc-mobile-contacts-export-vcard",
  "locale": "it",
  "revision": 1,
  "title": "Esportare i contatti come vCard su mobile",
  "summary": "Crea su mobile il VCF della copia di sicurezza dei contatti, controlla il nome esatto e il contenuto e verifica la copia nel cloud dopo il caricamento, prima di trasferirla o ripristinarla.",
  "category": "files",
  "articleSlug": "mobile-contacts-export-vcard",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts, apps/mobile/src/backup/folders.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "esportare contatti vcard mobile",
    "procedure avanzate contatti mobile",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "c0bd8f413992a8771dd5f91012dee80f6c6982fb29d9afd1246b07795f2b7bc3"
}
---
La schermata Contatti esporta la rubrica del telefono in un unico file vCard 3.0 e lo mette in coda per il caricamento. Non contiene un pulsante **Export vCard** separato né un selettore di destinazione locale.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" alt="Procedura vCard su mobile: permesso Contatti, comando per la copia di sicurezza, creazione di contacts-YYYY-MM-DD.vcf, caricamento in coda e verifica nel cloud dello spazio di lavoro attivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Procedura vCard su mobile: concedi l’accesso ai contatti, conferma lo spazio di lavoro attivo, crea il VCF datato con **Back up contacts now**, attendi il caricamento e verifica il file nel cloud. <a class="workflow-map-full" href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-export-vcard-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il file generato si chiama `contacts-YYYY-MM-DD.vcf` e usa la data del calendario locale del telefono. Se ripeti l’azione lo stesso giorno, viene creato un altro elemento da caricare con lo stesso nome; il servizio di caricamento gestisce versioni o conflitti nel cloud.

## Passaggi

1. Apri **Impostazioni** e seleziona **Contatti** nello spazio di lavoro attivo.
2. Se compare la schermata introduttiva, tocca **Consenti l'accesso ai contatti**; dopo un rifiuto, concedi il permesso nelle impostazioni di sistema e torna all’app.
3. Prima dell’esportazione, controlla il nome dello spazio di lavoro: la destinazione della copia di sicurezza è lo spazio attivo.
4. Tocca **Esegui backup dei contatti** e osserva il messaggio **Backup di _N_ contatti**.
5. Controlla il pannello dei caricamenti fino al completamento del VCF: la notifica di accodamento non indica che il caricamento sia terminato.
6. In **File** nel cloud, apri la cartella delle copie di sicurezza dei contatti e verifica che il VCF datato esista e mostri le schede dei contatti previste.

### Dati e tempi

dosya legge la rubrica in pagine da 100 contatti. Serializza nomi, numeri di telefono, indirizzi email e relative etichette con terminazioni di riga CRLF ed escaping vCard 3.0. Il VCF temporaneo viene scritto nella cache dell’app, poi messo in coda con il tipo MIME `text/vcard`.

La data e l’ora di **Ultima copia di sicurezza** vengono salvate all’accodamento, mentre il trasferimento remoto può essere ancora in corso. Controlla il pannello dei caricamenti e il file nel cloud. Se si verifica un problema con il permesso, la schermata mostra **Permesso di accesso ai contatti negato.**; per altri errori mostra l’errore originale o **Impossibile creare la copia di sicurezza dei contatti**.

La copia di sicurezza crea un file nello spazio di lavoro. Per copiarlo in Files, Drive, Mail o un’altra app, apri il VCF completato in dosya e usa i comandi di salvataggio o condivisione del visualizzatore, secondo la sua modalità di blocco.

## Risultato previsto

Un unico VCF datato con i contatti restituiti dal telefono viene messo in coda nella cartella Contatti dello spazio di lavoro attivo. È pronto per il trasferimento o il ripristino solo dopo il completamento del caricamento e dopo aver verificato che la copia nel cloud si apra.

## Guide correlate

- [Copia di sicurezza dei contatti](/files/contacts-backup)
- [Ripristinare i contatti](/files/contacts-restore)

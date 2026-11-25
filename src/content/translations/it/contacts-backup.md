---
{
  "articleId": "hc-contacts-backup",
  "locale": "it",
  "revision": 1,
  "title": "Fare una copia di sicurezza dei contatti del telefono",
  "summary": "Esporta tutti i contatti leggibili del telefono in una vCard con data, segui il caricamento in coda e verifica il file nel cloud senza affidarti al conteggio iniziale.",
  "category": "files",
  "articleSlug": "contacts-backup",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/backupContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts e apps/mobile/src/backup/folders.ts il 2026-10-14; non sono stati avviati caricamenti in produzione.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "copia di sicurezza contatti",
    "copia di sicurezza contatti telefono",
    "assistenza dosya",
    "trasferimento file"
  ],
  "sourceRevision": 6,
  "sourceHash": "dd63a614a6c971224154459beb02c19e81acf191213404b53ad967847941aafd"
}
---
La copia di sicurezza mobile dei contatti crea una vCard nel cloud dall’intera rubrica leggibile. È un’istantanea manuale, non una sincronizzazione continua.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" alt="Copia di sicurezza dei contatti del telefono: permesso, scansione a pagine, creazione della vCard, accodamento e verifica nel cloud." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Segui la scansione della rubrica fino alla creazione di una vCard con data e distingui l’inserimento in coda dal completamento dell’archiviazione nel cloud. <a class="workflow-map-full" href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-backup-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima della copia di sicurezza

Scegli prima lo spazio di lavoro. Il ruolo deve poter creare le cartelle mancanti e caricare file. La destinazione è **Mobile Backup** → nome del dispositivo → **Contatti**. dosya riutilizza le cartelle con nome identico.

Legge 100 contatti per pagina e conserva i nomi e i numeri di telefono e gli indirizzi email non vuoti. Il risultato è una vCard 3.0 con tipo MIME text/vcard; foto e altri campi sono esclusi.

## Procedura

1. Controlla la rubrica: non è possibile scegliere i singoli contatti.
2. Apri **Impostazioni** → **Contatti** e concedi l’accesso.
3. Scegli **Esegui backup dei contatti** una sola volta. La dicitura diventa **Backup in corso**.
4. Annota **Backup di N contatti**. Il nome è contacts-YYYY-MM-DD.vcf e usa la data locale.
5. Controlla la coda dei caricamenti. L’indicazione **Ultima copia di sicurezza** viene registrata subito dopo l’inserimento in coda, prima del successo sul server.
6. Verifica il file nella cartella Contatti del dispositivo. Una seconda copia nello stesso giorno usa lo stesso nome e può creare un’altra versione di un file esistente visibile e sbloccato.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Schede dell’app mobile dosya installata, che legge i contatti e mette in coda la loro vCard per il cloud." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Il client del telefono legge i contatti; File e lo stato del caricamento confermano che l’esportazione è arrivata nel cloud. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Una vCard entra nella coda dello spazio di lavoro attivo e, al completamento, compare nella cartella del dispositivo. La rubrica di origine resta invariata.

L’esportazione contiene dati personali leggibili. Il cestino conserva i byte fino all’eliminazione definitiva in base alle regole dello spazio di lavoro.

## Risoluzione dei problemi

- **Le azioni sono disabilitate.** Nelle impostazioni di sistema, consenti all’app l’accesso ai contatti.
- **Creazione della cartella impossibile.** Verifica ruolo e visibilità di Mobile Backup.
- **Errori di caricamento.** Risolvi il problema segnalato relativo a regole, quota, blocco, conflitto o rete.
- **Ultima copia cambiata senza un file.** L’orario prova solo l’inserimento in coda; controlla lo stato della coda e la cronologia del file.

## Guide correlate

- [Permessi su mobile](/account/mobile-permissions)
- [Impostazioni della copia di sicurezza mobile](/files/mobile-backup-settings)

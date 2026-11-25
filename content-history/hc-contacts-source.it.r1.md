---
{
  "articleId": "hc-contacts-source",
  "locale": "it",
  "revision": 1,
  "title": "Controllare quali contatti del telefono salva dosya",
  "summary": "Scopri quali contatti include la copia di sicurezza mobile dosya, controlla la rubrica prima dell’esportazione e crea una vCard verificata nello spazio di lavoro cloud attivo.",
  "category": "files",
  "articleSlug": "contacts-source",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto al codice locale corrente di schermata Contatti, permessi del dispositivo, lettura della rubrica a pagine, esportazione vCard, percorso delle cartelle e ripristino il 2026-10-14.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "scegliere account contatti copia di sicurezza",
    "copia di sicurezza cloud contatti telefono",
    "copia di sicurezza vCard",
    "copia di sicurezza contatti telefono",
    "contatti dosya"
  ],
  "sourceRevision": 2,
  "sourceHash": "2dc5141d58d3960f6449c5808b6d1514b9cc1336e3b22cc936256106cd519a6a"
}
---
dosya salva i contatti che il telefono rende disponibili tramite il permesso di sistema per la rubrica. L’attuale app mobile dosya non offre un selettore per le origini Google, iCloud, Exchange, SIM o solo locali. Quando tocchi **Esegui backup dei contatti**, dosya legge tutti i contatti disponibili all’app e li scrive in un unico file `.vcf`.

<figure class="help-screenshot"><a href="/screenshots/mobile-contacts-backup-map-2026-10-14.webp"><img src="/screenshots/mobile-contacts-backup-map-2026-10-14.webp" alt="Mappa per autorizzare l’accesso ai contatti e creare una copia di sicurezza vCard." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mappa dell’interfaccia: verifica lo spazio di lavoro, autorizza l’accesso ai contatti, avvia la copia di sicurezza e verifica il file vCard con data. <a href="/screenshots/mobile-contacts-backup-map-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

### Controlla l’origine prima della copia di sicurezza

1. Apri l’app Contatti del telefono e controlla i contatti disponibili sul dispositivo.
2. Se l’app Contatti può filtrare per account o elenco, usa quella vista per capire quali account forniscono i contatti. Una vista filtrata non cambia necessariamente ciò che le altre app possono leggere.
3. Unisci o rimuovi dalla rubrica del telefono i duplicati indesiderati prima della copia di sicurezza se non vuoi includerli.
4. In dosya, verifica lo spazio di lavoro attivo. Le copie dei contatti vengono salvate in quello spazio sotto **Mobile Backup / [device name] / Contacts**.
5. Apri **Impostazioni → Contatti** in dosya.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Opzioni di download dell’app mobile dosya per iPhone e Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Usa l’attuale app mobile rilasciata per la copia di sicurezza dei contatti. La procedura Contatti avviene sul telefono perché richiede il permesso di accesso alla rubrica del dispositivo. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura: autorizza l’accesso e crea la copia di sicurezza vCard

1. Leggi la spiegazione del permesso nella schermata **Contatti**.
2. Tocca **Consenti l'accesso ai contatti**, poi approva la richiesta del sistema operativo. dosya chiede l’accesso da questa schermata per spiegarti perché serve prima che appaia la finestra di sistema.
3. Tocca **Esegui backup dei contatti**.
4. Attendi la conferma con il numero di contatti messi in coda e il nome del file generato, per esempio `contacts-2026-10-14.vcf`.
5. Controlla **Ultima copia di sicurezza** nella schermata Contatti, poi esplora lo spazio di lavoro attivo per verificare che il nuovo file esista nella cartella Contatti.

La vCard contiene i nomi dei contatti e i numeri di telefono e gli indirizzi email disponibili. Foto e metadati del fornitore dell’account non fanno parte dell’esportazione. dosya legge la rubrica a pagine, quindi anche un elenco lungo viene esportato in un unico file.

## Salvare i contatti di un solo account

Poiché dosya non ha un selettore delle origini, non presumere che un elenco filtrato nell’app Contatti limiti l’esportazione. Se ti serve una copia di sicurezza di un solo fornitore, esporta quell’account dal fornitore o dagli strumenti di gestione contatti del telefono come `.vcf` separato, poi carica il file su dosya. Così mantieni l’ambito desiderato senza eliminare temporaneamente contatti dal dispositivo.

## Risoluzione dei problemi

### Se manca l’accesso ai contatti

Se hai rifiutato l’accesso, la schermata dosya ti chiede di abilitarlo nelle impostazioni del dispositivo. Apri le impostazioni di sistema dell’app dosya, consenti l’accesso ai contatti, torna a dosya e riapri **Contatti**. La schermata ricontrolla il permesso ogni volta che torna in primo piano.

Prima di usare **Ripristina dall'ultima copia di sicurezza**, ricorda che il ripristino aggiunge voci al telefono senza unirle ai contatti esistenti. Controlla prima l’ultimo file `.vcf`: ripristinare due volte la stessa copia può creare duplicati.

## Risultato previsto

La schermata Contatti mostra un orario recente per **Ultima copia di sicurezza** e lo spazio di lavoro attivo contiene una vCard con data in **Mobile Backup / [device name] / Contacts**.

## Limiti e dettagli importanti

dosya esporta tutti i contatti resi disponibili dal sistema operativo e non ha un selettore per account. Il ripristino aggiunge voci senza unirle, quindi possono esserci duplicati.

## Guide correlate

- [Gestire i permessi mobile](/account/mobile-permissions)
- [Scegliere le impostazioni della copia di sicurezza mobile](/files/mobile-backup-settings)

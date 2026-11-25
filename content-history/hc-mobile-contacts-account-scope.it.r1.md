---
{
  "articleId": "hc-mobile-contacts-account-scope",
  "locale": "it",
  "revision": 1,
  "title": "Copia di sicurezza dei contatti di un solo account su mobile",
  "summary": "Scopri quali contatti dosya copia su mobile, perché non c’è un selettore di account e come verificare il numero esportato prima di affidarti al VCF.",
  "category": "files",
  "articleSlug": "mobile-contacts-account-scope",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/backupContacts.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "account dei contatti su mobile",
    "contatti su mobile procedure avanzate",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ad6494159c4558112e4850d98bf12cbfdab981a6353ef3c662c79b5050a5069"
}
---
dosya non offre un selettore per scegliere l’account di origine, ad esempio dispositivo, Google o iCloud. **Esegui backup dei contatti** legge tutti i contatti che l’API Contatti del sistema operativo mette a disposizione di dosya in base al permesso concesso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" alt="Procedura per i contatti: permesso di accesso, assenza del selettore di account, comando per la copia, numero di contatti segnalato e spazio di lavoro attivo come destinazione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per definire l’ambito dei contatti, concedi l’accesso a Contatti, conferma lo spazio di lavoro attivo, tieni presente che non esiste un selettore dell’account di origine, copia tutti i contatti restituiti e verifica il numero. <a class="workflow-map-full" href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-account-scope-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Se l’app Contatti del telefono riunisce più account, il VCF può contenere voci di tutti gli account. Le etichette e gli identificativi degli account non sono inclusi nel modello normalizzato dei contatti di dosya.

## Passaggi

1. Apri **Impostazioni**, scegli **Contatti** e leggi la spiegazione del permesso prima di toccare **Consenti l'accesso ai contatti**.
2. Se hai negato l’accesso, abilita il permesso di accesso ai Contatti nelle impostazioni di sistema del telefono e torna a dosya.
3. Usa il selettore degli spazi di lavoro prima della copia: il VCF viene salvato nello spazio di lavoro attivo.
4. Controlla le fonti dei contatti visibili sul telefono al di fuori di dosya, perché questa schermata non ha un filtro per l’account di origine.
5. Tocca una volta **Esegui backup dei contatti** e attendi **Backup di _N_ contatti**.
6. Apri la cartella delle copie di sicurezza dei contatti nello spazio di lavoro attivo e verifica il nuovo file `contacts-YYYY-MM-DD.vcf` per accertarti che contenga solo i contatti desiderati.

### Cosa viene esportato esattamente

dosya richiede i contatti in pagine da 100 finché il sistema operativo non segnala che non ce ne sono più. Per ogni persona restituita conserva il nome visualizzato, il nome e il cognome se forniti, i numeri di telefono e gli indirizzi email non vuoti. Le etichette mancanti di telefono o email diventano `other`; un contatto senza nome utilizzabile diventa **Unnamed**.

Il file è in formato vCard 3.0. I campi non compresi in questo insieme normalizzato, inclusa l’appartenenza all’account originale, non vengono prodotti da questa procedura di copia di sicurezza. Il numero indicato al termine corrisponde ai contatti letti e non prova che provengano da un solo account.

### Se devi copiare un solo account

Usa gli strumenti del telefono per gestire la visibilità degli account di contatti o esportare i contatti e creare l’insieme di origine desiderato prima di avviare dosya; verifica il VCF. dosya non può selezionare né ricordare un singolo account della rubrica. Non disattivare né eliminare account di contatti solo per modificare una copia di sicurezza senza prima conoscere il funzionamento della sincronizzazione sul telefono.

## Risultato previsto

Un VCF datato viene messo in coda per lo spazio di lavoro attivo e la notifica indica quanti contatti del sistema operativo sono inclusi. La copia di sicurezza comprende tutti i contatti visibili e non è limitata a un solo account Google, iCloud, Exchange o del dispositivo.

## Guide correlate

- [Copia di sicurezza dei contatti](/files/contacts-backup)
- [Ripristinare i contatti](/files/contacts-restore)

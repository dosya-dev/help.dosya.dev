---
{
  "articleId": "hc-mobile-contacts-review-before-backup",
  "locale": "it",
  "revision": 1,
  "title": "Controllare i contatti prima della copia di sicurezza dal telefono",
  "summary": "Scopri quali campi dei contatti esporta dosya, controlla prima la rubrica del telefono e verifica la vCard in coda prima di considerarla una copia di sicurezza.",
  "category": "files",
  "articleSlug": "mobile-contacts-review-before-backup",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente con apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts e apps/mobile/src/viewer/stages/ContactsStage.tsx il 2026-10-14; non sono stati consultati dati dei contatti in produzione.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "controllare contatti telefono prima della copia di sicurezza",
    "procedure avanzate contatti telefono",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7365dfaf745622db3f7c8a0457ef44ff0fd74b2d2afa9d68a1a76270922c727e"
}
---
dosya non ha un selettore di contatti né un elenco preliminare. **Esegui backup dei contatti** esamina tutti i contatti restituiti dal sistema operativo: controlla prima la rubrica del telefono.

<figure class="help-screenshot"><a href="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp" alt="Controllo dei campi supportati prima della copia, esportazione di tutti i contatti, numero in coda e verifica della vCard nel cloud." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Controlla i contatti sul dispositivo prima della scansione completa, poi esamina la vCard caricata: il numero in coda non indica il completamento. <a href="/screenshots/mobile-contacts-review-before-backup-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Campi inclusi

dosya richiede nome visualizzato, nome, cognome, numeri di telefono ed email in pagine da 100 contatti. Se manca il nome visualizzato, usa nome e cognome insieme e, se mancano, **Unnamed**. I numeri e gli indirizzi vuoti vengono saltati; le etichette vuote diventano other.

La vCard esclude account di origine, identificativi, indirizzi, organizzazioni, date di nascita, note, relazioni, foto e proprietà personalizzate. Non ci sono selettori di account né caselle per singolo contatto.

## Passaggi

1. Nell’app Contatti del telefono, controlla un campione di nomi, i numeri e le email necessari e gli eventuali duplicati.
2. Correggi i contatti indesiderati o incompleti sul dispositivo prima di esportare tutti quelli leggibili.
3. Scegli lo spazio di lavoro dosya desiderato, apri **Impostazioni** → **Contatti** e concedi l’accesso.
4. Scegli **Esegui backup dei contatti**. **Backup di N contatti** indica il numero serializzato e messo in coda, non la prova del caricamento.
5. Dopo il completamento della coda, apri **File** → **Mobile Backup** → nome del dispositivo → **Contacts**.
6. Apri la vCard datata. Fino a 5 MiB, l’app mobile mostra fino a quattro nomi, **e altri N** e il conteggio totale.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="App mobile dosya per la scansione dell’intera rubrica e il successivo controllo della vCard." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa l’app del telefono sia per la scansione della rubrica sia per verificare il file dei contatti risultante. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La vCard archiviata contiene tutti i contatti leggibili, limitati ai campi supportati per nome, telefono ed email. Il conteggio e i nomi mostrati nell’anteprima corrispondono alla rubrica desiderata.

Il controllo non modifica nulla. La rimozione dei contatti originali può essere sincronizzata dal fornitore che li gestisce: se necessario, usa i suoi strumenti di recupero.

## Risoluzione dei problemi

- **Non compare una schermata di selezione.** La procedura attuale esporta l’intera rubrica leggibile.
- **Il numero è troppo alto.** Controlla gli account collegati e i duplicati sul telefono.
- **Manca un campo.** Verifica che sia un nome, un numero di telefono o un’email supportati.
- **Non arriva alcun file.** Controlla i permessi di caricamento, la quota, la cartella e gli errori della coda.

## Guide correlate

- [Copia di sicurezza dei contatti](/files/contacts-backup)
- [Ripristinare i contatti](/files/contacts-restore)

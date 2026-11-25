---
{
  "articleId": "hc-mobile-contacts-restore-duplicates",
  "locale": "it",
  "revision": 1,
  "title": "Evitare contatti duplicati durante il ripristino",
  "summary": "Prima di ripristinare i contatti, controlla il VCF e la rubrica del telefono per evitare duplicati: dosya aggiunge ogni scheda senza anteprima, unione o rimozione dei duplicati.",
  "category": "files",
  "articleSlug": "mobile-contacts-restore-duplicates",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "ripristino contatti duplicati su mobile",
    "procedure avanzate per i contatti su mobile",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "14b61fe210632caad131cb846197a3d37d406e2a60cf03192d973392bbc24c7f"
}
---
Il ripristino dei contatti di dosya non offre un’anteprima dei duplicati, regole di corrispondenza, opzioni di unione o comandi per saltare i contatti esistenti. Legge ogni scheda nel VCF e richiama l’API di sistema per aggiungerla ai contatti.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" alt="Procedura per evitare contatti duplicati: controllo prima del ripristino, avviso che i contatti esistenti non vengono uniti, un solo ripristino, conteggi dei risultati e pulizia sul telefono." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Per evitare duplicati, esamina prima il VCF e la rubrica attuale, ripristina una sola volta, leggi i conteggi esatti e fai pulizia in Contatti: dosya non rimuove i duplicati. <a class="workflow-map-full" href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-duplicates-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Ripristinare due volte lo stesso file può creare una seconda copia di ogni contatto. Un ripristino parziale può lasciare alcuni contatti aggiunti e altri non aggiunti: riprovare subito con l’intero file può duplicare quelli già aggiunti.

## Passaggi

1. Apri il VCF in dosya e usa **Visualizza _N_ contatti** per controllare il numero, i nomi, i numeri di telefono e gli indirizzi email.
2. Prima di iniziare, confronta alcune voci riconoscibili con l’app Contatti del telefono.
3. Conferma lo spazio di lavoro attivo e il VCF desiderato; altrimenti la schermata Contatti sceglie automaticamente la copia di sicurezza più recente.
4. Tocca una sola volta **Ripristina dall'ultima copia di sicurezza** oppure **Altro** → **Ripristina sul telefono**.
5. Annota il risultato esatto **Contatti aggiunti: _N_. Non aggiunti: _M_.** prima di decidere se sia sicuro procedere.
6. Usa gli strumenti per i duplicati nell’app Contatti del telefono per controllare e unire le aggiunte; dosya non può annullare né unire il gruppo.

### Cosa succede in caso di errore parziale

I contatti vengono elaborati in sequenza. Ogni contatto aggiunto correttamente rimane sul telefono. Un’aggiunta non riuscita aumenta il conteggio degli errori e il ciclo prosegue con la scheda successiva. Non esiste una transazione né un annullamento automatico.

Prima di riprovare, individua le voci comparse nell’app Contatti e quelle mancanti. Se il permesso era stato negato, abilita prima l’accesso a Contatti; ripetere il ripristino senza controllare i contatti già aggiunti può creare altri duplicati.

### Limiti del confronto

La copia di sicurezza conserva nomi, numeri di telefono, email ed etichette. Non include un ID contatto dosya permanente che permetta di stabilire se due schede rappresentano la stessa persona. Non è quindi sicuro unire automaticamente nomi simili con numeri di telefono diversi.

## Risultato previsto

Ogni scheda che dosya riesce a leggere e aggiungere diventa un nuovo contatto sul telefono; la notifica riporta quanti contatti sono stati aggiunti e quanti no. I contatti esistenti restano invariati, ma potrebbero esserci duplicati da controllare o unire nell’app Contatti del telefono.

## Guide correlate

- [Copia di sicurezza dei contatti](/files/contacts-backup)
- [Ripristinare i contatti](/files/contacts-restore)

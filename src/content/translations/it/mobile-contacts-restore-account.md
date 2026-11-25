---
{
  "articleId": "hc-mobile-contacts-restore-account",
  "locale": "it",
  "revision": 1,
  "title": "Ripristina i contatti nell’account giusto del telefono",
  "summary": "Ripristina sul telefono il VCF più recente dello spazio di lavoro, scopri perché manca il selettore di account e verifica aggiunte ed errori nell’app Contatti.",
  "category": "files",
  "articleSlug": "mobile-contacts-restore-account",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 con apps/mobile/app/contacts.tsx, apps/mobile/src/contacts/restoreContacts.ts, apps/mobile/src/contacts/contactsSource.ts, apps/mobile/src/contacts/vcard.ts. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-contacts-backup",
    "hc-contacts-restore"
  ],
  "keywords": [
    "ripristino contatti account telefono",
    "procedure avanzate contatti telefono",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "1f3df700e3063232aa4d957d46a39f72e432f56c429287a3f8df9be699866050"
}
---
**Ripristina dall'ultima copia di sicurezza** aggiunge i contatti tramite l’API Contatti del sistema operativo. dosya non mostra un selettore dell’account di destinazione e non trasmette un identificativo di account Google, iCloud, Exchange o del dispositivo quando crea un contatto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" alt="Ripristino dei contatti: spazio di lavoro attivo, comando per ripristinare l’ultima copia di sicurezza, assenza del selettore di account di destinazione, numero di aggiunte ed errori e verifica in Contatti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ripristino dei contatti: conferma lo spazio di lavoro, ripristina il VCF più recente, tieni presente che dosya non sceglie un account, leggi i conteggi e verifica nell’app del telefono. <a class="workflow-map-full" href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-contacts-restore-account-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il telefono decide dove inserire i nuovi contatti in base alle impostazioni di Contatti e al comportamento della piattaforma. Se vuoi usare un account specifico, imposta l’account dei contatti preferito o predefinito nel sistema operativo prima del ripristino.

## Passaggi

1. Nelle impostazioni di Contatti del telefono, controlla l’account predefinito per i nuovi contatti.
2. Apri **Impostazioni** in dosya, seleziona **Contatti** e concedi il permesso per Contatti.
3. Conferma lo spazio di lavoro attivo; **Ripristina dall'ultima copia di sicurezza** cerca nella cartella Contatti di quello spazio.
4. Tocca una volta **Ripristina dall'ultima copia di sicurezza** e lascia l’app attiva mentre i contatti vengono aggiunti uno dopo l’altro.
5. Leggi **_N_ contatti aggiunti** oppure **Contatti aggiunti: _N_. Non aggiunti: _M_.**; l’errore di una scheda non interrompe quelle successive.
6. Apri l’app Contatti del telefono e controlla l’account di destinazione e alcuni nomi, numeri di telefono e indirizzi email ripristinati.

### Quale copia di sicurezza viene scelta

dosya elenca fino a 500 file nella cartella Contatti, filtra quelli con nomi che terminano in `.vcf` e sceglie quello con il valore `created_at` più recente. Questo pulsante non mostra un’anteprima né consente di scegliere un file precedente. Per ripristinare un VCF specifico, aprilo in dosya e usa **Altro** → **Ripristina sul telefono**.

### Cosa crea il ripristino

Il parser della copia di sicurezza ripristina nome visualizzato, nome e cognome, numeri di telefono, indirizzi email e relative etichette. Ogni voce viene aggiunta come contatto di tipo persona. La procedura aggiunge contatti senza sostituire quelli esistenti e non si può annullare; per rimuovere un contatto indesiderato usa l’app Contatti.

Se il permesso viene rifiutato, dosya mostra **Permesso di accesso ai contatti negato.** Se non esiste una cartella Contatti o un VCF, mostra **Nessuna copia di sicurezza dei contatti trovata**. Se il ripristino è parziale, dosya conta le aggiunte non riuscite senza annullare i contatti già aggiunti.

## Risultato previsto

I contatti leggibili nel VCF selezionato vengono aggiunti al telefono, con conteggi esatti di aggiunte ed errori. L’account di destinazione dipende dal comportamento del sistema operativo nella creazione dei contatti, poiché dosya non offre un selettore di account per il ripristino.

## Guide correlate

- [Copia di sicurezza dei contatti](/files/contacts-backup)
- [Ripristinare i contatti](/files/contacts-restore)

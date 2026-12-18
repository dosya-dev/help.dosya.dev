---
{
  "articleId": "hc-mobile-android-file-picker",
  "locale": "it",
  "revision": 1,
  "title": "Usare dosya nel selettore di file di Android",
  "summary": "Scegli dosya.dev nel selettore di file di sistema di Android per aprire, salvare e modificare i file degli spazi di lavoro da altre app, e scopri come influisce il blocco dell’app.",
  "category": "files",
  "articleSlug": "mobile-android-file-picker",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/mobile/modules/dosya-files-provider/android/src/main/AndroidManifest.xml e java/dev/dosya/filesprovider/{DosyaDocumentsProvider,Catalog,Rows,ApiClient,Uploader,Names,AppLock,UploadFailureNotice}.kt, apps/mobile/src/filesProvider/{link,appLock}.ts e apps/mobile/src/auth/authStore.ts. Non provato su un telefono Android reale: i menu del selettore cambiano tra versioni di Android e produttori, e la possibilità di rinominare, spostare o eliminare dipende dalla singola app.",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "dosya selettore di file Android",
    "aprire un file dosya da un’altra app Android",
    "salvare su dosya Android",
    "dosya.dev in File Android",
    "Storage Access Framework dosya",
    "Unlock the dosya.dev app to continue",
    "was not saved to dosya.dev"
  ],
  "sourceRevision": 1,
  "sourceHash": "2099c499cbc5d7e8d063c667a8bba9eda5eaf19fbebcc6a1c1718ab21052adc4"
}
---
Su Android, l’app dosya aggiunge **dosya.dev** al selettore di file di sistema, la schermata che le altre app mostrano quando apri o salvi un documento. Da lì un’app può leggere un file dei tuoi spazi di lavoro, salvarne uno nuovo o salvare le modifiche. Non devi attivare nulla: la voce compare appena installi l’app dosya e funziona finché hai effettuato l’accesso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano l’apertura del selettore di file da un’altra app, la scelta di dosya.dev, la navigazione in uno spazio di lavoro e il controllo del file salvato in dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Le altre app raggiungono i tuoi spazi di lavoro attraverso il selettore, un documento alla volta. <a class="workflow-map-full" href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-android-file-picker-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa mostra il selettore

In **dosya.dev** ogni spazio di lavoro di cui fai parte compare come una cartella. Gli spazi di lavoro Vault non sono elencati, perché solo l’app dosya può decifrarli. Se non hai effettuato l’accesso, la voce riporta “Open the dosya.dev app to sign in”.

- Le cartelle protette da un blocco della cartella sono nascoste. Un file con un proprio blocco è elencato, ma non si può aprire né modificare da un’altra app.
- Qui non puoi creare, rinominare o rimuovere spazi di lavoro. Apri uno spazio di lavoro prima di salvare.

## Lettura, salvataggio e modifica

- **Apertura:** la prima volta il file viene scaricato nella cache dell’app dosya, e si apre da quella copia finché il file non cambia. Uscire dall’account svuota la cache.
- **Nuovo salvataggio:** salvare in una cartella di uno spazio di lavoro carica il file. Se il nome è già usato, dosya aggiunge un numero, per esempio “Notes 2.txt”.
- **Modifica:** le modifiche vengono caricate dopo che l’altra app ha chiuso il file. Se nel frattempo qualcun altro ha salvato una versione più recente, la tua modifica viene conservata accanto come copia in conflitto separata.
- **Caricamenti non riusciti:** se una modifica non può essere caricata, ricevi una notifica intitolata “nome was not saved to dosya.dev”. Da Android 13 in poi serve il permesso per le notifiche di dosya. Salva di nuovo il file quando torni online.
- **Rinomina, spostamento ed eliminazione:** i gestori di file che offrono queste azioni possono usarle. Gli spostamenti restano all’interno di uno stesso spazio di lavoro, e l’eliminazione sposta l’elemento negli elementi eliminati di dosya.

## Passaggi

1. Accedi all’app dosya sul tuo telefono Android.
2. In un’altra app, scegli di aprire, allegare o salvare un file, così compare il selettore di sistema.
3. Apri il menu laterale del selettore e seleziona **dosya.dev**.
4. Scegli uno spazio di lavoro, poi vai alla cartella che ti interessa.
5. Seleziona un file per aprirlo, oppure salva il documento in questa cartella.
6. Nell’app dosya, apri la stessa cartella e controlla che il file ci sia.

## Con il blocco dell’app attivo

Se in dosya è impostato **Blocco app**, il selettore lo rispetta. Finché dosya è bloccata, la voce dosya.dev resta nel menu con la riga “Unlock the dosya.dev app to continue” e non è possibile elencare, aprire, salvare, rinominare, spostare o eliminare nulla. Un caricamento già avviato viene completato. Sblocca l’app dosya, poi torna al selettore.

## Risultato previsto

Il selettore mostra **dosya.dev** con i tuoi spazi di lavoro, l’altra app apre o salva il file scelto e l’app dosya mostra lo stesso file in quella cartella.

## Guide correlate

- [Usare dosya nell’app File dell’iPhone](/files/mobile-files-app-iphone)
- [Impostare un PIN per l’app mobile e attivare lo sblocco biometrico](/account/mobile-biometric-lock)
- [Ripristinare file e cartelle eliminati](/files/restore-deleted)
- [Uscire dall’account e cancellare i dati su mobile](/account/mobile-signout)

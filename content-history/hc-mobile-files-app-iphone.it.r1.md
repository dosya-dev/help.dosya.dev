---
{
  "articleId": "hc-mobile-files-app-iphone",
  "locale": "it",
  "revision": 1,
  "title": "Usare dosya nell’app File dell’iPhone",
  "summary": "Trova dosya.dev in Posizioni nell’app File, apri e salva lì i file degli spazi di lavoro e scopri cosa cambia quando il blocco dell’app è attivo.",
  "category": "files",
  "articleSlug": "mobile-files-app-iphone",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/mobile/targets/files-provider/{FileProviderExtension,Enumerators,Item,ProviderErrors,expo-target.config}.swift/js, apps/mobile/targets/_core/{APIClient,AppLock}.swift, apps/mobile/modules/dosya-files-provider/ios/{DosyaFilesProviderModule,AppLockState}.swift, apps/mobile/src/filesProvider/{link,appLock}.ts, apps/mobile/app/_layout.tsx, apps/mobile/src/auth/authStore.ts e apps/mobile/app.config.ts. Non provato su un iPhone reale: i nomi dei menu dell’app File (Sfoglia, Modifica, Rimuovi download) provengono da iOS e non dal codice di dosya, e la rapidità con cui compaiono le modifiche fatte da altri dispositivi dipende da quando iOS chiede gli aggiornamenti.",
  "related": [
    "hc-mobile-biometric-lock",
    "hc-mobile-offline-files",
    "hc-restore-deleted",
    "hc-mobile-signout",
    "hc-vault-overview"
  ],
  "keywords": [
    "dosya app File iPhone",
    "posizione dosya.dev in File",
    "aprire i file dosya in altre app",
    "salvare su dosya da iPhone",
    "File Provider dosya",
    "dosya.dev non compare in File",
    "dosya.dev is locked app File"
  ],
  "sourceRevision": 1,
  "sourceHash": "dd1fc29016c37afb267e1b0274a835885fb26d9ad7e599f96c73b7e6692b5476"
}
---
Su un iPhone con iOS 16 o versioni successive, l’app dosya aggiunge all’app File di Apple una posizione chiamata **dosya.dev**. Attraverso questa posizione le altre app possono aprire i file dei tuoi spazi di lavoro, e tu puoi salvarli, rinominarli, spostarli ed eliminarli senza aprire prima dosya. In dosya non c’è nulla da attivare: l’accesso aggiunge la posizione e l’uscita dall’account la rimuove.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano l’accesso a dosya, dosya.dev in Posizioni nell’app File, l’apertura di uno spazio di lavoro e il controllo di un file salvato nell’app dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>File legge e scrive negli stessi spazi di lavoro che vedi nell’app dosya, tranne Vault. <a class="workflow-map-full" href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-light-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/mobile-files-app-iphone-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Cosa vedi

Dentro **dosya.dev** ogni spazio di lavoro di cui fai parte è una cartella di primo livello. Gli spazi di lavoro Vault non compaiono mai, perché i loro file sono cifrati sul tuo dispositivo e File non può sbloccarli. Se due spazi di lavoro hanno lo stesso nome, uno riceve una breve etichetta tra parentesi, così File li distingue.

- Le cartelle protette da un blocco della cartella sono escluse. Un file con un proprio blocco è elencato, ma all’apertura File avvisa che è bloccato e ti chiede di usare l’app dosya.dev.
- Gli spazi di lavoro non si possono rinominare, spostare o eliminare da File, e non puoi aggiungere elementi accanto a essi. Scegli prima uno spazio di lavoro.

## Cosa puoi fare

- **Apri:** un file viene scaricato quando lo tocchi. iOS conserva quella copia sul telefono finché non rimuovi il download o esci dall’account.
- **Salva e modifica:** i file che salvi in una cartella di uno spazio di lavoro vengono caricati su dosya. Le modifiche fatte in un’altra app vengono caricate come nuova versione. Se qualcuno ha cambiato il file dopo che lo hai aperto, la tua modifica viene salvata accanto come “nome (conflicted copy)” invece di sostituire il suo lavoro.
- **Nomi già usati:** un nuovo file con un nome già presente viene salvato, per esempio, come “Report 2.pdf”.
- **Sposta:** gli spostamenti funzionano all’interno di uno stesso spazio di lavoro. Lo spostamento tra spazi di lavoro viene rifiutato: copia l’elemento.
- **Elimina:** eliminare in File sposta l’elemento negli elementi eliminati di dosya, da dove puoi ripristinarlo.
- I nomi delle cartelle non possono contenere / o \\. Pacchetti di app e alias vengono rifiutati: comprimili prima in un file .zip.

## Passaggi

1. Accedi all’app dosya sull’iPhone e tienila aperta qualche istante, così può configurare la posizione.
2. Apri l’app File e tocca **Sfoglia**. Cerca **dosya.dev** in Posizioni.
3. Se non c’è, tocca il pulsante Altro in cima a Sfoglia, scegli **Modifica**, attiva **dosya.dev** e tocca **Fine**.
4. Tocca **dosya.dev**, poi lo spazio di lavoro che ti interessa, e vai in una cartella.
5. Tocca un file per aprirlo, oppure salva in questa cartella un file da un’altra app.
6. Apri la stessa cartella nell’app dosya e controlla che il file ci sia, con la dimensione attesa.

## Con il blocco dell’app attivo

Se in dosya usi **Blocco app**, File lo rispetta. Quando il blocco scatta, la posizione mostra “dosya.dev is locked. Open the dosya.dev app and unlock it.” e non viene elencato, aperto o caricato nulla. Un’eliminazione fatta mentre l’app è bloccata viene rifiutata e l’elemento ricompare. Un caricamento iniziato prima del blocco viene completato. Sblocca dosya e torna in File per continuare.

## Risultato previsto

**dosya.dev** mostra i tuoi spazi di lavoro in Posizioni, i file si aprono nelle app che scegli e tutto ciò che salvi lì compare nella stessa cartella dell’app dosya.

## Guide correlate

- [Usare dosya nel selettore di file di Android](/files/mobile-android-file-picker)
- [Impostare un PIN per l’app mobile e attivare lo sblocco biometrico](/account/mobile-biometric-lock)
- [Tenere file e cartelle offline sul telefono](/files/mobile-offline-files)
- [Ripristinare file e cartelle eliminati](/files/restore-deleted)
- [Uscire dall’account e cancellare i dati su mobile](/account/mobile-signout)

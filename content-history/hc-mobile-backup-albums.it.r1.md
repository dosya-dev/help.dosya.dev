---
{
  "articleId": "hc-mobile-backup-albums",
  "locale": "it",
  "revision": 1,
  "title": "Scegli gli album per la copia di sicurezza mobile",
  "summary": "Scegli cartelle Android o album iPhone, scopri come funziona l’accesso parziale alla libreria e verifica quali contenuti del dispositivo saranno inclusi nelle scansioni future.",
  "category": "files",
  "articleSlug": "mobile-backup-albums",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminati il codice locale in apps/mobile/app/backup-folders.tsx e apps/mobile/src/backup/albumDefaults.ts, scanner.ts, filters.ts, settings.ts e i relativi test unitari. Questa versione dell’articolo non è ancora stata pubblicata in produzione.",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "album copia di sicurezza mobile",
    "copia di sicurezza cartella dispositivo",
    "selezione album foto",
    "spazio di archiviazione cloud",
    "copia di sicurezza file"
  ],
  "sourceRevision": 6,
  "sourceHash": "fb3c1a875098b498fad1ab80db8ae68814f4cdac6fc8d7a4680a8465f61f6c9f"
}
---
**Cartelle** limita la parte della libreria foto presa in esame nelle scansioni successive. Android mostra raccolte multimediali come Camera, Screenshots, Downloads e cartelle delle app di messaggistica; iPhone mostra album che possono sovrapporsi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" alt="Selezione di album e cartelle: tutte le cartelle, elenco delle cartelle incluse e avviso quando non ne è selezionata nessuna." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Scegli le fonti accessibili le cui foto e i cui video possono essere inclusi nelle scansioni future della copia di sicurezza. <a class="workflow-map-full" href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-albums-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Vai a **Impostazioni → Copia di sicurezza → Cartelle**. Durante il caricamento dei dati degli album, la schermata mostra **Lettura della raccolta…**.
2. Controlla il nome di ogni cartella o album e il conteggio **N elementi**. Le fonti vuote non vengono mostrate e quelle più grandi appaiono per prime.
3. In **Cartelle**, attiva solo le fonti da includere. In fondo vedi quanti elementi sono selezionati rispetto al totale accessibile.
4. Lascia tutti gli interruttori attivi per usare **Ogni cartella**. In questa modalità vengono inclusi automaticamente le nuove cartelle Android e gli album creati successivamente.
5. Se disattivi tutti gli interruttori, l’app salva un elenco di inclusione vuoto e mostra **Non hai selezionato cartelle, quindi non verrà salvato nulla. Attivane almeno una.** Attiva almeno una fonte perché possano essere caricati altri elementi.
6. Torna alla scheda Copia di sicurezza. Le modifiche ai filtri rimuovono le righe di scansione in attesa e azzerano il punto di avanzamento della scansione: l’esecuzione successiva rivaluta la libreria accessibile secondo la nuova selezione. Le operazioni già in coda o caricate restano invariate.

Su una nuova installazione Android, dosya cerca le raccolte Camera o DCIM e le seleziona per impostazione predefinita. Se non riconosce una raccolta della fotocamera, usa tutte le cartelle e ti chiede una sola volta di controllare la selezione, senza escludere contenuti senza avvisarti. Le installazioni precedenti ai filtri continuano a includere tutte le cartelle finché non effettui una scelta.

Su iPhone è selezionata per impostazione predefinita l’intera libreria accessibile. Gli album possono sovrapporsi e un elemento può appartenere a più album o a nessuno. Durante la scansione degli album selezionati, ogni elemento viene considerato una sola volta. Se scegli due album con la stessa foto, non vengono create due copie nel cloud.

L’accesso consentito dal sistema operativo pone un limite. Con Foto limitate su iOS o l’accesso alle foto selezionate su Android 14, dosya può elencare solo gli elementi a cui l’app ha accesso, anche se scegli **Ogni cartella**. La scheda Copia di sicurezza mostra **Accesso limitato alle foto** e può aprire le impostazioni del dispositivo per ampliare l’accesso. Se l’app non legge alcun album, la schermata dice **Nessuna cartella trovata. Consenti l’accesso alle foto per scegliere cosa salvare.**

La scelta delle cartelle non determina il percorso nel cloud. Gli elementi idonei vengono comunque salvati in `Mobile Backup/<device name>/Camera Roll/YYYY/MM` in ogni spazio di lavoro configurato. Escludere una cartella del dispositivo non elimina le copie già presenti nel cloud né gli originali sul telefono.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Opzioni per installare l’app mobile e provare la selezione delle cartelle in Foto su iPhone o MediaStore su Android." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>Il funzionamento degli album dipende dalla libreria multimediale dell’app iOS o Android installata. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La schermata Copia di sicurezza rispecchia le fonti selezionate e accessibili al sistema operativo. Un nuovo elemento idoneo in una fonte attiva viene messo in coda alla successiva esecuzione consentita; uno presente solo in una fonte disattivata resta fuori dalla copia.

Per verificare il risultato, usa due nuovi elementi di prova invece di affidarti a vecchi file nel cloud: metti il primo in una fonte inclusa e il secondo solo in una fonte esclusa. I caricamenti esistenti restano visibili a prescindere dalla selezione attuale.

## Guide correlate

- [Avviare la copia di una libreria mobile](/files/mobile-photo-backup)
- [Configurare contenuti e destinazioni](/files/mobile-backup-settings)

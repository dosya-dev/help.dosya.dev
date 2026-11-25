---
{
  "articleId": "hc-mobile-backup-limited-photo-access",
  "locale": "it",
  "revision": 1,
  "title": "Ampliare l’accesso limitato alle foto per la copia di sicurezza mobile",
  "summary": "Consenti a dosya di copiare più foto su iPhone ampliando l’accesso limitato, poi ripeti la scansione dei contenuti selezionati per il cloud e verifica un elemento appena autorizzato.",
  "category": "files",
  "articleSlug": "mobile-backup-limited-photo-access",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Il 2026-10-14 sono stati verificati nel codice locale corrente il rilevamento dei permessi per le foto, l’avviso di accesso limitato, l’apertura delle impostazioni, il riconteggio della libreria e la scansione della copia di sicurezza. Aspetto e testo ripetuto controllati rispetto alle istruzioni e al soggetto dello screenshot della guida; migrazione: apps/help/scripts/rewrite-task-copy.mjs. Nessuna modifica al comportamento del prodotto o alle immagini.",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "accesso foto limitato copia di sicurezza",
    "permesso foto iPhone copia di sicurezza",
    "copia di sicurezza foto cloud",
    "consentire tutte le foto dosya",
    "foto mancanti copia di sicurezza mobile"
  ],
  "sourceRevision": 3,
  "sourceHash": "fbe6b1e738398dcc33bd9f0c95c6bf723de71a4320ae03361c1eb4958720b925"
}
---
Quando l’accesso alle foto su iPhone è limitato, dosya può esaminare e copiare solo le foto e i video resi disponibili all’app dal sistema operativo. La pagina Copia di sicurezza mostra **Accesso limitato alle foto** e spiega che vengono copiate solo le foto selezionate. Ampliare il permesso non carica nulla automaticamente: consente alla scansione successiva di vedere più contenuti idonei.

<figure class="help-screenshot"><a href="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp"><img src="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp" alt="Procedura per ampliare l’accesso alle foto: apri le impostazioni di accesso a Foto. Scegli l’accesso completo se vuoi che i filtri dosya selezionati determinino cosa copiare, oppure aggiorna la selezione limitata per aggiungere solo le foto desiderate. Apri File nello spazio di lavoro attivo e verifica la copia nel cloud." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Mappa dell’interfaccia: apri l’avviso sul permesso, modifica l’impostazione del telefono, torna a dosya ed esegui una nuova scansione e verifica la copia. <a href="/screenshots/mobile-limited-photo-access-map-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Verifica lo spazio di lavoro dosya attivo nell’intestazione della scheda **Copia di sicurezza**.
- Scegli una foto non riservata attualmente esclusa dalla selezione consentita.
- Controlla **Cosa includere**. I filtri per cartella, tipo di contenuto, data e dimensione dei file restano validi dopo l’ampliamento del permesso.
- Mantieni il telefono online e usa uno spazio di lavoro con spazio cloud sufficiente per la foto di prova.

## Ampliare l’accesso alle foto

1. Apri dosya e scegli **Copia di sicurezza**.
2. Tocca **Accesso limitato alle foto** nell’elenco degli avvisi. dosya apre le impostazioni dell’app nel sistema operativo.
3. Apri le impostazioni di accesso a Foto. Scegli l’accesso completo alla libreria se vuoi che i filtri dosya selezionati determinino cosa includere nella copia di sicurezza, oppure aggiorna la selezione limitata per aggiungere solo le foto desiderate.
4. Torna a dosya e riapri **Copia di sicurezza**. La pagina ricontrolla l’accesso alle foto ogni volta che torna in primo piano.
5. Controlla il totale della copertura. Può aumentare perché l’app può ora contare gli elementi appena disponibili.
6. Tocca il pulsante della copia di sicurezza per ripetere la scansione.
7. Verifica che la foto di prova scelta sia in attesa o in caricamento, poi attendi che compaia in **Inclusi**.
8. Apri **File** nello spazio di lavoro attivo e verifica la copia nel cloud.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Pagina sulla disponibilità dell’app mobile dosya e sulla copia automatica delle foto a piena risoluzione." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Il permesso per le foto determina ciò che l’app mobile può vedere; i filtri di dosya stabiliscono quali elementi visibili includere nella copia di sicurezza. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L’avviso di accesso limitato scompare dopo aver concesso l’accesso completo; se mantieni l’accesso limitato, i nuovi elementi selezionati diventano visibili. Il totale della copertura rispecchia la libreria accessibile e filtrata e la foto di prova diventa disponibile nello spazio di lavoro dosya desiderato.

## Limiti e dettagli importanti

- L’accesso completo non sostituisce le impostazioni **Cartelle**, **Foto**, **Video**, **Inizia da** o **Ignora i file grandi**.
- Le copie già caricate nel cloud rimangono in dosya quando cambia il permesso del telefono.
- Rimuovere l’accesso alle foto impedisce nuove scansioni ma non elimina i file già archiviati nello spazio di lavoro.
- Ampliare l’accesso può aumentare notevolmente il numero di elementi in attesa alla scansione successiva.

## Risoluzione dei problemi

**L’avviso resta dopo la modifica.** Esci dalla scheda **Copia di sicurezza**, riaprila e verifica che il sistema operativo abbia salvato il permesso per dosya. Riavvia l’app se non sei tornato correttamente dalla schermata delle impostazioni.

**Una foto appena autorizzata manca ancora.** Controlla i filtri dosya per cartella, tipo di contenuto, data e dimensione. La foto deve essere consentita sia dal permesso del telefono sia dai filtri della copia di sicurezza.

**L’elemento appare ma non si carica.** Controlla se lo stato della copia mostra pause per Wi-Fi, ricarica, spazio di archiviazione, appartenenza o permesso di caricamento, poi riprova una volta.

## Guide correlate

- [Riprovare elementi non riusciti della copia](/files/mobile-backup-retry-failed)
- [Risolvere problemi della copia in background](/troubleshooting/mobile-background-backup)

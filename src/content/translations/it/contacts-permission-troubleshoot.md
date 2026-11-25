---
{
  "articleId": "hc-contacts-permission-troubleshoot",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere i problemi di accesso ai contatti su mobile",
  "summary": "Ripristina l’accesso ai contatti per dosya, scopri quando compare la richiesta e riattiva copia di sicurezza o ripristino senza esporre la rubrica in modo imprevisto.",
  "category": "files",
  "articleSlug": "contacts-permission-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/mobile/app/contacts.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/contacts/contactsSource.ts, restoreContacts.ts e relativi test il 2026-10-14; le richieste di permesso sul dispositivo in produzione non sono state provate.",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "risolvere problemi permesso contatti",
    "copia di sicurezza contatti telefono",
    "assistenza dosya",
    "spazio di archiviazione cloud",
    "gestione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "5fde51e8320955319727c5ed9d93b06e55ae2bce3b4b9c7970da6a081b0def15"
}
---
dosya può chiedere accesso alla rubrica dalla schermata mobile **Contatti** o quando ripristini sul telefono una vCard aperta. Il permesso del telefono e le regole cloud dello spazio di lavoro sono controlli distinti.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" alt="Ripristino del permesso dei contatti dalla spiegazione dosya alle impostazioni del dispositivo e ai comandi di copia di sicurezza abilitati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Segui lo stato del permesso da dosya alla decisione del sistema operativo, poi torna indietro e verifica che entrambe le azioni per i contatti siano abilitate. <a class="workflow-map-full" href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/contacts-permission-troubleshoot-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Come funziona il permesso

Prima che l’accesso sia concesso, la schermata **Contatti** spiega che la rubrica diventa un unico file .vcf nello spazio di lavoro e mostra **L'accesso avviene solo quando tocchi Consenti**. Quando apri la schermata, lo stato viene controllato senza mostrare una richiesta. **Esegui backup dei contatti** e **Ripristina dall'ultima copia di sicurezza** restano disabilitati finché non sono presenti il permesso dei contatti e uno spazio di lavoro attivo.

Nella schermata **Contatti**, **Consenti l'accesso ai contatti** è l’unico comando che può aprire la richiesta di permesso prima che le due azioni siano abilitate. La sua dicitura diventa **In richiesta…** e un secondo tocco contemporaneo viene ignorato. Dopo un rifiuto, il pulsante scompare e dosya mostra **L'accesso ai contatti è stato rifiutato. Puoi attivarlo dalle impostazioni del dispositivo e poi tornare qui.**

Esiste un secondo modo per chiedere il permesso fuori da quella schermata: apri un file `.vcf` in **File**, apri le sue azioni e scegli **Ripristina sul telefono**. Il ripristino richiede il permesso dei contatti prima di aggiungere qualsiasi cosa. Se l’accesso viene rifiutato, la notifica mostra **Permesso di accesso ai contatti negato.** e nessun contatto viene aggiunto.

## Procedura

1. Apri **Impostazioni** → **Contatti** su mobile.
2. Scegli **Consenti l'accesso ai contatti** una volta e accetta la richiesta del sistema operativo.
3. Dopo un rifiuto, abilita l’accesso ai contatti per dosya nelle impostazioni del dispositivo.
4. Torna a dosya. La schermata ricontrolla il permesso al ritorno in primo piano.
5. Verifica che sia attivo uno spazio di lavoro, poi avvia la copia di sicurezza o il ripristino. Entrambe le azioni della schermata **Contatti** richiedono quello spazio e il permesso dei contatti; un rifiuto a livello inferiore mostra **Permesso di accesso ai contatti negato.**.

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Schede di disponibilità mobile dosya che indicano che il permesso dei contatti riguarda l’app installata sul telefono." width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>L’accesso ai contatti è gestito dal client installato e dalle impostazioni di privacy del telefono, non dal sito di assistenza nel browser. <a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La schermata introduttiva scompare quando il sistema operativo segnala l’accesso come concesso. Con uno spazio di lavoro attivo, entrambe le azioni della schermata **Contatti** si abilitano. Ruolo, blocco, cartella, quota e rete possono comunque impedire l’operazione cloud.

Revocare il permesso in seguito blocca nuove scansioni e ripristini. Non elimina le vCard già nel cloud, i contatti già aggiunti al telefono o le copie condivise da File.

## Risoluzione dei problemi

- **La richiesta non ricompare.** Abilita l’accesso nelle impostazioni del dispositivo e riapri Contatti.
- **I pulsanti restano disabilitati.** Scegli uno spazio di lavoro attivo, poi esci e rientra nella schermata per completare il controllo del permesso.
- **La copia di sicurezza non riesce ancora.** Verifica creazione delle cartelle, accesso al caricamento e spazio di archiviazione.
- **L’ultimo ripristino non riesce.** Verifica raggiungibilità e accesso al download.

## Guide correlate

- [Permessi su mobile](/account/mobile-permissions)
- [Impostazioni della copia di sicurezza mobile](/files/mobile-backup-settings)

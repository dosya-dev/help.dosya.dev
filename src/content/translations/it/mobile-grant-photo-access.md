---
{
  "articleId": "hc-mobile-grant-photo-access",
  "locale": "it",
  "revision": 1,
  "title": "Consenti l’accesso alle foto per la copia di sicurezza mobile",
  "summary": "Consenti l’accesso completo o alle foto selezionate per la copia di sicurezza mobile, scopri quali contenuti sono visibili e aggiorna dosya dopo aver modificato le impostazioni di sistema.",
  "category": "account",
  "articleSlug": "mobile-grant-photo-access",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-14 rispetto a apps/mobile/src/onboarding/steps/PhotoAccessStep.tsx, apps/mobile/src/onboarding/permissions.ts, apps/mobile/src/backup/scanner.ts, apps/mobile/app/(tabs)/backup.tsx e ai test di permessi e scansione. Non è stata aperta alcuna libreria del dispositivo né aperta una copia di sicurezza in produzione.",
  "related": [
    "hc-mobile-install",
    "hc-mobile-permissions"
  ],
  "keywords": [
    "consentire accesso foto mobile",
    "configurazione mobile e dettagli permessi",
    "assistenza dosya",
    "archiviazione cloud sicura"
  ],
  "sourceRevision": 5,
  "sourceHash": "ae7f17991cc3ee188a5012408387f7518f30c1bd0a03bb3094e5849c484e13fd"
}
---
Il permesso di accesso alle foto determina quali foto e video locali dosya può individuare per la copia di sicurezza. Concederlo non carica nulla: l’avvio della copia e le impostazioni della destinazione determinano cosa lascia il dispositivo.

<figure class="help-screenshot"><a href="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp" alt="Flusso del permesso foto: accesso completo, selezione limitata, rifiuto e schermata Backup aggiornata." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Il permesso definisce i contenuti locali che dosya può scansionare; da solo non avvia un caricamento. <a href="/screenshots/mobile-grant-photo-access-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Durante la configurazione iniziale, leggi **Attiva la copia di sicurezza delle foto** e scegli **Continua**. Questa azione apre la richiesta di permesso di iOS o Android; dosya non chiede accesso alle foto quando viene mostrata solo la schermata esplicativa.
2. Scegli l’accesso completo se vuoi che vengano considerate tutte le foto e i video idonei. Scegli l’accesso selezionato o limitato se vuoi rendere visibili a dosya solo gli elementi che scegli.
3. Completa la configurazione della copia di sicurezza o apri in seguito la scheda **Copia di sicurezza**. Se rifiuti, viene mostrato **Accesso alle foto** con una spiegazione del permesso necessario per gli originali a piena risoluzione.
4. Se la pagina della copia mostra **Accesso limitato alle foto**, seleziona questa voce per aprire le impostazioni del dispositivo. Da lì puoi ampliare o modificare la selezione consentita.
5. Torna a **Copia di sicurezza**. Ogni volta che torna in primo piano, la schermata controlla di nuovo se l’accesso è concesso o limitato e ricalcola il conteggio della libreria in base ai filtri correnti per foto/video, cartella e data.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Disponibilità mobile dosya per i permessi della copia di sicurezza della libreria foto su iOS e Android." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Entrambe le piattaforme mobile supportate possono consentire accesso completo o selezionato ai contenuti. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Le versioni recenti di iOS chiamano l’accesso parziale **Limited**; Android 14 mostra **Select photos**. Il modulo della libreria considera entrambi come accesso limitato. Una scansione richiede gruppi di **100 elementi**, a partire dai più recenti. Legge ID e metadati prima di ottenere i byte; se un elemento iCloud o soggetto ad accesso limitato non è accessibile, viene saltato come illeggibile per riprovare in seguito.

Cambiare l’accesso non elimina nulla dallo spazio di archiviazione cloud. Revocare il permesso interrompe le scansioni future e può rendere indisponibili i totali di copertura. Gli originali già caricati restano nello spazio di lavoro di destinazione, a meno che tu non li elimini da lì.

## Risultato previsto

La schermata della copia di sicurezza non mostra più **Accesso alle foto**. Con l’accesso completo può conteggiare l’intera libreria consentita; con quello limitato resta utilizzabile ma mostra **Solo foto selezionate. Tocca per consentire l’accesso completo in Impostazioni.**

## Risoluzione dei problemi

**La richiesta di sistema non riappare.** iOS e Android possono mostrarla una sola volta. Apri le impostazioni dell’app dosya.dev sul dispositivo e modifica l’impostazione Photos/Photos and videos.

**Alcuni contenuti consentiti non vengono elaborati.** Un originale iCloud potrebbe non scaricarsi, un URI locale essere illeggibile o un file avere dimensione zero. Android attende **1,5 secondi** e ricontrolla una volta l’elemento; quelli ancora non elaborati restano per un’esecuzione successiva.

**Dopo aver concesso il permesso non è selezionato nulla.** Controlla **Cosa includere**. Un filtro per cartelle in modalità inclusione senza cartelle selezionate è una selezione vuota valida: seleziona almeno una cartella perché un’esecuzione possa trovare contenuti.

## Guide correlate

- [Installare una build che supporta la copia di sicurezza delle foto](/account/mobile-install)
- [Confrontare tutti i permessi mobile](/account/mobile-permissions)

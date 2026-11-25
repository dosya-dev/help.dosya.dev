---
{
  "articleId": "hc-lightroom-plugin-install",
  "locale": "it",
  "revision": 1,
  "title": "Installare il plugin dosya per Lightroom Classic",
  "summary": "Installa il plugin dosya da Adobe Exchange o ZIP in Lightroom Classic, approva la connessione nel browser e verifica lo spazio di lavoro. Include requisiti, aggiornamenti e recupero della connessione.",
  "category": "integrations",
  "articleSlug": "lightroom-plugin-install",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Scheda Adobe Exchange (https://exchange.adobe.com/apps/cc/206096) aggiunta il 2026-10-22 dopo l’approvazione Adobe. Verifica del codice il 2026-10-14; nessun account di produzione o installazione nel client nativo eseguiti. Affermazioni controllate rispetto a src/lib/lightroom-integration.ts; src/pages/integration/lightroom.astro; apps/lightroom/scripts/build.sh; apps/lightroom/dosya.lrdevplugin/Info.lua; apps/lightroom/dosya.lrdevplugin/DosyaUI.lua; apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua; apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua; apps/lightroom/tests/account_test.lua; apps/lightroom/tests/errors_test.lua; apps/api/src/lib/lightroom/connect.ts; apps/api/src/pages/api/lightroom/connect/poll.ts; apps/api/src/pages/api/lightroom/connect/decide.ts; apps/api/src/lib/lightroom/repo.ts; apps/api/src/lib/share/create.ts; apps/lightroom/tests/static_test.lua; apps/lightroom/tests/final_fix_test.lua; apps/api/src/pages/api/lightroom/connect/start.ts; apps/api/src/pages/api/lightroom/connection.ts. Procedura del client esterno verificata rispetto a https://helpx.adobe.com/lightroom-classic/desktop/export-photos/export-presets-settings-plug-ins.html. Gli schemi chiaro e scuro rappresentano comandi e risultati documentati, non schermate acquisite.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-choose-app"
  ],
  "keywords": [
    "installare plugin Lightroom Classic",
    "cartella dosya.lrplugin",
    "gestione dei plugin Lightroom",
    "connessione Lightroom scaduta",
    "Lightroom Classic versione 10",
    "plugin Adobe Exchange"
  ],
  "sourceRevision": 6,
  "sourceHash": "f1c5d04785100f7d8feb7b2cf123b535fb6bc67b3780135e315dccd7de6e8b9c"
}
---
Installa il plugin gratuito **dosya.dev** in **Lightroom Classic 10 o successivo** su macOS o Windows. È disponibile su Adobe Exchange e anche come ZIP. Installalo con uno dei due metodi, poi autorizza la connessione nel browser. Lightroom, l’app cloud, non è supportato.

## Installa da Adobe Exchange

Apri la [scheda ufficiale dosya per Lightroom Classic su Adobe Exchange](https://exchange.adobe.com/apps/cc/206096) e installalo gratuitamente. L’app desktop Creative Cloud installa il plugin per Lightroom Classic, quindi non devi estrarre o aggiungere cartelle a mano. Riavvia Lightroom Classic se era aperto, poi continua dal passaggio 2 qui sotto.

## Oppure installa dallo ZIP

Scarica [dosya-lightroom.zip](https://dosya.dev/downloads/lightroom/dosya-lightroom.zip) da dosya. La versione distribuita è **0.1.0**. Estrai lo ZIP e sposta `dosya.lrplugin` in una directory locale permanente e leggibile, per esempio una cartella di plugin Lightroom nella tua directory utente. Lightroom esegue il plugin da lì: spostarlo o eliminarlo in seguito rende inutilizzabile la voce installata. Scegli la cartella estratta, non lo ZIP o un file Lua. La cartella di sviluppo nel repository si chiama `.lrdevplugin`; il pacchetto distribuito usa `.lrplugin`.

Ti servono un account dosya e uno spazio di lavoro in cui la tua appartenenza consenta **Carica i file**, **Crea cartelle** e **Crea link di condivisione**. Un membro confinato a una cartella non può autorizzare questa connessione per l’intero spazio. Il plugin usa il tuo piano di spazio esistente; non aggiunge spazio Adobe. Nel piano gratuito sono consentiti al massimo **5 link di condivisione attivi** e un link galleria può durare al massimo **7 giorni**. I piani a pagamento eliminano questi limiti sui link. Spazio e regole di caricamento continuano a valere per foto e originali.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" alt="Installazione Lightroom: estrai dosya.lrplugin, aggiungilo in Plug-in Manager, approva il codice nel browser e controlla lo spazio di lavoro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Aggiungi la cartella distribuita prima di usare Connect...; Check connection conferma poi account e spazio di destinazione. <a class="workflow-map-full" href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-light-href="/screenshots/lightroom-plugin-install-process-2026-10-14.webp" data-dark-href="/screenshots/lightroom-plugin-install-process-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi: aggiungi il plugin e collegati

1. Se hai installato dallo ZIP: in Lightroom Classic scegli **File → Plug-in Manager**, fai clic su **Aggiungi**, cerca `dosya.lrplugin` e selezionalo. Se hai installato da Adobe Exchange, apri semplicemente **File → Plug-in Manager**.
2. Scegli **dosya.dev** nell’elenco dei plugin installati. Controlla l’area Status e abilitalo se Lightroom lo ha disattivato. Il pannello dosya dovrebbe mostrare **dosya account**, inizialmente **Not connected**, con i comandi **Connect...**, **Check connection** e **Scollega**.
3. Fai clic su **Connect...**. Lightroom mostra **Connect to dosya** e **Waiting for approval in your browser, code …**. Il browser apre la pagina di approvazione dosya. Accedi, verifica che la richiesta sia quella appena avviata, confronta il codice e scegli lo spazio di lavoro per le gallerie. Approva solo quella richiesta. La password dosya si inserisce nel browser, mai nel plugin.
4. Lascia Lightroom aperto durante l’attesa. La richiesta scade dopo **10 minuti**; il controllo normale avviene ogni **3 secondi**. Annullamento o rifiuto fermano il tentativo. Se riesce, la finestra mostra **Connected to dosya** e **Connected as …, workspace …**.
5. Fai clic su **Check connection**. Il controllo riuscito indica **dosya connection works** e aggiorna account, spazio di lavoro e utilizzo dello spazio mostrati. Correggi un eventuale spazio errato prima di pubblicare.

L’approvazione crea una chiave dedicata con accesso completo e API abilitata, vincolata allo spazio approvato. Conta nel limite di chiavi API dell’account e non ha una scadenza configurata. Lightroom conserva il segreto nel proprio servizio password; i dettagli non segreti restano nelle preferenze del plugin. La chiave non può ampliare i permessi del tuo ruolo. Non incollare manualmente un’altra chiave API in questa procedura.

## Verifica il risultato

Esci da Plug-in Manager e riaprilo, scegli **dosya.dev** ed esegui di nuovo **Check connection**. Account e spazio di lavoro dovrebbero essere ancora corretti. Installazione e autorizzazione non creano da sole una galleria fotografica.

Per verificare separatamente la pubblicazione, configura un servizio **dosya.dev** in **Publish Services**, crea una raccolta pubblicata di prova, aggiungi una foto non riservata e fai clic su **Publish**. Verifica il file o la galleria risultante in quello spazio. Il secondo servizio, **dosya Archive (originals)**, archivia originali e file XMP associati; non crea una copia di sicurezza del catalogo Lightroom o della cronologia modifiche. Conserva la normale copia di sicurezza del catalogo.

## Risolvi errori di installazione o connessione

| Cosa vedi | Cosa fare |
| --- | --- |
| dosya è assente da Plug-in Manager | Verifica di usare Classic. Dopo l’installazione da Adobe Exchange controlla che Creative Cloud desktop abbia terminato e riavvia Classic. Dopo lo ZIP, estrailo e aggiungi la directory `dosya.lrplugin`; se è stata spostata, aggiungi la nuova posizione permanente. |
| **The connection request expired. Start again.** | Fai clic su Connect... per un nuovo codice e approva entro dieci minuti. Non riusare la scheda scaduta. |
| **The connection was declined in the browser.** | Ricomincia solo se intendevi concedere questa connessione allo spazio. |
| **This connection request was already used. Start again.** | Torna a Lightroom e avvia una nuova richiesta. L’autorizzazione è monouso. |
| Rifiuto per limite di chiavi API | Revoca una chiave inutilizzata da **Profilo → Chiavi API** o controlla il limite del piano, poi riprova. Browser e plugin spiegano il limite. |
| **dosya connection expired or was revoked. Reconnect in File &gt; Plug-in Manager.** | Ricollegati dopo aver verificato che la revoca fosse intenzionale. Un controllo autenticato non riuscito cancella il segreto locale obsoleto. |
| **Could not reach dosya securely (…)** | Controlla orologio di sistema, attendibilità dei certificati, filtri URL/rete e connessione HTTPS. Non aggirare i controlli sui certificati. |
| **Network problem talking to dosya (…)** | Ripristina la connessione e riprova. Gli errori temporanei di verifica vengono ritentati fino alla scadenza; quelli dei certificati vanno corretti. |

In **dosya troubleshooting**, **Write a debug log (keys and passwords are never written)** abilita il registro diagnostico. Nella segnalazione includi errore esatto e versioni del plugin e di Classic; non condividere il segreto della chiave API.

## Aggiorna, disattiva o rimuovi

Non esiste un aggiornamento interno al plugin. Se installato da Adobe Exchange, aggiornalo o rimuovilo dall’app desktop Creative Cloud. Per lo ZIP, scarica un nuovo pacchetto ufficiale, termina pubblicazioni o archiviazioni attive, esci da Classic e sostituisci la cartella installata nella stessa posizione con quella nuova estratta. Riapri Lightroom e verifica versione e Check connection. L’identificativo del toolkit resta uguale, quindi reinstallare il codice non richiede di revocare la connessione o rimuovere file online. Conserva il pacchetto precedente finché il nuovo non funziona.

Disattivare o rimuovere la voce impedisce a Lightroom di eseguire il plugin, ma non revoca la chiave sul server. Per una disconnessione completa, fai prima clic su **Scollega**. La conferma dice **The key Lightroom uses is deleted in dosya. Galleries and files stay online.** Se offline, il plugin dimentica la chiave locale anche se l’eliminazione sul server fallisce; revoca la chiave dedicata in dosya quando torna la connessione. Per rendere indisponibili gallerie e link esistenti devi gestirli separatamente. Rimuovere la cartella locale del plugin non può eliminare quei file.

## Risultato previsto

Classic carica il plugin distribuito e Check connection identifica lo spazio di lavoro dosya previsto. Pubblicazione e archivio degli originali restano azioni separate da avviare dopo questa verifica.

## Guide correlate

- [Configurare un servizio di pubblicazione Lightroom](/integrations/lightroom-configure-publish-service)
- [Scegliere un’app dosya](/account/choose-app)

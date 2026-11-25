---
{
  "articleId": "hc-extension-reconnect",
  "locale": "it",
  "revision": 1,
  "title": "Riconnettere Save to dosya dopo la disconnessione",
  "summary": "Avvia una nuova autorizzazione nel browser, approva la pagina di consenso dosya e verifica account e cartella di salvataggio prima di acquisire di nuovo.",
  "category": "extension",
  "articleSlug": "extension-reconnect",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/extension/src/lib/auth/sign-in.ts, auth/refresh.ts, popup/components/SignedOut.tsx e apps/web/src/pages/connect/extension.tsx: nuovo passaggio PKCE, finestra di attesa di cinque minuti, etichette del consenso, accesso limitato e controlli dell’identità al ritorno. Solo evidenze del repository locale; nessuna richiesta di produzione è stata effettuata.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save-folder",
    "hc-sessions"
  ],
  "keywords": [
    "riconnettere Save to dosya",
    "estensione browser disconnessa",
    "sessione estensione scaduta",
    "accedi con dosya",
    "autorizzazione estensione"
  ],
  "sourceRevision": 6,
  "sourceHash": "e23cbd3090c20b6014cd224a6cdac57751343d191b8aa17b9bb527f5fa0c94ba"
}
---
L’estensione mantiene una sessione dosya separata dal sito web. Riconnettiti quando il popup torna alla schermata disconnessa o una notifica del browser supportato indica **Disconnessione da dosya** e **Sign in again from the popup**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" alt="Percorso di riconnessione dal popup disconnesso al consenso dell’account dosya e alla destinazione Saving to ripristinata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Inizia dal popup disconnesso, approva la nuova richiesta dosya e controlla l’email dell’account e la riga <strong>Saving to</strong> al ritorno. <a class="workflow-map-full" href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di riconnetterti

- Completa l’accesso all’account dosya che deve ricevere le acquisizioni del browser, inclusi eventuali passkey o autenticazione a due fattori.
- Apri l’estensione nel profilo browser in cui è stata installata. Un altro profilo ha archiviazione e sessioni dell’estensione separate.
- Non intervenire sugli elementi non riusciti finché la connessione all’account non è ripristinata; altrimenti un nuovo tentativo terminerà con **Disconnesso**.

## Riconnettere l’account

1. Apri **Salva su dosya** dalla barra degli strumenti del browser e scegli **Sign in with dosya**.
2. Se il browser chiede se l’estensione può raggiungere `api.dosya.dev` e `app.dosya.dev`, approva entrambe le origini dosya. Rifiutare lascia il popup disconnesso e mostra **dosya needs permission to reach api.dosya.dev to save files**.
3. Completa il normale accesso dosya nella finestra o scheda aperta. L’estensione riceve il risultato approvato; non riceve mai la password inserita nella pagina dell’account.
4. In **Collega Salva su dosya per [browser]**, controlla l’elenco degli accessi e scegli **Consenti**. La connessione può salvare file, creare cartelle e creare un link di condivisione per un file salvato dall’estensione. Non può eliminare, rinominare o spostare contenuti, cambiare l’account o amministrare team e fatturazione.
5. Torna al popup. Il passaggio tramite scheda di Safari mostra prima **L’estensione Salva su dosya è collegata** e **You can close this tab**; chiudi la scheda e riapri il popup dalla barra degli strumenti.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya con email dell’account, destinazione Saving to e due pulsanti di acquisizione dal browser." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Un ritorno riuscito sostituisce la schermata di accesso con email dell’account, selettore della destinazione e controlli di salvataggio. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Verificare la sessione ripristinata

Controlla l’email nell’intestazione del popup, poi controlla per intero lo spazio di lavoro e la cartella in **Saving to**. Un token scaduto normalmente lascia la preferenza precedente in questo browser, ma la cartella può essere stata rinominata, rimossa o resa inaccessibile durante la disconnessione.

Acquisisci uno screenshot visibile innocuo e osserva la riga in **Recent saves**. Un segno di spunta verde indica che il caricamento cloud è completato; scegliere la riga completata apre il file in dosya. Gli elementi non riusciti mantengono **Retry now**, quindi riprovali solo quando il nuovo account e la destinazione sono corretti.

## Risultato previsto

Il popup nella barra degli strumenti mostra l’email desiderata, una destinazione **Saving to** accessibile e controlli di acquisizione attivi. Una piccola prova raggiunge quella cartella una sola volta e si apre dalla riga completata in Recent saves.

## Se la riconnessione non termina

**Il popup mostra ancora la pagina di accesso.** Parti dal pulsante attuale **Sign in with dosya**, non da un vecchio segnalibro di consenso o da una scheda di callback. Un tentativo in attesa è considerato corrente per cinque minuti; dopo averne abbandonato uno, attendi che scada e ricomincia dal popup.

**La pagina di consenso indica Questo link è incompleto.** Chiudila. I valori necessari di stato e callback provengono dall’estensione, quindi un indirizzo copiato non può essere corretto manualmente.

**La pagina indica Too many requests.** L’autorizzazione consente 10 tentativi in 15 minuti per una sessione web. Smetti di premere ripetutamente il pulsante e riprova dopo che l’intervallo è trascorso.

**Al ritorno appare l’account sbagliato.** Apri il menu **Impostazioni** del popup e scegli **Esci**, poi autorizza l’account desiderato. La disconnessione esplicita cancella destinazione, cartelle recenti, acquisizioni in attesa e dati delle cartelle in cache da quell’installazione dell’estensione: gestisci prima il lavoro in attesa che ti serve.

**L’estensione continua a disconnettersi dopo la revoca della sessione.** Nell’app web controlla **Profilo → Sessioni** per la sessione dell’estensione browser. Avvia una nuova autorizzazione dopo aver verificato che la vecchia sessione sia stata revocata intenzionalmente.

## Guide correlate

- [Installare e collegare Save to dosya](/extension/install-and-connect)
- [Scegliere la destinazione dell’estensione browser](/extension/extension-save-folder)
- [Controllare le sessioni attive](/account/sessions)

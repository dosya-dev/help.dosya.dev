---
{
  "articleId": "hc-automation-rotate-api-key",
  "locale": "it",
  "revision": 1,
  "title": "Ruotare una chiave API per un’automazione",
  "summary": "Sostituisci una credenziale di automazione senza interruzioni, prova il nuovo segreto e revoca la vecchia chiave, così le richieste successive avranno l’accesso previsto.",
  "category": "integrations",
  "articleSlug": "automation-rotate-api-key",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Codice sorgente esaminato localmente il 2026-10-14 rispetto a apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/pages/api/me/api-keys/index.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-limits.ts. Il comportamento in produzione per “Ruotare una chiave API per automazione” non è stato verificato; questa revisione è in attesa di pubblicazione. Correzione esaminata localmente nel codice il 2026-10-22 rispetto a apps/web/src/lib/api-keys.ts (emptyDraft e draftFromKey), apps/web/src/lib/api-keys.test.ts, apps/web/src/pages/profile/api.tsx e apps/web/src/pages/profile/shared.tsx. Confermati il percorso Profilo, i limiti di utilizzo vuoti dopo la duplicazione e Non scade mai come valore predefinito; l’immagine storica è stata controllata visivamente e i suoi limiti sono descritti sotto. Nessuna richiesta in produzione.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "ruotare chiave API automazione",
    "automazione Zapier e n8n",
    "assistenza dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "74f0fe8c37f3f05765dd83dcf0b6f95da7a92add1e03e4e9e1531e09949835f6"
}
---
Ruota una chiave API mantenendo attive entrambe le credenziali solo per il tempo necessario a provare la nuova chiave. Le chiavi dosya non si possono modificare e il segreto `dos_…` completo appare una sola volta: salvalo direttamente nel campo cifrato delle credenziali dell’automazione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-light-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" alt="Schema storico in quattro passaggi per la rotazione di una chiave API. Indica Settings e lascia intendere che i limiti vengano copiati. Oggi si usa Profilo → Chiavi API; duplicando le impostazioni i limiti sono vuoti e la scadenza è Non scade mai." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Questo schema storico usa Settings e lascia intendere che i limiti di utilizzo vengano copiati. Segui i passaggi attuali sotto: apri **Profile → API keys**, poi ripristina esplicitamente limiti e scadenza dopo **Duplicate settings**. L’ultimo passaggio revoca ancora la vecchia chiave e verifica la sostituta. <a class="workflow-map-full" href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-light-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/automation-rotate-api-key-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Apri **Profilo → Chiavi API**, espandi la chiave usata dall’automazione e annota **Permesso**, **Protocolli**, **Ambito di accesso**, scadenza, elenco di IP consentiti e orari attivi.
2. Scegli **Duplica le impostazioni** e assegna alla nuova chiave un nome distinto. Controlla permesso, protocolli, ambito di accesso, intervalli IP e orari attivi precompilati. I limiti di utilizzo sono inizialmente vuoti e la scadenza è **Non scade mai**; inserisci nuovamente i limiti e la scadenza desiderati prima di creare la nuova chiave. Riduci l’accesso se all’automazione serve meno.
3. Copia la nuova chiave dalla finestra **è pronta** prima di chiuderla; dosya non può mostrare di nuovo il segreto.
4. Sostituisci la credenziale in Zapier, n8n o nel sistema chiamante, poi esegui una lettura o un caricamento coerente con l’ambito della chiave e verifica che l’operazione riesca.
5. Torna all’elenco delle chiavi e confronta **Ultimo utilizzo**; verifica che la prova abbia usato la nuova chiave e non un risultato nella cache.
6. Espandi la riga della vecchia chiave, scegli **Revoca**, conferma l’eliminazione irreversibile ed esegui ancora la stessa automazione per verificare che funzioni solo con la nuova chiave.

Una chiave revocata viene rifiutata immediatamente dopo la rimozione della sua voce dalla cache; l’interfaccia conferma **Chiave revocata** e avverte che le richieste che la usano ancora verranno rifiutate. Un account gratuito può avere 3 chiavi e ogni account ha un massimo assoluto di 20: se la creazione segnala un limite, revoca prima una chiave inutilizzata. Revocare una chiave `wp_site` scollega anche il sito WordPress: ruota quelle credenziali tramite il collegamento del sito.

## Risultato previsto

La nuova chiave ha le restrizioni previste, l’automazione in produzione funziona con il nuovo segreto salvato e le richieste che usano ancora la vecchia chiave ricevono un rifiuto di autenticazione. Conserva il nuovo segreto nell’archivio credenziali dell’automazione, non nelle note o nei registri delle esecuzioni.

## Guide correlate

- [Collegare Zapier](/integrations/zapier)
- [Collegare n8n](/integrations/n8n-connect)

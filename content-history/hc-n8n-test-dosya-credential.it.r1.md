---
{
  "articleId": "hc-n8n-test-dosya-credential",
  "locale": "it",
  "revision": 1,
  "title": "Verificare una credenziale dosya in n8n",
  "summary": "Crea e verifica in n8n una credenziale API dosya con accesso completo e senza ancoraggio, distingui gli errori di ambito e verifica proprietario della chiave e accesso agli spazi di lavoro.",
  "category": "integrations",
  "articleSlug": "n8n-test-dosya-credential",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/package.test.mts, apps/n8n/test/transport.test.mts e apps/web/src/components/api-keys/create-key-dialog.tsx. Il comportamento in produzione per “Test an n8n Dosya credential” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "n8n verifica credenziale dosya",
    "dettagli funzionamento flusso n8n",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9644675e69bb8f452ebd21b4924e1754f8e9d01be59e287f12d5b2580d4626ef"
}
---
La credenziale n8n memorizza un campo segreto chiamato **API Key** e lo invia come token Bearer a `https://api.dosya.dev`. Il test chiama `GET /api/me`; anche una risposta HTTP riuscita può non soddisfare la regola se la chiave è di sola lettura.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" alt="Flusso in quattro passaggi: crea una chiave API per n8n, copia il segreto mostrato una sola volta, verifica la credenziale API dosya.dev e controlla l’elenco degli spazi di lavoro." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flusso in quattro passaggi: crea una chiave API per n8n, copia il segreto mostrato una sola volta, verifica la credenziale API dosya.dev e controlla l’elenco degli spazi di lavoro. <a class="workflow-map-full" href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-test-dosya-credential-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. In dosya apri **Profilo → Chiavi API** e scegli **Crea una chiave API**. Assegna alla chiave un’etichetta che identifichi questa istanza n8n.
2. Scegli **Accesso completo**, abilita l’uso REST/API e lascia vuoto l’ancoraggio alla cartella. Vincola la chiave a uno spazio di lavoro se il flusso non deve raggiungere gli altri spazi del proprietario della chiave.
3. Genera la chiave e copia una sola volta il segreto completo. Non inserire la password dosya in n8n.
4. Nella sezione Credentials di n8n, crea **dosya.dev API**, incolla il segreto in **API Key** ed esegui **Verifica connessione**.
5. Considera **This key is read-only. Uploads, folders and share links need a key with Full access scope.** un test della credenziale non riuscito per questo pacchetto, anche se `/api/me` era leggibile.
6. Aggiungi un nodo dosya, scegli la credenziale e apri un elenco degli spazi di lavoro. Verifica che lo spazio desiderato compaia prima di salvare il flusso di produzione.

Una chiave di solo caricamento non supera il test autenticato `/api/me`. Una chiave ancorata a una cartella non è adatta a questo nodo REST e restituisce una spiegazione 403 che invita a crearne una senza ancoraggio. Revoca o scadenza invalidano le richieste successive anche se n8n conserva la credenziale.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Riferimento per verificare una credenziale dosya in n8n: panoramica dell’integrazione n8n di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per verificare una credenziale dosya in n8n: panoramica dell’integrazione n8n di dosya. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

n8n accetta la credenziale, il nodo dosya può caricare lo spazio di lavoro desiderato e le scritture restano limitate dal vincolo della chiave sullo spazio e dai permessi del membro. Il segreto resta mascherato nell’interfaccia della credenziale.

**dosya.dev did not accept the API key** indica un valore digitato male, scaduto o revocato. Un messaggio sull’ambito richiede una nuova chiave con accesso completo; cambiare solo il nome della credenziale n8n non modifica i permessi.

## Guide correlate

- [Collegare dosya a n8n](/integrations/n8n-connect)
- [Creare un flusso n8n](/integrations/n8n-workflow)

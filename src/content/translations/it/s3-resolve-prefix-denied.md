---
{
  "articleId": "hc-s3-resolve-prefix-denied",
  "locale": "it",
  "revision": 1,
  "title": "Risolvere un accesso negato a un prefisso S3",
  "summary": "Confronta bucket e prefisso relativo con lo spazio di lavoro o la cartella di ancoraggio della chiave API, i permessi del ruolo e la lettura prima di ampliare l’accesso in sicurezza.",
  "category": "integrations",
  "articleSlug": "s3-resolve-prefix-denied",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Revisione locale di “Risolvere un accesso negato a un prefisso S3” rispetto all’implementazione rilasciata il 2026-10-14: `apps/web/src/components/api-keys/create-key-dialog.tsx`, `apps/api/src/pages/s3/[...path].ts`, `apps/api/src/lib/s3/operations/list-objects.ts`, `apps/api/src/lib/s3/operations/put-object.ts`. L’interfaccia di produzione è instradata da `apps/web/src/router.tsx` e dai relativi gestori API; non sono descritti comportamenti non rilasciati.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "risolvere accesso negato prefisso s3",
    "dettagli affidabilità connessione compatibile S3",
    "guida dosya",
    "integrazione archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "ac84db25ed4e4d886d07b3c3a16e0b189cfbc17c667201f3f4a6f15e2b76c103"
}
---
L’ambito di accesso S3 è l’intersezione tra interfaccia, permessi, spazio di lavoro e cartella di ancoraggio della chiave API; ruolo del membro; condizioni IP e orari attivi; limiti d’uso. Le chiavi esistenti non si possono modificare per ampliare questa intersezione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" alt="Mappa S3 in quattro passaggi: abbina il bucket allo spazio di lavoro vincolato alla chiave usando l’ID esatto wks_…. Risolvi la chiave richiesta rispetto alla cartella di ancoraggio. Per l’elenco usa permessi di lettura o completi; anche il ruolo del membro deve consentire la lettura. Per ampliare l’accesso duplica le impostazioni, senza ampliare la vecchia chiave." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La mappa mostra come risolvere l’accesso negato a un prefisso S3: abbina il bucket allo spazio di lavoro vincolato alla chiave usando l’ID esatto wks_…; risolvi la chiave richiesta rispetto alla cartella di ancoraggio; per l’elenco usa permessi di lettura o completi e verifica che anche il ruolo del membro consenta la lettura; infine, se serve ampliare l’accesso, duplica le impostazioni senza modificare la vecchia chiave. <a class="workflow-map-full" href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Espandi la chiave in **Profilo → Chiavi API** e leggi i valori **Protocolli**, **Spazio di lavoro** e l’eventuale **Cartella**. La cartella di ancoraggio è presentata come radice S3, quindi le chiavi degli oggetti sono relative a essa.

Tra i rifiuti comuni ci sono **This API key is pinned to a different workspace**, **This API key’s anchor folder is no longer available**, **This role cannot list files** e **API key scope 'upload' cannot list files**.

## Passaggi

1. Confronta il bucket configurato con l’ID dello spazio di lavoro vincolato alla chiave e correggi il client se indica un altro spazio di lavoro o un nome visualizzato.
2. Rimuovi dal prefisso richiesto il percorso superiore alla cartella di ancoraggio; per una chiave ancorata a `Projects`, richiedi `2026/report.pdf`, non `Projects/2026/report.pdf`.
3. Verifica che la cartella di ancoraggio esista ancora e non sia nel cestino e che l’attuale limitazione del membro comprenda ancora l’ancoraggio della credenziale.
4. Abbina l’operazione ai permessi della chiave: usa lettura o accesso completo per elencare e caricamento o accesso completo per nuovi oggetti.
5. Controlla che il ruolo del membro consenta S3, accesso ai file per l’elenco, caricamento per scrivere e creazione di cartelle per i segmenti mancanti del prefisso.
6. Se serve davvero un ambito più ampio, usa **Duplica le impostazioni**, scegli il limite minimo necessario per spazio di lavoro o cartella, genera e attiva le credenziali S3, poi riprova prima di revocare la vecchia chiave.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Riferimento per risolvere l’accesso negato a un prefisso S3: pagina panoramica dell’accesso compatibile con S3 di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per risolvere l’accesso negato a un prefisso S3: pagina panoramica dell’accesso compatibile con S3 di dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il client opera nel sottoalbero autorizzato dello spazio di lavoro senza ottenere accesso ai livelli superiori. Per un ancoraggio diverso serve una nuova chiave, perché le chiavi dosya si creano e revocano senza poter modificare l’ambito di accesso.

Se servono solo scritture, una chiave di solo caricamento può essere corretta anche se l’elenco resta negato. Verifica l’oggetto creato nell’app web dosya o con un’altra identità autorizzata alla lettura invece di ampliare la credenziale di caricamento solo per conferma.

## Guide correlate

- [Connettersi con strumenti compatibili con S3](/integrations/s3-connect)
- [Risolvere i problemi di accesso S3](/troubleshooting/s3)

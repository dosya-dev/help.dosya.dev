---
{
  "articleId": "hc-lightroom-choose-workspace",
  "locale": "it",
  "revision": 1,
  "title": "Scegliere uno spazio di lavoro per la pubblicazione Lightroom",
  "summary": "Collega un catalogo Lightroom Classic allo spazio di lavoro dosya corretto, verifica il codice del dispositivo e soddisfa i permessi di caricamento, cartelle e condivisione.",
  "category": "integrations",
  "articleSlug": "lightroom-choose-workspace",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice esaminato localmente il 2026-10-14 rispetto a apps/web/src/pages/connect/lightroom.tsx, apps/api/src/pages/api/lightroom/connect/decide.ts, apps/api/src/lib/lightroom/connect.ts, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaPluginInfoProvider.lua. Il comportamento in produzione per “Scegliere uno spazio di lavoro per la pubblicazione Lightroom” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "scegliere spazio di lavoro Lightroom",
    "configurazione Lightroom Classic",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "19b67ae9dec57f9a8b809b2266de38f39a6f999cba0d89f707de01f8bd4b28dd"
}
---
Lo spazio di lavoro si sceglie nella pagina di approvazione dosya nel browser, non nelle impostazioni di pubblicazione dopo la connessione. La chiave API Lightroom risultante è vincolata all’intero spazio di lavoro e non può essere modificata; riconnettiti per sceglierne un altro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: scegli Connect in Lightroom e mantieni visibile il codice corrispondente. Accedi normalmente e confronta i codici del browser e di Lightroom. Scegli il valore esatto di Publish galleries to workspace. Dopo Allow torna a Lightroom o chiudi la scheda mentre le verifiche continuano." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Scegli Connect in Lightroom e mantieni visibile il codice corrispondente” e termina con “Dopo Allow torna a Lightroom o chiudi la scheda mentre le verifiche continuano”. <a class="workflow-map-full" href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. In Lightroom Classic scegli **Collega**, mantieni visibile il codice `XXXX-XXXX` e lascia che il plugin apra la pagina di approvazione dosya.
2. Accedi come titolare dell’account e confronta il codice del browser con quello di Lightroom; rifiuta la richiesta se il link è stato fornito da qualcun altro.
3. In **Pubblica gallerie nello spazio di lavoro**, scegli lo spazio di lavoro esatto; quello attivo in dosya è preselezionato se disponibile, altrimenti viene usata la prima appartenenza.
4. Conferma che il tuo ruolo senza confinamento abbia i permessi **upload_files**, **create_folders** e **create_share_links**, poi scegli **Consenti**.
5. Leggi **Torna a Lightroom Classic**. Dopo **Consenti**, torna a Lightroom oppure chiudi la scheda; il plugin verifica indipendentemente ogni 3 secondi e salva la chiave approvata e il nome dello spazio di lavoro.
6. In File → Plug-in Manager scegli la verifica della connessione, poi conferma che i nomi di utente e spazio di lavoro collegati siano corretti.

La richiesta scade dopo 600 secondi e usa un codice leggibile di 8 caratteri; scegli di nuovo **Collega** per ottenerne uno nuovo. Un elenco vuoto mostra **You have no workspace to publish to**. Gli account gratuiti possono avere 3 chiavi API e tutti gli account 20; se raggiungi il limite, il messaggio invita a revocare una chiave inutilizzata in **Impostazioni → Chiavi API**. Per cambiare spazio di lavoro in seguito devi disconnettere e riconnettere.

## Risultato previsto

Il plugin salva una chiave chiamata `Lightroom Classic: <device>` e mostra lo spazio di lavoro scelto. La pubblicazione può creare cartelle, caricare file e creare link di galleria solo entro i permessi dello spazio di lavoro scelto.

## Guide correlate

- [Creare e gestire chiavi API](/developers/api-key)
- [Scegliere un’app dosya](/account/choose-app)

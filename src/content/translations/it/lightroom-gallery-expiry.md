---
{
  "articleId": "hc-lightroom-gallery-expiry",
  "locale": "it",
  "revision": 1,
  "title": "Impostare la scadenza di un link alla galleria Lightroom",
  "summary": "Imposta la scadenza di un link alla galleria Lightroom da zero a 365 giorni, considera i limiti dello spazio di lavoro e verifica la data effettiva del server dopo il salvataggio.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-expiry",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/expiry.ts, apps/api/src/lib/share/settings.ts il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "scadenza galleria Lightroom",
    "opzioni galleria Lightroom",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "70a5102f6c214d8c2fbe38e18575ab3d83ed67bc80d2610d05e1268618e9a70c"
}
---
**Link expires after** accetta un numero intero da 0 a 365. Zero richiede un link senza scadenza, ma un limite dello spazio di lavoro o del piano può sostituire la richiesta con una data precedente del server.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per impostare la scadenza: apri Edit Gallery della raccolta e annota l’URL di condivisione attuale prima delle modifiche. Salva il valore scelto in Lightroom e aggiorna solo se cambiato. Annota la data abbreviata dalle regole come scadenza reale. Verifica la scadenza effettiva in dosya e sostituisci l’eventuale URL ricollegato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Apri Edit Gallery della raccolta e annota l’URL di condivisione attuale prima delle modifiche” e termina con “Verifica la scadenza effettiva in dosya e sostituisci l’eventuale URL ricollegato”. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Apri **Edit Gallery** per la raccolta dosya desiderata e annota il link attuale prima di cambiarne la durata.
2. Inserisci un numero intero da 1 a 365 per quel numero di giorni oppure 0 per richiedere **Mai**. Lightroom limita il valore della raccolta a questo intervallo.
3. Salva la finestra. Per una galleria esistente, il plugin invia il nuovo valore relativo in giorni solo se diverso dall’ultima impostazione applicata.
4. Leggi eventuali avvisi: `dosya set the link to expire on YYYY-MM-DD instead of never (your plan's limit).` indica che il server ha modificato una richiesta di zero giorni.
5. Per una richiesta finita abbreviata, annota il valore `YYYY-MM-DD` riportato da `sooner than the N days asked for (your plan's limit)` come scadenza effettiva.
6. Apri o esamina il link in dosya e verifica quella data. Dopo la scadenza, il vecchio URL dovrebbe smettere di funzionare; una pubblicazione successiva può creare e segnalare un nuovo link.

**Tempistica.** Il server calcola una scadenza relativa dal momento in cui accetta l’aggiornamento. Salvare lo stesso numero già applicato non prolunga continuamente il link a ogni altra modifica della raccolta.

**Il ricollegamento cambia l’indirizzo.** Quando una condivisione manca, è revocata o scaduta, la pubblicazione può crearne una sostitutiva e mostra `The gallery's old link was revoked or had expired, so it has a new link: <url>`; aggiorna di conseguenza i messaggi ai destinatari.

## Risultato previsto

La galleria riporta la scadenza effettiva consentita dalle regole, il link attuale funziona fino a quella data e l’eventuale data abbreviata dal server viene annotata dall’avviso di Lightroom.

## Guide correlate

- [Pubblicare una galleria Lightroom](/integrations/lightroom-publish-gallery)
- [Proteggere una condivisione con password](/sharing/password-link)

---
{
  "articleId": "hc-lightroom-gallery-password",
  "locale": "it",
  "revision": 1,
  "title": "Proteggere una galleria Lightroom con password",
  "summary": "Imposta una password di almeno otto caratteri al netto degli spazi iniziali e finali su una galleria Lightroom, verifica l’applicazione immediata e le regole dello spazio di lavoro.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-password",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/update.ts il 2026-10-14. Il comportamento in produzione non è stato interrogato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "password galleria Lightroom",
    "opzioni galleria Lightroom",
    "assistenza dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "61a5e5e8148d314dfcf8054131be8161da2e5d6619c227e79c2a11df22e0d832"
}
---
Una password della galleria protegge il link cliente esistente. Lightroom rimuove gli spazi iniziali e finali prima di confrontare i due valori e verificarne la lunghezza minima; la password salvata deve contenere almeno otto caratteri dopo la rimozione.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" alt="Schema Lightroom in quattro passaggi: apri Edit Gallery della raccolta e trova i controlli della password. Correggi valori troppo brevi o diversi, usando almeno otto caratteri senza spazi esterni. Prova la password in un browser privato, evitando sessioni in cache. Condividi il segreto separatamente e verifica la rimozione in una nuova sessione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema inizia con “Apri Edit Gallery della raccolta e trova i controlli della password” e termina con “Condividi il segreto separatamente e verifica la rimozione in una nuova sessione”. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-password-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Fai clic destro sulla raccolta dosya pubblicata desiderata, scegli **Edit Gallery** e trova la riga **Password** in **dosya gallery**.
2. Scegli **Set password...**. Inserisci lo stesso valore in **Password:** e **Confirm:**; usa almeno otto caratteri esclusi gli spazi iniziali e finali.
3. Correggi `The password needs at least 8 characters.` o `The two passwords do not match.` prima di tornare alla finestra della raccolta.
4. Conferma che lo stato indichi `Password set. Applied right away when you save (or on the first publish).`, poi salva **Edit Gallery**.
5. Apri la galleria in un browser privato e inserisci la password senza spazi iniziali e finali. Le sessioni già autenticate possono nascondere la richiesta, quindi una sessione pulita è la prova decisiva.
6. Condividi la password tramite un canale separato. Per rimuoverla in seguito, scegli **Rimuovi password**, salva e verifica lo stato e una nuova sessione privata.

**Gestione del segreto.** Il testo in chiaro in attesa si trova nell’archivio password di Lightroom, mentre le impostazioni della raccolta conservano un riferimento non segreto e un numero seriale. Quando dosya accetta la modifica, il plugin segna quel seriale come applicato e cancella il valore della password in attesa.

**Regole dello spazio di lavoro.** Uno spazio che impone password alle condivisioni rifiuta la rimozione della password con `This workspace requires a password on all share links`. Un aggiornamento non riuscito appare come `Gallery settings were not updated: ...`; resta valida la protezione precedente.

## Risultato previsto

Una nuova sessione privata non può aprire la galleria senza la password accettata, lo stesso link si apre dopo l’inserimento corretto e Lightroom non conserva più un valore in attesa dopo l’applicazione.

## Guide correlate

- [Pubblicare una galleria Lightroom](/integrations/lightroom-publish-gallery)
- [Proteggere una condivisione con password](/sharing/password-link)

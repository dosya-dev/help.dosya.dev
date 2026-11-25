---
{
  "articleId": "hc-lightroom-gallery-missing-online",
  "locale": "it",
  "revision": 1,
  "title": "Ripristinare una galleria Lightroom non disponibile online",
  "summary": "Diagnostica un URL di galleria Lightroom che non si apre, distingui dati della galleria mancanti da una condivisione non valida e pubblica una volta per ripristinare il collegamento.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-missing-online",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verificato rispetto a apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua il 2026-10-14. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "lightroom galleria non disponibile online",
    "problemi di connessione e pubblicazione Lightroom",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "608b486ee3d4398ae5271b20990c062b8c41b52b4cd8316ca93bfbb354b271ba"
}
---
Lightroom conserva sia un ID remoto della galleria sia un URL pubblico. La pubblicazione può recuperare un record della galleria mancante o sostituire una condivisione mancante, revocata o scaduta, ma i due casi mostrano l’indirizzo corrente in modi diversi.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi per una galleria Lightroom mancante: annota l’apertura non riuscita, distingui dati mancanti da una condivisione non valida, pubblica una volta, poi copia o apri il link corrente e provalo in privato." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lo schema distingue la ricreazione della galleria mancante dal ripristino di una condivisione non valida, poi recupera l’indirizzo corrente con <strong>Copy gallery link</strong> o <strong>Open dosya gallery</strong>. <a class="workflow-map-full" href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Scegli la raccolta pubblicata dosya e usa **Library → Plug-in Extras → Open dosya gallery**. Se Lightroom chiede di pubblicare prima, la raccolta non ha un URL remoto salvato.
2. Esegui **Check connection** in **File → Plug-in Manager → dosya.dev**. Ricollega se compare `dosya connection expired or was revoked. Reconnect in File > Plug-in Manager.`
3. Controlla la galleria o la sua cartella in dosya. Stabilisci se manca il record della galleria o se manca, è revocata o è scaduta solo la condivisione.
4. Torna a Lightroom e fai clic una volta su **Publish**. Se l’ID remoto della galleria risulta non trovato, il plugin crea o recupera una galleria usando il riferimento di origine stabile e nomi di cartella che evitano conflitti, poi registra in Lightroom l’ID e l’URL restituiti.
5. Segui il caso che si è verificato. Per una galleria esistente con condivisione mancante, revocata o scaduta, leggi `The gallery's old link was revoked or had expired, so it has a new link: <url>`. Se manca il record della galleria, non attendere quel messaggio: dopo la pubblicazione usa **Library → Plug-in Extras → Copy gallery link** o **Open dosya gallery** per recuperare l’indirizzo registrato.
6. Apri il link corrente in privato, verifica elementi e impostazioni di accesso e aggiorna tutti i messaggi ai clienti o i luoghi salvati che contengono ancora un vecchio URL.

**Cosa può riparare la pubblicazione.** Un file cloud mancante o spostato viene caricato di nuovo nella cartella della galleria; le foto non registrate per errore sono contrassegnate per la ripubblicazione. Un rifiuto delle impostazioni della galleria è segnalato a parte e non dimostra un errore nel caricamento delle foto.

**Non basarti sui nomi.** Il riferimento di origine lega una raccolta alla sua galleria. Una cartella con lo stesso nome di un altro catalogo non viene adottata automaticamente e un conflitto può produrre una cartella con suffisso.

## Risultato previsto

La raccolta torna a puntare a una galleria attiva. Una condivisione non valida produce l’avviso di ricollegamento; una galleria ricreata o recuperata mostra l’indirizzo registrato tramite **Copy gallery link** o **Open dosya gallery**. La verifica in un browser privato riesce prima dell’invio ai clienti.

## Guide correlate

- [Collegare Lightroom](/integrations/lightroom-connect-catalog)
- [Pubblicare una galleria Lightroom](/integrations/lightroom-publish-gallery)

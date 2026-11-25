---
{
  "articleId": "hc-image-editor",
  "locale": "it",
  "revision": 1,
  "title": "Modificare un’immagine nell’app web",
  "summary": "Apri l’editor di immagini del browser da un’anteprima dosya, ritaglia o annota l’immagine, salva una nuova versione e risolvi errori di caricamento o salvataggio.",
  "category": "files",
  "articleSlug": "edit-image",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Verifica del codice il 2026-10-15 rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, al flusso della sessione di caricamento e a src/pages/image-editor.astro. L’editor non è stato usato con file di produzione.",
  "related": [
    "hc-media-preview",
    "hc-version-history",
    "hc-preview-image-load-failure",
    "hc-web-command-search"
  ],
  "keywords": [
    "editor immagini online",
    "modificare immagine nello spazio cloud",
    "ritagliare immagine online",
    "annotare immagine",
    "cronologia versioni immagine",
    "editor foto nel browser"
  ],
  "sourceRevision": 1,
  "sourceHash": "ab35c273347481f8556fda491eea5892b60adcd3a112fcfc5f27abdbf9fd87fb"
}
---
dosya può modificare un’immagine supportata dall’anteprima web senza doverla scaricare e ricaricare. L’editor include ritaglio, rotazione, ridimensionamento, annotazioni, disegno, filtri, regolazioni, adesivi e cornici. Un salvataggio riuscito carica il risultato come **nuova versione dello stesso file**.

L’anteprima web offre **Modifica** per nomi PNG, JPG/JPEG, GIF, WebP, AVIF, BMP, SVG, ICO, HEIC e HEIF. La decodifica effettiva dipende comunque dal browser e dai byte del file. TIFF e DNG non si aprono tramite questo editor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/image-editor-workflow-map-2026-10-15.webp" alt="Schema di modifica delle immagini sul web: dall’apertura dell’anteprima del file alla verifica della nuova versione nei dettagli." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Controlla il nome del file, apporta una modifica visiva limitata e verifica la nuova versione prima di condividerla o eliminare revisioni precedenti. <a class="workflow-map-full" href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-light-href="/screenshots/image-editor-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/image-editor-workflow-map-2026-10-15-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi: modifica e salva un’immagine

1. Apri **File**, scegli spazio di lavoro e cartella desiderati, poi scegli l’immagine per aprirne l’anteprima.
2. Controlla nome completo e versione corrente nel visualizzatore prima di scegliere **Modifica** nella barra superiore.
3. Attendi che il pannello dell’editor carichi il file, poi usa il comando pertinente per ritaglio, rotazione, annotazione, filtro, regolazione, adesivo o cornice.
4. Esamina l’intera immagine a uno zoom adeguato e annulla eventuali modifiche accidentali prima di elaborarla.
5. Usa una sola volta l’azione di salvataggio o elaborazione dell’editor, poi attendi **Salvato — Immagine salvata come nuova versione.**
6. Apri la scheda **Versioni** nei dettagli, scegli la voce più recente e confrontala con la versione precedente prima di distribuire il file modificato.

## Salvataggio e conservazione

Il salvataggio crea una sessione di caricamento per l’ID del file esistente e invia i byte dell’immagine elaborata come nuova versione. Il nome resta associato allo stesso record. Link e posizione nello spazio di lavoro continuano quindi a puntare a quel file mentre cambia l’anteprima più recente.

Il salvataggio non cancella subito i byte precedenti. Usa **Versioni** per esaminare o ripristinare una voce precedente. La conservazione segue la policy dell’account: per impostazione predefinita restano le dieci versioni più recenti; il piano gratuito conserva la cronologia per sette giorni, mentre la policy attuale dei piani a pagamento non ha limiti di tempo. I limiti di spazio e caricamento valgono anche per i nuovi byte elaborati.

Se esci dall’editor con la X prima dell’elaborazione, le modifiche non salvate vengono scartate. Se sono importanti, salvale prima di uscire oppure annota le impostazioni necessarie a riprodurle.

## Risoluzione dei messaggi specifici

**Editor non disponibile — Editor di immagini non disponibile.** Ricarica la pagina una volta e riapri il file. Se il messaggio dettagliato menziona un errore di caricamento o uno stato HTTP, conservalo per l’assistenza. Verifica che l’estensione sia nell’elenco supportato e che l’account attuale possa leggere l’originale.

**Impossibile caricare — Impossibile avviare il caricamento.** Il risultato elaborato non ha iniziato a salvarsi. Controlla permesso di caricamento, spazio disponibile, policy dello spazio di lavoro e il blocco del file prima di riprovare.

**Impossibile salvare. — Impossibile salvare.** Se possibile lascia aperto l’editor, verifica connessione e spazio disponibile, poi riprova solo dopo aver confermato che non sia comparsa una nuova versione. Ripetere un salvataggio già completato può crearne un’altra.

**La nuova anteprima sembra invariata.** Apri **Versioni** e confronta il numero di versione. Aggiorna l’anteprima se la nuova voce esiste ma sono ancora visibili pixel in cache.

## Risultato previsto

I pixel modificati appaiono nell’anteprima più recente, Versioni contiene una nuova voce numerata e l’immagine precedente resta disponibile per confronto o ripristino finché la conservazione lo consente.

## Domande frequenti

### La modifica crea un file separato?

No. L’immagine elaborata diventa una nuova versione del file esistente. Se ti servono due file con nomi indipendenti, crea prima una copia.

### Posso ripristinare l’immagine originale?

Sì, finché la versione resta nella policy di conservazione dell’account. Controlla la revisione specifica in Versioni prima di ripristinarla.

## Guide correlate

- [Usare i comandi di anteprima per immagini, audio e video](/files/media-preview-controls)
- [Usare la cronologia e ripristinare una versione precedente](/files/version-history)
- [Risolvere un’anteprima immagine che non si carica](/files/preview-image-load-failure)
- [Aprire la ricerca globale con Command-K o Ctrl-K](/files/search-with-command-k)


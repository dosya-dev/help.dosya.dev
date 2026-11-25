---
{
  "articleId": "hc-desktop-duplicates-review",
  "locale": "it",
  "revision": 1,
  "title": "Esaminare i file duplicati nell’app desktop",
  "summary": "Esamina i gruppi con contenuto identico per percorso, età, numero di copie e byte recuperabili prima di scegliere quali file cloud conservare in ogni spazio di lavoro.",
  "category": "desktop",
  "articleSlug": "desktop-duplicates-review",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminati raggruppamento e visibilità dei duplicati in `apps/desktop/src/renderer/pages/DuplicatesPage.tsx`, `renderer/lib/duplicates.ts` e API `duplicates.ts`/`lib/duplicates/group.ts` il 2026-10-14. Lo stato della scansione in produzione non è stato campionato.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "esaminare duplicati desktop",
    "mappa duplicati e contenuti multimediali desktop",
    "assistenza dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "cafb083de791f234c616ad05bfb1dd972889415cc5767b13c622c29b290ffa1b"
}
---
Apri **Duplicati** per esaminare i file attivi con lo stesso hash di contenuto. Il raggruppamento confronta il contenuto, non il nome: un gruppo può contenere file con nomi diversi, mentre file omonimi con byte diversi restano separati.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp" alt="Procedura per esaminare gruppi dal contenuto identico, percorsi delle cartelle, indicatori dei più recenti e byte recuperabili." width="1200" height="675" loading="lazy" decoding="async" /></a>
  <figcaption>Esamina ogni gruppo dal contenuto identico e apri i link alle cartelle prima di scegliere la copia da conservare. <a href="/screenshots/desktop-duplicates-review-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

## Prima di iniziare

- Scegli lo spazio di lavoro corretto. I risultati non combinano mai file di spazi diversi.
- Serve accesso alla pagina dei file. I membri limitati a una cartella vedono solo i duplicati nel sottoalbero autorizzato; gli elementi nascosti non visibili vengono rimossi prima di formare i gruppi.
- Attendi che l’indicazione di scansione si stabilizzi prima di concludere che lo spazio è pulito. Il calcolo degli hash legge il contenuto e termina in modo asincrono.
- Considera il contesto aziendale, legale o operativo. Byte identici non significano che due percorsi abbiano lo stesso scopo.

## Procedura

1. Scegli **Duplicati** nella navigazione desktop. Il sottotitolo indica **File identici per contenuto, non per nome**.
2. Se il banner dice **Scansione di N file in corso. L’elenco si aggiornerà man mano.**, lascia aperta la pagina. L’app desktop aggiorna ogni **15 secondi** finché restano candidati in attesa.
3. Leggi il riepilogo: **N gruppi duplicati · X recuperabili**. Il totale recuperabile presuppone di conservare una copia per ogni gruppo dal contenuto identico. I gruppi sono ordinati per quantità recuperabile decrescente e la pagina mostra al massimo **100 gruppi**, anche se i totali coprono tutti i risultati.
4. In ogni scheda confronta numero di copie e byte recuperabili. Le copie sono ordinate dalla più recente; la prima porta il badge **più nuovo**. Più recente indica la data di creazione, non la correttezza o la cartella preferita.
5. Scegli un percorso mostrato come **Radice dello spazio di lavoro** per aprire il file nel pannello dettagli di File. Verifica nome, autore del caricamento, percorso e uso previsto prima di selezionare la casella.
6. Se appropriato, scegli **Tutti tranne il più recente**. Vengono selezionate tutte le copie dopo la più recente in ogni gruppo mostrato. Esamina ogni riga selezionata; usa **Pulisci** per annullare la selezione senza modificare i file.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Interfaccia desktop dosya per aprire Duplicates nello spazio attivo ed esaminare le posizioni dei file." width="1200" height="630" loading="lazy" decoding="async" /></a>
  <figcaption>Verifica lo spazio di lavoro attivo nell’interfaccia desktop: i gruppi sono limitati ai file lì visibili al membro. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption>
</figure>

I file oltre **256 MiB** sono indicati come troppo grandi dall’attuale scanner e non vengono sottoposti a hash in questa versione. Il calcolo dell’hash viene tentato al massimo **3 volte** per file. Questi limiti possono spiegare perché file che ritieni identici non compaiono insieme.

## Risultato previsto

Ogni scheda visibile contiene due o più file attivi con lo stesso hash di contenuto e mostra le loro cartelle, età e la quantità recuperabile calcolata. La selezione contiene solo copie esaminate personalmente. Nessun file cambia finché non usi **Elimina** e confermi la finestra del cestino.

Uno stato **Nessun duplicato** significa che al momento non viene restituito alcun gruppo dal contenuto identico nell’ambito visibile al membro. La scansione dei duplicati richiede un’attivazione volontaria per ogni spazio di lavoro, ma la pagina desktop non mostra il flag API `scan_enabled`; una scansione disabilitata può quindi apparire come risultato vuoto. Se la scansione è in attesa, disabilitata, ha esaurito i tentativi o ha saltato un file oltre il limite di hash, il risultato vuoto non prova che tutti gli oggetti salvati siano stati confrontati.

## Risoluzione dei problemi

**La pagina indica Impossibile cercare i duplicati.** Scegli **Riprova**. Verifica che lo spazio di lavoro esista ancora, la sessione sia attiva e il ruolo abbia accesso ai file.

**Una copia nascosta non compare.** L’API applica le stesse regole di visibilità degli elementi nascosti di File prima del raggruppamento. Chiedi a un amministratore autorizzato di verificarla; la pagina duplicati non rivela percorsi nascosti.

**La selezione di tutte tranne la più recente conserva la copia sbagliata.** Scegli **Pulisci**, poi seleziona le singole righe. L’indicatore della più recente si basa su `created_at`, con l’ID solo come spareggio stabile.

**Il riepilogo supera ciò che appare.** Vengono restituiti solo i primi 100 gruppi ordinati per byte recuperabili. Pulisci i gruppi esaminati e aggiorna per vedere i risultati successivi.

## Guide correlate

- [Esaminare i duplicati esatti](/files/review-duplicates)
- [Ripristinare file eliminati](/files/restore-deleted)

---
{
  "articleId": "hc-map-missing-photo",
  "locale": "it",
  "revision": 2,
  "title": "Risolvi il problema di una foto che non compare sulla mappa",
  "summary": "Scopri perché una foto non compare su Mappa controllando scansione, metadati GPS, origine approssimativa del caricamento, filtri, blocchi, elementi nascosti, eliminazione e aggiornamento.",
  "category": "files",
  "articleSlug": "map-missing-photo",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx e apps/mobile/app/map.tsx. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "foto mancante mappa",
    "procedura mappa foto",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b33bff0043e58d52091aba6ae4224ccf8103761074db095aeffb4479b839709"
}
---
Una foto compare su Mappa solo se dosya dispone di una posizione utilizzabile e l’utente corrente può visualizzarne il segnaposto. Controlla nell’ordine metadati, elaborazione, visibilità e filtri.

<figure class="help-screenshot"><a href="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp"><img src="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp" alt="Schermata scura con quattro passaggi: Map, controllo dei dettagli della foto, conferma dei metadati e aggiornamento per una foto mancante." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Le schede visibili guidano dalla mappa attiva ai dettagli dell’elemento, alla conferma dei metadati di posizione e alla vista riaperta dopo l’elaborazione. <a href="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Origine di un segnaposto**

dosya può usare coordinate GPS EXIF incorporate nell’immagine o un’origine approssimativa registrata al caricamento. L’origine approssimativa può indicare un gateway di rete o una VPN invece del luogo dello scatto. Se la registrazione dell’origine del caricamento era disattivata e il file non contiene GPS EXIF, dosya non ha una posizione da cui creare il segnaposto.

## Passaggi

1. Trova la foto esatta in **File** e verifica che non sia nel cestino. Annota nome, cartella, ora di caricamento, stato di blocco e se il membro corrente può aprirla.
2. Apri **Mappa** nel browser. Se l’intestazione mostra **Scansione…**, attendi la fine della scansione delle posizioni e aggiorna. Un’immagine appena elaborata potrebbe non comparire nei risultati già visualizzati.
3. Cancella i filtri per cartella, **Da** e **A**. Poi verifica separatamente **Mostra posizioni approssimative**, perché **Pulisci** non cambia quell’interruttore.
4. Se la foto proviene da una fotocamera, controlla i metadati GPS nell’originale. Una copia ridimensionata, esportata o privata dei metadati per privacy può aver perso le coordinate EXIF anche se l’originale le conserva.
5. Controlla l’accesso come membro interessato. I segnaposto dei file eliminati, nascosti e bloccati sono esclusi e un limite di radice assegnata può escludere una cartella prima dell’applicazione dei filtri della mappa.


**Interpreta lo stato vuoto**

**Nessuna foto geolocalizzata** indica che non restano segnaposto visibili né scansioni in sospeso. **Nessun file o cartella con dati di posizione** insieme a **Ricerca della posizione nei file in corso…** indica che l’elaborazione è ancora in attesa. **Nessun segnaposto** con il messaggio sulla posizione approssimativa indica che l’interruttore nasconde tutti i risultati attuali.

La mappa su dispositivo mobile non mostra il pannello con i filtri per cartella e data disponibile nel browser e può riutilizzare una risposta per un massimo di cinque minuti. Riaprila dopo la scansione del server o verifica prima nel browser. Mostrare la posizione non riscrive la foto e disattivare i segnaposto approssimativi cambia solo la vista corrente.

## Risultato previsto

La foto compare dopo l’elaborazione se ha GPS EXIF o una posizione di origine del caricamento consentita, supera i filtri attivi ed è visibile e sbloccata per il membro.

## Guide correlate

- [Esplora i file sulla mappa](/files/file-map)
- [Visualizza l’anteprima dei file](/files/preview-files)

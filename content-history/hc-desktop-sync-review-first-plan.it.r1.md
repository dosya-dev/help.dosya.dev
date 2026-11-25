---
{
  "articleId": "hc-desktop-sync-review-first-plan",
  "locale": "it",
  "revision": 1,
  "title": "Verificare il piano della prima sincronizzazione desktop",
  "summary": "Controlla cartelle, modalità, conflitti, esclusioni e stima delle cartelle grandi prima di iniziare; dosya non mostra un elenco simulato delle operazioni previste.",
  "category": "desktop",
  "articleSlug": "desktop-sync-review-first-plan",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-15 rispetto a apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/folder-estimate.ts e apps/desktop/src/main/sync/planner.ts; la procedura guidata rilasciata in produzione non è stata riprovata.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "verifica piano prima sincronizzazione desktop",
    "pianificazione sincronizzazione desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 6,
  "sourceHash": "f4162c94e71b965f3f206e55bfd12db0a064716ac47a38612e9c5f78f7a3670f"
}
---
dosya non ha una schermata di simulazione che elenchi caricamenti, download, conflitti o eliminazioni previsti. La verifica sicura avviene nella procedura **Aggiungi cartella da sincronizzare**, seguita da un piccolo trasferimento iniziale controllato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: confermare i percorsi delle cartelle, ripetere il comportamento delle eliminazioni, controllare le esclusioni e le prime operazioni in Activity." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Verifica percorsi, comportamento delle eliminazioni ed esclusioni prima che l’avvio della sincronizzazione inizi il lavoro, poi controlla le prime operazioni in Attività. <a class="workflow-map-full" href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-review-first-plan-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Crea una copia di sicurezza dei dati locali importanti e usa una destinazione cloud di cui conosci i contenuti. Prepara una piccola cartella di prova se una coppia completa potrebbe causare trasferimenti o eliminazioni onerosi.

La stima del numero di file e cartelle è indicativa e non prevede i byte. dosya avvisa quando rileva almeno 50.000 file o la scansione è troncata, poi richiede **Sincronizza comunque**. La stima si ferma dopo 200.000 elementi o cinque secondi, ignora i collegamenti simbolici e non conta le directory illeggibili, quindi i conteggi mostrati possono essere incompleti.

## Procedura

1. In **Aggiungi cartella da sincronizzare**, verifica le voci esatte **Cartella cloud** e **Cartella locale**, incluso se la scelta cloud è **Radice (intero spazio di lavoro)**.
2. Scegli una modalità e ripeti il suo comportamento rispetto alle eliminazioni prima di procedere: **Sincronizzazione completa**, **Carica sul cloud**, **Proteggi e carica**, **Scarica dal cloud** o **Salva localmente**.
3. Se usi **Sincronizzazione completa**, scegli **Tieni entrambe** per file indipendenti sullo stesso percorso oppure **Vince l’ultima modifica** solo se date e ore sono affidabili.
4. Controlla **File e cartelle esclusi** e aggiungi schemi per dati generati, segreti, cache o altri percorsi da escludere.
5. Leggi la stima del numero di file e cartelle; per una scansione grande o troncata, verifica l’albero locale prima di attivare **Sincronizza comunque**.
6. Scegli **Sincronizza** solo per l’ambito controllato, poi usa **Attività** e **Problemi** per esaminare le prime operazioni effettive.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Riferimento per il piano iniziale: scelta della modalità di sincronizzazione desktop dosya per una cartella locale e una destinazione nello spazio di lavoro." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Riferimento per il piano iniziale: scelta della modalità di sincronizzazione desktop dosya per una cartella locale e una destinazione nello spazio di lavoro. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Il pulsante crea la coppia e avvia subito il lavoro. Non c’è un elenco intermedio da approvare: un campione sacrificabile è l’unico modo affidabile per osservare la modalità scelta prima di applicarla a contenuti importanti.

## Risultato previsto

Il campione iniziale segue direzione, regola di eliminazione, strategia dei conflitti ed esclusioni scelte. Attività fornisce la conferma dopo l’avvio, mentre Problemi identifica il lavoro che richiede intervento.

Se la stima sembra troppo piccola per essere plausibile, controlla directory inaccessibili e collegamenti simbolici invece di considerarla un inventario. Annulla la procedura e restringi la radice scelta prima che inizi qualsiasi trasferimento.

## Guide correlate

- [Modalità di sincronizzazione](/desktop/sync-modes)
- [Configurare una cartella sincronizzata](/desktop/sync-folder)

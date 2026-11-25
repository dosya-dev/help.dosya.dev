---
{
  "articleId": "hc-desktop-read-activity-row",
  "locale": "it",
  "revision": 1,
  "title": "Leggere una riga dell’attività di sincronizzazione desktop",
  "summary": "Interpreta date e ore, nomi delle coppie, messaggi grezzi e tempo trascorso in Attività di sincronizzazione desktop, oltre alla vista separata dei trasferimenti.",
  "category": "desktop",
  "articleSlug": "desktop-read-activity-row",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/index.ts e apps/desktop/src/main/sync/types.ts. Non sono stati letti i registri di sincronizzazione in produzione né i dati degli spazi di lavoro dei clienti.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "leggere riga attività sincronizzazione desktop",
    "diagnostica e recupero desktop",
    "guida dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "4a0dd593a887fb07377f05d01e21ca11e99237924715bd18b0980ca7fccb5587"
}
---
Una riga in **Sincronizzazione → Attività** è un messaggio del motore con data e ora, non una ricevuta strutturata del trasferimento. Direzione, byte trasferiti, percentuale e tempo stimato compaiono separatamente in **Panoramica** durante un trasferimento attivo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" alt="Quattro pannelli mostrano Activity vuota, ora locale del registro, colonna della cartella remota o ID coppia e campi più dettagliati dei trasferimenti in Overview." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Leggi Attività per l’ora del registro e l’identità della coppia; usa Panoramica per direzione, byte, velocità o tempo stimato. <a class="workflow-map-full" href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di iniziare**

- Apri **Sincronizzazione** e identifica la coppia o la cartella remota interessata.
- Attività riceve l’elenco globale dei registri recenti; cambiare spazio di lavoro non dimostra che ogni riga visibile appartenga a quello selezionato.

## Passaggi

1. Scegli **Attività**. Se non ci sono voci, la pagina mostra **Nessuna attività di sincronizzazione** e **Le attività appariranno all’avvio della sincronizzazione.**
2. Leggi la prima colonna come ora locale con ore, minuti e secondi. Indica quando il motore ha aggiunto il messaggio, non una ricevuta di completamento del server.
3. Leggi la seconda colonna come nome della cartella remota. Se l’elenco corrente delle coppie non risolve l’ID della coppia nel registro, dosya mostra i primi otto caratteri dell’ID.
4. Leggi il resto come messaggio grezzo del motore. Interpretalo per ciò che dice: la riga non ha campi separati per direzione, avanzamento o stato finale.
5. Usa l’intestazione in tempo reale sopra il registro per le coppie in sincronizzazione. Mostra cartella remota, `statusText` o **Sincronizzazione…** e un cronometro aggiornato ogni secondo.
6. Passa a **Panoramica** per icone di caricamento e download attivi, nomi file, byte trasferiti, conteggi, percentuale, contesto della velocità e tempo stimato. Compaiono al massimo cinque righe di trasferimenti attivi prima di una riga `+N more transferring...`.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Interfaccia Desktop Sync Activity verificata con colonne per ora, identificativo cartella e messaggio." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Ogni riga visibile del registro contiene ora, etichetta della coppia e messaggio del motore; le misure di trasferimento si trovano altrove. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

L’interpretazione corretta associa ora e messaggio grezzo a una coppia senza inventare campi strutturati. Il motore conserva fino a 200 voci di registro, mentre ogni risposta di stato espone le ultime 50.

Se l’avanzamento sembra fermo, confronta l’intestazione in tempo reale e lo stato in Panoramica prima di segnalarlo. Attività può restare silenziosa durante una fase lunga anche mentre il cronometro aggiornato ogni secondo conferma che la coppia è attiva.

## Guide correlate

- [Risolvere i problemi di sincronizzazione desktop](/desktop/sync-issues)
- [Creare una segnalazione di problema desktop](/desktop/desktop-problem-report)

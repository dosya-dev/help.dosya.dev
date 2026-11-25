---
{
  "articleId": "hc-preview-calendar",
  "locale": "it",
  "revision": 1,
  "title": "Visualizza l’anteprima di un file calendario ICS",
  "summary": "Apri un calendario ICS nel visualizzatore web, esplora gli eventi per agenda o mese, controlla date e invitati e scarica il file se l’anteprima è limitata.",
  "category": "files",
  "articleSlug": "preview-calendar",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-11-08 rispetto a apps/web/src/components/file-viewer.tsx, apps/web/src/components/calendar-viewer.tsx, apps/web/src/lib/calendar-read.ts e packages/shared/src/files/ical.ts. Controllati nel codice i comandi e le restrizioni documentati. Non sono stati effettuati test su conversazioni di assistenza in tempo reale, pagamenti, account di produzione o dispositivi fisici.",
  "related": [
    "hc-preview-files",
    "hc-download-files"
  ],
  "keywords": [
    "anteprima calendario ICS",
    "agenda iCalendar",
    "dettagli evento calendario"
  ],
  "sourceRevision": 1,
  "sourceHash": "9d16285e8f7074fe701e57adcebab79177afc6c113d1497dccd2def40341c851"
}
---
Apri un file calendario `.ics` nell’app web per leggerne gli eventi. L’anteprima è di sola lettura. Aprire il file non ti iscrive a un calendario aggiornato in tempo reale, non invia risposte agli inviti né aggiunge eventi a un altro calendario.

## Passaggi: esplora il calendario

1. In **File**, apri il file calendario selezionandone il nome o scegli **Vedi** dal suo menu.
2. Per un calendario con più eventi, usa **Agenda** per leggere l’elenco o **Mese** per vedere una griglia. Un file con un solo evento non ricorrente apre invece una scheda **Dettagli**.
3. Usa **Oggi**, i pulsanti del mese precedente e successivo oppure **Mostra eventi precedenti** e **Mostra altri eventi** per spostarti tra le date.
4. Inserisci una parola in **Cerca eventi** per trovare titoli, luoghi o descrizioni corrispondenti. Cancella la ricerca per tornare all’elenco completo.
5. Scegli un evento per controllare ora, luogo, schema di ripetizione, descrizione, organizzatore e invitati quando questi dati sono presenti nel file.
6. Scegli **Sorgente** se vuoi esaminare il testo originale del calendario.

Gli eventi con orario usano il fuso orario del browser. Se il fuso originale dell’evento determina un’ora diversa, i dettagli mostrano anche quell’ora originale. Gli eventi che durano tutto il giorno sono mostrati come date. Controlla il fuso orario prima di confrontare l’anteprima con un invito o un’altra app calendario.

## Usa un evento fuori da dosya

**Scarica l’evento** salva un file ICS per l’evento scelto. **Aggiungi a Google Calendar** apre Google Calendar per preparare un evento. Controlla i dettagli in Google Calendar prima di salvare. Usa il comando di download del visualizzatore per ottenere l’intero calendario originale.

Le etichette delle risposte degli invitati e i promemoria descrivono informazioni già presenti nel file. Il visualizzatore non invia una nuova risposta né programma un promemoria sul dispositivo. **Partecipa** e i link alle posizioni aprono gli indirizzi esterni forniti dall’evento.

## Eventi mancanti o visualizzazione come testo

L’anteprima web del calendario accetta file fino a 40 MiB. Per i file più grandi offre il download. Un file illeggibile o privo di eventi utilizzabili può invece aprirsi come testo.

L’anteprima limita l’intervallo di espansione degli eventi ricorrenti e il numero di risultati di ricerca mostrati. Con regole di ripetizione insolite, alcune occorrenze potrebbero non essere mostrate. Se manca un evento molto lontano nel futuro o una data importante sembra errata, scarica l’originale e controllalo nell’app calendario. Rinominare un altro file in `.ics` non lo trasforma in un calendario.

Per altri formati, consulta la guida sull’[anteprima dei file](/files/preview-files). Per il file calendario originale, consulta la guida per [il download dei file](/uploading/download-files).

## Risultato previsto

Un calendario leggibile mostra gli eventi e i dettagli disponibili. La consultazione lascia invariato il file originale e non aggiunge eventi a un calendario esterno.

## Guide correlate

- [Visualizza i file senza scaricarli](/files/preview-files)
- [Scarica uno o più file](/uploading/download-files)

---
{
  "articleId": "hc-extension-verify-saved-item",
  "locale": "it",
  "revision": 1,
  "title": "Verificare in dosya un elemento salvato con l’estensione",
  "summary": "Apri la riga completata in Recent saves tramite l’ID esatto del file e verifica in dosya il nome generato, la destinazione, il tipo e il contenuto acquisito.",
  "category": "extension",
  "articleSlug": "extension-verify-saved-item",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-14 rispetto a apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/extension/src/lib/background/handlers.ts, apps/extension/src/lib/store/items.ts e apps/extension/src/lib/capture/selection.ts. Il comportamento in produzione per la verifica di un salvataggio dell’estensione non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder"
  ],
  "keywords": [
    "estensione verificare elemento salvato",
    "dettagli acquisizione estensione browser",
    "aiuto dosya",
    "caricamento file browser"
  ],
  "sourceRevision": 5,
  "sourceHash": "c129ddfe8645624a268e195e75f53a1a0bbdd03e92b305545f2b8ac6f03752bd"
}
---
La riga completata in **Recent saves** è la conferma più affidabile dell’estensione perché apre l’ID esatto del file dosya restituito dal caricamento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la ricerca della riga completata, l’apertura dell’ID esatto del file, il confronto dei pixel acquisiti e la condivisione dopo la verifica." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa la riga completata in Recent saves per verificare l’oggetto esatto salvato prima di copiare un link o farvi affidamento. <a class="workflow-map-full" href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-verify-saved-item-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Procedura

1. Apri il popup e trova il nome del file desiderato in **Recent saves**. Una riga completata ha un segno di spunta verde invece di un messaggio di nuovo tentativo.
2. Leggi l’etichetta della cartella e il tempo relativo del salvataggio, poi seleziona la parte centrale della riga. dosya apre `app.dosya.dev/files?view=<fileId>` per quel risultato esatto.
3. Verifica destinazione e nome generato. Gli screenshot terminano con `.png`, le selezioni con `.txt` e le immagini web usano il tipo della fonte o quello dedotto.
4. Per uno screenshot confronta i pixel salvati con l’area visibile acquisita in quel momento; il PNG non contiene una registrazione separata dell’URL sorgente.
5. Per una selezione verifica `Title:`, `Source:`, il separatore vuoto e il testo scelto. Per un’immagine confronta dimensioni e contenuto effettivamente salvati.
6. Conserva il file se tutte le verifiche concordano. Usa **Copia il link** solo dopo la verifica: creare o copiare un link di condivisione non convalida i byte archiviati.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Popup Save to dosya con righe Recent saves che identificano caricamenti completati e destinazioni." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Una riga completata apre il file tramite ID ed evita ambiguità dovute a nomi ripetuti o generati. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

La riga completata apre un file il cui nome, tipo, cartella e contenuto corrispondono al metodo di acquisizione. Il link all’ID esatto del file conferma il caricamento.

Nel popup appaiono solo le dieci righe più recenti. I record locali degli elementi restano per 30 giorni, mentre i dati blob allegati alle righe non riuscite vengono rimossi dopo sette giorni.

## Guide correlate

- [Salvare da un browser](/extension/save-from-browser)
- [Scegliere una cartella di salvataggio](/extension/extension-save-folder)

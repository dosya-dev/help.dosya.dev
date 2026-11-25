---
{
  "articleId": "hc-file-move-confirm-destination",
  "locale": "it",
  "revision": 1,
  "title": "Verificare la destinazione prima di spostare un file",
  "summary": "Verifica spazio di lavoro, albero delle cartelle, risultato della ricerca ed elenco finale prima di spostare un file: non è disponibile l’annullamento automatico.",
  "category": "files",
  "articleSlug": "file-move-confirm-destination",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato rispetto a apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/pages/files.tsx e apps/api/src/pages/api/files/[id]/move.ts il 2026-10-14. Le cartelle in produzione non sono state modificate.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "verificare destinazione spostamento file",
    "verifiche per spostare e copiare file",
    "guida dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "7465816dfcd36aeb50f4c839f894de1adaa7314185836f19c73ab0634c094032"
}
---
Il selettore di spostamento mostra le cartelle dello spazio di lavoro attivo. Verifica l’intera gerarchia prima di confermare: possono esserci cartelle con lo stesso nome sotto cartelle superiori diverse e l’app web non ha annullamento automatico.

<figure class="help-screenshot"><a href="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: aprire Move to folder, espandere il percorso, scegliere la cartella finale, spostare un esempio e verificare la destinazione." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Lo schema mette in evidenza le verifiche dello spazio di lavoro e delle cartelle superiori prima di confermare uno spostamento. <a href="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Comandi del selettore.** Il titolo della finestra è **Sposta nella cartella**. Include **Cerca cartelle…**, **Radice**, un albero che si espande su richiesta, **Crea una cartella in “…”** o **New folder at root**, **Annulla** e **Sposta**. La ricerca inizia dopo una pausa di 250 ms nella digitazione.

## Passaggi

1. Verifica lo spazio di lavoro attivo e il nome, la cartella e l’ID del file di origine prima di aprirne il menu contestuale.
2. Scegli **Sposta in…**. Espandi l’albero da una cartella superiore nota, anziché scegliere il primo risultato di ricerca con un nome finale corrispondente.
3. Scegli la destinazione esatta e rileggi la catena delle cartelle superiori. Se crei una cartella da questa finestra, verifica se l’etichetta dice **Crea una cartella in “…”** o **New folder at root** prima di assegnarle un nome.
4. Scegli **Sposta** una sola volta. In caso di successo compare **Spostato — Il file è stato spostato.**
5. Apri la cartella di destinazione e verifica che il file compaia con lo stesso ID e i metadati previsti. Controlla che non compaia più nella vecchia cartella.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Finestra Move to folder con Root e una gerarchia che contiene Projects, Brand assets e Client contracts." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>L’immagine mostra l’albero delle cartelle e il contesto della cartella superiore selezionata, utili per distinguere destinazioni con nomi simili. <a href="/screenshots/move-file-picker-2026-10-12.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Convalida sul server.** La destinazione deve essere una cartella attiva e visibile nello stesso spazio di lavoro. Una destinazione bloccata restituisce `Target folder is locked`; una assente o nascosta restituisce `Target folder not found`; scegliere la cartella corrente restituisce `File is already in this folder`. In caso di confinamento, sia l’origine sia la destinazione devono rientrare nella struttura consentita al membro.

**Nomi in conflitto.** dosya non sovrascrive mai un altro file. Se nella destinazione esiste già un file con lo stesso nome, l’API restituisce `A file with this name already exists in the target folder`. Rinomina un elemento o scegli un’altra cartella, poi riapri il selettore. Il messaggio generico di errore sul web è **Impossibile spostare. — Impossibile spostare il file.**

**Ripristino.** Puoi spostare il file indietro solo se la vecchia cartella esiste ancora, resta accessibile e non ha conflitti di nome. Annota la posizione di origine se potresti dover riportare il file indietro.

## Risultato previsto

Lo stesso file compare nella destinazione verificata e non compare più nella cartella precedente. I suoi byte, le versioni e lo spazio occupato non cambiano.

## Guide correlate

- [Consultare tutte le regole per spostare e rinominare file](/files/move-and-rename)
- [Scegliere Copia quando l’originale deve rimanere](/files/copy-file)

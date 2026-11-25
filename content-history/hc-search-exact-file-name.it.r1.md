---
{
  "articleId": "hc-search-exact-file-name",
  "locale": "it",
  "revision": 1,
  "title": "Cerca il nome esatto di un file",
  "summary": "Trova un file per nome completo ed estensione, scopri la ricerca per sottostringa invece di quella esatta tra virgolette e verifica metadati e cartella prima di aprirlo.",
  "category": "files",
  "articleSlug": "search-exact-file-name",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/search.tsx, apps/api/src/lib/listing/file-search-core.ts, apps/web/src/components/file-viewer.tsx. Il comportamento in produzione non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "cerca nome file esatto",
    "dettagli ricerca avanzata file",
    "assistenza dosya",
    "spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "85e1bc4669ebc920d6a98bfaa39d74605ea2f25afbf7f13f9e7a943433617c51"
}
---
La ricerca di dosya usa la corrispondenza per sottostringa senza distinguere tra maiuscole e minuscole. Inserire il nome completo e l’estensione restringe la ricerca, ma le virgolette non attivano una modalità di corrispondenza esatta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" alt="Ricerca per nome esatto: inserisci il nome completo e l’estensione, controlla il conteggio Files e le righe corrispondenti, apri la cartella che contiene il file e verificane i dettagli." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ricerca per nome esatto: inserisci il nome completo e l’estensione, controlla il conteggio Files e le righe corrispondenti, apri la cartella che contiene il file e verificane i dettagli. <a class="workflow-map-full" href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

La ricerca nell’intestazione invia richieste dopo almeno due caratteri, esclusi gli spazi iniziali e finali, e 250 ms dall’ultima modifica; mostra fino a cinque file e tre cartelle. La pagina completa richiede fino a 50 righe per tipo di risultato e le separa in schede con conteggi.

## Passaggi

1. Apri la ricerca nello spazio di lavoro a cui appartiene il file e digita il nome completo, inclusa l’estensione.
2. Attendi 250 ms nella ricerca dell’intestazione o apri la pagina completa per vedere i conteggi completi delle categorie.
3. Scegli **File** e confronta ogni nome restituito carattere per carattere; ignora le corrispondenze simili prodotte dalla ricerca per sottostringa.
4. Usa dimensione, autore del caricamento e ora di creazione per distinguere le righe con lo stesso nome esatto.
5. Apri la cartella del risultato e poi la sua scheda **Dettagli** per verificare il contesto della cartella e la versione corrente.
6. Se nulla corrisponde, rimuovi solo i caratteri incerti o cerca una radice distintiva; non aggiungere virgolette aspettandoti una ricerca esatta.

Puoi aggiungere un token iniziale o finale come `ext:pdf` per limitare la ricerca a una certa estensione. `ext:pdf` da solo elenca i file di quel tipo. Le regole di accesso escludono elementi nascosti, discendenti di elementi bloccati o fuori ambito, quindi un risultato mancante può dipendere dai permessi anziché dall’ortografia.

## Risultato previsto

Confronta il nome completo e verifica cartella e metadati per identificare il file desiderato. Le corrispondenze simili e i file non accessibili non vengono scambiati per una corrispondenza esatta.

## Guide correlate

- [Cerca file](/files/search-files)
- [Filtra la ricerca per tipo di file](/files/search-file-type)

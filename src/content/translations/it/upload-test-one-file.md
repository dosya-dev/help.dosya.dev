---
{
  "articleId": "hc-upload-test-one-file",
  "locale": "it",
  "revision": 1,
  "title": "Eseguire una verifica preliminare caricando un file",
  "summary": "Invia un campione dal nome univoco alla cartella finale, attendi il completamento e usa Apri file e Dettagli file per verificare destinazione, nome e dimensione.",
  "category": "uploading",
  "articleSlug": "upload-test-one-file",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-15; il comportamento in produzione non è stato provato per questa revisione. Verificato rispetto a: apps/web/src/router.tsx; apps/web/src/pages/uploads.tsx; apps/web/src/lib/upload-runner.ts; apps/api/src/lib/upload/init-gates.ts; apps/api/src/lib/upload/body-pipeline.ts; apps/web/src/components/file-detail-panel.tsx.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "prova caricamento singolo file",
    "preparazione e verifica preliminare caricamento",
    "Guida di dosya",
    "caricamento file"
  ],
  "sourceRevision": 5,
  "sourceHash": "93d09dc9f537b292895d1a27f65eb4862ae97bc45affadfb89cabcabbf4f5d8b"
}
---
Una prova con un file verifica spazio di lavoro, cartella, ruolo, controllo dello spazio, regole sulle estensioni, percorso di trasferimento e conferma di completamento prima di un caricamento grande. Usa un piccolo file rappresentativo dal nome univoco; un nome identico nella destinazione può creare una nuova versione dell’elemento esistente.

Il percorso **Caricamenti** richiede `access_upload` e l’area di caricamento richiede `upload_files`. Le impostazioni possono limitare anche estensione, dimensione, spazio per membro, caricamenti simultanei o cartella di destinazione. I file oltre 50 MiB usano parti riprendibili da 10 MiB, quindi una prova piccola non verifica quel percorso multipart.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" alt="Verifica in quattro passaggi: campione senza conflitti di nome, scelta della cartella finale, controllo dalla coda al completamento e verifica di percorso e byte scaricati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa un file rappresentativo nella destinazione finale, fermati in caso di errore e verifica percorso salvato e byte scaricati prima di procedere su scala maggiore. <a class="workflow-map-full" href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-test-one-file-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Crea o scegli un piccolo file sorgente con la stessa estensione del gruppo più grande e un nome non ancora presente nella destinazione.
2. Apri **Caricamenti**, verifica lo spazio di lavoro attivo e imposta **Cartella** in **Opzioni di caricamento** sulla posizione finale esatta.
3. Scegli **Seleziona file**, aggiungi solo il campione e verifica che **Coda dei caricamenti** mostri un file con nome e dimensione previsti.
4. Lascia aperta la scheda mentre la riga passa da **In coda** alla percentuale di avanzamento e infine a **Completato**; esamina un eventuale **Errore** prima di aggiungere altre origini.
5. Scegli **Apri file** sulla riga completata, apri **Dettagli file** e confronta nome salvato e dimensione mostrata con il campione locale.
6. Scegli **Apri la cartella** e verifica che il file sia nella cartella finale; scaricalo e aprilo se la prova deve verificare anche il recupero dei byte.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Vista File di dosya con contenuti della destinazione e pulsante di caricamento evidenziato prima di una prova con un file." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>Controlla la destinazione per eventuali conflitti di nome prima di usare l’azione evidenziata <strong>Upload</strong>. <a href="/screenshots/files-upload-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Il campione raggiunge **Completato**, si apre dalla riga completata e appare nella cartella scelta dello spazio di lavoro con nome e dimensione previsti. Il file sorgente locale resta invariato.

**Il tuo ruolo non consente di caricare file** indica che la pagina è visibile ma manca `upload_files`; chiedi al proprietario o a un amministratore. Un rifiuto per dimensione o estensione del file indica l’impostazione esatta. Una prova piccola riuscita dimostra percorso ordinario di un file, destinazione e permessi, ma un gruppo di produzione con file oltre 50 MiB dovrebbe includere anche un grande campione multipart prima del trasferimento non presidiato.

## Guide correlate

- [Caricare file e cartelle su dosya](/uploading/files-and-folders)
- [Interpretare gli stati in coda del file di prova](/uploading/progress-and-states)

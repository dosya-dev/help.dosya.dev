---
{
  "articleId": "hc-share-recipient-download-file",
  "locale": "it",
  "revision": 1,
  "title": "Scarica un file quando la condivisione lo consente",
  "summary": "Completa le verifiche richieste, usa il comando Download disponibile e scopri cosa fare in caso di sola visualizzazione, limiti di download, archivio troppo grande o download interrotto.",
  "category": "sharing",
  "articleSlug": "share-recipient-download-file",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente rispetto al comportamento del codice corrente il 2026-10-14; la versione distribuita in produzione non è stata verificata. Fonti: apps/api/src/lib/share/access.ts, src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download.ts, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/lib/share/downloads.ts. Correzione circoscritta verificata il 2026-10-23 rispetto a src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts e apps/api/src/lib/share/apply-update.ts. Allineati consegna ZIP delle raccolte e recupero dagli errori di rete: l’assenza di risposta non prova che una richiesta non sia stata elaborata e il cambio password non azzera il limite indipendente per token e IP. La data della revisione completa e le acquisizioni esistenti mantengono l’ambito originario. Nessuna azione del destinatario in produzione eseguita.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "scaricare file condiviso destinatario",
    "accesso destinatario link di condivisione",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 6,
  "sourceHash": "9d1bcb396bb183aaa934d54842b8c4e7589d45fd6e677e6510429ab6d5e2b7e7"
}
---
Una volta ottenuto l’accesso, un elemento scaricabile mostra **Download · size**. Nelle pagine di cartelle e raccolte con più file puoi scaricare uno ZIP tramite **Download all · size**, se le regole di accesso e download lo consentono.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: verifica della condivisione, download di un file o di una cartella quando disponibile, sola visualizzazione e controllo del nome e dei byte salvati." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa solo l’azione per il destinatario messa a disposizione da dosya, rispetta i limiti dell’archivio e le regole di accesso e confronta il file scaricato con l’elemento mostrato. <a class="workflow-map-full" href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-download-file-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri l’URL completo della condivisione. Se è privata, completa la verifica con il codice inviato all’indirizzo email invitato; se è protetta da password, inserisci quella fornita dal mittente. Non serve un account dosya.
2. Controlla nome, dimensione e tipo di file nella barra superiore. In una cartella o raccolta, apri il riquadro desiderato se ti serve un solo file.
3. Scegli **Download · size** per scaricare un elemento. Per una cartella o raccolta con più file, **Download all · size** crea uno ZIP dei file condivisi visibili, con un limite di 10.000 voci e 5 GiB. Apri prima un riquadro se vuoi scaricare solo quel file.
4. Se il pannello indica **Solo lettura**, la pagina non offre un’azione di download e non puoi aggirare questa limitazione. Chiedi al mittente un nuovo link che consenta il download; puoi comunque acquisire lo schermo, ma non otterrai il file originale.
5. Se dosya indica **This link has reached the number of downloads its sender allowed.**, non continuare a riprovare. Il mittente deve aumentare o rimuovere il limite su mobile oppure creare un altro link.
6. Attendi che il browser completi il download, poi confronta il nome e la dimensione in byte del file locale con quelli mostrati nella pagina. Se la rete si interrompe, riprova dallo stesso link finché è attivo.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Schermata di verifica del destinatario prima dei comandi di download di una condivisione protetta o limitata." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Completa prima la verifica di accesso; il pannello del destinatario mostra poi l’azione di download disponibile o la limitazione alla sola visualizzazione. <a href="/screenshots/password-recipient-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

Il file scaricabile o l’archivio della cartella o raccolta viene scaricato tramite l’azione scelta. Verifica i file salvati: la dimensione totale mostrata dei file originali non è la dimensione dello ZIP compresso e le eventuali limitazioni vengono segnalate.

Se non è possibile creare l’archivio, viene mostrato **Too many files to archive at once (max 10000)** o **Archive too large (max 5 GiB)**.
**Eliminare, revocare, far scadere o limitare per regione la sorgente può rendere indisponibile un URL prima valido.**

## Guide correlate

- [Aprire un link non disponibile](/sharing/unavailable-link)
- [Usare la verifica del destinatario](/sharing/share-recipient-verification)

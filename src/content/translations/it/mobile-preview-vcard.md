---
{
  "articleId": "hc-mobile-preview-vcard",
  "locale": "it",
  "revision": 1,
  "title": "Aprire una vCard su mobile",
  "summary": "Visualizza una vCard su mobile entro il limite di testo di 200 KiB, apri il lettore dei contatti e scopri il limite separato di analisi di 5 MiB.",
  "category": "files",
  "articleSlug": "mobile-preview-vcard",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Sorgente verificata localmente il 2026-10-14 rispetto a apps/mobile/src/viewer/useFilePreview.ts, apps/mobile/src/viewer/viewerModel.ts, apps/mobile/src/viewer/stages/ContactsStage.tsx, apps/mobile/src/contacts/vcardFile.ts e apps/mobile/app/(tabs)/(files)/file/[id]/contacts.tsx. Il comportamento in produzione non è stato testato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "anteprima vCard mobile",
    "anteprime documenti mobile",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "9c488b6e21a1f4bc233dda9245e41a15742b141a95cee494a827e00e9f918a67"
}
---
L’anteprima integrata dei contatti è disponibile per un file `.vcf` solo se non supera 200 KiB. La prima schermata mostra fino a quattro schede invece del testo grezzo `BEGIN:VCARD`; **View contact** o **Visualizza i contatti** apre il lettore dei contatti con ricerca.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" alt="Flusso vCard mobile: verifica del limite di anteprima di 200 KiB, apertura di View contacts, azioni sui contatti e salvataggio di un file sbloccato come nuova versione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il flusso distingue il limite di acquisizione di 200 KiB del visualizzatore dal successivo limite difensivo di analisi di 5 MiB del lettore dei contatti. <a class="workflow-map-full" href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-vcard-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

L’anteprima mostra il nome visualizzato di ogni contatto e il primo numero di telefono, indirizzo email, organizzazione o **Nessun numero**. Se ci sono più di quattro schede, aggiunge **e altri _N_**. Il percorso dedicato ai contatti rifiuta anche contenuti oltre 5 MiB, ma questo controllo successivo non aumenta il limite di acquisizione di 200 KiB del visualizzatore.

## Passaggi

1. Apri il file `.vcf` in **File** e verifica che la dimensione mostrata non superi 200 KiB per ottenere l’anteprima integrata dei contatti.
2. Esamina le schede dell’anteprima vCard, fino a quattro, e il numero di contatti restanti prima di aprire l’elenco completo.
3. Tocca **Visualizza 1 contatto** o **Visualizza _N_ contatti** per aprire il lettore dei contatti.
4. Nel lettore dei contatti vCard, usa il campo di ricerca per trovare un nome, un numero di telefono, un indirizzo email o un’organizzazione senza importare nulla nella rubrica del dispositivo.
5. Nel lettore, tocca un numero di telefono o un indirizzo email solo se vuoi aprirlo nell’app telefono o posta del dispositivo; la sola apertura del VCF non importa nulla.
6. Se il file non ha alcun blocco, scegli **Salva modifiche** solo quando vuoi creare una nuova versione nel cloud; i campi nascosti non modificati vengono conservati.

I file completamente bloccati che richiedono ancora una password e quelli oltre 200 KiB restano nel visualizzatore, dove la vista alternativa per testo grande offre il download invece dell’analisi. Il percorso dei contatti ha un limite separato di 5 MiB per un accesso diretto o già avviato. Un file in sola visualizzazione si apre in sola lettura. Un file senza blocco può essere modificato in dosya, ma il salvataggio carica una nuova versione VCF; non aggiunge automaticamente schede alla rubrica Contatti del telefono.

## Risultato previsto

Un VCF entro il limite di 200 KiB del visualizzatore mostra i nomi e i campi utilizzabili dei contatti analizzati senza importarli nel dispositivo. I file più grandi restano nella vista di download e salvare una modifica crea una nuova versione in dosya.

## Guide correlate

- [Sfogliare i file su mobile](/files/mobile-browse-files)
- [Scaricare su mobile](/files/mobile-download-file)

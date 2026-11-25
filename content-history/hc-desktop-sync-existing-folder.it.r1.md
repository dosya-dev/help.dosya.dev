---
{
  "articleId": "hc-desktop-sync-existing-folder",
  "locale": "it",
  "revision": 1,
  "title": "Sincronizzare in sicurezza una cartella locale esistente",
  "summary": "Abbina una cartella esistente senza perdere i contenuti sui due lati: scegli modalità e regola dei conflitti, crea una copia sicura e verifica ogni esito della prima sincronizzazione.",
  "category": "desktop",
  "articleSlug": "desktop-sync-existing-folder",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-15 rispetto a apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/planner.ts, apps/desktop/src/main/sync/first-sync.test.ts, apps/desktop/src/main/sync/system-paths.ts e apps/desktop/src/renderer/pages/SyncPage.tsx; questa procedura di prima sincronizzazione non è stata provata in produzione.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "sincronizzazione desktop cartella esistente",
    "pianificazione sincronizzazione desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "cd9823cfd447ca0867f8f2c017705bb60adbf6febe0aa3c3567fe7d8694c2e67"
}
---
Associare due cartelle che contengono già file è un’operazione di unione. dosya non mostra una simulazione prima di **Sincronizza**: crea una copia di sicurezza dei dati locali insostituibili e scegli le regole per eliminazioni e conflitti prima di creare la coppia.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: copia di sicurezza della cartella locale, scelta dei percorsi, scelta di Protect & Upload o Full Sync e verifica di un file noto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crea una copia di sicurezza della cartella locale, verifica entrambi i percorsi e quale lato è quello di riferimento, poi verifica un risultato noto nel cloud. <a class="workflow-map-full" href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

Apri **Sincronizzazione** nel client desktop attuale e accedi allo spazio di lavoro desiderato. Una cartella locale non può sovrapporsi a un’altra radice di sincronizzazione configurata: dosya rifiuta la scelta e ti chiede di rimuovere la coppia esistente o scegliere un’altra cartella.

Il punto di partenza più sicuro per una cartella locale i cui contenuti devono raggiungere il cloud è **Proteggi e carica**. Carica le modifiche locali e non elimina mai i file cloud. Usa **Sincronizzazione completa** solo quando le modifiche locali e cloud, incluse le eliminazioni, devono viaggiare in entrambe le direzioni.

## Procedura

1. Crea una copia di sicurezza separata della cartella locale importante, esterna a tutte le radici di sincronizzazione dosya.
2. In **Sincronizzazione**, scegli **Aggiungi cartella da sincronizzare**, la destinazione in **Cartella cloud** e il percorso esistente in **Cartella locale**.
3. Scegli **Proteggi e carica** quando la cartella locale è quella di riferimento; scegli **Sincronizzazione completa** solo se gli elementi presenti solo nel cloud devono essere scaricati e le eliminazioni replicate.
4. Per **Sincronizzazione completa**, lascia selezionato **Tieni entrambe** quando file indipendenti possono condividere un percorso, oppure scegli **Vince l’ultima modifica** solo dopo aver controllato le date e ore di modifica.
5. Controlla esclusioni e dimensioni della cartella, poi scegli **Sincronizza**: la coppia viene creata e il lavoro inizia subito.
6. Controlla **Attività**, **Problemi**, la cartella locale e la destinazione cloud finché un piccolo file noto non ha il percorso e i byte previsti.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Riferimento per la sincronizzazione sicura di una cartella locale esistente: scelta della modalità desktop per una cartella locale e una destinazione nello spazio di lavoro." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Riferimento per la sincronizzazione sicura di una cartella locale esistente: scelta della modalità desktop per una cartella locale e una destinazione nello spazio di lavoro. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Alla prima Sincronizzazione completa, un file presente solo in locale viene caricato e uno presente solo nel cloud viene scaricato. Se entrambi i lati contengono indipendentemente lo stesso percorso, **Tieni entrambe** rinomina automaticamente la versione locale come copia in conflitto con data e nome del dispositivo e la carica; il ciclo successivo ripristina la versione cloud nel percorso originale. dosya registra un avviso che indica che entrambe le versioni sono state conservate. **Vince l’ultima modifica** confronta invece l’ora di aggiornamento cloud con quella di modifica locale e trasferisce il lato più recente.

## Risultato previsto

La coppia appare in Sincronizzazione e l’elemento di prova raggiunge la destinazione prevista. Il contenuto presente solo nel cloud non viene scambiato per un’eliminazione durante la riconciliazione iniziale e **Tieni entrambe** lascia due file distinti senza scartare nessuna versione.

Se dosya segnala che la cartella è dentro, contiene o duplica un’altra cartella sincronizzata, rimuovi la coppia in conflitto o scegli un percorso locale non sovrapposto. Rimuovere una coppia interrompe la sincronizzazione e non elimina i file su nessuno dei due lati.

## Guide correlate

- [Modalità di sincronizzazione](/desktop/sync-modes)
- [Configurare una cartella sincronizzata](/desktop/sync-folder)

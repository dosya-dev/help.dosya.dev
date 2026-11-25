---
{
  "articleId": "hc-share-close-after-review",
  "locale": "it",
  "revision": 1,
  "title": "Chiudere un link di condivisione dopo la revisione",
  "summary": "Conserva le informazioni sulle attività necessarie, revoca il link di condivisione corretto e verifica che l’URL mostri lo stato di revoca permanente senza eliminare i registri.",
  "category": "sharing",
  "articleSlug": "share-close-after-review",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Esaminato localmente rispetto al comportamento del codice attuale il 2026-10-14; la distribuzione in produzione non è stata verificata. Fonti: apps/web/src/pages/shared.tsx, apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/revoke.ts, src/components/share/ShareShell.astro.",
  "related": [
    "hc-create-link",
    "hc-share-delivery-audit"
  ],
  "keywords": [
    "revocare condivisione dopo revisione",
    "ciclo di vita link di condivisione",
    "assistenza dosya",
    "condivisione file"
  ],
  "sourceRevision": 5,
  "sourceHash": "9b8416b715249585fae2647ea5923f214f1ccd43b54750d4e095e425b5532bd9"
}
---
La revoca è permanente. Disattiva subito l’URL di condivisione selezionato, ma non elimina il record delle statistiche né il file, la cartella o l’insieme di file sottostante.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: identifica la condivisione esatta, conserva le statistiche, conferma la revoca irreversibile e verifica Link revoked sul vecchio URL." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Salva le informazioni necessarie dal lato del proprietario prima di revocare il token esatto, poi verifica che l’URL pubblico mostri lo stato di chiusura permanente. <a class="workflow-map-full" href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-close-after-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-close-after-review-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Passaggi

1. Apri **Condiviso** → **Da me**, scegli il link esatto e confronta nome e URL mostrati. Servono `view_all_shares`, oppure `view_own_shares` e la proprietà; l’ambito della cartella continua ad applicarsi.
2. Esamina le statistiche del link prima di chiuderlo. Annota la vista scelta di 7, 30 o 90 giorni e le righe degli eventi più recenti necessarie; la revoca non le cancella, ma conservarne prima il contesto aiuta la revisione successiva.
3. Scegli **Revoca** nella pagina delle statistiche, leggi **Revoca questo link** e conferma **Revoca link**. La finestra indica che i possessori perdono subito l’accesso e che l’azione non può essere annullata.
4. Attendi **Link revocato**. La pagina passa a **Revocato**, rimuove **Copia il link** e offre **Crea un nuovo link**; una seconda revoca restituisce **Already revoked**.
5. Apri il vecchio URL in una finestra privata. Deve mostrare **Link revocato** e **The owner revoked this share link.**; l’API pubblica restituisce HTTP 410.
6. Torna a **Condiviso** e conserva la riga revocata come registro di controllo. Crea un altro link solo se l’accesso deve riprendere; il vecchio token non torna mai attivo.

<figure class="help-screenshot"><a href="/screenshots/share-created-2026-10-10.webp"><img src="/screenshots/share-created-2026-10-10.webp" alt="Conferma di creazione della condivisione con URL e controlli di invio che identificano il link da revocare in seguito." width="454" height="331" loading="lazy" decoding="async" /></a><figcaption>Annota l’URL esatto alla creazione per applicare in seguito **Revoke** e la prova in finestra privata al link desiderato. <a href="/screenshots/share-created-2026-10-10.webp">Apri lo screenshot a grandezza naturale</a>.</figcaption></figure>

## Risultato previsto

Il vecchio URL è definitivamente inutilizzabile, le statistiche e l’ora della revoca restano visibili e il contenuto originale rimane nello spazio di lavoro.

**La revoca riguarda solo quel link; altri link allo stesso contenuto continuano a funzionare.**
**Una destinazione mancante può impedire la revoca da parte del proprietario perché il percorso richiede la risorsa associata.**

## Guide correlate

- [Creare un link](/sharing/create-link)
- [Verificare l’invio](/sharing/audit-delivery)

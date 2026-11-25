---
{
  "articleId": "hc-desktop-sync-plan-mode",
  "locale": "it",
  "revision": 1,
  "title": "Scegliere una modalità di sincronizzazione desktop per una cartella",
  "summary": "Scegli tra le cinque modalità desktop di dosya decidendo quali lati possono originare modifiche, quali eliminazioni si propagano e come Sincronizzazione completa risolve i conflitti.",
  "category": "desktop",
  "articleSlug": "desktop-sync-plan-mode",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente nel codice il 2026-10-15 rispetto a apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/types.ts e apps/desktop/src/main/sync/planner.ts; gli effetti distruttivi delle modalità non sono stati provati in produzione.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "pianificare modalità sincronizzazione desktop",
    "pianificazione sincronizzazione desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "45105cb6d19a11eb1a43f2e52d0e60faab537887e67fa03c33180385235f2c63"
}
---
Una modalità di sincronizzazione determina quali modifiche passano da un lato all’altro e se un’eliminazione può rimuovere un file sull’altro lato. Sceglila in base alla fonte di riferimento prevista prima di scegliere **Sincronizza**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" alt="Schema in quattro passaggi: scegliere da dove provengono le modifiche, confrontare le eliminazioni nelle modalità di caricamento e download e scegliere come gestire i conflitti Full Sync." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abbina origine delle modifiche, regole di eliminazione e strategia dei conflitti della sincronizzazione completa all’uso previsto della cartella. <a class="workflow-map-full" href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

In **Sincronizzazione**, scegli **Aggiungi cartella da sincronizzare**, poi le cartelle cloud e locale. Attualmente la procedura desktop di dosya mostra tutte e cinque le modalità; nessun interruttore separato del piano di abbonamento controlla questo elenco.

- **Sincronizzazione completa** replica modifiche ed eliminazioni in entrambe le direzioni.
- **Carica sul cloud** invia modifiche ed eliminazioni locali; le modifiche cloud vengono ignorate localmente.
- **Proteggi e carica** carica i file locali ma non elimina mai contenuti cloud.
- **Scarica dal cloud** scarica le modifiche cloud e applica localmente le eliminazioni cloud; le modifiche locali vengono ignorate.
- **Salva localmente** scarica i file cloud ma non elimina mai contenuti locali.

## Procedura

1. Decidi se la cartella locale, quella cloud o entrambe possono originare modifiche.
2. Decidi separatamente se un’eliminazione locale può rimuovere dati cloud e se un’eliminazione cloud può rimuovere dati locali.
3. Scegli **Proteggi e carica** per una fonte locale che non deve eliminare file cloud, oppure **Carica sul cloud** se le eliminazioni locali devono propagarsi.
4. Scegli **Salva localmente** per una copia locale protetta, oppure **Scarica dal cloud** se le eliminazioni cloud devono rimuovere i file anche dal dispositivo.
5. Scegli **Sincronizzazione completa** per la gestione bidirezionale, poi **Tieni entrambe** o **Vince l’ultima modifica** per i conflitti sullo stesso percorso.
6. Avvia la sincronizzazione desktop con un file di prova eliminabile e una prova di eliminazione, poi verifica la direzione del trasferimento e il comportamento delle eliminazioni consentite.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Riferimento per la scelta della modalità desktop: selezione della modalità di sincronizzazione dosya per una cartella locale e una destinazione nello spazio di lavoro." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Riferimento per la scelta della modalità desktop: selezione della modalità di sincronizzazione dosya per una cartella locale e una destinazione nello spazio di lavoro. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

Le modalità unidirezionali filtrano trasferimenti ed eliminazioni, ma un conflitto sullo stesso percorso può richiedere attenzione. **Proteggi e carica** è la scelta predefinita della procedura e offre il comportamento meno distruttivo per il cloud in una nuova coppia.

## Risultato previsto

La modifica di prova viaggia solo nella direzione consentita dalla modalità scelta. Un’eliminazione interessa l’altro lato solo quando la modalità prevede esplicitamente la propagazione delle eliminazioni.

Se il risultato della prova è diverso, metti in pausa o rimuovi la coppia prima di aggiungere altri dati. La rimozione dell’associazione interrompe la sincronizzazione futura e lascia intatti i file locali e cloud esistenti.

## Guide correlate

- [Modalità di sincronizzazione](/desktop/sync-modes)
- [Configurare una cartella sincronizzata](/desktop/sync-folder)

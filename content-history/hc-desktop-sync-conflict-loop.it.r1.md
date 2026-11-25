---
{
  "articleId": "hc-desktop-sync-conflict-loop",
  "locale": "it",
  "revision": 1,
  "title": "Interrompere conflitti ripetuti nella sincronizzazione desktop",
  "summary": "Interrompi i conflitti ricorrenti sospendendo le modifiche, confrontando le copie in conflitto, scegliendo il risultato da mantenere e verificando che la sincronizzazione si stabilizzi.",
  "category": "desktop",
  "articleSlug": "desktop-sync-conflict-loop",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Esaminato localmente rispetto a apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/deletion-guard.ts, apps/desktop/src/main/sync/conflict-name.ts, apps/desktop/src/main/sync/conflict-name.test.ts e apps/desktop/src/main/sync/upload-metadata.ts. Nessun file in produzione è stato risolto o eliminato.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "conflitti ripetuti sincronizzazione desktop",
    "dettagli errori sincronizzazione desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "31a2a432e33d43034ce0ea1c0e8939eda8970807ffd39f02287c867e36e68784"
}
---
Un conflitto può ripresentarsi se un altro editor o dispositivo continua a modificare lo stesso percorso. Interrompi prima le nuove scritture, poi scegli tra la versione remota originale e la copia locale in conflitto con data e ora.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano la sospensione delle scritture concorrenti, il confronto delle versioni, il tentativo di usare il cestino e la possibile eliminazione definitiva con Keep remote, e la ripresa senza nuovi conflitti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Interrompi ogni processo che scrive prima di scegliere il contenuto. Considera Keep remote potenzialmente irreversibile se il cestino del sistema operativo rifiuta il file. <a class="workflow-map-full" href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di iniziare**

- Individua ogni dispositivo o editor che modifica il percorso e salva il lavoro non salvato.
- La risoluzione può caricare una versione sopra quella remota, rimuovere un file locale o creare un’altra copia. **Mantieni la versione remota** prova prima il cestino del sistema operativo, poi elimina definitivamente il file locale se il cestino lo rifiuta.

## Procedura

1. Apri **Sincronizzazione → Panoramica**, trova la coppia interessata e scegli la sua azione **Pausa**. Prima di risolvere il conflitto, interrompi le modifiche allo stesso percorso sugli altri dispositivi.
2. Apri **Problemi**. Con la strategia predefinita **Tieni entrambe**, dosya spesso risolve il conflitto automaticamente e mostra un avviso di copia in conflitto con **Mostra entrambe**.
3. Scegli **Mostra entrambe** e confronta il percorso originale con `name (conflict copy YYYY-MM-DD HH-MM-SS from Device).ext`. I suffissi numerati impediscono che le copie create nello stesso secondo si sovrascrivano.
4. Per una scheda non risolta, usa **Mantieni la versione locale** solo se i dati locali devono sostituire la versione remota. Questa scelta esplicita carica il file senza il controllo della versione obsoleta che aveva causato il conflitto.
5. Scegli **Mantieni la versione remota** solo se la copia cloud è quella da mantenere. dosya prova a spostare il file locale tracciato nel cestino del sistema operativo, lo elimina definitivamente se il cestino lo rifiuta, rimuove la relativa riga dall’indice locale e avvia subito una verifica. Scegli **Mantieni entrambe** per rinominare e caricare la variante locale.
6. Elimina una copia indesiderata solo dopo aver conservato al sicuro il contenuto desiderato, poi riprendi la coppia con un solo processo che scrive. Verifica che al ciclo successivo non ricompaiano avvisi di copie in conflitto o schede non risolte.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-issues-verified-2026-10-11.webp" alt="Vista desktop Sync Issues con avvisi di copie in conflitto, schede dei conflitti non risolti e relative azioni disponibili." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Usa Problemi per distinguere una coppia di file conservata automaticamente da un conflitto che attende ancora una scelta. <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il percorso converge sul contenuto scelto oppure le due versioni restano volutamente affiancate con nomi distinti. Un’operazione **Mantieni la versione remota** riuscita può lasciare la versione locale scartata nel cestino di sistema o eliminarla definitivamente se il cestino non è disponibile; se la risoluzione fallisce, la scheda del conflitto ricompare.

Se le copie continuano ad apparire, metti di nuovo in pausa e trova il processo che continua a scrivere. Le copie ripetute indicano una divergenza ancora in corso, non che devi continuare a eliminare il file che sembra più recente.

## Guide correlate

- [Diagnosticare problemi di sincronizzazione](/desktop/sync-issues)
- [Risolvere i conflitti](/desktop/sync-conflicts)

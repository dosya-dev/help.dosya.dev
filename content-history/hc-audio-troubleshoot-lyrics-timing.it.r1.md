---
{
  "articleId": "hc-audio-troubleshoot-lyrics-timing",
  "locale": "it",
  "revision": 1,
  "title": "Correggere la sincronizzazione del testo",
  "summary": "Correggi la sincronizzazione del testo controllando la sintassi delle marcature, l’ordine dei riferimenti, il tempo di riproduzione e la visualizzazione senza tempi nel browser.",
  "category": "files",
  "articleSlug": "audio-troubleshoot-lyrics-timing",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a packages/audio-player/src/lyrics/lrc.ts, apps/web/src/components/audio/use-lyrics.ts, apps/web/src/components/audio/lyrics-panel.tsx e ai relativi test unitari. La sincronizzazione dei testi non è stata verificata di nuovo in produzione.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "problemi sincronizzazione testi audio",
    "risoluzione problemi riproduzione audio",
    "assistenza dosya",
    "archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "15c38616a6d99924550b3c85e62b6fa8d9855da65232150ad67ab32125a2ec6f"
}
---
Il lettore web evidenzia l’ultimo riferimento del testo analizzato il cui tempo è uguale o precedente alla posizione di riproduzione corrente. Scorre fino a portarlo verso il centro oppure vi passa senza animazione fluida se è attiva la riduzione del movimento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" alt="Correzione dei tempi del testo: confronta la riproduzione con i riferimenti validi, controlla la sintassi, carica un file di prova corretto separato e spostati prima e dopo i riferimenti." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Correzione dei tempi del testo: confronta la riproduzione con i riferimenti validi, controlla la sintassi supportata, carica un file di prova corretto separato e spostati prima e dopo i riferimenti. <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

### Sintassi dei tempi supportata

Una riga temporizzata deve iniziare con `[mm:ss]`, `[mm:ss.xx]` o `[mm:ss:xx]`. I minuti usano da una a tre cifre e i secondi esattamente due. Più marcature possono precedere una riga di testo; dosya crea un riferimento per ciascuna e li ordina tutti in base al tempo. Se viene riconosciuto almeno un riferimento temporizzato, le righe senza una marcatura iniziale valida e le intestazioni dei metadati sono omesse dal risultato mostrato.

## Passaggi

1. Apri l’MP3 nel browser e scegli **Testo del brano**. Avvia la riproduzione e raggiungi una riga facilmente riconoscibile.
2. Confronta il tempo trascorso mostrato con la riga attiva. Spostati appena prima e dopo il riferimento per distinguere una marcatura errata da una codifica audio ritardata.
3. Controlla il frame del testo incorporato in una copia locale. Cerca parentesi mancanti, secondi a una cifra, campi ora non supportati, virgole decimali o marcature dopo il testo.
4. Verifica che il testo sia in un frame ID3 `USLT`/`ULT` supportato o in una descrizione `TXXX`/`TXX` ammessa e sia raggiungibile nei primi 256 KiB.
5. Correggi le marcature in locale e carica un file di prova separato. Riaprilo e spostati prima e dopo vari riferimenti prima di sostituire la versione originale.


### Testo senza tempi e scostamenti

La visualizzazione senza tempi segue una regola precisa: Se non viene riconosciuto alcun riferimento temporizzato, ogni riga originale non vuota appare al tempo zero senza evidenziazione, anche se malformata o simile a un’intestazione. Se ne viene riconosciuto almeno uno, compaiono solo i riferimenti temporizzati validi; le righe senza tempi non vengono mostrate. Il parser ordina i riferimenti fuori sequenza; non deduce uno scostamento globale né compensa il silenzio codificato prima della musica.

Se tutti i riferimenti sono sistematicamente in anticipo o in ritardo, regola le marcature nel testo originale. dosya non offre un editor dei testi nell’app. Caricare il contenuto corretto cambia i byte nel cloud e può influire sulle condivisioni che usano il file corrente, quindi conserva l’originale finché non hai verificato il file di prova.

## Risultato previsto

Con il testo temporizzato, ogni riferimento valido si attiva quando la riproduzione raggiunge il tempo corrispondente e le righe senza riferimento non compaiono. Se non si riconosce alcun riferimento, le righe non vuote restano leggibili senza sincronizzazione. Prove e spostamenti non modificano l’audio archiviato.

## Guide correlate

- [Mostrare testi audio sincronizzati](/files/audio-lyrics)
- [Risolvere i problemi dei testi mancanti](/files/audio-lyrics-troubleshoot)

---
{
  "articleId": "hc-cli-update-version",
  "locale": "it",
  "revision": 1,
  "title": "Aggiornare la CLI dosya",
  "summary": "Controlla la versione installata della CLI dosya, verifica il checksum della versione attendibile e sostituisci solo un binario compilato supportato con una build approvata.",
  "category": "developers",
  "articleSlug": "cli-update-version",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente il 2026-10-15 rispetto a apps/cli/src/commands/upgrade.ts, apps/cli/src/commands/upgrade-policy.ts, apps/cli/src/runtime.ts e apps/cli/package.json. I binari in produzione non sono stati sostituiti. Correzione verificata localmente il 2026-10-22 rispetto a apps/cli/src/commands/upgrade.ts: la verifica del checksum precede le scritture su disco; se il checksum non corrisponde, il download viene rifiutato e il binario installato rimane invariato. I binari in produzione non sono stati sostituiti.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
  ],
  "keywords": [
    "aggiornare versione CLI",
    "flussi avanzati CLI dosya",
    "assistenza dosya",
    "API archiviazione cloud"
  ],
  "sourceRevision": 6,
  "sourceHash": "7b0b9058edb09bf2778a012df4fa96b04eee9a459bd20492bdb56783025ece70"
}
---
`dosya upgrade` è destinato a un binario compilato installato, non a una copia del codice sorgente. Le piattaforme supportate sono Linux x64, macOS arm64 e x64 e Windows x64.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano come annotare versione e percorso, aggiornare la CLI, verificare lo SHA-256 della versione e riprovare da un nuovo processo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Il diagramma illustra come annotare versione e percorso, aggiornare la CLI, verificare lo SHA-256 della versione e riprovare da un nuovo processo. <a class="workflow-map-full" href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-update-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-update-version-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- Esegui `dosya --version` e annota il percorso del binario corrente prima di cambiarlo.
- Usa l’origine API ufficiale attendibile. Per usare un host personalizzato per le versioni serve abilitare esplicitamente l’opzione per host personalizzati; l’host dovrebbe essere approvato dalla tua organizzazione.
- La richiesta del manifest della versione scade dopo 30 secondi; il download del binario ha un limite di 300 secondi.

## Procedura

1. Esegui `dosya --version` e individua l’eseguibile attivo con gli strumenti di ricerca del percorso del sistema operativo. Fermati se il processo usa una copia di sviluppo del codice.
2. Esegui `dosya upgrade` durante una finestra di manutenzione interattiva. Usa `--force` solo per reinstallare la stessa versione o tornare intenzionalmente a una versione precedente approvata.
3. Lascia che il programma di aggiornamento scelga il file per la piattaforma. Rifiuta un’architettura non supportata invece di usare un binario dal nome simile.
4. Verifica che lo SHA-256 del file scaricato corrisponda a quello nel manifest della versione. Se il checksum non corrisponde, rifiuta il file scaricato e lascia invariato il binario installato.
5. Consenti al programma di preparare un file temporaneo eseguibile con modalità 0755 e di sostituire la destinazione rinominando il file temporaneo o copiandolo se la rinomina non riesce.
6. Esegui di nuovo `dosya --version` da una nuova shell, poi verifica `whoami --json` in sola lettura prima di riattivare i processi pianificati.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Panoramica della CLI dosya con riferimenti per l’installazione e comandi per aggiornare la CLI." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La panoramica della CLI contiene riferimenti per l’installazione e i comandi usati nella guida all’aggiornamento della CLI dosya. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il binario compilato supportato viene sostituito solo dopo la verifica del manifest e dello SHA-256. Una nuova esecuzione mostra la versione approvata e può autenticarsi per un controllo in sola lettura.

## Risoluzione dei problemi

**L’aggiornamento indica che l’ambiente di esecuzione non è supportato.** Installa un binario compilato pubblicato per un sistema operativo e un’architettura supportati.

**Il checksum è diverso.** Riprova dall’origine attendibile; non aggirare mai la verifica.

**Viene ancora eseguita la vecchia versione.** Controlla l’ordine di ricerca dei comandi e i processi di lunga durata. Sostituire il file non cambia un processo già in esecuzione.

## Guide correlate

- [Installare la CLI](/developers/cli-install)
- [Trasferire file con la CLI](/developers/cli-transfer)

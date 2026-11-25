---
{
  "articleId": "hc-desktop-restart-safely",
  "locale": "it",
  "revision": 1,
  "title": "Riavviare l’app desktop in sicurezza",
  "summary": "Chiudi e riapri dosya con la procedura di pulizia per conservare lo stato della sincronizzazione, rimettere in coda le operazioni interrotte e rimuovere i file ricevuti parzialmente.",
  "category": "desktop",
  "articleSlug": "desktop-restart-safely",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "Verificato localmente rispetto a apps/desktop/src/main/index.ts, apps/desktop/src/main/quit-state.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/lan-receive.ts e apps/desktop/src/main/vault-save.ts. Nessun processo client in produzione è stato riavviato.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "riavvio sicuro desktop",
    "dettagli ciclo di vita app desktop",
    "aiuto dosya",
    "spazio di archiviazione cloud desktop"
  ],
  "sourceRevision": 5,
  "sourceHash": "52fc8499bd8b636c3bac2970c1ad74fe391addeaad5d712835b020fd8904ec80"
}
---
Chiudere la finestra di solito nasconde dosya nell’area di notifica. Per riavviare l’app usa **Esci da dosya** o il comando di uscita dell’applicazione. Il motore di sincronizzazione e le destinazioni di ricezione avranno un tempo limitato per la pulizia.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano come annotare lo stato di sincronizzazione, scegliere Quit dosya, attendere la pulizia di cinque secondi e verificare le operazioni rimesse in coda dopo il riavvio." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa il comando di uscita, attendi la pulizia entro il tempo previsto e verifica che le operazioni in corso interrotte siano tornate in attesa. <a class="workflow-map-full" href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

**Prima di iniziare**

- Salva il lavoro negli altri editor: dosya non può conservare le modifiche non salvate di un’altra applicazione.
- Annota lo stato della coppia interessata e l’eventuale conteggio `N files not synced`, per confrontarli dopo la riapertura.

## Procedura

1. Controlla **Sincronizzazione → Panoramica** e annota trasferimenti attivi, stati delle coppie e numero di errori dei file. Puoi mettere in pausa la sincronizzazione, ma non è necessario: il motore salva le modifiche man mano che avvengono.
2. Apri il menu dell’area di notifica o della barra dei menu e scegli **Esci da dosya**, oppure usa il comando di uscita dell’applicazione del sistema operativo. La chiusura della finestra non dimostra che il processo sia terminato.
3. Attendi fino a cinque secondi per la chiusura. dosya arresta i monitoraggi e le verifiche periodiche, rilascia l’accesso alle cartelle, interrompe le ricezioni LAN e la scrittura dei dati in chiaro del Vault prima che termini la chiusura a tempo limitato.
4. Avvia di nuovo dosya e accedi se la sessione non è più valida. Il motore di sincronizzazione non si avvia senza una sessione e il cambio di account rimuove le coppie obsolete per evitare che i dati siano esposti tra account diversi.
5. Torna a **Sincronizzazione → Panoramica**. Le operazioni del database rimaste nello stato `running` dopo l’arresto tornano in attesa all’avvio; le coppie abilitate riprendono, salvo che la sincronizzazione sia in pausa globale.
6. Verifica lo stato precedente della coppia e il registro degli errori. I file di destinazione delle ricezioni LAN o Vault interrotte non dovrebbero rimanere come file parziali apparentemente completi; ripeti le operazioni di origine ancora da completare.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Panoramica desktop di dosya dopo la chiusura completa e il riavvio, per verificare la sessione e la sincronizzazione ripresa." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Dopo la riapertura, confronta account, spazio di lavoro, stato della coppia e operazioni in attesa con i valori annotati prima della chiusura. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Le modifiche di sincronizzazione completate restano registrate perché il motore le salva man mano che avvengono. Le operazioni in coda interrotte riprendono dallo stato in attesa, senza dipendere da un salvataggio alla chiusura del processo.

Se dosya scompare soltanto nell’area di notifica, scegli di nuovo **Esci da dosya**. La chiusura forzata dal sistema operativo può saltare la normale pulizia di cinque secondi, ma all’avvio successivo le operazioni del database rimaste in corso tornano comunque in coda.

## Guide correlate

- [Installare l’app desktop e accedere](/desktop/install-and-sign-in)
- [Verificare gli aggiornamenti desktop](/desktop/desktop-check-updates)

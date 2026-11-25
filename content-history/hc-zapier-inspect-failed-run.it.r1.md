---
{
  "articleId": "hc-zapier-inspect-failed-run",
  "locale": "it",
  "revision": 1,
  "title": "Esaminare un’esecuzione Zapier non riuscita",
  "summary": "Esamina un’attività Zapier non riuscita, classifica gli errori dosya di autenticazione, ambito, limitazione delle richieste o input e conserva le prove per riprovare in sicurezza.",
  "category": "integrations",
  "articleSlug": "zapier-inspect-failed-run",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice verificato localmente il 2026-10-14 rispetto a apps/zapier/src/middleware.js, apps/zapier/src/authentication.js, apps/zapier/src/lib/files.js, apps/zapier/test/middleware.test.js. Il comportamento in produzione per “Inspect a failed Zapier run” non è stato provato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "zapier esaminare esecuzione non riuscita",
    "affidabilità dei flussi Zapier",
    "Guida di dosya",
    "integrazione spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "b9a59fe304bc89c0198e355cfc1c5355f8d17fad7f118058910eb03b61a73d32"
}
---
Per la maggior parte degli errori un passaggio dosya conserva il testo dell’errore API e lo stato HTTP. Le risposte di autenticazione, chiave ancorata e limite di richieste diventano errori Zapier distinti, quindi il tipo di risposta determina l’azione successiva.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano l’apertura del primo passaggio dosya non riuscito, la registrazione di prove oscurate, la riconnessione per un 401 e il controllo di dosya prima di ripetere l’operazione." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano l’apertura del primo passaggio dosya non riuscito, la registrazione di prove oscurate, la riconnessione per un 401 e il controllo di dosya prima di ripetere l’operazione. <a class="workflow-map-full" href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-inspect-failed-run-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri l’esecuzione Zap non riuscita nella cronologia Zapier e scegli il primo passaggio dosya non riuscito, non uno successivo saltato per quel motivo.
2. Annota nome dello Zap, ID dell’esecuzione, etichetta del passaggio, ora, stato HTTP e risposta dosya oscurata. Non copiare mai la chiave API `dos_…`, l’intestazione Authorization, il codice di accesso o il segreto del destinatario.
3. Considera `401` un errore di connessione. L’integrazione genera l’errore Zapier che richiede una nuova connessione; sostituisci la credenziale con una chiave valida, con ambito completo e senza ancoraggio.
4. Per `403`, leggi il messaggio esatto. Una chiave ancorata a una cartella produce il testo **Create a key with no folder anchor and full scope, then reconnect.** Anche una chiave di lettura o caricamento è insufficiente per gli eventi di attivazione webhook.
5. Per `429`, conserva il valore `Retry-After`. dosya genera un errore di limitazione usando quel ritardo, o 60 secondi se la risposta non contiene un’intestazione utilizzabile.
6. Per gli altri stati, correggi il messaggio dosya conservato o l’input associato prima di ripetere. Dopo un’interruzione per tempo scaduto, verifica se il risultato esiste già in dosya: alcune azioni possono essere riuscite prima che Zapier perdesse la risposta.

Il middleware delle credenziali allega la chiave solo all’origine esatta dell’API dosya e disabilita i reindirizzamenti nelle richieste autenticate. Un errore dell’origine di file di terzi resta quindi un errore di quel fornitore, senza essere classificato come problema di riconnessione dosya.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Riferimento per esaminare un’esecuzione Zapier non riuscita: panoramica dell’integrazione Zapier di dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per esaminare un’esecuzione Zapier non riuscita: panoramica dell’integrazione Zapier di dosya. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Risultato previsto

L’esecuzione non riuscita è associata a un passaggio, un tipo di richiesta e prove prive di segreti. Gli errori di autenticazione portano alla riconnessione, per i limiti si attende il ritardo indicato, gli errori di input o permessi vengono corretti e le scritture dall’esito incerto vengono controllate prima di ripetere.

## Guide correlate

- [Collegare dosya a Zapier](/integrations/zapier)
- [Risolvere i problemi di Zapier](/troubleshooting/zapier)

---
{
  "articleId": "hc-sessions-location-context",
  "locale": "it",
  "revision": 1,
  "title": "Controlla posizione e indirizzo IP delle sessioni",
  "summary": "Valuta posizione e IP delle sessioni dosya tenendo conto di VPN, operatore e limiti della geolocalizzazione prima di decidere se un accesso ti è sconosciuto e intervenire.",
  "category": "account",
  "articleSlug": "sessions-location-context",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente verificato localmente rispetto a apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/lib/geo.ts e apps/api/src/lib/notifications/request-context.ts. Il comportamento delle sessioni in produzione non è stato provato.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "posizione delle sessioni",
    "controllo sessioni e sicurezza dell’account",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 5,
  "sourceHash": "8ec507e81f57228a7c67ac8d2b5a746b6461231fb8e03fa89735a6ee02e9a9cf"
}
---
Le righe delle sessioni browser possono includere una posizione salvata e l’indirizzo IP rilevato all’accesso. Le righe dell’app mobile nell’elenco attuale non mostrano questi campi. La posizione è un indizio derivato dall’IP, non dal GPS del dispositivo.

<figure class="help-screenshot"><a href="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp" alt="Schema di verifica delle sessioni che confronta posizione del browser, indirizzo IP, dispositivo, durata, VPN e spiegazioni legate all’operatore." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Il controllo della posizione combina i metadati del browser salvati e l’ora della notifica prima di decidere se cambiare la password e revocare le sessioni. <a href="/screenshots/sessions-location-context-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri **Profilo → Sessioni** e individua la riga **Attuale**.
2. Nelle righe del browser, leggi i metadati dopo il nome del browser. dosya unisce i valori disponibili in quest’ordine: posizione salvata, indirizzo IP e tempo trascorso dall’inizio della sessione.
3. Se la posizione o l’IP mancano, non vengono mostrati. Una riga più corta non dimostra che la sessione sia sicura.
4. Confronta l’indirizzo con quelli di casa, dell’ufficio, del punto di uscita VPN, del gateway dell’operatore mobile o del proxy aziendale. Su reti condivise, dispositivi diversi possono usare lo stesso IP pubblico.
5. Confronta la posizione con l’etichetta del dispositivo e l’ora. Una città corretta da sola non conferma l’autenticità di una sessione e una città lontana può essere un errore del database.
6. Se l’insieme di questi elementi non ti è familiare, cambia la password e scegli **Revoca tutte le altre sessioni**. Conserva per l’assistenza l’ora esatta della notifica di sicurezza, il browser, il sistema operativo e l’IP.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Due righe di sessioni browser su dispositivi sconosciuti mostrano Firefox, Brisbane, un indirizzo IP e attività attuale; la riga inferiore indica la sessione corrente." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Nelle righe del browser mostrate, città e IP compaiono tra l’etichetta Firefox e l’indicazione di attività attuale. <a href="/screenshots/sessions-review-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

L’elenco può mostrare un indirizzo IP accanto a una posizione approssimativa. Nessuno dei due rivela la posizione fisica precisa del dispositivo e la riga del browser non segue gli spostamenti dopo l’accesso.

## Risultato previsto

Valuta ogni posizione del browser come coerente, spiegabile o sospetta usando più campi. Valuta le righe mobile in base all’etichetta dell’app e al tempo trascorso dall’inizio. Rimuovi le credenziali sospette senza basarti solo sulla posizione geografica.

## Guide correlate

- [Controllare le sessioni attive](/account/sessions)
- [Segnalare attività sospette](/account/suspicious-activity)

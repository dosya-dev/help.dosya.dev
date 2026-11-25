---
{
  "articleId": "hc-sessions-recognize-device",
  "locale": "it",
  "revision": 1,
  "title": "Riconosci i dispositivi nell’elenco delle sessioni dosya",
  "summary": "Interpreta le etichette di dispositivi e browser nelle sessioni dosya, confronta le sessioni dell’app e del web e individua le credenziali che ti appartengono prima di revocarle.",
  "category": "account",
  "articleSlug": "sessions-recognize-device",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente verificato localmente rispetto a apps/api/src/pages/api/me/sessions/index.ts e apps/api/src/lib/share/user-agent.ts. Il comportamento delle sessioni in produzione non è stato verificato. Correzione circoscritta verificata il 2026-10-23 rispetto a apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts e apps/api/src/lib/kv-cache.ts. Precisate le etichette dei dispositivi nativi in base a classifyDevice e al valore alternativo Mobile app per le classificazioni sconosciute. La data della revisione completa e le acquisizioni esistenti mantengono l’ambito originario. Non è stata eseguita alcuna azione su account di produzione.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "riconoscere dispositivi nelle sessioni",
    "controllo sessioni e sicurezza dell’account",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 6,
  "sourceHash": "c96af18d1c2e4a3e7cf73382c305ea06030b9a5b51cc42fce40548b2c47da69d"
}
---
dosya ricava le etichette dei dispositivi del browser dalla stringa user agent salvata. Le etichette descrivono quanto dichiara il software, non un’identità hardware verificata; gli strumenti per la privacy possono ridurne la precisione.

<figure class="help-screenshot"><a href="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp" alt="Schema di riconoscimento che confronta sessione corrente, etichette di browser e piattaforma, righe dell’app mobile, IP e anzianità delle credenziali." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La procedura usa come indizi le etichette ricavate dallo user agent e porta al cambio password o alla revoca se una riga non è spiegabile. <a href="/screenshots/sessions-recognize-device-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Apri **Profilo → Sessioni** e individua prima la riga con **Attuale**.
2. L’analisi del browser riconosce Firefox, Edge, Chrome e Safari. Se nessuno corrisponde, il campo browser diventa **Sconosciuto**.
3. La classificazione riconosce iPhone, iPad, telefoni e tablet Android, Mac, Windows PC e Linux. Tutto il resto è indicato come **Unknown device**.
4. Una riga con token nativo mantiene l’etichetta della piattaforma riconosciuta, per esempio iPhone o Android Phone. Se la classificazione dello user agent è sconosciuta, viene usata invece **app mobile**. In entrambi i casi i metadati indicano **dosya.dev app**.
5. Confronta l’etichetta con la posizione o l’IP e con l’ora. Due browser sullo stesso computer possono avere credenziali separate e un nuovo accesso può creare un’altra riga.
6. Non identificare le sessioni solo in base all’ordine. L’elenco è ordinato per data di creazione, mentre i metadati mobile possono riflettere attività successive del token.
7. Se una riga è sconosciuta, proteggi l’account senza attendere la scadenza web di 30 giorni o la finestra di aggiornamento mobile di 60 giorni.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Pagina delle sessioni attive dosya con due dispositivi sconosciuti, Firefox, Brisbane, indirizzi IP, attività attuale e un badge della sessione corrente." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>Nello screenshot le etichette dei dispositivi sono affiancate dai campi visibili di browser, città, IP e attività per ciascuna delle due righe. <a href="/screenshots/sessions-review-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

In questo elenco web dosya non mostra numeri di serie, nomi dei dispositivi nel sistema operativo o modelli hardware precisi.

## Risultato previsto

Per ogni riga riconosciuta puoi identificare il tipo di credenziale, la classe del dispositivo, l’etichetta del browser o dell’app e il contesto temporale. Tratta ogni voce che non sai spiegare come un incidente di sicurezza e rimuovila cambiando password o con la revoca multipla.

## Guide correlate

- [Controllare le sessioni attive](/account/sessions)
- [Segnalare attività sospette](/account/suspicious-activity)

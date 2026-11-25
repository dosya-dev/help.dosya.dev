---
{
  "articleId": "hc-webhook-rotate-secret",
  "locale": "it",
  "revision": 1,
  "title": "Sostituire la chiave segreta di firma di un webhook",
  "summary": "Sostituisci la chiave segreta di firma del webhook, copia subito il nuovo valore mostrato una volta, aggiorna il ricevitore e verifica le firme quando la vecchia chiave cessa di funzionare.",
  "category": "developers",
  "articleSlug": "webhook-rotate-secret",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Codice sorgente verificato localmente il 2026-10-14 rispetto a apps/web/src/pages/integrations/webhooks.tsx, apps/api/src/pages/api/webhooks/[id]/roll-secret.ts, apps/api/src/lib/webhooks/deliver.ts, apps/api/src/pages/api/internal/webhooks/retry.ts. Il comportamento in produzione per “Sostituire la chiave segreta di firma di un webhook” non è stato verificato; questa revisione è in attesa di pubblicazione.",
  "related": [
    "hc-webhook-create",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "webhook sostituire chiave segreta",
    "gestione destinazione webhook",
    "guida di dosya",
    "API spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "557f905a376f769b4e9775c78fbc4dfdfaf0742d410f59556ceb4ddd97fec6bf"
}
---
La sostituzione della chiave segreta del webhook è immediata. dosya non sovrappone le chiavi vecchia e nuova: il valore precedente smette di verificare le firme appena **Sostituisci la chiave segreta di firma** riesce e il nuovo viene mostrato una sola volta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" alt="Quattro riquadri mostrano l'avviso del cambio immediato, la sostituzione e copia del valore mostrato una volta, la distribuzione della nuova chiave segreta e la verifica di una nuova prova firmata." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quattro riquadri mostrano l'avviso del cambio immediato, la sostituzione e copia del valore mostrato una volta, la distribuzione della nuova chiave segreta e la verifica di una nuova prova firmata. <a class="workflow-map-full" href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-rotate-secret-help-workflow-2026-10-14-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Passaggi

1. Prepara l'accesso all'archivio dei segreti del ricevitore e al percorso di distribuzione prima di modificare dosya. Metti in pausa altre modifiche al ricevitore e scegli un momento di poco traffico, perché il nuovo valore non può essere conosciuto in anticipo.
2. Apri **Integrazioni → Webhook**, individua l'URL della destinazione webhook e scegli **Sostituisci la chiave segreta di firma**. Verifica che il tuo ruolo nello spazio di lavoro includa `manage_settings`; una credenziale API richiede **Accesso completo**.
3. In **Sostituisci la chiave segreta di firma**, leggi `The old secret stops working immediately - update your receiver before rolling.` Scegli **Sostituisci la chiave segreta di firma** solo quando puoi effettuare subito il passaggio.
4. In **Chiave segreta di firma**, copia il nuovo valore `whsec_…` e conservalo in sicurezza. dosya mostra `Store it securely - you won't see it again.` e non consente di recuperarlo dopo la chiusura della finestra.
5. Aggiorna e distribuisci il ricevitore, poi rimuovi il vecchio valore dalla sua configurazione. I tentativi in attesa leggono la chiave attuale della destinazione al tentativo successivo, quindi arriveranno anch'essi firmati con il nuovo valore.
6. Scegli **Invia un evento di prova**, apri **Invii** e verifica **Completato** e una nuova firma valida sul ricevitore. Esamina le richieste arrivate durante il breve intervallo di sostituzione prima di riprendere le normali operazioni.

La sostituzione della chiave è limitata a dieci richieste per utente all'ora. Il registro di controllo e la notifica dell'integrazione identificano destinazione e autore, ma non memorizzano mai le chiavi segrete.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Riferimento per “Sostituire la chiave segreta di firma di un webhook”: panoramica API REST di dosya con link Get API Key e View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Riferimento per “Sostituire la chiave segreta di firma di un webhook”: panoramica API REST di dosya con link Get API Key e View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Risultato previsto

Il ricevitore accetta gli invii firmati con il nuovo valore mostrato una volta e rifiuta la vecchia chiave. Nuove prove e tentativi successivi usano la chiave attuale, senza un periodo di doppia chiave non supportato.

**Impossibile sostituire la chiave segreta di firma** indica che non è stato confermato un nuovo valore. Mantieni la configurazione del ricevitore, ricarica la destinazione e riprova dopo aver verificato il limite di frequenza.

**La finestra si è chiusa prima della copia.** Il valore non è recuperabile. Sostituisci di nuovo la chiave, copia quella appena emessa e aggiorna subito il ricevitore; la chiave intermedia è già obsoleta.

## Guide correlate

- [Creare un webhook](/developers/webhook-create)
- [Esaminare gli invii](/developers/webhook-deliveries)

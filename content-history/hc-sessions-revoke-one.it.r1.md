---
{
  "articleId": "hc-sessions-revoke-one",
  "locale": "it",
  "revision": 1,
  "title": "Revoca una sessione dosya che non riconosci",
  "summary": "Disconnetti un dispositivo che non riconosci dalla schermata Sessioni dell’app mobile dosya, mantenendo attivi il dispositivo corrente e tutte le altre sessioni.",
  "category": "account",
  "articleSlug": "sessions-revoke-one",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Esaminato e convalidato localmente da apps/mobile/app/sessions.tsx, apps/mobile/src/profile/api.ts, apps/api/src/pages/api/me/sessions/[id].ts e packages/test-harness/tests/me-sessions.int.test.ts. Durante il controllo non sono state effettuate richieste ad account o servizi di produzione.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "revocare una sessione dosya",
    "disconnettere un dispositivo sconosciuto",
    "sicurezza delle sessioni su dispositivi mobili",
    "sicurezza dell’account dello spazio di archiviazione cloud"
  ],
  "sourceRevision": 5,
  "sourceHash": "92b95a226d5e2085099fcf411478876a12b2d9cc7779f6d9119f0cb12587cc1b"
}
---
Revoca la sessione di un dispositivo che non riconosci se gli altri dispositivi connessi sono attendibili. Nell’app mobile dosya puoi farlo per ogni riga tranne quella del dispositivo corrente. La pagina web **Sessioni attive** offre solo **Revoca tutte le altre sessioni**: usa quindi la schermata Sessioni dell’app mobile per revocare una singola sessione.

L’elenco include le sessioni del browser e i token dell’app mobile. L’app contrassegna la propria riga con **Questo dispositivo** e non mostra il comando di uscita su quella riga. Così non puoi revocare la sessione corrente al posto di uscire.

<figure class="help-screenshot"><a href="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp" alt="Procedura nell’app mobile per individuare un dispositivo sconosciuto e usare il relativo comando di uscita senza terminare la sessione corrente." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Individua il dispositivo sconosciuto usando l’etichetta e i dettagli di attività, poi usa solo il comando di uscita di quella riga. <a href="/screenshots/sessions-revoke-one-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Nell’app mobile dosya, apri **Profilo → Sessioni**.
2. Individua prima **Questo dispositivo** e usa quella riga come riferimento attendibile.
3. Confronta nome e metadati dei dispositivi nelle altre righe. I metadati browser possono includere browser, posizione salvata o IP e ultima attività; le voci dell’app indicano **dosya.dev app**.
4. Nella sola riga che non riconosci, scegli l’icona di uscita. La sua etichetta di accessibilità è **Sign out [device]**.
5. Attendi la notifica di conferma **Dispositivo disconnesso**.
6. Aggiorna l’elenco. La riga scelta dovrebbe essere scomparsa, mentre **Questo dispositivo** e le altre righe attendibili rimangono.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Dettagli delle sessioni attive per distinguere un dispositivo sconosciuto dal dispositivo attendibile in uso con dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa come indizi il dispositivo e l’attività recente: nomi simili possono indicare più profili browser. <a href="/screenshots/sessions-review-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Cosa succede al dispositivo scelto

Revocare una sessione del browser elimina la sessione e svuota la relativa cache di autenticazione. Revocare un token del telefono revoca l’intera famiglia di token, incluse le sessioni collegate create con quel token, come l’accesso dell’estensione File. Sul dispositivo scelto dovrai accedere di nuovo per raggiungere file protetti o dati dell’account.

Il server rifiuta la revoca della credenziale corrente del browser o dell’app mobile con **Cannot revoke your current session. Use logout instead.** Se la sessione non esiste o è già terminata, restituisce **Session not found**. Gli ID delle sessioni sono limitati all’account corrente, quindi anche una sessione di un altro account risulta non trovata.

La revoca non cancella i download già salvati sul dispositivo. Se la riga rappresenta un dispositivo perso o rubato, cambia anche la password dell’account e controlla link pubblici, chiavi API e applicazioni collegate.

## Risoluzione dei problemi

Se l’app mostra **Impossibile caricare le sessioni**, scegli **Riprova**. Se nell’app web non puoi disconnettere un singolo dispositivo, non presumere che la sessione sia protetta: usa la schermata dell’app mobile oppure l’azione web per terminare tutte le altre sessioni.

Se la riga ricompare dopo una revoca riuscita, la persona o il dispositivo ha effettuato di nuovo l’accesso. Considera sospetti gli accessi ripetuti che non riconosci e proteggi subito il metodo di accesso.

## Risultato previsto

Il dispositivo scelto scompare da Sessioni e dovrà autenticarsi di nuovo. Il dispositivo corrente e tutte le altre sessioni restano attivi.

## Guide correlate

- [Controllare le sessioni](/account/sessions)
- [Rispondere ad attività sospette](/account/suspicious-activity)

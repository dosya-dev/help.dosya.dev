---
{
  "articleId": "hc-sessions-secure-after-unknown",
  "locale": "it",
  "revision": 1,
  "title": "Proteggi l’account dopo una sessione sconosciuta",
  "summary": "Se trovi una sessione dosya sconosciuta, conserva gli indizi, cambia la password, revoca le altre credenziali e controlla la sicurezza dell’identità.",
  "category": "account",
  "articleSlug": "sessions-secure-after-unknown",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "Codice sorgente verificato localmente rispetto a apps/api/src/pages/api/me/password.ts, apps/api/src/pages/api/me/sessions/index.ts e apps/api/src/lib/notifications/catalog.ts. Il comportamento delle sessioni in produzione non è stato provato. Correzione circoscritta del codice sorgente verificata il 2026-10-23 rispetto a apps/api/src/pages/api/me/sessions/index.ts, apps/api/src/pages/api/me/sessions/[id].ts, apps/api/src/pages/api/me/password.ts, apps/api/src/lib/auth/credential-revocation.ts e apps/api/src/lib/kv-cache.ts. Precisati la conservazione delle credenziali collegate al richiedente e la propagazione della cache nel contenimento tramite cambio password. La data della revisione completa e le acquisizioni esistenti mantengono l’ambito originario. Non è stata eseguita alcuna azione su account di produzione.",
  "related": [
    "hc-sessions",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "proteggere account dopo sessione sconosciuta",
    "controllo sessioni e sicurezza dell’account",
    "assistenza dosya",
    "spazio di archiviazione cloud sicuro"
  ],
  "sourceRevision": 6,
  "sourceHash": "d65ccc711691b76c4ed20fee226683540b6b7f1764c4b2ca2a00dcfcce86e53b"
}
---
Una sessione sconosciuta può indicare che qualcuno possiede un cookie valido o un token di aggiornamento mobile. Usa un dispositivo attendibile e conserva la notifica o i dettagli della sessione prima di revocare l’accesso.

<figure class="help-screenshot"><a href="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp" alt="Schema di risposta a una sessione sconosciuta: raccolta dei dati del dispositivo e dell’IP, cambio password, revoca multipla e controllo della 2FA." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La procedura prevede di salvare i dettagli della riga sospetta prima di revocare le altre credenziali e verificare le modifiche all’identità e ai fattori. <a href="/screenshots/sessions-secure-after-unknown-help-workflow-2026-10-14.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

## Passaggi

1. Salva l’etichetta del dispositivo, il nome del browser o dell’app, la posizione o l’IP se presenti e il tempo trascorso mostrato nella riga sconosciuta. Conserva eventuali email **New sign-in from …**, che includono un’ora precisa e più contesto.
2. Verifica se la sessione può essere dovuta a una VPN, a un viaggio, a un altro profilo del browser o a un’app reinstallata di recente. Non escludere l’evento solo perché la città ti è familiare.
3. Apri **Profilo → Password e 2FA → Cambia password** e scegli una nuova password di almeno 8 caratteri, diversa da quella attuale.
4. L’aggiornamento conserva la credenziale corrente e quelle locali direttamente collegate, revoca le altre credenziali web e mobile e avvia l’invalidazione della cache. Verifica la notifica **Password cambiata**. Un altro worker isolate o una cache periferica potrebbero mantenere brevemente l’autorizzazione; dopo la propagazione dell’invalidazione, controlla un altro dispositivo sotto il tuo controllo con una nuova richiesta autenticata.
5. Vai a **Profilo → Sessioni** e usa **Revoca tutte le altre sessioni** se rimane una riga inattesa.
6. Controlla **Profilo → Identità** per eventuali notifiche di cambio email e **Password e 2FA** per eventuali modifiche ai metodi o rigenerazioni dei codici di recupero che non riconosci.
7. Contatta l’assistenza se l’email dell’account è cambiata, non riesci a verificare il dispositivo corrente o l’attività sospetta continua.

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Schermata delle sessioni attive con due righe Firefox per dispositivi sconosciuti, Brisbane, indirizzi IP e attività attuale; la riga inferiore è quella corrente." width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>L’elenco mostra browser, città, IP, attività e indicatore Current, utili per confrontare le due credenziali. <a href="/screenshots/sessions-review-2026-10-10.webp">Apri lo screenshot a dimensioni originali</a>.</figcaption></figure>

Cambiare la password non cancella i dati già scaricati da un intruso. Non annulla le modifiche ai file né le condivisioni. Controlla separatamente l’attività dello spazio di lavoro se la credenziale ha avuto tempo di agire.

## Risultato previsto

Quando l’invalidazione della cache si è propagata, restano attive solo la credenziale del browser o dell’app attendibile e quelle locali direttamente collegate. Le impostazioni di password e 2FA corrispondono alle tue scelte e l’email di sicurezza obbligatoria registra l’intervento. Segnala eventuali problemi di controllo dei dati usando gli indizi salvati su dispositivo, IP e ora.

## Guide correlate

- [Controllare le sessioni attive](/account/sessions)
- [Segnalare attività sospette](/account/suspicious-activity)
